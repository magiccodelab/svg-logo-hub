// 生成站点图标集：把 assets/brand-icon.png（透明底品牌插画）裁剪居中后输出
// favicon.ico（16/32/48 多尺寸）、PNG 图标、apple-touch-icon 与顶栏用 icon-192.webp。
//
// 设计约束：
// - 保留原始透明通道，不添加任何填充底色，浅色与深色主题下均直接可见。
// - 以不透明像素的包围盒为基准居中留白，避免源图四边的空白把图形挤小。
// - 192 顶栏图标用 near-lossless WebP（透明 + 肉眼接近无损）；其余尺寸保持 PNG，兼容 favicon / iOS / Schema。
//
// 运行：bun run icons（更新 assets/brand-icon.png 后需重跑，产物随仓库提交）。
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOURCE = join(ROOT, 'assets/brand-icon.png');
const PUBLIC_DIR = join(ROOT, 'public');

// 图形四周留白占长边的比例：过小会顶到画布边缘，过大在 16px 下难以辨认。
const PADDING_RATIO = 0.04;
// 小于该 alpha 的像素视为透明，用于计算内容包围盒。
const ALPHA_THRESHOLD = 8;

const ICON_SIZES = [16, 32, 48] as const;
const WEBP_WRITE_OPTS = {
  nearLossless: true,
  quality: 90,
  effort: 6,
  alphaQuality: 100,
  preset: 'icon',
} as const;

type RasterTarget =
  | { size: number; file: string; format: 'png' }
  | { size: number; file: string; format: 'webp' };

const RASTER_TARGETS: readonly RasterTarget[] = [
  { size: 180, file: 'apple-touch-icon.png', format: 'png' },
  { size: 192, file: 'icon-192.webp', format: 'webp' },
  { size: 512, file: 'icon-512.png', format: 'png' },
];

interface AlphaBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** 扫描 alpha 通道，返回所有不透明像素的包围盒。 */
async function findContentBounds(source: string): Promise<AlphaBounds> {
  const { data, info } = await sharp(source)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let minX = info.width;
  let minY = info.height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < info.height; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      if (data[(y * info.width + x) * 4 + 3] <= ALPHA_THRESHOLD) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX < 0 || maxY < 0) {
    throw new Error('源图不含任何不透明像素，无法生成图标');
  }

  return { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

const PNG_WRITE_OPTS = {
  compressionLevel: 9,
  effort: 10,
  adaptiveFiltering: true,
  palette: false,
} as const;

/** 写出 PNG，再用 oxipng/zopfli（ZIP DEFLATE）做无损二次压缩，保留透明通道。 */
function writeOptimizedPng(filePath: string, data: Buffer): void {
  writeFileSync(filePath, data);
  const oxi = Bun.which('oxipng');
  if (!oxi) return;
  const result = Bun.spawnSync([oxi, '-o', 'max', '--strip', 'safe', '--alpha', '--zopfli', filePath], {
    stdout: 'ignore',
    stderr: 'pipe',
  });
  if (result.exitCode !== 0) {
    const err = result.stderr ? new TextDecoder().decode(result.stderr).trim() : '';
    console.warn(`[icons] oxipng 压缩 ${filePath} 失败${err ? `：${err}` : ''}`);
  }
}

/** 裁剪内容包围盒并居中放入正方形透明画布，得到各尺寸共用的母版。 */
async function buildMaster(source: string, bounds: AlphaBounds): Promise<Buffer> {
  const content = await sharp(source)
    .extract(bounds)
    .png(PNG_WRITE_OPTS)
    .toBuffer();

  const maxDim = Math.max(bounds.width, bounds.height);
  const padding = Math.round(maxDim * PADDING_RATIO);
  const canvas = maxDim + padding * 2;

  return sharp({
    create: {
      width: canvas,
      height: canvas,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: content,
        left: Math.round((canvas - bounds.width) / 2),
        top: Math.round((canvas - bounds.height) / 2),
      },
    ])
    .png(PNG_WRITE_OPTS)
    .toBuffer();
}

/** 把多个 PNG 尺寸打包成 ICO（PNG 内嵌变体，Chrome/Edge/Firefox/Safari 均支持）。 */
function packIco(entries: ReadonlyArray<{ size: number; data: Buffer }>): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(entries.length, 4);

  const directory = Buffer.alloc(16 * entries.length);
  let offset = header.length + directory.length;

  entries.forEach((entry, index) => {
    const base = index * 16;
    directory.writeUInt8(entry.size === 256 ? 0 : entry.size, base + 0); // width
    directory.writeUInt8(entry.size === 256 ? 0 : entry.size, base + 1); // height
    directory.writeUInt8(0, base + 2); // color count
    directory.writeUInt8(0, base + 3); // reserved
    directory.writeUInt16LE(1, base + 4); // color planes
    directory.writeUInt16LE(32, base + 6); // bits per pixel
    directory.writeUInt32LE(entry.data.length, base + 8);
    directory.writeUInt32LE(offset, base + 12);
    offset += entry.data.length;
  });

  return Buffer.concat([header, directory, ...entries.map((entry) => entry.data)]);
}

async function main(): Promise<void> {
  if (!existsSync(SOURCE)) {
    throw new Error(`未找到品牌图标源文件 ${SOURCE}`);
  }
  mkdirSync(PUBLIC_DIR, { recursive: true });

  const bounds = await findContentBounds(SOURCE);
  const master = await buildMaster(SOURCE, bounds);

  const pngs = await Promise.all(
    ICON_SIZES.map(async (size) => ({
      size,
      data: await sharp(master).resize(size, size, { fit: 'contain' }).png(PNG_WRITE_OPTS).toBuffer(),
    })),
  );

  for (const { size, data } of pngs) {
    writeOptimizedPng(join(PUBLIC_DIR, `favicon-${size}x${size}.png`), data);
  }
  writeFileSync(join(PUBLIC_DIR, 'favicon.ico'), packIco(pngs));

  for (const target of RASTER_TARGETS) {
    const resized = sharp(master).resize(target.size, target.size, { fit: 'contain' });
    if (target.format === 'webp') {
      writeFileSync(join(PUBLIC_DIR, target.file), await resized.webp(WEBP_WRITE_OPTS).toBuffer());
    } else {
      writeOptimizedPng(join(PUBLIC_DIR, target.file), await resized.png(PNG_WRITE_OPTS).toBuffer());
    }
  }

  const masterSize = Math.max(bounds.width, bounds.height);
  console.log(
    `[icons] 内容包围盒 ${bounds.width}×${bounds.height}（母版 ${masterSize}，留白 ${PADDING_RATIO * 100}%）`,
  );
  console.log(
    `[icons] 已生成 favicon.ico（${ICON_SIZES.join('/')}）与 ${RASTER_TARGETS.map((t) => t.file).join('、')}`,
  );
}

if (import.meta.main) {
  await main();
}

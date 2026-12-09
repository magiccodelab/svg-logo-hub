// 生成站点默认社交分享封面：把 public/og-cover.svg 栅格化为 1200×630 的 PNG，
// 并在品牌图标位合成 public/icon-192.webp（透明底品牌插画）。
// 背景：X / Facebook / 微信等平台不渲染 SVG，og:image 必须是光栅图。
// 运行：bun run og:cover（更新 og-cover.svg 或品牌图标后需重跑一次，产物 public/og-cover.png 随仓库提交）。
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const PUBLIC_DIR = join(process.cwd(), 'public');
const SOURCE = join(PUBLIC_DIR, 'og-cover.svg');
const TARGET = join(PUBLIC_DIR, 'og-cover.png');
const ICON = join(PUBLIC_DIR, 'icon-192.webp');
const WIDTH = 1200;
const HEIGHT = 630;
// 与 public/og-cover.svg 中品牌图标位保持一致。
const ICON_BOX = { left: 80, top: 100, size: 80 };
// 与 --bg 深色底一致，避免源图与目标比例不符时露出白边。
const BACKGROUND = { r: 9, g: 9, b: 11, alpha: 1 };

async function main(): Promise<void> {
  if (!existsSync(SOURCE)) {
    throw new Error(`未找到封面源文件 ${SOURCE}`);
  }

  if (!existsSync(ICON)) {
    throw new Error(`未找到品牌图标 ${ICON}，请先运行 bun run icons`);
  }

  const svgContent = readFileSync(SOURCE, 'utf8');
  const rendered = await sharp(Buffer.from(svgContent), { density: 150 })
    .resize(WIDTH, HEIGHT, { fit: 'contain', background: BACKGROUND })
    .png()
    .toBuffer();

  const icon = await sharp(ICON)
    .resize(ICON_BOX.size, ICON_BOX.size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const png = await sharp(rendered)
    .composite([{ input: icon, left: ICON_BOX.left, top: ICON_BOX.top }])
    .resize(WIDTH, HEIGHT, { fit: 'contain', background: BACKGROUND })
    .png()
    .toBuffer();

  writeFileSync(TARGET, png);
  console.log(
    `[og:cover] 已生成 ${TARGET}（${WIDTH}×${HEIGHT}，${(png.byteLength / 1024).toFixed(1)} KB）`,
  );
}

if (import.meta.main) {
  await main();
}

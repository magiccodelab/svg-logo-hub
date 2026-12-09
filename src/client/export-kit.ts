// 导出打包工具：ZIP（store 模式）与 ICO 编码，纯字节运算，浏览器与 bun:test 共用。
// 图片本身已是压缩格式，ZIP 使用不压缩的 store 模式即可，免去引入压缩库。

let crcTable: Uint32Array | null = null;

function getCrcTable(): Uint32Array {
  if (crcTable) return crcTable;
  crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crcTable[n] = c >>> 0;
  }
  return crcTable;
}

export function crc32(data: Uint8Array): number {
  const table = getCrcTable();
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) crc = table[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

export interface ZipEntry {
  /** 包内路径，使用 / 分隔，可含中文（按 UTF-8 写入并置位 EFS 标志） */
  path: string;
  data: Uint8Array;
}

function dosDateTime(date: Date): { time: number; date: number } {
  const year = Math.max(1980, date.getFullYear());
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2),
    date: ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
  };
}

/** 生成 ZIP 字节流；路径重复时后者覆盖前者 */
export function createZip(entries: ZipEntry[], modified: Date = new Date()): Uint8Array<ArrayBuffer> {
  const encoder = new TextEncoder();
  const unique = new Map<string, Uint8Array>();
  for (const entry of entries) unique.set(entry.path.replace(/^\/+/, ''), entry.data);

  const { time, date } = dosDateTime(modified);
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const [path, data] of unique) {
    const name = encoder.encode(path);
    const crc = crc32(data);

    const local = new Uint8Array(30 + name.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8 文件名
    lv.setUint16(8, 0, true); // store
    lv.setUint16(10, time, true);
    lv.setUint16(12, date, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, name.length, true);
    lv.setUint16(28, 0, true);
    local.set(name, 30);

    const central = new Uint8Array(46 + name.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 0x0314, true); // made by: Unix，避免 Info-ZIP 按 DOS 代码页转换文件名
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, time, true);
    cv.setUint16(14, date, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint32(38, (0o100644 << 16) >>> 0, true); // 普通文件，rw-r--r--
    cv.setUint32(42, offset, true);
    central.set(name, 46);

    localParts.push(local, data);
    centralParts.push(central);
    offset += local.length + data.length;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, unique.size, true);
  ev.setUint16(10, unique.size, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  const out = new Uint8Array(offset + centralSize + end.length);
  let cursor = 0;
  for (const part of [...localParts, ...centralParts, end]) {
    out.set(part, cursor);
    cursor += part.length;
  }
  return out;
}

export interface IcoImage {
  size: number;
  png: Uint8Array;
}

/** 以 PNG 内嵌方式编码多尺寸 ICO（Windows Vista 起及全部现代浏览器支持） */
export function encodeIco(images: IcoImage[]): Uint8Array<ArrayBuffer> {
  const headerSize = 6 + images.length * 16;
  const total = headerSize + images.reduce((sum, img) => sum + img.png.length, 0);
  const out = new Uint8Array(total);
  const view = new DataView(out.buffer);
  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, images.length, true);

  let offset = headerSize;
  images.forEach((img, i) => {
    const base = 6 + i * 16;
    out[base] = img.size >= 256 ? 0 : img.size;
    out[base + 1] = img.size >= 256 ? 0 : img.size;
    view.setUint16(base + 4, 1, true);
    view.setUint16(base + 6, 32, true);
    view.setUint32(base + 8, img.png.length, true);
    view.setUint32(base + 12, offset, true);
    out.set(img.png, offset);
    offset += img.png.length;
  });
  return out;
}

/** 去掉 Windows / macOS / Linux 文件名中的非法字符，保留中文等 Unicode 文字 */
export function sanitizeFileName(name: string, fallback = 'logo'): string {
  const cleaned = name
    .replace(/[\u0000-\u001f\u007f<>:"/\\|?*]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[.\s]+|[.\s]+$/g, '');
  const reserved = /^(con|prn|aux|nul|com\d|lpt\d)$/i;
  if (!cleaned || reserved.test(cleaned)) return fallback;
  return cleaned.slice(0, 80);
}

export const BUNDLE_PNG_SIZES = [16, 32, 48, 64, 128, 256, 512, 1024, 2048] as const;
export const BUNDLE_JPG_SIZES = [512, 1024, 2048] as const;
export const BUNDLE_WEBP_SIZES = [512, 1024, 2048] as const;
export const FAVICON_ICO_SIZES = [16, 32, 48] as const;

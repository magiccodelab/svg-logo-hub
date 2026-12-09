// 按 slug 即时栅格化：主 SVG → 1024×1024 等比装入 → PNG / JPEG / WebP。
// 内存与并发优化：
// 1. 关闭 sharp/libvips 内部未压缩瓦片缓存，单任务单线程，全局并发闸门收敛为 2，消除多核容器下的原生内存碎片暴涨；
// 2. 引入同键请求合并（Singleflight），社交平台或爬虫并发抓取同一未缓存图片时只执行一次光栅化；
// 3. 先做轻量级数据库索引探活（404 零等待、零大字符串分配），进入并发闸门后再按需读取矢量源码；
// 4. 进程内编码产物 LRU 缓存上限收敛为 8MB（约容纳 300~500 张 1024px 压缩图），长尾重复流量由一年期 Cache-Control 交由边缘吸收。
import sharp from 'sharp';
import { rasterContentType, type RasterExtension } from './assets';
import { getLogoSvgSource } from './db';

sharp.cache(false);
sharp.concurrency(1);

const RASTER_SIZE = 1024;
const MAX_CONCURRENCY = 2;
const CACHE_CONTROL = 'public, max-age=31536000, s-maxage=31536000';
const JPEG_BACKGROUND = { r: 255, g: 255, b: 255, alpha: 1 };
const TRANSPARENT_BACKGROUND = { r: 0, g: 0, b: 0, alpha: 0 };
const ENCODE_QUALITY = 85;

const CACHE_MAX_BYTES = 8 * 1024 * 1024;
const rasterCache = new Map<string, RasterImage>();
const inFlightRenders = new Map<string, Promise<RasterImage | null>>();
let rasterCacheBytes = 0;
let renderCount = 0;

function readCache(key: string): RasterImage | null {
  const hit = rasterCache.get(key);
  if (!hit) return null;
  rasterCache.delete(key);
  rasterCache.set(key, hit);
  return hit;
}

function writeCache(key: string, image: RasterImage): void {
  const prev = rasterCache.get(key);
  if (prev) {
    rasterCacheBytes -= prev.bytes.byteLength;
    rasterCache.delete(key);
  }
  if (image.bytes.byteLength > CACHE_MAX_BYTES) return;
  rasterCache.set(key, image);
  rasterCacheBytes += image.bytes.byteLength;
  while (rasterCacheBytes > CACHE_MAX_BYTES) {
    const oldest = rasterCache.keys().next();
    if (oldest.done) break;
    const evicted = rasterCache.get(oldest.value);
    rasterCache.delete(oldest.value);
    if (evicted) rasterCacheBytes -= evicted.bytes.byteLength;
  }
}

let active = 0;
const waiters: Array<() => void> = [];

async function acquire(): Promise<void> {
  while (active >= MAX_CONCURRENCY) {
    await new Promise<void>((resolve) => waiters.push(resolve));
  }
  active += 1;
}

function release(): void {
  active = Math.max(0, active - 1);
  waiters.shift()?.();
}

export interface RasterImage {
  bytes: Uint8Array;
  contentType: string;
}

function jsonError(error: string, status: number, slug: string | null): Response {
  return new Response(JSON.stringify({ error, slug }, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export function normalizeSvgForRaster(svg: string, size = RASTER_SIZE): string {
  const sanitized = svg
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/\s+xmlns:[a-zA-Z0-9_-]+=["\x27]ns_[^"\x27]*["\x27]/gi, '')
    .replace(/\s+xmlns=["\x27]ns_[^"\x27]*["\x27]/gi, '');

  return sanitized.replace(/<svg\b([^>]*)>/i, (_match, attrs) => {
    let clean = attrs;
    const vbMatch = clean.match(/viewBox\s*=\s*["\x27]([^"\x27]+)["\x27]/i);
    const wMatch = clean.match(/\bwidth\s*=\s*["\x27]([\d.]+)(?:px)?["\x27]/i);
    const hMatch = clean.match(/\bheight\s*=\s*["\x27]([\d.]+)(?:px)?["\x27]/i);

    let viewBox = vbMatch ? vbMatch[1] : '';
    if (!viewBox && wMatch && hMatch) {
      viewBox = `0 0 ${wMatch[1]} ${hMatch[1]}`;
    }

    clean = clean
      .replace(/\s+width\s*=\s*["\x27][^"\x27]*["\x27]/gi, '')
      .replace(/\s+height\s*=\s*["\x27][^"\x27]*["\x27]/gi, '')
      .replace(/\s+viewBox\s*=\s*["\x27][^"\x27]*["\x27]/gi, '');

    const vbAttr = viewBox ? ` viewBox="${viewBox}"` : '';
    return `<svg ${clean.trim()}${vbAttr} width="${size}" height="${size}">`;
  });
}

async function renderUncached(slug: string, ext: RasterExtension): Promise<RasterImage | null> {
  await acquire();
  try {
    const source = getLogoSvgSource(slug);
    if (!source) return null;

    const isJpeg = ext === 'jpg' || ext === 'jpeg';
    const normalizedSvg = normalizeSvgForRaster(source.svgContent, RASTER_SIZE);

    const pipeline = sharp(Buffer.from(normalizedSvg), { sequentialRead: true }).resize(
      RASTER_SIZE,
      RASTER_SIZE,
      {
        fit: 'contain',
        background: isJpeg ? JPEG_BACKGROUND : TRANSPARENT_BACKGROUND,
      }
    );

    let bytes: Buffer;
    if (isJpeg) {
      bytes = await pipeline.flatten({ background: '#ffffff' }).jpeg({ quality: ENCODE_QUALITY }).toBuffer();
    } else if (ext === 'webp') {
      bytes = await pipeline.webp({ quality: ENCODE_QUALITY }).toBuffer();
    } else {
      bytes = await pipeline.png({ compressionLevel: 6 }).toBuffer();
    }

    renderCount += 1;
    if (
      renderCount % 24 === 0 &&
      typeof (globalThis as unknown as { Bun?: { gc?: (sync: boolean) => void } }).Bun?.gc === 'function'
    ) {
      (globalThis as unknown as { Bun: { gc: (sync: boolean) => void } }).Bun.gc(false);
    }

    return { bytes, contentType: rasterContentType(ext) };
  } finally {
    release();
  }
}

/** 渲染单个品牌的栅格图（带同键并发合并）；slug 不存在时返回 null。 */
export async function renderLogoRaster(slug: string, ext: RasterExtension): Promise<RasterImage | null> {
  const normalizedExt: RasterExtension = ext === 'jpeg' ? 'jpg' : ext;
  const inflightKey = `${slug}.${normalizedExt}`;
  const existing = inFlightRenders.get(inflightKey);
  if (existing) return existing;

  const task = renderUncached(slug, ext).finally(() => {
    inFlightRenders.delete(inflightKey);
  });
  inFlightRenders.set(inflightKey, task);
  return task;
}

/** 栅格路由统一响应：404 JSON、502 转换失败、200 长缓存图片（进程内命中即直接回放）。 */
export async function rasterResponse(slug: string | undefined, ext: RasterExtension): Promise<Response> {
  if (!slug) return jsonError('not_found', 404, null);

  const normalizedExt: RasterExtension = ext === 'jpeg' ? 'jpg' : ext;
  const cacheKey = `${slug}.${normalizedExt}`;

  try {
    let image = readCache(cacheKey);
    if (!image) {
      image = await renderLogoRaster(slug, ext);
      if (!image) return jsonError('not_found', 404, slug);
      writeCache(cacheKey, image);
    }

    const body = image.bytes as unknown as Uint8Array<ArrayBuffer>;

    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': image.contentType,
        'Content-Length': String(image.bytes.byteLength),
        'Cache-Control': CACHE_CONTROL,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error(`[raster] 渲染失败 slug=${slug} ext=${ext}`, error);
    return jsonError('raster_failed', 502, slug);
  }
}

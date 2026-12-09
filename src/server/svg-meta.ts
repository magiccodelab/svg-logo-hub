// 数据库驱动的 SVG 几何参数、光学对比度与工程特征提取器
// 服务端按需从 logo.svgContent 与 logo.brandColor 零开销提取真实工程指标，
// 驱动详情页工程参数档案与 Google Schema.org ImageObject / WebPage 结构化数据。

export interface SvgMeta {
  viewBox: string;
  vbWidth: number;
  vbHeight: number;
  previewWidth: number;
  previewHeight: number;
  aspectRatioLabel: string;
  byteSize: number;
  formattedSize: string;
  pathCount: number;
  hasGradient: boolean;
  rgbString: string;
  hslString: string;
  relativeLuminance: number;
  contrastOnWhite: number;
  contrastOnDark: number;
  recommendedSurface: 'light' | 'dark' | 'both';
}

/**
 * 基于等视觉面积阻尼模型（Optical Visual Balance）计算画布 100% 默认预览尺寸：
 * - 解决小尺寸固有宽高（如 18×18、24×24、46×46）在画布中显示过小的问题；
 * - 1:1 方形图标默认采用 200×200 黄金视觉占比；
 * - 宽扁字标（如 4:1 ~ 8:1）自动按阻尼幂函数放宽宽度上限至 420px，避免因固定窄框导致高度被压缩得过小；
 * - 竖向徽标限制最大高度 228px，所有比例严格保持原生宽高比不变形。
 */
export function computeAdaptivePreviewSize(
  vbWidth: number,
  vbHeight: number,
): { previewWidth: number; previewHeight: number } {
  const safeW = Number.isFinite(vbWidth) && vbWidth > 0 ? vbWidth : 100;
  const safeH = Number.isFinite(vbHeight) && vbHeight > 0 ? vbHeight : 100;
  const ratio = safeW / safeH;

  const baseSize = 200;
  const maxW = 420;
  const maxH = 228;

  let width: number;
  let height: number;

  if (ratio >= 1) {
    width = baseSize * Math.pow(ratio, 0.48);
    height = width / ratio;
  } else {
    height = baseSize * Math.pow(1 / ratio, 0.38);
    width = height * ratio;
  }

  if (width > maxW) {
    width = maxW;
    height = width / ratio;
  }
  if (height > maxH) {
    height = maxH;
    width = height * ratio;
  }

  return {
    previewWidth: Math.max(24, Math.round(width)),
    previewHeight: Math.max(24, Math.round(height)),
  };
}

function parseHexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = (hex || '').replace('#', '').trim();
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  return { r: 59, g: 130, b: 246 };
}

function rgbToHslString(r: number, g: number, b: number): string {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

function srgbChannelLuminance(c: number): number {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function computeRelativeLuminance(r: number, g: number, b: number): number {
  return (
    0.2126 * srgbChannelLuminance(r) +
    0.7152 * srgbChannelLuminance(g) +
    0.0722 * srgbChannelLuminance(b)
  );
}

function computeContrastRatio(l1: number, l2: number): number {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 10) / 10;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y > 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatAspectRatio(w: number, h: number): string {
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
    return '1:1';
  }
  if (Math.abs(w - h) < 0.01) return '1:1';
  const rw = Math.round(w);
  const rh = Math.round(h);
  if (Math.abs(w - rw) < 0.01 && Math.abs(h - rh) < 0.01) {
    const d = gcd(rw, rh);
    const sw = rw / d;
    const sh = rh / d;
    if (sw <= 64 && sh <= 64) {
      return `${sw}:${sh}`;
    }
  }
  return `${(w / h).toFixed(2)}:1`;
}

export function extractSvgMeta(svgContent: string, brandColor: string): SvgMeta {
  const raw = svgContent || '';
  const byteSize = Buffer.byteLength(raw, 'utf8');
  const formattedSize =
    byteSize < 1024 ? `${byteSize} B` : `${(byteSize / 1024).toFixed(1)} KB`;

  let viewBox = '0 0 100 100';
  let vbW = 100;
  let vbH = 100;

  const svgTag = raw.match(/<svg\b[^>]*>/i)?.[0] || raw;
  const vbMatch = svgTag.match(/\bviewBox\s*=\s*["']([^"']+)["']/i);
  if (vbMatch && vbMatch[1]) {
    viewBox = vbMatch[1].trim().replace(/\s+/g, ' ');
    const parts = viewBox.split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      vbW = parts[2];
      vbH = parts[3];
    }
  } else {
    const wMatch = svgTag.match(/\bwidth\s*=\s*["']([\d.]+)/i);
    const hMatch = svgTag.match(/\bheight\s*=\s*["']([\d.]+)/i);
    const w = wMatch ? Number(wMatch[1]) : 100;
    const h = hMatch ? Number(hMatch[1]) : 100;
    if (w > 0 && h > 0) {
      vbW = w;
      vbH = h;
      viewBox = `0 0 ${w} ${h}`;
    }
  }

  const { previewWidth, previewHeight } = computeAdaptivePreviewSize(vbW, vbH);

  const shapeMatches = raw.match(/<(?:path|circle|rect|polygon|polyline|ellipse|line)\b/gi);
  const pathCount = Math.max(1, shapeMatches ? shapeMatches.length : 1);
  const hasGradient = /<(?:linearGradient|radialGradient)\b/i.test(raw);

  const { r, g, b } = parseHexToRgb(brandColor);
  const rgbString = `rgb(${r}, ${g}, ${b})`;
  const hslString = rgbToHslString(r, g, b);
  const relativeLuminance = computeRelativeLuminance(r, g, b);

  // #FFFFFF 亮度为 1.0；#09090B 亮度约为 0.003
  const contrastOnWhite = computeContrastRatio(relativeLuminance, 1.0);
  const contrastOnDark = computeContrastRatio(relativeLuminance, 0.003);

  let recommendedSurface: 'light' | 'dark' | 'both' = 'both';
  if (contrastOnWhite >= 3.0 && contrastOnDark >= 3.0) {
    recommendedSurface = 'both';
  } else if (contrastOnWhite >= contrastOnDark) {
    recommendedSurface = 'light';
  } else {
    recommendedSurface = 'dark';
  }

  return {
    viewBox,
    vbWidth: Math.round(vbW * 100) / 100,
    vbHeight: Math.round(vbH * 100) / 100,
    previewWidth,
    previewHeight,
    aspectRatioLabel: formatAspectRatio(vbW, vbH),
    byteSize,
    formattedSize,
    pathCount,
    hasGradient,
    rgbString,
    hslString,
    relativeLuminance,
    contrastOnWhite,
    contrastOnDark,
    recommendedSurface,
  };
}

const DATA_URI_RE = /(data:image\/[a-zA-Z0-9.+-]+;base64,)([A-Za-z0-9+/=\s]{200,})/gi;
const MAX_DISPLAY_SVG_CHARS = 16000;

/**
 * 为 SSR 页面「矢量代码片段」展示框生成干净的预览源码，防止内嵌超长 base64 位图或数兆字节的复杂路径
 * 直接写入 HTML 正文稀释页面文本信噪比、拖慢首屏体积。
 * - 若包含超过 200 字符的 data:image/*;base64 数据，将其截断折叠为可读提示；
 * - 若整体长度超过 16KB，截断尾部并提示复制或下载获取完整源码；
 * - 发生截断时 needsAsyncFullSvg=true，前端复制与在线编辑时按需从静态 SVG URL 拉取完整源码。
 */
export function formatSvgForCodeDisplay(
  svgContent: string,
  omittedLabel = '...[base64 data omitted]...'
): { displaySvg: string; isTruncated: boolean } {
  const raw = svgContent || '';
  let isTruncated = false;

  let cleaned = raw.replace(DATA_URI_RE, (_match, prefix: string, payload: string) => {
    isTruncated = true;
    const head = payload.replace(/\s+/g, '').slice(0, 32);
    return `${prefix}${head}${omittedLabel}`;
  });

  if (cleaned.length > MAX_DISPLAY_SVG_CHARS) {
    isTruncated = true;
    cleaned = `${cleaned.slice(0, MAX_DISPLAY_SVG_CHARS)}\n<!-- ${omittedLabel} -->\n</svg>`;
  }

  return { displaySvg: cleaned, isTruncated };
}

/**
 * 规范化 SVG 根标签的 viewBox 属性：
 * 当原始 SVG 仅声明了数值型 width 与 height（如 width="46" height="46"）而缺失 viewBox 时，
 * 自动补齐 viewBox="0 0 {width} {height}"，避免高分屏光栅化、尺寸改写或跨浏览器渲染时丢失坐标系。
 */
export function ensureSvgViewBox(svgContent: string): string {
  if (!svgContent) return svgContent;
  return svgContent.replace(/<svg\b([^>]*)>/i, (match, attrs: string) => {
    if (/\bviewBox\s*=\s*["'][^"']+["']/i.test(attrs)) return match;
    const wMatch = attrs.match(/\bwidth\s*=\s*["']([\d.]+)(?:px)?["']/i);
    const hMatch = attrs.match(/\bheight\s*=\s*["']([\d.]+)(?:px)?["']/i);
    const w = wMatch ? Number(wMatch[1]) : 0;
    const h = hMatch ? Number(hMatch[1]) : 0;
    if (w > 0 && h > 0) {
      return `<svg viewBox="0 0 ${w} ${h}"${attrs}>`;
    }
    return match;
  });
}

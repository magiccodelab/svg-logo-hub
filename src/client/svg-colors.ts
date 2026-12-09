// SVG 颜色工具：只处理字符串，浏览器与 bun:test 共用。

const NAMED_COLORS: Record<string, string> = {
  black: '#000000',
  white: '#ffffff',
  red: '#ff0000',
  green: '#008000',
  blue: '#0000ff',
  yellow: '#ffff00',
  orange: '#ffa500',
  purple: '#800080',
  gray: '#808080',
  grey: '#808080',
  silver: '#c0c0c0',
  navy: '#000080',
  teal: '#008080',
  maroon: '#800000',
  lime: '#00ff00',
  aqua: '#00ffff',
  fuchsia: '#ff00ff',
};

/** 在 <img> 中渲染的 SVG，currentColor 与未声明 fill 都按黑色绘制 */
export const IMPLICIT_COLOR = '#000000';

const toHex2 = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');

/**
 * 把 SVG/CSS 颜色值规范为小写 #rrggbb；none、url(#id)、transparent 等非纯色返回 null。
 * currentColor 视为隐式黑色。
 */
export function normalizeColor(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const value = raw.trim().toLowerCase();
  if (!value || value === 'none' || value === 'transparent' || value === 'inherit' || value.startsWith('url(')) {
    return null;
  }
  if (value === 'currentcolor') return IMPLICIT_COLOR;
  if (NAMED_COLORS[value]) return NAMED_COLORS[value];

  const hex = value.match(/^#([0-9a-f]{3,8})$/);
  if (hex) {
    const h = hex[1];
    if (h.length === 3 || h.length === 4) return `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}`;
    if (h.length === 6 || h.length === 8) return `#${h.slice(0, 6)}`;
    return null;
  }

  const rgb = value.match(/^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)/);
  if (rgb) {
    const channel = (c: string) => (c.endsWith('%') ? (parseFloat(c) / 100) * 255 : parseFloat(c));
    return `#${toHex2(channel(rgb[1]))}${toHex2(channel(rgb[2]))}${toHex2(channel(rgb[3]))}`;
  }
  return null;
}

/** 参与改色的属性；mask / clipPath 内的元素由调用方跳过，避免破坏遮罩亮度 */
export const COLOR_ATTRIBUTES = ['fill', 'stroke', 'stop-color', 'flood-color', 'lighting-color', 'color'] as const;

const CSS_COLOR_DECL = /(^|[;{\s])(fill|stroke|stop-color|flood-color|lighting-color|color)(\s*:\s*)([^;}"!]+)/gi;

/** 逐个替换 CSS 文本（style 属性或 <style> 内容）中颜色声明的值 */
export function replaceCssColors(css: string, mapColor: (value: string) => string): string {
  return css.replace(CSS_COLOR_DECL, (_m, lead: string, prop: string, sep: string, value: string) => {
    const trimmed = value.trim();
    const trailing = value.slice(value.indexOf(trimmed) + trimmed.length);
    return `${lead}${prop}${sep}${mapColor(trimmed)}${trailing}`;
  });
}

/** 收集 CSS 文本中出现的颜色 */
export function collectCssColors(css: string): string[] {
  const found: string[] = [];
  replaceCssColors(css, (value) => {
    const hex = normalizeColor(value);
    if (hex) found.push(hex);
    return value;
  });
  return found;
}

/** 0–1 的相对亮度，用于决定色块上的文字颜色 */
export function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

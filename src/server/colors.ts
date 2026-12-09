// SVG 主色与调色板提取：供离线导入/提取脚本与运行时复用。
// 优先匹配权威品牌官方色，未命中时按 SVG 内颜色出现权重提取。

// 权威品牌官方主色调基准表（优先匹配权威色彩）
export const BRAND_AUTHORITY_COLORS: Record<string, string> = {
  baidufanyi: "#018CFF",
  baidupan: "#06A7FF",
  baidu: "#2932E1",
  alipay: "#1677FF",
  taobao: "#FF5000",
  jd: "#E1251B",
  bilibili: "#FB7299",
  deepseek: "#4D6BFE",
  chatglm: "#1D5EFF",
  coze: "#4D6BFE",
  copaw: "#FF6A00",
  vue: "#42B883",
  react: "#61DAFB",
  docker: "#2496ED",
  google: "#4285F4",
  github: "#24292F",
  apple: "#000000",
  android: "#3DDC84",
  linux: "#FCC624",
  v2ex: "#333344",
  wikipedia: "#000000",
  npm: "#CB3837",
  pypi: "#3775A9",
  zlibrary: "#1E88E5",
  css3: "#1572B6",
  html5: "#E34F26",
  java: "#007396",
  python: "#3776AB",
  rust: "#DEA584",
  mysql: "#4479A1",
  nginx: "#009639",
  redis: "#DC382D",
  spring: "#6DB33F",
  swift: "#F05138",
  tomcat: "#F8DC75",
  youtube: "#FF0000",
  wechat: "#07C160",
  zhihu: "#0066FF",
  china: "#EE1C25",
  "zh-hongkong": "#EC1B2E",
  "zh-macau": "#00785E",
};

/** 将任意颜色格式转为标准大写 Hex 格式。 */
export function normalizeColor(colorStr: string): string | null {
  const c = colorStr.trim().toLowerCase();
  if (c.startsWith("#")) {
    let hex = c.replace("#", "");
    if (hex.length === 3) {
      hex = hex.split("").map((ch) => ch + ch).join("");
    }
    if (hex.length === 6) {
      return "#" + hex.toUpperCase();
    }
  } else if (c.startsWith("rgb")) {
    const match = c.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
    if (match) {
      const r = parseInt(match[1], 10).toString(16).padStart(2, "0");
      const g = parseInt(match[2], 10).toString(16).padStart(2, "0");
      const b = parseInt(match[3], 10).toString(16).padStart(2, "0");
      return ("#" + r + g + b).toUpperCase();
    }
  }
  return null;
}

/** 极浅白、极深黑等无特征色不参与主色统计。 */
export function isIgnoredColor(hex: string): boolean {
  const norm = hex.toUpperCase();
  const ignored = [
    "#FFFFFF", "#FFFFFE", "#FEFEFE", "#FAFAFA", "#F5F5F5", "#F0F0F0",
    "#000000", "#010101", "#09090B", "#111111", "#18181B", "#222222",
    "#27272A", "#333333",
  ];
  if (ignored.includes(norm)) return true;

  const r = parseInt(norm.substring(1, 3), 16);
  const g = parseInt(norm.substring(3, 5), 16);
  const b = parseInt(norm.substring(5, 7), 16);

  if (r > 248 && g > 248 && b > 248) return true;
  if (r < 18 && g < 18 && b < 18) return true;

  return false;
}

/** 分析单个 SVG 的色彩并提取主色与调色板。 */
export function analyzeSvgColors(
  svgContent: string,
  brandId: string,
): { brandColor: string; palette: string[] } {
  const rawMatches =
    svgContent.match(/#(?:[0-9a-fA-F]{3}){1,2}\b|rgb\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)/gi) || [];

  const counts: Record<string, number> = {};

  for (const raw of rawMatches) {
    const normalized = normalizeColor(raw);
    if (normalized && !isIgnoredColor(normalized)) {
      counts[normalized] = (counts[normalized] || 0) + 1;
    }
  }

  const sortedColors = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

  let brandColor = "";
  let palette: string[] = [];

  const authority = BRAND_AUTHORITY_COLORS[brandId.toLowerCase()];
  if (authority) {
    brandColor = authority;
    palette = [authority, ...sortedColors.filter((c) => c !== authority)].slice(0, 4);
  } else if (sortedColors.length > 0) {
    brandColor = sortedColors[0];
    palette = sortedColors.slice(0, 4);
  } else {
    brandColor = "#3B82F6";
    palette = ["#3B82F6"];
  }

  if (!palette.includes(brandColor)) {
    palette.unshift(brandColor);
  }

  return { brandColor, palette };
}

/** 品牌标题色彩安全转换：防止暗色底上过暗或亮色底上过亮导致不可读。 */
export function getSafeBrandColors(hex: string): { light: string; dark: string } {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return { light: hex, dark: hex };
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return {
    light: lum > 0.78 ? '#1e293b' : hex,
    dark: lum < 0.28 ? '#f1f5f9' : hex,
  };
}

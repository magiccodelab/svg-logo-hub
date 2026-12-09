import fs from "node:fs";
import path from "node:path";

interface LogoItem {
  id: string;
  name: string;
  enName: string;
  slug: string;
  svgFile: string;
  darkSvgFile?: string;
  category: "ai" | "dev" | "cloud" | "platform" | "os" | "tool";
  categoryName: string;
  brandColor: string;
  description: string;
  tags: string[];
  svgContent: string;
  darkSvgContent?: string;
}

const SRC_DIR = "/tmp/logos_src";
const README_PATH = path.join(SRC_DIR, "README.md");
const LOGOS_DIR = path.join(SRC_DIR, "website-logos");
const PUBLIC_LOGOS_DIR = path.resolve("./public/logos");
const OUTPUT_DATA_PATH = path.resolve("./src/data/logos.ts");

if (!fs.existsSync(PUBLIC_LOGOS_DIR)) {
  fs.mkdirSync(PUBLIC_LOGOS_DIR, { recursive: true });
}

// 常见分类判定
function determineCategory(id: string, name: string): { category: LogoItem["category"]; categoryName: string } {
  const lower = (id + " " + name).toLowerCase();
  if (
    lower.includes("ai") ||
    lower.includes("deepseek") ||
    lower.includes("chatglm") ||
    lower.includes("coze") ||
    lower.includes("copaw") ||
    lower.includes("gemini") ||
    lower.includes("openai") ||
    lower.includes("gpt") ||
    lower.includes("llm")
  ) {
    return { category: "ai", categoryName: "人工智能与大模型" };
  }
  if (
    lower.includes("vue") ||
    lower.includes("react") ||
    lower.includes("java") ||
    lower.includes("python") ||
    lower.includes("rust") ||
    lower.includes("php") ||
    lower.includes("swift") ||
    lower.includes("css") ||
    lower.includes("html") ||
    lower.includes("git") ||
    lower.includes("github") ||
    lower.includes("gitlab") ||
    lower.includes("gitee") ||
    lower.includes("appwrite")
  ) {
    return { category: "dev", categoryName: "编程语言与开发" };
  }
  if (
    lower.includes("docker") ||
    lower.includes("k8s") ||
    lower.includes("kubernetes") ||
    lower.includes("cncf") ||
    lower.includes("cloud") ||
    lower.includes("elastic") ||
    lower.includes("kafka") ||
    lower.includes("kibana") ||
    lower.includes("flink") ||
    lower.includes("tomcat") ||
    lower.includes("nginx") ||
    lower.includes("redis") ||
    lower.includes("mysql")
  ) {
    return { category: "cloud", categoryName: "云原生与基础设施" };
  }
  if (lower.includes("android") || lower.includes("linux") || lower.includes("ubuntu") || lower.includes("ios") || lower.includes("macos") || lower.includes("windows")) {
    return { category: "os", categoryName: "操作系统与生态" };
  }
  if (
    lower.includes("bilibili") ||
    lower.includes("taobao") ||
    lower.includes("alipay") ||
    lower.includes("jd") ||
    lower.includes("google") ||
    lower.includes("baidu") ||
    lower.includes("v2ex") ||
    lower.includes("wikipedia") ||
    lower.includes("youtube") ||
    lower.includes("zlibrary") ||
    lower.includes("wechat") ||
    lower.includes("zhihu")
  ) {
    return { category: "platform", categoryName: "主流互联网平台" };
  }
  return { category: "tool", categoryName: "数字化工具与服务" };
}

// 自动从 SVG 提取主色调
function extractBrandColor(svgContent: string): string {
  const hexMatches = svgContent.match(/#(?:[0-9a-fA-F]{3}){1,2}\b/g) || [];
  const filtered = hexMatches.filter(h => {
    const norm = h.toLowerCase();
    return norm !== "#fff" && norm !== "#ffffff" && norm !== "#000" && norm !== "#000000" && norm !== "#111" && norm !== "#222" && norm !== "#333";
  });
  if (filtered.length > 0) {
    return filtered[0];
  }
  return "#3b82f6"; // 默认品牌 Accent 蓝
}

function generateDescription(id: string, name: string, enName: string): string {
  return `${name}（${enName}）矢量标志及品牌图形资产，采用标准 SVG 矢量格式封装，支持自由缩放无失真展示，适配高分辨率界面设计、文档排版与技术研究参考`;
}

async function main() {
  const readme = fs.readFileSync(README_PATH, "utf-8");
  const lines = readme.split("\n");

  const items: LogoItem[] = [];
  let currentHeader: { key: string; name: string } | null = null;
  let currentSvgs: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith("### ")) {
      if (currentHeader && currentSvgs.length > 0) {
        processEntry(currentHeader, currentSvgs, items);
      }
      // 解析格式形如: "### alipay · 支付宝" 或 "### android · Android"
      const content = line.substring(4).trim();
      const parts = content.split("·").map(s => s.trim());
      const key = parts[0] || "";
      const name = parts[1] || parts[0];
      currentHeader = { key, name };
      currentSvgs = [];
    } else if (currentHeader && line.includes("website-logos/")) {
      const match = line.match(/website-logos\/([^)]+\.svg)/);
      if (match && match[1]) {
        if (!currentSvgs.includes(match[1])) {
          currentSvgs.push(match[1]);
        }
      }
    }
  }

  if (currentHeader && currentSvgs.length > 0) {
    processEntry(currentHeader, currentSvgs, items);
  }

  // 整理并去重/排序
  items.sort((a, b) => a.id.localeCompare(b.id));

  console.log(`已成功解析并提取 ${items.length} 个 Logo 资产`);

  // 写入 TypeScript 文件
  const tsContent = `// 纯静态生成的 Logo 数据集合与元数据字典
// 包含完整品牌信息、中文名、英文名、分类、主色调、内嵌 SVG 及相关标签
export interface LogoItem {
  id: string;
  name: string;
  enName: string;
  slug: string;
  svgFile: string;
  darkSvgFile?: string;
  category: "ai" | "dev" | "cloud" | "platform" | "os" | "tool";
  categoryName: string;
  brandColor: string;
  description: string;
  tags: string[];
  svgContent: string;
  darkSvgContent?: string;
}

export const LOGOS: LogoItem[] = ${JSON.stringify(items, null, 2)};

export const CATEGORIES = [
  { key: "all", name: "全部收录", count: ${items.length} },
  { key: "ai", name: "大模型与AI", count: ${items.filter(i => i.category === "ai").length} },
  { key: "dev", name: "编程与开发", count: ${items.filter(i => i.category === "dev").length} },
  { key: "cloud", name: "云计算与组件", count: ${items.filter(i => i.category === "cloud").length} },
  { key: "platform", name: "互联网平台", count: ${items.filter(i => i.category === "platform").length} },
  { key: "os", name: "操作系统", count: ${items.filter(i => i.category === "os").length} },
  { key: "tool", name: "效率与工具", count: ${items.filter(i => i.category === "tool").length} },
] as const;

export function getLogoBySlug(slug: string): LogoItem | undefined {
  return LOGOS.find(logo => logo.slug === slug || logo.id === slug);
}

export function getRelatedLogos(slug: string, limit = 6): LogoItem[] {
  const current = getLogoBySlug(slug);
  if (!current) return LOGOS.slice(0, limit);
  return LOGOS.filter(l => l.slug !== slug && l.category === current.category).slice(0, limit);
}
`;

  fs.writeFileSync(OUTPUT_DATA_PATH, tsContent, "utf-8");
  console.log(`数据文件已成功生成至: ${OUTPUT_DATA_PATH}`);
}

function processEntry(
  header: { key: string; name: string },
  svgs: string[],
  items: LogoItem[]
) {
  // 过滤出主 svg 和 dark svg
  const primarySvgFile = svgs[0];
  const darkSvgFile = svgs.find(s => s.includes("on_dark") || s.includes("dark"));

  const primarySvgPath = path.join(LOGOS_DIR, primarySvgFile);
  if (!fs.existsSync(primarySvgPath)) return;

  const rawSvg = fs.readFileSync(primarySvgPath, "utf-8");
  // 清洗 SVG 源码，移除 XML 声明并保留标准 svg 根标签
  const cleanSvg = rawSvg.replace(/<\?xml[^>]*\?>/gi, "").trim();

  let darkCleanSvg: string | undefined = undefined;
  if (darkSvgFile) {
    const darkPath = path.join(LOGOS_DIR, darkSvgFile);
    if (fs.existsSync(darkPath)) {
      darkCleanSvg = fs.readFileSync(darkPath, "utf-8").replace(/<\?xml[^>]*\?>/gi, "").trim();
      fs.copyFileSync(darkPath, path.join(PUBLIC_LOGOS_DIR, darkSvgFile));
    }
  }

  // 拷贝到 public/logos
  fs.copyFileSync(primarySvgPath, path.join(PUBLIC_LOGOS_DIR, primarySvgFile));

  const { category, categoryName } = determineCategory(header.key, header.name);
  const brandColor = extractBrandColor(cleanSvg);

  const isEnName = /^[A-Za-z0-9\s+._#-]+$/.test(header.name);
  const enName = isEnName ? header.name : (header.key.charAt(0).toUpperCase() + header.key.slice(1));
  const cnName = header.name;

  const tags = [
    cnName,
    enName,
    "矢量Logo",
    "SVG下载",
    "高清图标",
    categoryName,
    header.key
  ];

  items.push({
    id: header.key,
    slug: header.key.toLowerCase().replace(/[^a-z0-9_-]/g, "-"),
    name: cnName,
    enName: enName,
    svgFile: primarySvgFile,
    darkSvgFile: darkSvgFile,
    category,
    categoryName,
    brandColor,
    description: generateDescription(header.key, cnName, enName),
    tags,
    svgContent: cleanSvg,
    darkSvgContent: darkCleanSvg,
  });
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

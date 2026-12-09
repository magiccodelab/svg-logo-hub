// 多来源 Logo 导入器：合并本地标志与 GitHub 上游开源矢量仓库（SVGLOGO / svgl / thesvg / lobe-icons /
// china-university-icon / chinese_museum_logo / bank-logos / payment-logos / vehiclespecs /
// car-logos-SVG / gilbarbara-logos / logoforge / devicon / developer-icons / dashboard-icons /
// web3icons / browser-logos），复制矢量资产到 public/logos/library，统一去重并映射分类，
// 生成轻量清单 src/data/library.generated.json。
// 运行：bun import:library（可用对应环境变量覆盖各仓库路径）
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { getCategoryName } from '../src/data/categories';
import { analyzeSvgColors } from '../src/server/colors';
import { buildPinyinFields } from '../src/server/pinyin';
import { LOGOS, type LogoItem } from '../src/data/logos';

const ROOT = process.cwd();
const SOURCE_PUBLIC_LOGOS_DIR = resolve(ROOT, 'public/logos');
const PUBLIC_LOGOS_DIR = process.env.PUBLIC_LOGOS_DIR
  ? resolve(process.env.PUBLIC_LOGOS_DIR)
  : SOURCE_PUBLIC_LOGOS_DIR;
const IMPORT_DIR = join(PUBLIC_LOGOS_DIR, 'library');
const MANIFEST_PATH = process.env.MANIFEST_PATH
  ? resolve(process.env.MANIFEST_PATH)
  : resolve(ROOT, 'src/data/library.generated.json');
const REPORT_PATH = process.env.REPORT_PATH
  ? resolve(process.env.REPORT_PATH)
  : resolve(ROOT, 'scripts/.cache/import-report.json');

function resolveSourceDir(envKey: string, candidates: string[]): string {
  const fromEnv = process.env[envKey];
  if (fromEnv) return resolve(fromEnv);
  for (const c of candidates) {
    const full = resolve(ROOT, c);
    if (existsSync(full)) return full;
  }
  return resolve(ROOT, candidates[0]);
}

const SVGLOGO_SRC = resolveSourceDir('SVGLOGO_SRC', ['vendor/SVGLOGO', '/tmp/gh-repos/SVGLOGO']);
const SVGL_SRC = resolveSourceDir('SVGL_SRC', ['vendor/svgl', '/tmp/gh-repos/svgl']);
const THESVG_SRC = resolveSourceDir('THESVG_SRC', ['vendor/thesvg', '/tmp/gh-repos/thesvg']);
const LOBE_SRC = resolveSourceDir('LOBE_SRC', ['vendor/lobe-icons', '/tmp/gh-repos/lobe-icons']);
const CHINA_UNI_SRC = resolveSourceDir('CHINA_UNI_SRC', [
  'vendor/china-university-icon',
  '/tmp/gh-repos/china-university-icon',
]);
const MUSEUM_SRC = resolveSourceDir('MUSEUM_SRC', [
  'vendor/chinese_museum_logo',
  '/tmp/gh-repos/chinese_museum_logo',
]);
const BANK_LOGOS_SRC = resolveSourceDir('BANK_LOGOS_SRC', [
  'vendor/bank-logos',
  '/tmp/gh-repos/bank-logos',
]);
const PAYMENT_LOGOS_SRC = resolveSourceDir('PAYMENT_LOGOS_SRC', [
  'vendor/payment-logos',
  '/tmp/gh-repos/payment-logos',
]);
const VEHICLESPECS_SRC = resolveSourceDir('VEHICLESPECS_SRC', [
  'vendor/brand-logos',
  '/tmp/gh-repos/brand-logos',
]);
const CAR_LOGOS_SRC = resolveSourceDir('CAR_LOGOS_SRC', [
  'vendor/car-logos-SVG',
  '/tmp/gh-repos/car-logos-SVG',
]);
const GILBARBARA_SRC = resolveSourceDir('GILBARBARA_SRC', [
  'vendor/logos',
  '/tmp/gh-repos/logos',
]);
const LOGOFORGE_SRC = resolveSourceDir('LOGOFORGE_SRC', [
  'vendor/logoforge',
  '/tmp/gh-repos/logoforge',
]);
const DEVICON_SRC = resolveSourceDir('DEVICON_SRC', ['vendor/devicon', '/tmp/gh-repos/devicon']);
const DEV_ICONS_SRC = resolveSourceDir('DEV_ICONS_SRC', [
  'vendor/developer-icons',
  '/tmp/gh-repos/developer-icons',
]);
const DASHBOARD_ICONS_SRC = resolveSourceDir('DASHBOARD_ICONS_SRC', [
  'vendor/dashboard-icons',
  '/tmp/gh-repos/dashboard-icons',
]);
const WEB3ICONS_SRC = resolveSourceDir('WEB3ICONS_SRC', [
  'vendor/web3icons',
  '/tmp/gh-repos/web3icons',
]);
const BROWSER_LOGOS_SRC = resolveSourceDir('BROWSER_LOGOS_SRC', [
  'vendor/browser-logos',
  '/tmp/gh-repos/browser-logos',
]);
const FLAG_ICONS_SRC = resolveSourceDir('FLAG_ICONS_SRC', [
  'vendor/flag-icons',
  '/tmp/gh-repos/flag-icons',
]);
const SOARING_SYMBOLS_SRC = resolveSourceDir('SOARING_SYMBOLS_SRC', [
  'vendor/soaring-symbols',
  '/tmp/gh-repos/soaring-symbols',
]);
const SELFHST_ICONS_SRC = resolveSourceDir('SELFHST_ICONS_SRC', [
  'vendor/selfhst-icons',
  '/tmp/gh-repos/selfhst-icons',
]);
const VECTORLOGOZONE_SRC = resolveSourceDir('VECTORLOGOZONE_SRC', [
  'vendor/vectorlogozone',
  '/tmp/gh-repos/vectorlogozone',
]);
const CNCF_LANDSCAPE_SRC = resolveSourceDir('CNCF_LANDSCAPE_SRC', [
  'vendor/cncf-landscape',
  '/tmp/gh-repos/cncf-landscape',
]);
const CRYPTOCURRENCY_ICONS_SRC = resolveSourceDir('CRYPTOCURRENCY_ICONS_SRC', [
  'vendor/cryptocurrency-icons',
  '/tmp/gh-repos/cryptocurrency-icons',
]);
const PAYMENT_CARD_ICONS_SRC = resolveSourceDir('PAYMENT_CARD_ICONS_SRC', [
  'vendor/svg-credit-card-payment-icons',
  '/tmp/gh-repos/svg-credit-card-payment-icons',
]);
const NIGERIALOGOS_SRC = resolveSourceDir('NIGERIALOGOS_SRC', [
  'vendor/nigerialogos',
  '/tmp/gh-repos/nigerialogos',
]);
const IDN_FINLOGOS_SRC = resolveSourceDir('IDN_FINLOGOS_SRC', [
  'vendor/idn-finlogos',
  '/tmp/gh-repos/idn-finlogos',
]);
const TURKISH_BANKS_SRC = resolveSourceDir('TURKISH_BANKS_SRC', [
  'vendor/turkish-bank-logos-svg',
  '/tmp/gh-repos/turkish-bank-logos-svg',
]);
const SUPERTINYICONS_SRC = resolveSourceDir('SUPERTINYICONS_SRC', [
  'vendor/SuperTinyIcons',
  '/tmp/gh-repos/SuperTinyIcons',
]);
const SIMPLE_ICONS_SRC = resolveSourceDir('SIMPLE_ICONS_SRC', [
  'vendor/simple-icons',
  '/tmp/gh-repos/simple-icons',
]);

const DEFAULT_CATEGORY = 'other';

export type LogoSource =
  | 'local'
  | 'svglogo'
  | 'svgl'
  | 'thesvg'
  | 'lobe-icons'
  | 'china-uni'
  | 'museum'
  | 'bank-logos'
  | 'payment-logos'
  | 'vehiclespecs'
  | 'car-logos'
  | 'gilbarbara'
  | 'logoforge'
  | 'devicon'
  | 'developer-icons'
  | 'dashboard-icons'
  | 'web3icons'
  | 'browser-logos'
  | 'flag-icons'
  | 'soaring-symbols'
  | 'selfhst-icons'
  | 'vectorlogozone'
  | 'cncf-landscape'
  | 'cryptocurrency-icons'
  | 'payment-card-icons'
  | 'nigerialogos'
  | 'idn-finlogos'
  | 'turkish-bank-logos'
  | 'supertinyicons'
  | 'simple-icons';

export interface LibraryEntry {
  id: string;
  slug: string;
  name: string;
  enName: string;
  aliases?: string[];
  category: string;
  file: string;
  darkFile?: string;
  wordmarkFile?: string;
  sourceUrl?: string;
  brandColor: string;
  palette: string[];
  description: string;
  tags: string[];
  source: LogoSource;
}

interface AssetRef {
  src: string;
  dest: string;
  fillHex?: string;
}

interface RawEntry {
  source: LogoSource;
  title: string;
  slugHint: string;
  enName: string;
  aliases?: string[];
  category: string;
  file: AssetRef;
  dark?: AssetRef;
  wordmark?: AssetRef;
  sourceUrl?: string;
  brandColor?: string;
  collection?: string;
  extraTags?: string[];
  extraKeys?: string[];
  alreadyLocal?: boolean;
}

// 现有本地标志到 SVGLOGO 分类的映射（按去重后的基础 slug）
const LEGACY_CATEGORY_MAP: Record<string, string> = {
  alipay: 'pay',
  bilibili: 'social',
  github: 'social',
  gitlab: 'social',
  gitee: 'social',
  v2ex: 'social',
  youtube: 'social',
  pinterst: 'social',
  stackoverflow: 'social',
  linuxdo: 'social',
  deepseek: 'aigc',
  chatglm: 'aigc',
  coze: 'aigc',
  copaw: 'aigc',
  gemini: 'aigc',
  kimiai: 'aigc',
  opencompass: 'aigc',
  qiuwenbaike: 'aigc',
  taobao: 'consumerBrands',
  jd: 'consumerBrands',
  google: 'company',
  wikipedia: 'company',
  zlibrary: 'company',
};

function mapUpstreamCategory(cats: string[] | string | undefined, fallback = 'tools'): string {
  const list = Array.isArray(cats) ? cats : cats ? [cats] : [];
  const lower = list.map((c) => String(c).toLowerCase().trim());

  if (
    lower.some(
      (c) =>
        c === 'ai' ||
        c.includes('ai') ||
        c.includes('llm') ||
        c.includes('artificial intelligence') ||
        c.includes('machine learning'),
    )
  ) {
    return 'aigc';
  }
  if (lower.some((c) => c === 'automotive' || c === 'caravaning' || c === 'automobiles')) {
    return 'automotive';
  }
  if (lower.some((c) => c === 'aviation' || c === 'airlines' || c === 'airline')) {
    return 'airline';
  }
  if (lower.some((c) => c === 'jewelry')) return 'goldJewelry';
  if (
    lower.some(
      (c) =>
        c === 'education' ||
        c === 'learning' ||
        c === 'edtech' ||
        c === 'academic' ||
        c === 'university',
    )
  ) {
    return 'school';
  }
  if (
    lower.some(
      (c) =>
        c === 'payment' ||
        c === 'payments' ||
        c === 'payment-gateway' ||
        c === 'card-payment' ||
        c === 'qr-payment' ||
        c === 'direct-debit' ||
        c === 'prepaid-card' ||
        c === 'e-wallet' ||
        c === 'remittance' ||
        c === 'switching' ||
        c === 'financing' ||
        c === 'regulatory' ||
        c === 'finance' ||
        c === 'financial services' ||
        c === 'financial data' ||
        c === 'finance-&-banking' ||
        c === 'banking' ||
        c === 'banks' ||
        c === 'bank-logo' ||
        c === 'bank-app' ||
        c === 'merchant bank' ||
        c === 'lending' ||
        c === 'fintech' ||
        c === 'crypto' ||
        c === 'cryptocurrency' ||
        c === 'web3' ||
        c === 'dex' ||
        c === 'exchange' ||
        c === 'investment' ||
        c === 'insurance' ||
        c === 'ledger',
    )
  ) {
    return 'pay';
  }
  if (
    lower.some(
      (c) =>
        c === 'social' ||
        c === 'social media' ||
        c === 'social-media' ||
        c === 'social_network' ||
        c === 'communication' ||
        c === 'communications' ||
        c === 'messaging' ||
        c === 'community' ||
        c === 'livestreaming' ||
        c === 'media' ||
        c === 'newspaper' ||
        c === 'blog' ||
        c === 'radio' ||
        c === 'broadcasting' ||
        c === 'podcasts' ||
        c === 'news',
    )
  ) {
    return 'social';
  }
  if (
    lower.some(
      (c) =>
        c === 'e-commerce' ||
        c === 'ecommerce' ||
        c === 'e-commerce-platforms' ||
        c === 'marketplace' ||
        c === 'shopping' ||
        c === 'supermarket' ||
        c === 'groceries' ||
        c === 'fmcg' ||
        c === 'food' ||
        c === 'online food delivery' ||
        c === 'restaurant' ||
        c === 'fashion' ||
        c === 'hospitality' ||
        c === 'retail' ||
        c === 'commerce' ||
        c === 'entertainment' ||
        c === 'streaming' ||
        c === 'sports' ||
        c === 'game' ||
        c === 'gaming' ||
        c === 'video games' ||
        c === 'pharmacy',
    )
  ) {
    return 'consumerBrands';
  }
  if (
    lower.some(
      (c) =>
        c === 'business' ||
        c === 'agency' ||
        c === 'non-profit' ||
        c === 'nonprofit' ||
        c === 'ngo' ||
        c === 'foundation' ||
        c === 'charity' ||
        c === 'government' ||
        c === 'government agency' ||
        c === 'standards_body' ||
        c === 'energy' ||
        c === 'oil & gas' ||
        c === 'petroleum and gas' ||
        c === 'power distribution' ||
        c === 'utilities' ||
        c === 'construction' ||
        c === 'logistics' ||
        c === 'logistic' ||
        c === 'shipping' ||
        c === 'transportation' ||
        c === 'telecommunications' ||
        c === 'telecommunication' ||
        c === 'mobile-telco' ||
        c === 'cellular carriers' ||
        c === 'isp' ||
        c === 'ict' ||
        c === 'conglomerate' ||
        c === 'real estate' ||
        c === 'proptech' ||
        c === 'coworking' ||
        c === 'agritech' ||
        c === 'health' ||
        c === 'companies' ||
        c === 'african-brands',
    )
  ) {
    return 'company';
  }
  return fallback;
}

const MULTI_PROJECT_HOSTS = new Set([
  'github.com',
  'gitlab.com',
  'bitbucket.org',
  'sr.ht',
  'codeberg.org',
  'wikipedia.org',
  'wikimedia.org',
  'npmjs.com',
  'pypi.org',
  'crates.io',
  'apache.org',
  'eclipse.org',
  'linuxfoundation.org',
  'cncf.io',
  'w3.org',
  'google.com',
  'microsoft.com',
  'apple.com',
  'amazon.com',
  'aws.amazon.com',
  'cloud.google.com',
  'azure.microsoft.com',
  'meta.com',
  'facebook.com',
  'ibm.com',
  'oracle.com',
  'redhat.com',
  'vmware.com',
  'cisco.com',
  'tencent.com',
  'qq.com',
  'aliyun.com',
  'alibaba.com',
  'baidu.com',
  'bytedance.com',
  '163.com',
  'huawei.com',
  'xiaomi.com',
]);

function extractUrlKey(rawUrl: string | undefined): string {
  if (!rawUrl) return '';
  try {
    const u = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (!host || MULTI_PROJECT_HOSTS.has(host)) return '';
    for (const mh of MULTI_PROJECT_HOSTS) {
      if (host.endsWith(`.${mh}`)) return '';
    }
    const cleanPath = u.pathname.replace(/\/+$/, '');
    if (
      !cleanPath ||
      /^\/(en|cn|zh|zh-cn|zh-tw|hk|jp|ja|us|uk|de|fr|welcome\.html|index\.html)(\/.*)?$/i.test(
        cleanPath,
      )
    ) {
      return `url:${host}`;
    }
    return `url:${host}${cleanPath.toLowerCase()}`;
  } catch {
    return '';
  }
}

function stripParenthetical(value: string): string {
  return String(value ?? '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s*（[^）]*）\s*/g, ' ')
    .trim();
}

function stripDomainSuffix(value: string): string {
  return String(value ?? '').replace(
    /[-_.]?(com|org|net|io|ai|dev|app|co|sh|cloud|tech|hq|live|me|gg|tv|fm|xyz)$/i,
    '',
  );
}

function normalize(value: string): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[\s\-_.·•・()（）【】\[\]|/\\]+/g, '')
    .replace(/logo$/, '');
}

function toSlug(value: string): string {
  const slug = String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'logo';
}

function toTitleCase(slug: string): string {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function asciiFileName(name: string): string {
  const dot = name.lastIndexOf('.');
  const base = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : '';
  const safeBase = base.replace(/[^A-Za-z0-9_-]+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '');
  return `${safeBase || 'logo'}${ext}`;
}

function ensureDirFor(filePath: string): void {
  mkdirSync(dirname(filePath), { recursive: true });
}

function requireDir(path: string, source: string): void {
  if (!existsSync(path)) {
    throw new Error(`未找到 ${source} 仓库目录：${path}。可用对应环境变量覆盖路径。`);
  }
}

// ---------- 1. 本地标志 ----------

function buildLocalEntries(): RawEntry[] {
  const entries: RawEntry[] = [];
  for (const logo of LOGOS as LogoItem[]) {
    if (/_on_dark$/.test(logo.id) || /_dark$/.test(logo.id)) continue;
    const darkSibling = (LOGOS as LogoItem[]).find(
      (l) => l.id === `${logo.id}_on_dark` || l.id === `${logo.id}_dark`,
    );
    entries.push({
      source: 'local',
      title: logo.name,
      slugHint: logo.slug,
      enName: logo.enName,
      category: LEGACY_CATEGORY_MAP[logo.slug] ?? 'tools',
      file: { src: join(SOURCE_PUBLIC_LOGOS_DIR, logo.svgFile), dest: logo.svgFile },
      dark: logo.darkSvgFile
        ? { src: join(SOURCE_PUBLIC_LOGOS_DIR, logo.darkSvgFile), dest: logo.darkSvgFile }
        : darkSibling
          ? {
              src: join(SOURCE_PUBLIC_LOGOS_DIR, darkSibling.svgFile),
              dest: darkSibling.svgFile,
            }
          : undefined,
      brandColor: logo.brandColor,
      alreadyLocal: true,
    });
  }
  return entries;
}

// ---------- 2. SVGLOGO ----------

interface SvgLogoItem {
  title: string;
  category: string;
  route: string;
  wordmark?: string;
  url?: string;
}

async function buildSvglogoEntries(): Promise<RawEntry[]> {
  const svgsPath = join(SVGLOGO_SRC, 'src/data/svgs.ts');
  if (!existsSync(svgsPath)) {
    throw new Error(`未找到 ${svgsPath}，请确认 SVGLOGO 仓库完整。`);
  }
  const { svgs } = (await import(pathToFileURL(svgsPath).href)) as { svgs: SvgLogoItem[] };
  const entries: RawEntry[] = [];

  for (const item of svgs) {
    const match = item.route.match(/^\/library\/([^/]+)\/(.+\.svg)$/i);
    if (!match) continue;
    const [, folder, fileName] = match;
    const safeName = asciiFileName(fileName);
    const file = {
      src: join(SVGLOGO_SRC, 'static', 'library', folder, fileName),
      dest: join('library', 'svglogo', folder, safeName),
    };
    let wordmark: AssetRef | undefined;
    if (item.wordmark) {
      const wmName = asciiFileName(basename(item.wordmark));
      wordmark = {
        src: join(SVGLOGO_SRC, 'static', item.wordmark.replace(/^\//, '')),
        dest: join('library', 'svglogo', folder, wmName),
      };
    }
    entries.push({
      source: 'svglogo',
      title: item.title,
      slugHint: safeName.replace(/\.svg$/i, ''),
      enName: safeName.replace(/\.svg$/i, '').replace(/_wordmark$/, ''),
      category: folder,
      file,
      wordmark,
      sourceUrl: item.url,
    });
  }
  return entries;
}

// ---------- 3. svgl ----------

type RouteLike = string | { light?: string; dark?: string };

interface SvglItem {
  title: string;
  category?: string | string[];
  route: RouteLike;
  wordmark?: RouteLike;
  url?: string;
}

function resolveRoute(route: RouteLike): { main?: string; dark?: string } {
  if (typeof route === 'string') return { main: route };
  return { main: route?.light, dark: route?.dark };
}

async function buildSvglEntries(): Promise<RawEntry[]> {
  const svgsPath = join(SVGL_SRC, 'src/data/svgs.ts');
  if (!existsSync(svgsPath)) {
    throw new Error(`未找到 ${svgsPath}，请确认 svgl 仓库完整。`);
  }
  const { svgs } = (await import(pathToFileURL(svgsPath).href)) as { svgs: SvglItem[] };
  const entries: RawEntry[] = [];

  for (const item of svgs) {
    const main = resolveRoute(item.route);
    if (!main.main) continue;
    const fileName = asciiFileName(basename(main.main));
    const file: AssetRef = {
      src: join(SVGL_SRC, 'static', main.main.replace(/^\//, '')),
      dest: join('library', 'svgl', fileName),
    };
    const dark = main.dark
      ? {
          src: join(SVGL_SRC, 'static', main.dark.replace(/^\//, '')),
          dest: join('library', 'svgl', asciiFileName(basename(main.dark))),
        }
      : undefined;

    const rawWordmark = resolveRoute(item.wordmark as RouteLike);
    const wordmark = rawWordmark.main
      ? {
          src: join(SVGL_SRC, 'static', rawWordmark.main.replace(/^\//, '')),
          dest: join('library', 'svgl', asciiFileName(basename(rawWordmark.main))),
        }
      : undefined;

    const cats = Array.isArray(item.category)
      ? item.category
      : item.category
        ? [item.category]
        : [];

    entries.push({
      source: 'svgl',
      title: item.title,
      slugHint: fileName.replace(/\.svg$/i, ''),
      enName: fileName.replace(/\.svg$/i, '').replace(/_wordmark$/, ''),
      category: mapUpstreamCategory(cats, 'tools'),
      file,
      dark,
      wordmark,
      sourceUrl: item.url,
      extraTags: cats,
    });
  }
  return entries;
}

// ---------- 4. thesvg ----------

interface TheSvgItem {
  slug: string;
  title: string;
  aliases?: string[];
  hex?: string;
  categories?: string[];
  variants?: Record<string, string>;
  url?: string;
  collection?: string;
}

async function buildThesvgEntries(): Promise<RawEntry[]> {
  const iconsPath = join(THESVG_SRC, 'src/data/icons.json');
  if (!existsSync(iconsPath)) {
    throw new Error(`未找到 ${iconsPath}，请确认 thesvg 仓库完整。`);
  }
  const icons = JSON.parse(readFileSync(iconsPath, 'utf8')) as TheSvgItem[];
  const entries: RawEntry[] = [];

  for (const item of icons) {
    const variants = item.variants ?? {};
    const mainPath = variants.color ?? variants.default;
    if (!mainPath) continue;
    const mainName = basename(mainPath);
    const slug = toSlug(item.slug || item.title);
    const file: AssetRef = {
      src: join(THESVG_SRC, 'public', mainPath.replace(/^\//, '')),
      dest: join('library', 'thesvg', slug, mainName),
    };
    const dark = variants.dark
      ? {
          src: join(THESVG_SRC, 'public', variants.dark.replace(/^\//, '')),
          dest: join('library', 'thesvg', slug, basename(variants.dark)),
        }
      : undefined;
    const wordmark = variants.wordmark
      ? {
          src: join(THESVG_SRC, 'public', variants.wordmark.replace(/^\//, '')),
          dest: join('library', 'thesvg', slug, basename(variants.wordmark)),
        }
      : undefined;

    entries.push({
      source: 'thesvg',
      title: item.title,
      slugHint: slug,
      enName: slug,
      aliases: (item.aliases ?? []).filter(Boolean),
      category: mapUpstreamCategory(item.categories, 'tools'),
      file,
      dark,
      wordmark,
      sourceUrl: item.url || undefined,
      brandColor: item.hex ? `#${item.hex.replace(/^#/, '').toUpperCase()}` : undefined,
      collection: item.collection,
      extraTags: item.categories,
      extraKeys: (item.aliases ?? []).map((a) => normalize(a)),
    });
  }
  return entries;
}

// ---------- 5. lobehub/lobe-icons (AI / LLM 专项) ----------

interface LobeTocItem {
  id: string;
  title: string;
  fullTitle?: string;
  color?: string;
  desc?: string;
  group?: string;
}

async function buildLobeEntries(): Promise<RawEntry[]> {
  const tocPath = join(LOBE_SRC, 'src/toc.json');
  const iconsDir = join(LOBE_SRC, 'packages/static-svg/icons');
  if (!existsSync(tocPath) || !existsSync(iconsDir)) return [];

  const items = JSON.parse(readFileSync(tocPath, 'utf8')) as LobeTocItem[];
  const entries: RawEntry[] = [];

  for (const item of items) {
    const idLower = String(item.id).toLowerCase();
    const colorSrc = join(iconsDir, `${idLower}-color.svg`);
    const monoSrc = join(iconsDir, `${idLower}.svg`);
    const mainSrc = existsSync(colorSrc) ? colorSrc : existsSync(monoSrc) ? monoSrc : null;
    if (!mainSrc) continue;

    const textColorSrc = join(iconsDir, `${idLower}-text-color.svg`);
    const textSrc = join(iconsDir, `${idLower}-text.svg`);
    const brandColorSrc = join(iconsDir, `${idLower}-brand-color.svg`);
    const wmSrc = existsSync(brandColorSrc)
      ? brandColorSrc
      : existsSync(textColorSrc)
        ? textColorSrc
        : existsSync(textSrc)
          ? textSrc
          : undefined;

    const slug = toSlug(item.id);
    const hex =
      item.color && /^#[0-9a-fA-F]{6}$/.test(item.color) ? item.color.toUpperCase() : undefined;

    entries.push({
      source: 'lobe-icons',
      title: item.fullTitle || item.title || item.id,
      slugHint: slug,
      enName: item.title || item.id,
      aliases: [item.title, item.fullTitle].filter((v): v is string => Boolean(v)),
      category: 'aigc',
      file: {
        src: mainSrc,
        dest: join('library', 'lobe-icons', `${slug}.svg`),
      },
      wordmark: wmSrc
        ? {
            src: wmSrc,
            dest: join('library', 'lobe-icons', `${slug}_wordmark.svg`),
          }
        : undefined,
      sourceUrl: item.desc?.startsWith('http') ? item.desc : undefined,
      brandColor: hex,
      extraTags: ['AI', 'LLM', item.group ?? ''].filter(Boolean),
      extraKeys: [normalize(item.id), normalize(item.title), normalize(item.fullTitle ?? '')],
    });
  }
  return entries;
}

// ---------- 6. soulteary/china-university-icon (中国高校校徽) ----------

async function buildChinaUniEntries(): Promise<RawEntry[]> {
  const logoDir = join(CHINA_UNI_SRC, 'resource/logo');
  if (!existsSync(logoDir)) return [];

  const files = readdirSync(logoDir).filter((f) => f.endsWith('.svg'));
  const entries: RawEntry[] = [];

  for (const fileName of files) {
    const rawBase = fileName.replace(/\.svg$/i, '').trim();
    const parts = rawBase.split(/\s+/);
    const zhName = parts[0];
    const enAbbr = parts[1] || toSlug(zhName);
    const slug = toSlug(enAbbr);
    const safeName = `${slug}.svg`;

    entries.push({
      source: 'china-uni',
      title: zhName,
      slugHint: slug,
      enName: enAbbr.toUpperCase(),
      category: 'school',
      file: {
        src: join(logoDir, fileName),
        dest: join('library', 'china-uni', safeName),
      },
      extraTags: ['中国高校', '大学校徽', enAbbr.toUpperCase()],
      extraKeys: [normalize(zhName), normalize(enAbbr)],
    });
  }
  return entries;
}

// ---------- 7. 85Ryan/chinese_museum_logo (中国国家一级博物馆) ----------

async function buildMuseumEntries(): Promise<RawEntry[]> {
  if (!existsSync(MUSEUM_SRC)) return [];
  const provinces = ['北京市', '天津市', '河北省'];
  const entries: RawEntry[] = [];

  for (const prov of provinces) {
    const dir = join(MUSEUM_SRC, prov);
    if (!existsSync(dir)) continue;
    const files = readdirSync(dir).filter((f) => f.endsWith('.svg'));
    for (const fileName of files) {
      const zhName = fileName.replace(/\.svg$/i, '').replace(/^\d+_/, '').trim();
      const py = buildPinyinFields(zhName, []).pinyin.split(/\s+/)[0] || 'museum';
      const slug = toSlug(`museum-${py}`);
      entries.push({
        source: 'museum',
        title: zhName,
        slugHint: slug,
        enName: toTitleCase(py),
        category: 'company',
        file: {
          src: join(dir, fileName),
          dest: join('library', 'museum', `${slug}.svg`),
        },
        extraTags: ['博物馆', '文化机构', prov],
        extraKeys: [normalize(zhName)],
      });
    }
  }
  return entries;
}

// ---------- 8. icongo/bank-logos (国内外商业银行与金融机构) ----------

async function buildBankLogosEntries(): Promise<RawEntry[]> {
  const readmePath = join(BANK_LOGOS_SRC, 'README.md');
  const logosDir = join(BANK_LOGOS_SRC, 'logos');
  const otherDir = join(BANK_LOGOS_SRC, 'other');
  if (!existsSync(readmePath) || !existsSync(logosDir)) return [];

  const entries: RawEntry[] = [];
  const readme = readFileSync(readmePath, 'utf8');
  const matches = [
    ...readme.matchAll(/<a href="([^"]*)">\s*<img src="\.\/logos\/([^"]+)\.svg"[^>]*alt="([^"]+)"/g),
  ];

  for (const [, url, fileStem, zhName] of matches) {
    const slugBase = fileStem.replace(/-rect$/, '');
    const iconPath = join(logosDir, `${slugBase}-rect.svg`);
    const fullPath = join(logosDir, `${slugBase}.svg`);
    const mainSrc = existsSync(iconPath) ? iconPath : existsSync(fullPath) ? fullPath : null;
    if (!mainSrc) continue;

    const wmSrc = existsSync(iconPath) && existsSync(fullPath) ? fullPath : undefined;
    const slug = toSlug(slugBase);

    entries.push({
      source: 'bank-logos',
      title: zhName.trim(),
      slugHint: slug,
      enName: slugBase.toUpperCase(),
      category: 'pay',
      file: {
        src: mainSrc,
        dest: join('library', 'bank-logos', `${slug}.svg`),
      },
      wordmark: wmSrc
        ? {
            src: wmSrc,
            dest: join('library', 'bank-logos', `${slug}_wordmark.svg`),
          }
        : undefined,
      sourceUrl: url?.startsWith('http') ? url : undefined,
      extraTags: ['银行', '金融机构'],
      extraKeys: [normalize(zhName), normalize(slugBase)],
    });
  }

  if (existsSync(otherDir)) {
    const otherFiles = readdirSync(otherDir).filter(
      (f) => f.endsWith('.svg') && !f.endsWith('logo.svg') && !f.endsWith('logo_.svg'),
    );
    for (const fileName of otherFiles) {
      const stem = fileName.replace(/\.svg$/i, '');
      const zhName = stem.replace(/^!/, '').trim();
      const py = buildPinyinFields(zhName, []).pinyin.split(/\s+/)[0] || 'bank';
      const slug = toSlug(`bank-${py}`);
      const iconCandidate = join(otherDir, `${stem}logo.svg`);
      const fullCandidate = join(otherDir, fileName);
      const mainSrc = existsSync(iconCandidate) ? iconCandidate : fullCandidate;
      const wmSrc = existsSync(iconCandidate) ? fullCandidate : undefined;

      entries.push({
        source: 'bank-logos',
        title: zhName,
        slugHint: slug,
        enName: toTitleCase(py),
        category: 'pay',
        file: {
          src: mainSrc,
          dest: join('library', 'bank-logos', `${slug}.svg`),
        },
        wordmark: wmSrc
          ? {
              src: wmSrc,
              dest: join('library', 'bank-logos', `${slug}_wordmark.svg`),
            }
          : undefined,
        extraTags: ['银行', '金融机构'],
        extraKeys: [normalize(zhName)],
      });
    }
  }

  return entries;
}

// ---------- 9. datatrans/payment-logos (国际支付方式与卡组织) ----------

async function buildPaymentLogosEntries(): Promise<RawEntry[]> {
  const assetsDir = join(PAYMENT_LOGOS_SRC, 'assets');
  if (!existsSync(assetsDir)) return [];

  const subDirs = ['apm', 'cards', 'wallets'];
  const entries: RawEntry[] = [];

  for (const sub of subDirs) {
    const dir = join(assetsDir, sub);
    if (!existsSync(dir)) continue;
    const files = readdirSync(dir).filter((f) => f.endsWith('.svg'));
    for (const fileName of files) {
      const slug = toSlug(fileName.replace(/\.svg$/i, ''));
      const title = toTitleCase(slug);
      entries.push({
        source: 'payment-logos',
        title,
        slugHint: slug,
        enName: title,
        category: 'pay',
        file: {
          src: join(dir, fileName),
          dest: join('library', 'payment-logos', sub, `${slug}.svg`),
        },
        extraTags: ['支付渠道', sub],
        extraKeys: [normalize(slug)],
      });
    }
  }
  return entries;
}

// ---------- 10. vehiclespecs/brand-logos & diegojasso/car-logos-SVG (汽车品牌) ----------

async function buildAutomotiveEntries(): Promise<RawEntry[]> {
  const entries: RawEntry[] = [];

  const brandsJson = join(VEHICLESPECS_SRC, 'brands.json');
  if (existsSync(brandsJson)) {
    const map = JSON.parse(readFileSync(brandsJson, 'utf8')) as Record<string, string>;
    for (const [brand, file] of Object.entries(map)) {
      if (!file.endsWith('.svg')) continue;
      const srcPath = join(VEHICLESPECS_SRC, file);
      if (!existsSync(srcPath)) continue;
      const slug = toSlug(brand);
      entries.push({
        source: 'vehiclespecs',
        title: brand,
        slugHint: slug,
        enName: brand,
        category: 'automotive',
        file: {
          src: srcPath,
          dest: join('library', 'vehiclespecs', `${slug}.svg`),
        },
        extraTags: ['汽车品牌', 'Automotive'],
        extraKeys: [normalize(brand), normalize(slug)],
      });
    }
  }

  const carDataJson = join(CAR_LOGOS_SRC, 'data.json');
  if (existsSync(carDataJson)) {
    const list = JSON.parse(readFileSync(carDataJson, 'utf8')) as Array<{
      name: string;
      slug: string;
      country?: string;
      parent_company?: string;
      image?: { svg?: string };
    }>;
    for (const item of list) {
      const rel = item.image?.svg?.replace(/^\.\//, '');
      if (!rel) continue;
      const srcPath = join(CAR_LOGOS_SRC, rel);
      if (!existsSync(srcPath)) continue;
      const slug = toSlug(item.slug || item.name);
      entries.push({
        source: 'car-logos',
        title: item.name,
        slugHint: slug,
        enName: item.name,
        category: 'automotive',
        file: {
          src: srcPath,
          dest: join('library', 'car-logos', `${slug}.svg`),
        },
        extraTags: ['汽车品牌', item.country ?? '', item.parent_company ?? ''].filter(Boolean),
        extraKeys: [normalize(item.name), normalize(slug)],
      });
    }
  }

  return entries;
}

// ---------- 11. gilbarbara/logos ----------

interface GilbarbaraItem {
  name: string;
  shortname: string;
  url?: string;
  files: string[];
}

async function buildGilbarbaraEntries(): Promise<RawEntry[]> {
  const jsonPath = join(GILBARBARA_SRC, 'logos.json');
  const logosDir = join(GILBARBARA_SRC, 'logos');
  if (!existsSync(jsonPath) || !existsSync(logosDir)) return [];

  const list = JSON.parse(readFileSync(jsonPath, 'utf8')) as GilbarbaraItem[];
  const entries: RawEntry[] = [];

  for (const item of list) {
    const files = (item.files ?? []).filter((f) => existsSync(join(logosDir, f)));
    if (files.length === 0) continue;
    const iconFile = files.find((f) => f.endsWith('-icon.svg')) ?? files[0];
    const wmFile = files.find((f) => f !== iconFile && !f.endsWith('-icon.svg'));
    const slug = toSlug(item.shortname || item.name);

    entries.push({
      source: 'gilbarbara',
      title: item.name,
      slugHint: slug,
      enName: item.shortname || slug,
      category: 'tools',
      file: {
        src: join(logosDir, iconFile),
        dest: join('library', 'gilbarbara', asciiFileName(iconFile)),
      },
      wordmark: wmFile
        ? {
            src: join(logosDir, wmFile),
            dest: join('library', 'gilbarbara', asciiFileName(wmFile)),
          }
        : undefined,
      sourceUrl: item.url,
      extraKeys: [normalize(item.name), normalize(item.shortname)],
    });
  }
  return entries;
}

// ---------- 12. terravidhal/logoforge ----------

interface LogoforgeItem {
  slug: string;
  name: string;
  aliases?: string[];
  categories?: string[];
  hex?: string;
  url?: string | null;
  guidelines?: string | null;
}

async function buildLogoforgeEntries(): Promise<RawEntry[]> {
  const jsonPath = join(LOGOFORGE_SRC, 'data/logos.json');
  const logosDir = join(LOGOFORGE_SRC, 'logos');
  if (!existsSync(jsonPath) || !existsSync(logosDir)) return [];

  const parsed = JSON.parse(readFileSync(jsonPath, 'utf8'));
  const list = (Array.isArray(parsed) ? parsed : parsed.logos ?? Object.values(parsed)) as LogoforgeItem[];
  const entries: RawEntry[] = [];

  for (const item of list) {
    const dir = join(logosDir, item.slug);
    const iconSrc = join(dir, 'icon.svg');
    const wmSrc = join(dir, 'wordmark.svg');
    const monoSrc = join(dir, 'icon-mono.svg');
    const mainSrc = existsSync(iconSrc)
      ? iconSrc
      : existsSync(wmSrc)
        ? wmSrc
        : existsSync(monoSrc)
          ? monoSrc
          : null;
    if (!mainSrc) continue;

    const slug = toSlug(item.slug || item.name);
    entries.push({
      source: 'logoforge',
      title: item.name,
      slugHint: slug,
      enName: slug,
      aliases: (item.aliases ?? []).filter(Boolean),
      category: mapUpstreamCategory(item.categories, 'tools'),
      file: {
        src: mainSrc,
        dest: join('library', 'logoforge', slug, basename(mainSrc)),
      },
      wordmark:
        mainSrc !== wmSrc && existsSync(wmSrc)
          ? {
              src: wmSrc,
              dest: join('library', 'logoforge', slug, 'wordmark.svg'),
            }
          : undefined,
      sourceUrl: item.url || item.guidelines || undefined,
      brandColor: item.hex ? `#${item.hex.replace(/^#/, '').toUpperCase()}` : undefined,
      extraTags: item.categories,
      extraKeys: [
        normalize(item.name),
        normalize(item.slug),
        ...(item.aliases ?? []).map((a) => normalize(a)),
      ],
    });
  }
  return entries;
}

// ---------- 13. devicons/devicon & xandemon/developer-icons ----------

interface DeviconItem {
  name: string;
  altnames?: string[];
  tags?: string[];
  color?: string;
}

async function buildDeviconEntries(): Promise<RawEntry[]> {
  const entries: RawEntry[] = [];

  const deviconJson = join(DEVICON_SRC, 'devicon.json');
  if (existsSync(deviconJson)) {
    const list = JSON.parse(readFileSync(deviconJson, 'utf8')) as DeviconItem[];
    for (const item of list) {
      const dir = join(DEVICON_SRC, 'icons', item.name);
      const orig = join(dir, `${item.name}-original.svg`);
      const plain = join(dir, `${item.name}-plain.svg`);
      const line = join(dir, `${item.name}-line.svg`);
      const mainSrc = existsSync(orig) ? orig : existsSync(plain) ? plain : existsSync(line) ? line : null;
      if (!mainSrc) continue;

      const wmOrig = join(dir, `${item.name}-original-wordmark.svg`);
      const wmPlain = join(dir, `${item.name}-plain-wordmark.svg`);
      const wmSrc = existsSync(wmOrig) ? wmOrig : existsSync(wmPlain) ? wmPlain : undefined;
      const slug = toSlug(item.name);

      entries.push({
        source: 'devicon',
        title: item.altnames?.[0] || toTitleCase(item.name),
        slugHint: slug,
        enName: item.name,
        aliases: (item.altnames ?? []).filter(Boolean),
        category: 'tools',
        file: {
          src: mainSrc,
          dest: join('library', 'devicon', `${slug}.svg`),
        },
        wordmark: wmSrc
          ? {
              src: wmSrc,
              dest: join('library', 'devicon', `${slug}_wordmark.svg`),
            }
          : undefined,
        brandColor: item.color ? `#${item.color.replace(/^#/, '').toUpperCase()}` : undefined,
        extraTags: item.tags,
        extraKeys: [normalize(item.name), ...(item.altnames ?? []).map((a) => normalize(a))],
      });
    }
  }

  const devIconsDataPath = join(DEV_ICONS_SRC, 'lib/iconsData.ts');
  if (existsSync(devIconsDataPath)) {
    const { iconsData } = (await import(pathToFileURL(devIconsDataPath).href)) as {
      iconsData: Array<{
        id: string;
        name: string;
        path: string;
        darkPath?: string;
        categories?: string[];
        keywords?: string[];
        url?: string;
      }>;
    };
    for (const item of iconsData) {
      const mainSrc = join(DEV_ICONS_SRC, item.path);
      if (!existsSync(mainSrc)) continue;
      const darkSrc = item.darkPath ? join(DEV_ICONS_SRC, item.darkPath) : undefined;
      const slug = toSlug(item.id || item.name);

      entries.push({
        source: 'developer-icons',
        title: item.name,
        slugHint: slug,
        enName: item.id || slug,
        category: mapUpstreamCategory(item.categories, 'tools'),
        file: {
          src: mainSrc,
          dest: join('library', 'developer-icons', `${slug}.svg`),
        },
        dark:
          darkSrc && existsSync(darkSrc)
            ? {
                src: darkSrc,
                dest: join('library', 'developer-icons', `${slug}_dark.svg`),
              }
            : undefined,
        sourceUrl: item.url,
        extraTags: [...(item.categories ?? []), ...(item.keywords ?? [])],
        extraKeys: [normalize(item.name), normalize(item.id)],
      });
    }
  }

  return entries;
}

// ---------- 14. homarr-labs/dashboard-icons ----------

interface DashboardIconMeta {
  base?: string;
  aliases?: string[];
  categories?: string[];
  colors?: {
    dark?: string;
    light?: string;
  };
}

async function buildDashboardIconsEntries(): Promise<RawEntry[]> {
  const metaPath = join(DASHBOARD_ICONS_SRC, 'metadata.json');
  const svgDir = join(DASHBOARD_ICONS_SRC, 'svg');
  if (!existsSync(metaPath) || !existsSync(svgDir)) return [];

  const meta = JSON.parse(readFileSync(metaPath, 'utf8')) as Record<string, DashboardIconMeta>;
  const entries: RawEntry[] = [];

  for (const [key, item] of Object.entries(meta)) {
    if (item.base !== 'svg') continue;
    // 跳过明显的变体后缀行（如 -light / -dark / -wordmark），避免把附属变体当成独立品牌
    if (/-(light|dark|wordmark)$/i.test(key)) continue;

    const mainSrc = join(svgDir, `${key}.svg`);
    if (!existsSync(mainSrc)) continue;

    const darkKey = item.colors?.dark;
    const darkSrc =
      darkKey && darkKey !== key && existsSync(join(svgDir, `${darkKey}.svg`))
        ? join(svgDir, `${darkKey}.svg`)
        : existsSync(join(svgDir, `${key}-dark.svg`))
          ? join(svgDir, `${key}-dark.svg`)
          : undefined;

    const wmSrc = existsSync(join(svgDir, `${key}-wordmark.svg`))
      ? join(svgDir, `${key}-wordmark.svg`)
      : undefined;

    const slug = toSlug(key);
    const title = toTitleCase(key);

    entries.push({
      source: 'dashboard-icons',
      title,
      slugHint: slug,
      enName: key,
      aliases: (item.aliases ?? []).filter(Boolean),
      category: mapUpstreamCategory(item.categories, 'tools'),
      file: {
        src: mainSrc,
        dest: join('library', 'dashboard-icons', `${slug}.svg`),
      },
      dark: darkSrc
        ? {
            src: darkSrc,
            dest: join('library', 'dashboard-icons', `${slug}_dark.svg`),
          }
        : undefined,
      wordmark: wmSrc
        ? {
            src: wmSrc,
            dest: join('library', 'dashboard-icons', `${slug}_wordmark.svg`),
          }
        : undefined,
      extraTags: item.categories,
      extraKeys: [normalize(key), ...(item.aliases ?? []).map((a) => normalize(a))],
    });
  }
  return entries;
}

// ---------- 15. 0xa3k5/web3icons (Web3 钱包、交易所与公链网络) ----------

async function buildWeb3IconsEntries(): Promise<RawEntry[]> {
  const metaDir = join(WEB3ICONS_SRC, 'packages/common/src/metadata');
  const rawDir = join(WEB3ICONS_SRC, 'raw-svgs');
  if (!existsSync(metaDir) || !existsSync(rawDir)) return [];

  const entries: RawEntry[] = [];
  const groups: Array<{ sub: 'wallets' | 'exchanges' | 'networks'; tag: string }> = [
    { sub: 'wallets', tag: 'Web3 钱包' },
    { sub: 'exchanges', tag: '加密交易所' },
    { sub: 'networks', tag: '区块链网络' },
  ];

  for (const { sub, tag } of groups) {
    const jsonPath = join(metaDir, `${sub}.json`);
    if (!existsSync(jsonPath)) continue;
    const list = JSON.parse(readFileSync(jsonPath, 'utf8')) as Array<{
      id: string;
      filePath?: string;
      name: string;
      shortName?: string;
    }>;

    for (const item of list) {
      const fileStem = item.filePath?.split(':')[1] || item.id;
      const p1 = join(rawDir, sub, 'branded', `${fileStem}.svg`);
      const p2 = join(rawDir, sub, 'branded', `${item.id}.svg`);
      const mainSrc = existsSync(p1) ? p1 : existsSync(p2) ? p2 : null;
      if (!mainSrc) continue;

      const slug = toSlug(item.id || item.name);
      entries.push({
        source: 'web3icons',
        title: item.name,
        slugHint: slug,
        enName: item.shortName || item.id,
        category: 'pay',
        file: {
          src: mainSrc,
          dest: join('library', 'web3icons', sub, `${slug}.svg`),
        },
        extraTags: ['Web3', tag, item.shortName ?? ''].filter(Boolean),
        extraKeys: [
          normalize(item.name),
          normalize(item.id),
          ...(item.shortName ? [normalize(item.shortName)] : []),
        ],
      });
    }
  }
  return entries;
}

// ---------- 16. alrra/browser-logos (浏览器与内核标志) ----------

async function buildBrowserLogosEntries(): Promise<RawEntry[]> {
  const srcDir = join(BROWSER_LOGOS_SRC, 'src');
  if (!existsSync(srcDir)) return [];

  const dirs = readdirSync(srcDir, { withFileTypes: true }).filter(
    (d) => d.isDirectory() && d.name !== 'archive',
  );
  const entries: RawEntry[] = [];

  for (const d of dirs) {
    const svgPath = join(srcDir, d.name, `${d.name}.svg`);
    if (!existsSync(svgPath)) continue;
    const slug = toSlug(d.name);
    const title = toTitleCase(d.name);

    entries.push({
      source: 'browser-logos',
      title,
      slugHint: slug,
      enName: d.name,
      category: 'tools',
      file: {
        src: svgPath,
        dest: join('library', 'browser-logos', `${slug}.svg`),
      },
      extraTags: ['浏览器', 'Browser'],
      extraKeys: [normalize(d.name), normalize(title)],
    });
  }
  return entries;
}

// ---------- 17. lipis/flag-icons (全球国家与地区旗帜) ----------

interface FlagIconsCountryItem {
  capital?: string;
  code: string;
  continent?: string;
  flag_1x1: string;
  flag_4x3: string;
  iso: boolean;
  name: string;
}

const EXTRA_FLAG_ZH_NAMES: Record<string, string> = {
  cn: '中国',
  hk: '中国香港',
  mo: '中国澳门',
  'sh-ac': '阿森松岛',
  asean: '东南亚国家联盟',
  'es-pv': '巴斯克自治区',
  ic: '加那利群岛',
  'es-ct': '加泰罗尼亚',
  cefta: '中欧自由贸易协定',
  cp: '克利珀顿岛',
  dg: '迪戈加西亚岛',
  eac: '东非共同体',
  'gb-eng': '英格兰',
  eu: '欧盟',
  'es-ga': '加利西亚',
  xk: '科索沃',
  arab: '阿拉伯国家联盟',
  'gb-nir': '北爱尔兰',
  pc: '太平洋共同体',
  'sh-hl': '圣赫勒拿',
  'gb-sct': '苏格兰',
  'sh-ta': '特里斯坦-达库尼亚',
  un: '联合国',
  'gb-wls': '威尔士',
};

const CONTINENT_ZH_MAP: Record<string, string> = {
  Asia: '亚洲',
  Europe: '欧洲',
  Africa: '非洲',
  'North America': '北美洲',
  'South America': '南美洲',
  Oceania: '大洋洲',
  Antarctica: '南极洲',
};

async function buildFlagIconsEntries(): Promise<RawEntry[]> {
  const countryJsonPath = join(FLAG_ICONS_SRC, 'country.json');
  if (!existsSync(countryJsonPath)) return [];

  const list = JSON.parse(readFileSync(countryJsonPath, 'utf8')) as FlagIconsCountryItem[];
  const priorityCodes = [
    'cn',
    'hk',
    'mo',
    'us',
    'gb',
    'fr',
    'ru',
    'de',
    'jp',
    'kr',
    'sg',
    'ca',
    'au',
    'it',
    'es',
    'ch',
    'nl',
    'se',
    'br',
    'in',
    'un',
    'eu',
    'asean',
  ];
  const priorityRank = new Map(priorityCodes.map((c, idx) => [c, idx]));
  const sortedList = [...list].sort((a, b) => {
    const ra = priorityRank.get(String(a.code ?? '').toLowerCase()) ?? 9999;
    const rb = priorityRank.get(String(b.code ?? '').toLowerCase()) ?? 9999;
    return ra - rb;
  });
  const regionDisplayNames = new Intl.DisplayNames(['zh-CN'], { type: 'region' });
  const entries: RawEntry[] = [];

  for (const item of sortedList) {
    const code = String(item.code ?? '').toLowerCase().trim();
    if (!code || code === 'tw' || code === 'twn' || code === 'xx') continue;
    if (/taiwan|taipei|republic\s*of\s*china|台湾|臺灣|中华民国|中華民國/i.test(item.name)) {
      continue;
    }

    const rel4x3 = item.flag_4x3 || `flags/4x3/${code}.svg`;
    const rel1x1 = item.flag_1x1 || `flags/1x1/${code}.svg`;
    const src4x3 = join(FLAG_ICONS_SRC, rel4x3);
    const src1x1 = join(FLAG_ICONS_SRC, rel1x1);
    const mainSrc = existsSync(src4x3) ? src4x3 : existsSync(src1x1) ? src1x1 : null;
    if (!mainSrc) continue;

    const cleanEnName = item.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let zhName = EXTRA_FLAG_ZH_NAMES[code] ?? '';
    if (!zhName) {
      try {
        zhName = regionDisplayNames.of(code.toUpperCase()) || '';
      } catch {
        zhName = '';
      }
    }
    if (!zhName || zhName.toUpperCase() === code.toUpperCase()) {
      zhName = cleanEnName;
    }

    let slug = toSlug(cleanEnName);
    let enName = cleanEnName;
    const extraTags: string[] = [
      '国家地区',
      code === 'hk' || code === 'mo' ? '区旗' : item.iso ? '国旗' : '旗帜',
      'Flag',
      code.toUpperCase(),
    ];

    if (code === 'hk') {
      slug = 'zh-hongkong';
      enName = 'Hong Kong, China';
      extraTags.push('香港', '中国香港特别行政区', 'Hong Kong', 'zh-hongkong');
    } else if (code === 'mo') {
      slug = 'zh-macau';
      enName = 'Macau, China';
      extraTags.push('澳门', '中国澳门特别行政区', 'Macau', 'Macao', 'zh-macau');
    } else if (code === 'cn') {
      slug = 'china';
      enName = 'China';
      extraTags.push('中华人民共和国', '五星红旗', 'PRC');
    }

    if (item.continent) {
      extraTags.push(item.continent);
      if (CONTINENT_ZH_MAP[item.continent]) {
        extraTags.push(CONTINENT_ZH_MAP[item.continent]);
      }
    }
    if (item.capital) {
      extraTags.push(item.capital);
    }

    entries.push({
      source: 'flag-icons',
      title: zhName,
      slugHint: slug,
      enName,
      category: 'flags',
      file: {
        src: mainSrc,
        dest: join('library', 'flag-icons', `${slug}.svg`),
      },
      extraTags,
      extraKeys: [`flag:${code}`, `flag:${slug}`],
    });
  }

  return entries;
}

// ---------- 18. soaring-symbols/soaring-symbols (全球民航航司与航空联盟) ----------

interface SoaringAirlineItem {
  name: string;
  iata?: string;
  icao?: string;
  country?: string;
  website?: string;
  alliance?: string;
  branding?: {
    primary_color?: string;
  };
}

async function buildSoaringSymbolsEntries(): Promise<RawEntry[]> {
  const jsonPath = join(SOARING_SYMBOLS_SRC, 'airlines.json');
  const assetsDir = join(SOARING_SYMBOLS_SRC, 'assets');
  if (!existsSync(jsonPath) || !existsSync(assetsDir)) return [];

  const list = JSON.parse(readFileSync(jsonPath, 'utf8')) as SoaringAirlineItem[];
  const entries: RawEntry[] = [];

  for (const item of list) {
    if (String(item.country ?? '').toUpperCase() === 'TW') continue;
    const slug = toSlug(item.name);
    const dir = join(assetsDir, slug);
    if (!existsSync(dir)) continue;

    const iconSrc = join(dir, 'icon.svg');
    const logoSrc = join(dir, 'logo.svg');
    const mainSrc = existsSync(iconSrc) ? iconSrc : existsSync(logoSrc) ? logoSrc : null;
    if (!mainSrc) continue;

    const wmSrc = mainSrc === iconSrc && existsSync(logoSrc) ? logoSrc : undefined;
    const rawHex = item.branding?.primary_color?.trim();
    const hex =
      rawHex && /^#?[0-9a-fA-F]{6}$/.test(rawHex)
        ? `#${rawHex.replace(/^#/, '').toUpperCase()}`
        : undefined;
    const baseAirline = normalize(item.name.replace(/\b(airlines?|airways|aviation)\b/gi, ''));

    entries.push({
      source: 'soaring-symbols',
      title: item.name,
      slugHint: slug,
      enName: item.name,
      category: 'airline',
      file: {
        src: mainSrc,
        dest: join('library', 'soaring-symbols', slug, basename(mainSrc)),
      },
      wordmark: wmSrc
        ? {
            src: wmSrc,
            dest: join('library', 'soaring-symbols', slug, 'logo.svg'),
          }
        : undefined,
      sourceUrl: item.website,
      brandColor: hex,
      extraTags: ['航空公司', 'Airline', item.iata ?? '', item.icao ?? '', item.alliance ?? ''].filter(
        Boolean,
      ),
      extraKeys: [
        normalize(item.name),
        normalize(slug),
        baseAirline.length >= 3 ? `airline:${baseAirline}` : '',
        extractUrlKey(item.website),
      ].filter(Boolean),
    });
  }

  return entries;
}

// ---------- 19. selfhst/icons (开源自托管软件与云服务) ----------

interface SelfhstIconItem {
  Name: string;
  Reference: string;
  SVG?: string;
  Light?: string;
  Dark?: string;
  Category?: string;
  Tags?: string;
}

async function buildSelfhstIconsEntries(): Promise<RawEntry[]> {
  const indexPath = join(SELFHST_ICONS_SRC, 'index.json');
  const svgDir = join(SELFHST_ICONS_SRC, 'svg');
  if (!existsSync(indexPath) || !existsSync(svgDir)) return [];

  const list = JSON.parse(readFileSync(indexPath, 'utf8')) as SelfhstIconItem[];
  const entries: RawEntry[] = [];

  for (const item of list) {
    if (item.SVG !== 'Yes') continue;
    const ref = String(item.Reference ?? '').trim();
    if (!ref || /-(light|dark|wordmark)$/i.test(ref)) continue;

    const mainSrc = join(svgDir, `${ref}.svg`);
    if (!existsSync(mainSrc)) continue;

    const darkCandidate = join(svgDir, `${ref}-dark.svg`);
    const darkSrc = item.Dark === 'Yes' && existsSync(darkCandidate) ? darkCandidate : undefined;
    const slug = toSlug(ref);
    const rawTags = [
      ...(item.Category ? item.Category.split(',') : []),
      ...(item.Tags ? item.Tags.split(',') : []),
    ]
      .map((t) => t.trim())
      .filter(Boolean);

    entries.push({
      source: 'selfhst-icons',
      title: item.Name.trim() || toTitleCase(slug),
      slugHint: slug,
      enName: ref,
      category: mapUpstreamCategory(rawTags, 'tools'),
      file: {
        src: mainSrc,
        dest: join('library', 'selfhst-icons', `${slug}.svg`),
      },
      dark: darkSrc
        ? {
            src: darkSrc,
            dest: join('library', 'selfhst-icons', `${slug}_dark.svg`),
          }
        : undefined,
      extraTags: rawTags,
      extraKeys: [
        normalize(item.Name),
        normalize(ref),
        normalize(stripParenthetical(item.Name)),
        normalize(stripDomainSuffix(ref)),
      ].filter(Boolean),
    });
  }

  return entries;
}

// ---------- 20. VectorLogoZone/vectorlogozone (跨国科技企业与开源技术) ----------

async function buildVectorLogoZoneEntries(): Promise<RawEntry[]> {
  const logosDir = join(VECTORLOGOZONE_SRC, 'src/content/logos');
  if (!existsSync(logosDir)) return [];

  const dirs = readdirSync(logosDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  const entries: RawEntry[] = [];

  for (const d of dirs) {
    const handle = d.name;
    const dirPath = join(logosDir, handle);
    const files = readdirSync(dirPath);
    const svgFiles = files.filter((f) => f.endsWith('.svg'));
    if (svgFiles.length === 0) continue;

    const iconFile = svgFiles.find((f) => f.endsWith('-icon.svg')) ?? svgFiles[0];
    const wmFile = svgFiles.find((f) => f !== iconFile && f.endsWith('-ar21.svg'));
    const mainSrc = join(dirPath, iconFile);

    let title = toTitleCase(handle);
    let website: string | undefined;
    const tags: string[] = [];

    const mdPath = join(dirPath, 'index.md');
    if (existsSync(mdPath)) {
      const md = readFileSync(mdPath, 'utf8');
      const titleM = md.match(/^title:\s*["']?(.+?)["']?\s*$/m);
      if (titleM && titleM[1]) title = titleM[1].trim();
      const webM = md.match(/^website:\s*["']?(https?:\/\/[^\s"']+)["']?\s*$/m);
      if (webM && webM[1]) website = webM[1].trim();
      const tagsM = md.match(/^tags:\s*\n((?:-\s*.+\n)+)/m);
      if (tagsM) {
        for (const line of tagsM[1].trim().split('\n')) {
          const t = line.replace(/^-\s*/, '').trim();
          if (t) tags.push(t);
        }
      }
    }

    const slug = toSlug(handle);
    entries.push({
      source: 'vectorlogozone',
      title,
      slugHint: slug,
      enName: title,
      category: mapUpstreamCategory(tags, 'tools'),
      file: {
        src: mainSrc,
        dest: join('library', 'vectorlogozone', `${slug}.svg`),
      },
      wordmark: wmFile
        ? {
            src: join(dirPath, wmFile),
            dest: join('library', 'vectorlogozone', `${slug}_wordmark.svg`),
          }
        : undefined,
      sourceUrl: website,
      extraTags: tags,
      extraKeys: [
        normalize(title),
        normalize(handle),
        normalize(stripParenthetical(title)),
        normalize(stripDomainSuffix(handle)),
        extractUrlKey(website),
      ].filter(Boolean),
    });
  }

  return entries;
}

// ---------- 21. cncf/landscape (云原生计算基金会项目与成员企业) ----------

function mapCncfCategory(cat: string, subcat: string): string {
  const c = cat.toLowerCase();
  const s = subcat.toLowerCase();
  if (
    c.includes('ai ') ||
    c === 'inference' ||
    c === 'training' ||
    s.includes('ai/') ||
    s.includes('ai ') ||
    s.includes('agent') ||
    s === 'rag' ||
    s.includes('vector database')
  ) {
    return 'aigc';
  }
  if (s === 'academic') return 'school';
  if (
    c === 'cncf members' ||
    s === 'platinum' ||
    s === 'gold' ||
    s === 'silver' ||
    s === 'nonprofit' ||
    s.includes('end user') ||
    s.includes('certified service provider') ||
    s.includes('training partner')
  ) {
    return 'company';
  }
  return 'tools';
}

async function buildCncfLandscapeEntries(): Promise<RawEntry[]> {
  const ymlPath = join(CNCF_LANDSCAPE_SRC, 'landscape.yml');
  const logosDir = join(CNCF_LANDSCAPE_SRC, 'hosted_logos');
  if (!existsSync(ymlPath) || !existsSync(logosDir)) return [];

  const lines = readFileSync(ymlPath, 'utf8').split(/\r?\n/);
  const entries: RawEntry[] = [];

  let currentCategory = '';
  let currentSubcategory = '';
  let inItem = false;
  let itemName = '';
  let itemLogo = '';
  let itemUrl = '';

  const flushItem = () => {
    if (!inItem || !itemName || !itemLogo) return;
    if (!itemLogo.endsWith('.svg') || /-(member|supporter|kcsp|lkms)\.svg$/i.test(itemLogo)) {
      return;
    }
    const srcPath = join(logosDir, itemLogo);
    if (!existsSync(srcPath)) return;

    const cleanTitle = stripParenthetical(itemName) || itemName;
    const stem = itemLogo.replace(/\.svg$/i, '');
    const slug = toSlug(cleanTitle || stem);
    const category = mapCncfCategory(currentCategory, currentSubcategory);

    entries.push({
      source: 'cncf-landscape',
      title: cleanTitle,
      slugHint: slug,
      enName: cleanTitle,
      category,
      file: {
        src: srcPath,
        dest: join('library', 'cncf-landscape', `${slug}.svg`),
      },
      sourceUrl: itemUrl?.startsWith('http') ? itemUrl : undefined,
      extraTags: ['CNCF', currentCategory, currentSubcategory].filter(Boolean),
      extraKeys: [
        normalize(itemName),
        normalize(cleanTitle),
        normalize(stem),
        normalize(stripDomainSuffix(stem)),
        extractUrlKey(itemUrl),
      ].filter(Boolean),
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*-\s+category:\s*$/.test(line)) {
      flushItem();
      inItem = false;
      const next = lines[i + 1] ?? '';
      const m = next.match(/^\s+name:\s*(.+)$/);
      if (m) currentCategory = m[1].replace(/^["']|["']$/g, '').trim();
      continue;
    }
    if (/^\s*-\s+subcategory:\s*$/.test(line)) {
      flushItem();
      inItem = false;
      const next = lines[i + 1] ?? '';
      const m = next.match(/^\s+name:\s*(.+)$/);
      if (m) currentSubcategory = m[1].replace(/^["']|["']$/g, '').trim();
      continue;
    }
    if (/^\s*-\s+item:\s*$/.test(line)) {
      flushItem();
      inItem = true;
      itemName = '';
      itemLogo = '';
      itemUrl = '';
      continue;
    }
    if (inItem) {
      const nameM = line.match(/^\s+name:\s*(.+)$/);
      if (nameM && !itemName) {
        itemName = nameM[1].replace(/^["']|["']$/g, '').trim();
        continue;
      }
      const logoM = line.match(/^\s+logo:\s*(.+)$/);
      if (logoM && !itemLogo) {
        itemLogo = logoM[1].replace(/^["']|["']$/g, '').trim();
        continue;
      }
      const urlM = line.match(/^\s+homepage_url:\s*(.+)$/);
      if (urlM && !itemUrl) {
        itemUrl = urlM[1].replace(/^["']|["']$/g, '').trim();
        continue;
      }
    }
  }
  flushItem();

  return entries;
}

// ---------- 22. spothq/cryptocurrency-icons (主流加密货币与代币) ----------

interface CryptoManifestItem {
  symbol: string;
  name: string;
  color?: string;
}

async function buildCryptocurrencyIconsEntries(): Promise<RawEntry[]> {
  const manifestPath = join(CRYPTOCURRENCY_ICONS_SRC, 'manifest.json');
  const svgDir = join(CRYPTOCURRENCY_ICONS_SRC, 'svg/color');
  if (!existsSync(manifestPath) || !existsSync(svgDir)) return [];

  const list = JSON.parse(readFileSync(manifestPath, 'utf8')) as CryptoManifestItem[];
  const entries: RawEntry[] = [];

  for (const item of list) {
    const symLower = String(item.symbol ?? '').toLowerCase().trim();
    const name = String(item.name ?? '').trim();
    if (!symLower || !name) continue;

    const mainSrc = join(svgDir, `${symLower}.svg`);
    if (!existsSync(mainSrc)) continue;

    const slug = toSlug(name.length >= 3 ? name : `crypto-${symLower}`);
    const hex =
      item.color && /^#?[0-9a-fA-F]{6}$/.test(item.color)
        ? `#${item.color.replace(/^#/, '').toUpperCase()}`
        : undefined;

    entries.push({
      source: 'cryptocurrency-icons',
      title: name,
      slugHint: slug,
      enName: item.symbol.toUpperCase(),
      category: 'pay',
      file: {
        src: mainSrc,
        dest: join('library', 'cryptocurrency-icons', `${slug}.svg`),
      },
      brandColor: hex,
      extraTags: ['加密货币', 'Cryptocurrency', 'Web3', item.symbol.toUpperCase()],
      extraKeys: [normalize(name), normalize(symLower)],
    });
  }

  return entries;
}

// ---------- 23. aaronfagan/svg-credit-card-payment-icons (信用卡与收银台支付图标) ----------

async function buildPaymentCardIconsEntries(): Promise<RawEntry[]> {
  const jsonPath = join(PAYMENT_CARD_ICONS_SRC, 'credit-card-payment-icons.json');
  if (!existsSync(jsonPath)) return [];

  const list = JSON.parse(readFileSync(jsonPath, 'utf8')) as Array<{
    name: string;
    logo?: string;
    flat_rounded?: string;
    flat?: string;
  }>;
  const entries: RawEntry[] = [];

  for (const item of list) {
    const rel = item.logo || item.flat_rounded || item.flat;
    if (!rel) continue;
    const mainSrc = join(PAYMENT_CARD_ICONS_SRC, rel);
    if (!existsSync(mainSrc)) continue;

    const slug = toSlug(item.name);
    const title = toTitleCase(slug);

    entries.push({
      source: 'payment-card-icons',
      title,
      slugHint: slug,
      enName: title,
      category: 'pay',
      file: {
        src: mainSrc,
        dest: join('library', 'payment-card-icons', `${slug}.svg`),
      },
      extraTags: ['信用卡', '支付渠道', 'Payment'],
      extraKeys: [normalize(item.name), normalize(slug)],
    });
  }

  return entries;
}

// ---------- 24. PaystackHQ/nigerialogos (非洲银行、金融科技与企业) ----------

interface NigeriaLogoItem {
  title: string;
  filename: string;
  url?: string;
  category?: string[];
}

async function buildNigeriaLogosEntries(): Promise<RawEntry[]> {
  const jsonPath = join(NIGERIALOGOS_SRC, 'public/logos.json');
  const logosDir = join(NIGERIALOGOS_SRC, 'public/logos');
  if (!existsSync(jsonPath) || !existsSync(logosDir)) return [];

  const list = JSON.parse(readFileSync(jsonPath, 'utf8')) as NigeriaLogoItem[];
  const entries: RawEntry[] = [];

  for (const item of list) {
    const fileStem = String(item.filename ?? '').trim();
    if (!fileStem) continue;
    const mainSrc = join(logosDir, fileStem, `${fileStem}.svg`);
    if (!existsSync(mainSrc)) continue;

    const slug = toSlug(item.title || fileStem);
    entries.push({
      source: 'nigerialogos',
      title: item.title.trim(),
      slugHint: slug,
      enName: item.title.trim(),
      category: mapUpstreamCategory(item.category, 'company'),
      file: {
        src: mainSrc,
        dest: join('library', 'nigerialogos', `${slug}.svg`),
      },
      sourceUrl: item.url?.startsWith('http') ? item.url : undefined,
      extraTags: item.category ?? [],
      extraKeys: [
        normalize(item.title),
        normalize(fileStem),
        normalize(stripParenthetical(item.title)),
        extractUrlKey(item.url),
      ].filter(Boolean),
    });
  }

  return entries;
}

// ---------- 25. hafidznoor/idn-finlogos (东南亚商业银行、电子钱包与支付网关) ----------

async function buildIdnFinlogosEntries(): Promise<RawEntry[]> {
  const ymlPath = join(IDN_FINLOGOS_SRC, 'data/logos.yml');
  const iconsDir = join(IDN_FINLOGOS_SRC, 'icons');
  if (!existsSync(ymlPath) || !existsSync(iconsDir)) return [];

  const rawYml = readFileSync(ymlPath, 'utf8');
  const entries: RawEntry[] = [];

  for (const block of rawYml.split(/\n-\s+slug:\s+/)) {
    if (block.startsWith('#')) continue;
    const slugRaw = block.split('\n')[0]?.trim() ?? '';
    if (
      !slugRaw ||
      /-(alt|old|new|mono|white|dark|light|horizontal|vertical|wordmark|icon|symbol)$/i.test(slugRaw)
    ) {
      continue;
    }

    const nameM = block.match(/^\s*name:\s*(.+)$/m);
    const catM = block.match(/^\s*category:\s*(.+)$/m);
    const aliasesM = block.match(/^\s*aliases:\s*\[([^\]]*)\]/m);
    const tagsM = block.match(/^\s*tags:\s*\[([^\]]*)\]/m);

    const name = nameM ? nameM[1].replace(/^["']|["']$/g, '').trim() : toTitleCase(slugRaw);
    const catSlug = catM ? catM[1].replace(/^["']|["']$/g, '').trim() : 'payment-gateway';
    const aliases = aliasesM
      ? aliasesM[1]
          .split(',')
          .map((s) => s.replace(/^[\s"']+|[\s"']+$/g, ''))
          .filter(Boolean)
      : [];
    const tags = tagsM
      ? tagsM[1]
          .split(',')
          .map((s) => s.replace(/^[\s"']+|[\s"']+$/g, ''))
          .filter(Boolean)
      : [];

    const candidate1 = join(iconsDir, catSlug, `${slugRaw}.svg`);
    const candidate2 = join(iconsDir, `${slugRaw}.svg`);
    const mainSrc = existsSync(candidate1) ? candidate1 : existsSync(candidate2) ? candidate2 : null;
    if (!mainSrc) continue;

    const slug = toSlug(slugRaw);
    entries.push({
      source: 'idn-finlogos',
      title: name,
      slugHint: slug,
      enName: name,
      aliases,
      category: mapUpstreamCategory([catSlug, ...tags], 'pay'),
      file: {
        src: mainSrc,
        dest: join('library', 'idn-finlogos', `${slug}.svg`),
      },
      extraTags: ['金融科技', catSlug, ...tags].filter(Boolean),
      extraKeys: [
        normalize(name),
        normalize(slugRaw),
        normalize(stripParenthetical(name)),
        ...aliases.map(normalize),
      ].filter(Boolean),
    });
  }

  return entries;
}

// ---------- 26. murattahtaci/turkish-bank-logos-svg (欧亚商业银行与支付机构) ----------

interface TurkishBankItem {
  slug: string;
  name: string;
  type?: string;
  file: string;
}

async function buildTurkishBankLogosEntries(): Promise<RawEntry[]> {
  const jsonPath = join(TURKISH_BANKS_SRC, 'logos.json');
  if (!existsSync(jsonPath)) return [];

  const list = JSON.parse(readFileSync(jsonPath, 'utf8')) as TurkishBankItem[];
  const entries: RawEntry[] = [];

  for (const item of list) {
    const mainSrc = join(TURKISH_BANKS_SRC, item.file);
    if (!existsSync(mainSrc)) continue;

    const darkCandidate = join(TURKISH_BANKS_SRC, 'svg-white', `${item.slug}.svg`);
    const darkSrc = existsSync(darkCandidate) ? darkCandidate : undefined;
    const slug = toSlug(item.slug || item.name);

    entries.push({
      source: 'turkish-bank-logos',
      title: item.name.trim(),
      slugHint: slug,
      enName: item.name.trim(),
      category: 'pay',
      file: {
        src: mainSrc,
        dest: join('library', 'turkish-bank-logos', `${slug}.svg`),
      },
      dark: darkSrc
        ? {
            src: darkSrc,
            dest: join('library', 'turkish-bank-logos', `${slug}_dark.svg`),
          }
        : undefined,
      extraTags: ['银行', '金融机构', item.type ?? ''].filter(Boolean),
      extraKeys: [normalize(item.name), normalize(item.slug)],
    });
  }

  return entries;
}

// ---------- 27. edent/SuperTinyIcons (超轻量全彩互联网应用图标) ----------

async function buildSuperTinyIconsEntries(): Promise<RawEntry[]> {
  const svgDir = join(SUPERTINYICONS_SRC, 'images/svg');
  if (!existsSync(svgDir)) return [];

  const files = readdirSync(svgDir).filter((f) => f.endsWith('.svg'));
  const entries: RawEntry[] = [];

  for (const fileName of files) {
    const stem = fileName.replace(/\.svg$/i, '');
    const slug = toSlug(stem);
    const title = toTitleCase(stem);

    entries.push({
      source: 'supertinyicons',
      title,
      slugHint: slug,
      enName: title,
      category: 'tools',
      file: {
        src: join(svgDir, fileName),
        dest: join('library', 'supertinyicons', `${slug}.svg`),
      },
      extraKeys: [normalize(stem), normalize(stripDomainSuffix(stem))].filter(Boolean),
    });
  }

  return entries;
}

// ---------- 28. simple-icons/simple-icons (全球互联网品牌与官方色值) ----------

interface SimpleIconDataItem {
  title: string;
  slug?: string;
  hex: string;
  source?: string;
  guidelines?: string;
  aliases?: {
    aka?: string[];
    dup?: Array<{ title: string }>;
    loc?: Record<string, string>;
  };
}

function simpleIconTitleToSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/\+/g, 'plus')
    .replace(/^\./, 'dot-')
    .replace(/\.$/, '-dot')
    .replace(/\./g, 'dot')
    .replace(/^&/, 'and-')
    .replace(/&$/, '-and')
    .replace(/&/g, 'and')
    .replace(/!/g, '')
    .replace(/’|'/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

async function buildSimpleIconsEntries(): Promise<RawEntry[]> {
  const jsonPath = join(SIMPLE_ICONS_SRC, 'data/simple-icons.json');
  const iconsDir = join(SIMPLE_ICONS_SRC, 'icons');
  if (!existsSync(jsonPath) || !existsSync(iconsDir)) return [];

  const raw = JSON.parse(readFileSync(jsonPath, 'utf8'));
  const list = (Array.isArray(raw) ? raw : raw.icons ?? []) as SimpleIconDataItem[];
  const entries: RawEntry[] = [];

  for (const item of list) {
    const siSlug = item.slug || simpleIconTitleToSlug(item.title);
    const mainSrc = join(iconsDir, `${siSlug}.svg`);
    if (!existsSync(mainSrc)) continue;

    const hex = `#${String(item.hex ?? '3B82F6').replace(/^#/, '').toUpperCase()}`;
    const zhTitle = item.aliases?.loc?.['zh-CN'] || item.aliases?.loc?.['zh-SG'];
    const displayTitle = zhTitle || item.title;
    const slug = toSlug(siSlug || item.title);
    const sourceUrl = item.guidelines || item.source;

    const rawAliases = [
      ...(item.aliases?.aka ?? []),
      ...(item.aliases?.dup ?? []).map((d) => d.title),
      ...Object.values(item.aliases?.loc ?? {}),
    ]
      .map((a) => String(a ?? '').trim())
      .filter(Boolean);

    entries.push({
      source: 'simple-icons',
      title: displayTitle,
      slugHint: slug,
      enName: item.title,
      aliases: rawAliases,
      category: 'tools',
      file: {
        src: mainSrc,
        dest: join('library', 'simple-icons', `${slug}.svg`),
        fillHex: hex,
      },
      sourceUrl: sourceUrl?.startsWith('http') ? sourceUrl : undefined,
      brandColor: hex,
      extraKeys: [
        normalize(item.title),
        normalize(displayTitle),
        normalize(siSlug),
        normalize(stripDomainSuffix(siSlug)),
        ...(item.aliases?.aka ?? []).map(normalize),
        ...(item.aliases?.dup ?? []).map((d) => normalize(d.title)),
        ...Object.values(item.aliases?.loc ?? {}).map(normalize),
        extractUrlKey(item.source),
      ].filter(Boolean),
    });
  }

  return entries;
}

// ---------- 统一处理 ----------

function copyAsset(asset: AssetRef | undefined): string | null {
  if (!asset) return null;
  if (!existsSync(asset.src)) return null;
  const destFull = join(PUBLIC_LOGOS_DIR, asset.dest);
  if (asset.src === destFull) return asset.dest;
  ensureDirFor(destFull);
  if (asset.fillHex) {
    const rawSvg = readFileSync(asset.src, 'utf8');
    const coloredSvg = /<svg[^>]*\bfill=/i.test(rawSvg)
      ? rawSvg
      : rawSvg.replace(/<svg\b/i, `<svg fill="${asset.fillHex}"`);
    writeFileSync(destFull, coloredSvg, 'utf8');
  } else {
    copyFileSync(asset.src, destFull);
  }
  return asset.dest;
}

function readLocalAsset(dest: string, alreadyLocal?: boolean): string {
  const full = join(alreadyLocal ? SOURCE_PUBLIC_LOGOS_DIR : PUBLIC_LOGOS_DIR, dest);
  return existsSync(full) ? readFileSync(full, 'utf8') : '';
}

async function main(): Promise<void> {
  requireDir(SVGLOGO_SRC, 'SVGLOGO');
  requireDir(SVGL_SRC, 'svgl');
  requireDir(THESVG_SRC, 'thesvg');

  console.log(`[import] 核心来源：SVGLOGO=${SVGLOGO_SRC} svgl=${SVGL_SRC} thesvg=${THESVG_SRC}`);

  const rawEntries: RawEntry[] = [
    ...buildLocalEntries(),
    ...(await buildSvglogoEntries()),
    ...(await buildSvglEntries()),
    ...(await buildThesvgEntries()),
    ...(await buildLobeEntries()),
    ...(await buildChinaUniEntries()),
    ...(await buildMuseumEntries()),
    ...(await buildBankLogosEntries()),
    ...(await buildPaymentLogosEntries()),
    ...(await buildAutomotiveEntries()),
    ...(await buildGilbarbaraEntries()),
    ...(await buildLogoforgeEntries()),
    ...(await buildDeviconEntries()),
    ...(await buildDashboardIconsEntries()),
    ...(await buildWeb3IconsEntries()),
    ...(await buildBrowserLogosEntries()),
    ...(await buildFlagIconsEntries()),
    ...(await buildSoaringSymbolsEntries()),
    ...(await buildSelfhstIconsEntries()),
    ...(await buildVectorLogoZoneEntries()),
    ...(await buildCncfLandscapeEntries()),
    ...(await buildCryptocurrencyIconsEntries()),
    ...(await buildPaymentCardIconsEntries()),
    ...(await buildNigeriaLogosEntries()),
    ...(await buildIdnFinlogosEntries()),
    ...(await buildTurkishBankLogosEntries()),
    ...(await buildSuperTinyIconsEntries()),
    ...(await buildSimpleIconsEntries()),
  ];

  const seenKeys = new Set<string>();
  const seenExtendedKeys = new Set<string>();
  const keyToEntry = new Map<string, LibraryEntry>();
  const usedSlugs = new Set<string>();
  const accepted: LibraryEntry[] = [];
  const skipped = {
    duplicate: 0,
    missingAsset: 0,
    bySource: {} as Record<string, { accepted: number; duplicate: number; missing: number }>,
  };

  if (existsSync(IMPORT_DIR)) rmSync(IMPORT_DIR, { recursive: true, force: true });

  // generic filename sources whose dest basename shouldn't be used as a deduplication key by itself
  const GENERIC_BASENAME_SOURCES = new Set<LogoSource>([
    'thesvg',
    'logoforge',
    'flag-icons',
    'soaring-symbols',
  ]);

  // 新接入的扩展数据源：严格过滤内嵌位图（data:image/）或超大文件（>250KB），并启用扩展同义词去重
  const STRICT_VECTOR_SOURCES = new Set<LogoSource>([
    'soaring-symbols',
    'selfhst-icons',
    'vectorlogozone',
    'cncf-landscape',
    'cryptocurrency-icons',
    'payment-card-icons',
    'nigerialogos',
    'idn-finlogos',
    'turkish-bank-logos',
    'supertinyicons',
    'simple-icons',
  ]);

  for (const raw of rawEntries) {
    if (
      /^(tw|twn)$/i.test(raw.slugHint) ||
      /taiwan|taipei|republic\s*of\s*china|台湾|臺灣|中华民国|中華民國/i.test(
        `${raw.title} ${raw.enName} ${raw.slugHint} ${raw.file.src}`,
      )
    ) {
      continue;
    }

    const stat = (skipped.bySource[raw.source] ??= { accepted: 0, duplicate: 0, missing: 0 });
    const isNewSource = STRICT_VECTOR_SOURCES.has(raw.source);

    const urlDedupKey = extractUrlKey(raw.sourceUrl);
    const airlineBase =
      raw.category === 'airline'
        ? normalize(raw.enName.replace(/\b(airlines?|airways|aviation)\b/gi, ''))
        : '';

    const keys =
      raw.source === 'flag-icons'
        ? (raw.extraKeys ?? [`flag:${normalize(raw.slugHint)}`]).filter(Boolean)
        : [
            normalize(raw.title),
            normalize(raw.slugHint),
            ...(GENERIC_BASENAME_SOURCES.has(raw.source)
              ? []
              : [normalize(basename(raw.file.dest).replace(/\.svg$/i, ''))]),
            ...(raw.extraKeys ?? []),
          ].filter(Boolean);

    const extendedKeys =
      raw.source === 'flag-icons'
        ? []
        : [
            normalize(stripParenthetical(raw.title)),
            normalize(stripParenthetical(raw.enName)),
            normalize(stripDomainSuffix(raw.slugHint)),
            ...(urlDedupKey ? [urlDedupKey] : []),
            ...(airlineBase.length >= 3 ? [`airline:${airlineBase}`] : []),
          ].filter(Boolean);

    if (
      keys.some((key) => seenKeys.has(key)) ||
      (isNewSource &&
        (keys.some((key) => seenExtendedKeys.has(key)) ||
          extendedKeys.some((key) => seenKeys.has(key) || seenExtendedKeys.has(key))))
    ) {
      // 跨源去重合流：将重复条目的原生别名与缺失官网补充到已收录的主条目上
      const matchedKey =
        keys.find((key) => keyToEntry.has(key)) ??
        (isNewSource ? extendedKeys.find((key) => keyToEntry.has(key)) : undefined);
      const existingEntry = matchedKey ? keyToEntry.get(matchedKey) : undefined;
      if (existingEntry) {
        if (!existingEntry.sourceUrl && raw.sourceUrl) {
          existingEntry.sourceUrl = raw.sourceUrl;
        }
        const incomingAliases = [raw.title, raw.enName, ...(raw.aliases ?? [])]
          .map((a) => String(a ?? '').trim())
          .filter(
            (a) =>
              Boolean(a) &&
              !/taiwan|taipei|republic\s*of\s*china|台湾|臺灣|中华民国|中華民國/i.test(a)
          );
        if (incomingAliases.length > 0) {
          const merged = new Set<string>(existingEntry.aliases ?? []);
          for (const a of incomingAliases) {
            if (
              a.toLowerCase() !== existingEntry.name.toLowerCase() &&
              a.toLowerCase() !== existingEntry.enName.toLowerCase()
            ) {
              merged.add(a);
            }
          }
          if (merged.size > 0) existingEntry.aliases = Array.from(merged);
        }
      }
      skipped.duplicate += 1;
      stat.duplicate += 1;
      continue;
    }

    if (isNewSource) {
      if (!existsSync(raw.file.src)) {
        skipped.missingAsset += 1;
        stat.missing += 1;
        continue;
      }
      const srcSvg = readFileSync(raw.file.src, 'utf8');
      if (
        !srcSvg.includes('<svg') ||
        /data:image\//i.test(srcSvg) ||
        srcSvg.length > 250_000
      ) {
        skipped.missingAsset += 1;
        stat.missing += 1;
        continue;
      }
    }

    const file = raw.alreadyLocal ? raw.file.dest : copyAsset(raw.file);
    if (!file) {
      skipped.missingAsset += 1;
      stat.missing += 1;
      continue;
    }
    const darkFile = copyAsset(raw.dark) ?? undefined;
    const wordmarkFile = copyAsset(raw.wordmark) ?? undefined;

    let slug = toSlug(raw.slugHint || raw.enName || raw.title);
    if (raw.source === 'flag-icons' && usedSlugs.has(slug)) {
      slug = `flag-${slug}`;
    }
    let suffix = 2;
    while (usedSlugs.has(slug))
      slug = `${toSlug(raw.slugHint || raw.enName || raw.title)}-${suffix++}`;
    usedSlugs.add(slug);
    for (const key of keys) seenKeys.add(key);
    for (const key of extendedKeys) seenExtendedKeys.add(key);
    if (raw.source !== 'flag-icons') {
      seenKeys.add(normalize(slug));
    }

    const svgContent = readLocalAsset(file, raw.alreadyLocal);
    if (!svgContent.trim()) {
      skipped.missingAsset += 1;
      stat.missing += 1;
      continue;
    }
    const colors = raw.brandColor
      ? { brandColor: raw.brandColor, palette: [raw.brandColor] }
      : analyzeSvgColors(svgContent, slug);
    const cat = raw.category || DEFAULT_CATEGORY;
    const categoryName = getCategoryName(cat);

    const cleanAliases = Array.from(
      new Set(
        (raw.aliases ?? [])
          .map((a) => String(a ?? '').trim())
          .filter(
            (a) =>
              Boolean(a) &&
              a.toLowerCase() !== raw.title.toLowerCase() &&
              a.toLowerCase() !== raw.enName.toLowerCase() &&
              !/taiwan|taipei|republic\s*of\s*china|台湾|臺灣|中华民国|中華民國/i.test(a)
          )
      )
    );

    const newEntry: LibraryEntry = {
      id: slug,
      slug,
      name: raw.title,
      enName: raw.enName,
      ...(cleanAliases.length > 0 ? { aliases: cleanAliases } : {}),
      category: cat,
      file,
      darkFile,
      wordmarkFile,
      sourceUrl: raw.sourceUrl,
      brandColor: colors.brandColor,
      palette: colors.palette,
      description: `${raw.title} 官方标志，${categoryName}分类，提供 SVG 矢量图下载与源码复制，支持无损缩放。`,
      tags: [
        ...new Set([
          raw.title,
          raw.enName,
          categoryName,
          raw.collection,
          ...(raw.extraTags ?? []),
        ]),
      ].filter((tag): tag is string => Boolean(tag)),
      source: raw.source,
    };
    accepted.push(newEntry);
    for (const key of keys) if (!keyToEntry.has(key)) keyToEntry.set(key, newEntry);
    for (const key of extendedKeys) if (!keyToEntry.has(key)) keyToEntry.set(key, newEntry);
    if (raw.source !== 'flag-icons' && !keyToEntry.has(normalize(slug))) {
      keyToEntry.set(normalize(slug), newEntry);
    }
    stat.accepted += 1;
  }

  const activeSources = Object.keys(skipped.bySource);
  const manifest = {
    generatedAt: new Date().toISOString(),
    sources: activeSources,
    total: accepted.length,
    entries: accepted,
  };

  mkdirSync(dirname(MANIFEST_PATH), { recursive: true });
  writeFileSync(MANIFEST_PATH, JSON.stringify(manifest), 'utf8');

  mkdirSync(dirname(REPORT_PATH), { recursive: true });
  writeFileSync(
    REPORT_PATH,
    JSON.stringify({ skipped, bySource: skipped.bySource, total: accepted.length }, null, 2),
    'utf8',
  );

  const byCategory: Record<string, number> = {};
  for (const entry of accepted) byCategory[entry.category] = (byCategory[entry.category] ?? 0) + 1;

  console.log(`[import] 候选 ${rawEntries.length}，收录 ${accepted.length}`);
  console.log(`[import] 跳过：重复 ${skipped.duplicate}，缺失文件 ${skipped.missingAsset}`);
  console.log('[import] 来源明细：', JSON.stringify(skipped.bySource));
  console.log('[import] 分类分布：', byCategory);
  console.log(`[import] 清单写入：${MANIFEST_PATH}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

// 多语言路由与 Hreflang（遵循 Google Search Central 多语言与多地区网站指南）。
// 语言列表、前缀与展示名全部派生自 src/i18n/locales.ts 注册表。
//
// 规则：
// 1. 服务端只按 URL 决定语言，不读 Accept-Language 或 Cookie，也不自动跳转，保证爬虫与分享链接拿到稳定内容。
// 2. 默认语言 zh-CN 挂在根路径 `/`，其余语言挂在 `/{prefix}`（zh-tw、ja、en）。
// 3. 别名前缀永久 301：/zh-cn、/zh-hans → 根路径；/zh-hant、/zh-hk、/zh-mo → /zh-tw。大小写不规范的前缀 301 到小写。
// 4. 每个页面输出全部语言版本的 hreflang（含自引用与同书写体系兜底），x-default 指向默认语言。

import {
  DEFAULT_LOCALE,
  LOCALE_DEFS,
  LOCALE_TO_PREFIX,
  type Locale,
} from './locales';

export {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_DEFS,
  LOCALE_INTL,
  LOCALE_LABELS,
  LOCALE_OG_MAP,
  LOCALE_PROMPTS,
  LOCALE_TO_PREFIX,
  getLocaleDef,
  isLocale,
  isTraditionalLocale,
  normalizeLocale,
  type Locale,
  type TraditionalLocale,
} from './locales';

/** 访客明确选择（切换语言或关闭提示）后写入，此后不再提示 */
export const LOCALE_STORAGE_KEY = 'logohub-locale';

/** 小写 URL 前缀（含别名）→ 规范语言 */
const PREFIX_TO_LOCALE = new Map<string, Locale>();
for (const def of LOCALE_DEFS) {
  if (def.prefix) PREFIX_TO_LOCALE.set(def.prefix, def.code);
  for (const alias of def.aliasPrefixes) PREFIX_TO_LOCALE.set(alias, def.code);
}

/**
 * 从 BCP 47 语言标签列表（如 navigator.languages）中挑出本站支持的第一个语言。
 * zh-HK / zh-MO / zh-TW 与其余 zh-Hant 统一归入 zh-TW（繁體中文）；其余中文归简体。
 */
export function matchLocale(tags: readonly string[]): Locale | undefined {
  for (const raw of tags) {
    const tag = raw.toLowerCase();
    if (/^zh-(hant|tw|hk|mo)\b/.test(tag) || /^zh-hant-(tw|hk|mo)\b/.test(tag)) return 'zh-TW';
    if (tag === 'zh' || tag.startsWith('zh-')) return 'zh-CN';
    if (tag === 'ja' || tag.startsWith('ja-')) return 'ja';
    if (tag === 'en' || tag.startsWith('en-')) return 'en';
  }
  return undefined;
}

export interface HreflangLink {
  hreflang: string;
  href: string;
}

function splitPathSuffix(input: string): { pathname: string; suffix: string } {
  const qIdx = input.indexOf('?');
  const hIdx = input.indexOf('#');
  let splitAt = input.length;
  if (qIdx !== -1 && qIdx < splitAt) splitAt = qIdx;
  if (hIdx !== -1 && hIdx < splitAt) splitAt = hIdx;
  return { pathname: input.slice(0, splitAt) || '/', suffix: input.slice(splitAt) };
}

/**
 * 从 URL pathname 中剥离语言前缀（含别名），返回规范语言与不带语言前缀的纯净路径（始终以 / 开头）
 */
export function stripLocalePrefix(inputPath: string): { locale: Locale; barePath: string } {
  if (!inputPath || inputPath === '/') return { locale: DEFAULT_LOCALE, barePath: '/' };

  const { pathname: rawPathname, suffix } = splitPathSuffix(inputPath);
  const normalizedPathname = rawPathname.startsWith('/') ? rawPathname : `/${rawPathname}`;

  // 快速短路：语言前缀首段只可能是 2 字母（/ja、/en）或 2 字母加连字符（/zh-tw），
  // 因此第 3 个字符只可能是结尾、'/' 或 '-'，跳过 /logo/*、/category/* 等 95% 路径的正则开销。
  if (normalizedPathname.length >= 3) {
    const c3 = normalizedPathname.charCodeAt(3);
    if (normalizedPathname.length === 3 || c3 === 47 /* '/' */ || c3 === 45 /* '-' */) {
      const slashIdx = normalizedPathname.indexOf('/', 1);
      const firstSeg = slashIdx === -1 ? normalizedPathname.slice(1) : normalizedPathname.slice(1, slashIdx);
      const locale = PREFIX_TO_LOCALE.get(firstSeg.toLowerCase());
      if (locale) {
        const rest = slashIdx === -1 ? '/' : normalizedPathname.slice(slashIdx) || '/';
        return { locale, barePath: `${rest}${suffix}` };
      }
    }
  }

  return { locale: DEFAULT_LOCALE, barePath: `${normalizedPathname}${suffix}` };
}

/**
 * 为任意站内路径附加对应语言前缀（默认语言保持根路径 `/`）
 */
export function localePath(path: string, locale: Locale): string {
  const { barePath } = stripLocalePrefix(path || '/');
  const split = splitPathSuffix(barePath);
  let pathname = split.pathname;

  if (!pathname.startsWith('/')) pathname = `/${pathname}`;
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }

  const prefix = LOCALE_TO_PREFIX[locale];
  if (!prefix) return `${pathname}${split.suffix}`;
  if (pathname === '/') return `${prefix}${split.suffix}`;
  return `${prefix}${pathname}${split.suffix}`;
}

export type RouteLocaleResolution =
  | { kind: 'ok'; locale: Locale }
  | { kind: 'redirect'; location: string; status: 301 }
  | { kind: 'not_found' };

/**
 * 校验动态路由 /[locale]/... 的语言参数：
 * 1. 别名前缀（/zh-cn、/zh-hans、/zh-hant）永久 301 到规范路径，避免同文多址被重复收录
 * 2. 大小写不规范（如 /EN/...、/zh-TW/...）永久 301 到全小写规范路径
 * 3. 非法语言前缀（如 /fr/...）返回 not_found，由页面渲染本地化 404，防止蜘蛛陷阱
 */
export function resolveRouteLocale(rawParam: string | undefined, url: URL): RouteLocaleResolution {
  if (!rawParam) return { kind: 'not_found' };
  const lower = rawParam.toLowerCase();
  const locale = PREFIX_TO_LOCALE.get(lower);
  if (!locale) return { kind: 'not_found' };

  const restSegments = url.pathname.split('/').filter(Boolean).slice(1);
  const restPath = restSegments.length > 0 ? `/${restSegments.join('/')}` : '/';
  const canonicalPrefix = LOCALE_TO_PREFIX[locale];

  if (canonicalPrefix !== `/${rawParam}`) {
    const target = restPath === '/' ? canonicalPrefix || '/' : `${canonicalPrefix}${restPath}`;
    return { kind: 'redirect', location: `${target}${url.search || ''}`, status: 301 };
  }

  return { kind: 'ok', locale };
}

/**
 * 当前路径的完整 Hreflang 双向互指集合：每种语言输出自身代码与同书写体系兜底代码
 * （zh-CN + zh-Hans、zh-HK、zh-TW + zh-Hant、ja、en），最后是指向默认语言的 x-default。
 * 每个语言版本输出的集合完全一致，满足自引用与双向互指要求。
 */
export function buildHreflangLinks(barePath: string, siteUrl: string): HreflangLink[] {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const links: HreflangLink[] = [];
  for (const def of LOCALE_DEFS) {
    const href = `${cleanSite}${localePath(barePath, def.code)}`;
    for (const code of def.hreflang) links.push({ hreflang: code, href });
  }
  links.push({ hreflang: 'x-default', href: `${cleanSite}${localePath(barePath, DEFAULT_LOCALE)}` });
  return links;
}

/** 全部语言版本的完整页面地址（API、MCP 的 alternates 字段与 llms.txt 共用） */
export function buildLocaleAlternates(barePath: string, siteUrl: string): Record<Locale, string> {
  const cleanSite = siteUrl.endsWith('/') ? siteUrl.replace(/\/+$/, '') : siteUrl;
  const out = {} as Record<Locale, string>;
  for (let i = 0; i < LOCALE_DEFS.length; i++) {
    const def = LOCALE_DEFS[i];
    out[def.code] = `${cleanSite}${localePath(barePath, def.code)}`;
  }
  return out;
}

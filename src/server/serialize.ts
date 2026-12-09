import { buildLocaleAlternates, DEFAULT_LOCALE, LOCALES, normalizeLocale, type Locale } from '../i18n/config';
import { localizeLogo } from '../i18n/dictionaries';
import { buildLogoUrls, logoPagePath } from './assets';
import type { SortOption, SortOrder } from './db';
import { getSiteUrl } from './site';
import type { LogoItem } from './types';

/** 解析查询串里的正整数参数，非法值（NaN/负数/非数字）一律忽略并使用默认值。 */
export function parsePositiveInt(value: string | null): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : undefined;
}

/** 解析 sort 查询参数：只认 latest / name，其余回退默认排序。 */
export function parseSort(value: string | null): SortOption {
  const normalized = value?.trim();
  return normalized === 'latest' || normalized === 'name' ? normalized : 'default';
}

/** 解析 order 查询参数：只认 asc / desc，其余返回 undefined（使用该排序的自然方向）。 */
export function parseOrder(value: string | null): SortOrder | undefined {
  const normalized = value?.trim().toLowerCase();
  return normalized === 'asc' || normalized === 'desc' ? normalized : undefined;
}

/** 对外只读 API 的单次返回上限：避免 Agent 一次性拉走全库元数据或源码。 */
export const PUBLIC_API_LIMIT_MAX = 20;

/** 对外 API 的 limit：缺省即封顶值，显式传入则取较小者。 */
export function publicLimit(value: string | null, fallback = PUBLIC_API_LIMIT_MAX): number {
  const parsed = parsePositiveInt(value);
  return Math.min(parsed ?? fallback, PUBLIC_API_LIMIT_MAX);
}

/**
 * 对外 API 的 offset 上限：分页是给正常翻页用的，
 * 不设上限就等于把 `?offset=0,20,40…` 变成可无限枚举的全库抽取接口（爬虫陷阱与抓取预算黑洞）。
 */
export const PUBLIC_API_OFFSET_MAX = 1000;

export function publicOffset(value: string | null): number | undefined {
  const parsed = parsePositiveInt(value);
  return parsed === undefined ? undefined : Math.min(parsed, PUBLIC_API_OFFSET_MAX);
}

/** 检索词的长度与词数上限：限制单次检索的计算量，也避免 URL 与日志被超长参数撑大。 */
export const SEARCH_QUERY_MAX_LENGTH = 100;
export const SEARCH_QUERY_MAX_TERMS = 8;

/**
 * 归一化检索词：去掉控制字符、折叠空白、限制词数与长度（按码位截断，不切断代理对）。
 * 搜索页的规范 URL、API 与检索索引共用这一规则，保证同一查询只有一种写法。
 */
export function normalizeSearchText(value: string): string {
  const terms = value
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, SEARCH_QUERY_MAX_TERMS)
    .join(' ');
  return Array.from(terms).slice(0, SEARCH_QUERY_MAX_LENGTH).join('').trim();
}

/**
 * 解析 q 参数：缺省（未提供）表示列表模式，返回 null；
 * 提供了但归一化后为空则返回空字符串，由调用方决定 400。
 */
export function parseQuery(value: string | null): string | null {
  if (value === null) return null;
  return normalizeSearchText(value);
}

export type LocaleParseResult = { ok: true; locale: Locale } | { ok: false; error: 'invalid_locale' };

/**
 * 解析 HTTP API 的 lang 参数：缺省为默认语言；大小写不敏感（zh-hk 与 ZH-HK 等价）；
 * 不支持的取值返回错误，由路由返回 400，避免静默回退让调用方误以为拿到了目标语言。
 */
export function parseLocale(value: string | null): LocaleParseResult {
  if (value === null || value.trim() === '') return { ok: true, locale: DEFAULT_LOCALE };
  const locale = normalizeLocale(value);
  return locale ? { ok: true, locale } : { ok: false, error: 'invalid_locale' };
}

export function invalidLocaleResponse(): Response {
  return jsonResponse({ error: 'invalid_locale', supported: LOCALES }, 400);
}

/**
 * 对外品牌 JSON（HTTP API 与 MCP 共用的唯一实现）：
 * - locale：本条内容所属的语言版本；name / enName / categoryName / description / tags 为该语言的值
 * - nameZhCN：简体原名，便于跨语言对齐
 * - urls.page：该语言的详情页路径；alternates：全部语言版本详情页的完整地址
 * 列表默认不内联 SVG 源码（主图 / 暗底 / 字标），需要时 includeSvg=true。
 */
export function toLocalizedPublicLogo(logo: LogoItem, locale: Locale, includeSvg: boolean) {
  const loc = localizeLogo(logo, locale);
  const { svgContent, darkSvgContent, wordmarkSvgContent, localized: _localized, svgMeta: _svgMeta, ...rest } = logo;
  const base = {
    ...rest,
    locale,
    name: loc.displayName,
    enName: loc.secondaryName,
    ...(loc.localizedAliases.length > 0 ? { aliases: loc.localizedAliases } : {}),
    nameZhCN: logo.name,
    categoryName: loc.localizedCategoryName,
    description: loc.localizedDescription,
    tags: loc.localizedTags,
    urls: buildLogoUrls(logo, locale),
    alternates: buildLocaleAlternates(logoPagePath(logo.slug), getSiteUrl()),
  };
  return includeSvg ? { ...base, svgContent, darkSvgContent, wordmarkSvgContent } : base;
}

export function jsonResponse(data: unknown, status = 200, maxAge = 60): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=${maxAge}`,
      'X-Robots-Tag': 'noindex',
    },
  });
}

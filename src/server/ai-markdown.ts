// /ai/api.md、/ai/mcp.md、/ai/skills/SKILL.md 及其各语言版本（/{prefix}/ai/...）的统一响应。
// 页面「复制 Markdown」与 AI 直接抓取取用同一份内容，语言由 URL 前缀决定。
import skillEn from '../data/skills/SKILL.en.md?raw';
import skillJa from '../data/skills/SKILL.ja.md?raw';
import skillZhCN from '../data/skills/SKILL.md?raw';
import skillZhTW from '../data/skills/SKILL.zh-TW.md?raw';
import { aiDocMarkdown, buildAiDoc } from '../data/ai/docs';
import { buildLocaleAlternates, resolveRouteLocale, type Locale } from '../i18n/config';
import { getSiteUrl } from './site';

const SKILL_SOURCES: Record<Locale, string> = {
  'zh-CN': skillZhCN,
  'zh-TW': skillZhTW,
  ja: skillJa,
  en: skillEn,
};

/** Link 头声明全部语言版本（非 HTML 资源的 hreflang 写法），与页面 head 的集合一致 */
function alternateLinkHeader(barePath: string): string {
  const alternates = buildLocaleAlternates(barePath, getSiteUrl());
  return Object.entries(alternates)
    .map(([locale, href]) => `<${encodeURI(href)}>; rel="alternate"; hreflang="${locale}"`)
    .join(', ');
}

function markdownResponse(body: string, locale: Locale, barePath: string): Response {
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Language': locale,
      'Cache-Control': 'public, max-age=600, s-maxage=600',
      'X-Robots-Tag': 'noindex',
      Link: alternateLinkHeader(barePath),
    },
  });
}

export function aiDocMarkdownResponse(slug: 'api' | 'mcp', locale: Locale): Response {
  return markdownResponse(aiDocMarkdown(buildAiDoc(slug, getSiteUrl(), locale), locale), locale, `/ai/${slug}.md`);
}

/** 技能文件按环境注入站点根地址：开发输出本地地址，生产输出权威域名。 */
export function skillMarkdownResponse(locale: Locale): Response {
  const body = SKILL_SOURCES[locale].replaceAll('{SITE_URL}', getSiteUrl());
  return markdownResponse(body, locale, '/ai/skills/SKILL.md');
}

/** [locale] 动态路由的语言校验：别名与大小写 301，非法前缀 404，合法时交给 render 生成响应 */
export function withRouteLocale(rawParam: string | undefined, url: URL, render: (locale: Locale) => Response): Response {
  const resolved = resolveRouteLocale(rawParam, url);
  if (resolved.kind === 'redirect') {
    return new Response(null, { status: resolved.status, headers: { Location: resolved.location } });
  }
  if (resolved.kind === 'not_found') {
    return new Response('404 Not Found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
    });
  }
  return render(resolved.locale);
}

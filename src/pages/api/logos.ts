import type { APIRoute } from 'astro';
import { searchLogos } from '../../server/db';
import {
  invalidLocaleResponse,
  jsonResponse,
  parseLocale,
  parseQuery,
  parseOrder,
  parseSort,
  publicLimit,
  publicOffset,
  toLocalizedPublicLogo,
} from '../../server/serialize';

export const GET: APIRoute = ({ url }) => {
  const params = url.searchParams;
  const includeSvg = params.get('include') === 'svg';
  const lang = parseLocale(params.get('lang'));
  if (!lang.ok) return invalidLocaleResponse();

  // 未提供 q 是正常的列表模式；提供了却只有空白字符属于非法查询，与 /api/search 保持一致返回 400。
  const q = parseQuery(params.get('q'));
  if (q === '') {
    return jsonResponse({ error: 'missing_query', locale: lang.locale, items: [], total: 0 }, 400);
  }

  const result = searchLogos({
    q: q ?? undefined,
    category: params.get('category') ?? undefined,
    sort: parseSort(params.get('sort')),
    order: parseOrder(params.get('order')),
    limit: publicLimit(params.get('limit')),
    offset: publicOffset(params.get('offset')),
    includeContent: includeSvg,
    locale: lang.locale,
  });

  return jsonResponse({
    locale: lang.locale,
    total: result.total,
    limit: result.limit,
    offset: result.offset,
    items: result.items.map((logo) => toLocalizedPublicLogo(logo, lang.locale, includeSvg)),
  });
};

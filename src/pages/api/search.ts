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
  const lang = parseLocale(params.get('lang'));
  if (!lang.ok) return invalidLocaleResponse();

  const q = parseQuery(params.get('q')) ?? '';
  if (!q) {
    return jsonResponse({ error: 'missing_query', locale: lang.locale, items: [], total: 0 }, 400);
  }

  const result = searchLogos({
    q,
    category: params.get('category') ?? undefined,
    sort: parseSort(params.get('sort')),
    order: parseOrder(params.get('order')),
    limit: publicLimit(params.get('limit')),
    offset: publicOffset(params.get('offset')),
    locale: lang.locale,
  });

  return jsonResponse({
    locale: lang.locale,
    query: q,
    total: result.total,
    limit: result.limit,
    offset: result.offset,
    items: result.items.map((logo) => toLocalizedPublicLogo(logo, lang.locale, false)),
  });
};

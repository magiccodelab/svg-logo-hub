import type { APIRoute } from 'astro';
import { getLogoBySlug, getRelatedLogos } from '../../../server/db';
import { invalidLocaleResponse, jsonResponse, parseLocale, toLocalizedPublicLogo } from '../../../server/serialize';

export const GET: APIRoute = ({ params, url }) => {
  const lang = parseLocale(url.searchParams.get('lang'));
  if (!lang.ok) return invalidLocaleResponse();

  const slug = params.slug;
  const logo = slug ? getLogoBySlug(slug, lang.locale) : undefined;

  if (!logo) {
    return jsonResponse({ error: 'not_found', locale: lang.locale, slug: slug ?? null }, 404, 0);
  }

  return jsonResponse(
    {
      locale: lang.locale,
      logo: toLocalizedPublicLogo(logo, lang.locale, true),
      related: getRelatedLogos(logo.slug, 4, lang.locale).map((item) => toLocalizedPublicLogo(item, lang.locale, false)),
    },
    200,
    300
  );
};

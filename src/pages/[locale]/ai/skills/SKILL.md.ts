import type { APIRoute } from 'astro';
import { skillMarkdownResponse, withRouteLocale } from '../../../../server/ai-markdown';

export const GET: APIRoute = ({ params, url }) =>
  withRouteLocale(params.locale, url, (locale) => skillMarkdownResponse(locale));

import type { APIRoute } from 'astro';
import { aiDocMarkdownResponse, withRouteLocale } from '../../../server/ai-markdown';

export const GET: APIRoute = ({ params, url }) =>
  withRouteLocale(params.locale, url, (locale) => aiDocMarkdownResponse('api', locale));

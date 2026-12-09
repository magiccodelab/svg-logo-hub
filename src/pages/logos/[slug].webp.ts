import type { APIRoute } from 'astro';
import { rasterResponse } from '../../server/raster';

export const GET: APIRoute = ({ params }) => rasterResponse(params.slug, 'webp');

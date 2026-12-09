import type { APIRoute } from 'astro';
import { rasterResponse } from '../../server/raster';

// 与 .jpg 等价，仅保留扩展名兼容。
export const GET: APIRoute = ({ params }) => rasterResponse(params.slug, 'jpeg');

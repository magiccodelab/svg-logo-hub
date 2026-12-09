import type { APIRoute } from 'astro';
import { getStats } from '../../server/db';
import { jsonResponse } from '../../server/serialize';

export const GET: APIRoute = () => jsonResponse(getStats(), 200, 300);

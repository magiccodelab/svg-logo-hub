import type { APIRoute } from 'astro';
import { isDatabaseReady, resolveDbPath } from '../../server/db';
import { getStats } from '../../server/db';
import { jsonResponse } from '../../server/serialize';

export const GET: APIRoute = () => {
  const ready = isDatabaseReady();
  const stats = ready ? getStats() : null;
  return jsonResponse(
    {
      status: ready ? 'ok' : 'degraded',
      database: {
        ready,
        path: resolveDbPath(),
        total: stats?.total ?? 0,
        seededAt: stats?.lastUpdated ?? null,
      },
      runtime: {
        bun: typeof Bun !== 'undefined' ? Bun.version : null,
        node: process.version,
      },
    },
    ready ? 200 : 503,
    0
  );
};

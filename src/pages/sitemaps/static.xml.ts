import type { APIRoute } from 'astro';
import { buildStaticSitemapArtifact, serveArtifactResponse } from '../../server/bulk-artifacts';

/**
 * 站点地图索引中的静态与分类入口子地图。
 */
export const GET: APIRoute = async (context) => {
  return serveArtifactResponse(buildStaticSitemapArtifact(), context?.request);
};

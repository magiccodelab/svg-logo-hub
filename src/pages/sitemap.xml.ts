import type { APIRoute } from 'astro';
import { buildSitemapIndexArtifact, serveArtifactResponse } from '../server/bulk-artifacts';

/**
 * 站点地图根索引（sitemapindex）：按模块与分类拆分子地图。
 */
export const GET: APIRoute = async (context) => {
  return serveArtifactResponse(buildSitemapIndexArtifact(), context?.request);
};

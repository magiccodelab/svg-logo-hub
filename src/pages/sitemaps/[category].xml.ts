import type { APIRoute } from 'astro';
import { buildCategorySitemapArtifact, serveArtifactResponse } from '../../server/bulk-artifacts';

/**
 * 分类子地图：包含该分类下全部品牌详情页的各语言版本与 Google 图像扩展（SVG + 1024px PNG）。
 */
export const GET: APIRoute = async (context) => {
  const category = context?.params?.category?.trim() ?? '';
  const artifact = buildCategorySitemapArtifact(category);
  if (!artifact) {
    return new Response('Not Found', { status: 404 });
  }
  return serveArtifactResponse(artifact, context?.request);
};

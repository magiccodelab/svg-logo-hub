import type { APIRoute } from 'astro';
import { buildLlmsTxtArtifact, serveArtifactResponse } from '../server/bulk-artifacts';

/**
 * 符合 llmstxt.org 标准的 AI 智能体上下文索引清单（llms.txt）
 * 采用按入库版本分块流式落盘与零堆内存文件句柄回放，消除高并发抓取下的对象分配峰值。
 */
export const GET: APIRoute = async (context) => {
  return serveArtifactResponse(buildLlmsTxtArtifact(), context?.request);
};

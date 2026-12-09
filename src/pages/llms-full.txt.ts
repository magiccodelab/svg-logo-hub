import type { APIRoute } from 'astro';
import { buildLlmsFullTxtArtifact, serveArtifactResponse } from '../server/bulk-artifacts';

/**
 * 完整大模型知识库（llms-full.txt）：
 * 面向 LLM 单文件全量摄入与 RAG 向量知识库构建，按入库版本落盘并支持 ETag/304 与 gzip 零堆内存直出。
 */
export const GET: APIRoute = async (context) => {
  return serveArtifactResponse(buildLlmsFullTxtArtifact(), context?.request);
};

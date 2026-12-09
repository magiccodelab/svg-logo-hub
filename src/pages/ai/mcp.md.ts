import type { APIRoute } from 'astro';
import { aiDocMarkdownResponse } from '../../server/ai-markdown';

// 供「复制 Markdown」与 AI 直接抓取：同一份文档数据渲染为 Markdown（默认语言）。
export const GET: APIRoute = () => aiDocMarkdownResponse('mcp', 'zh-CN');

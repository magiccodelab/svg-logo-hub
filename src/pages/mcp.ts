import type { APIRoute } from 'astro';
import { handleMcpRequest } from '../server/mcp';

// Streamable HTTP 协议端点：无 HTML，只处理 MCP 报文。
export const GET: APIRoute = ({ request }) => handleMcpRequest(request);
export const POST: APIRoute = ({ request }) => handleMcpRequest(request);
export const DELETE: APIRoute = ({ request }) => handleMcpRequest(request);

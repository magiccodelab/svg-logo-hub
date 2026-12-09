// 全局中间件：对只读 API、MCP 端点与即时栅格图做每 IP 限流，并统一补齐跨域头。
// 仅按路径判断，不做 URL 级 matcher；HTML 页面与静态矢量文件直接透传。
import { defineMiddleware } from 'astro:middleware';
import {
  checkRateLimit,
  corsHeaders,
  getClientIp,
  isRateLimitedRequest,
  needsCors,
} from './server/rate-limit';

// 长期运行守护：每 5 分钟在后台触发一次非阻塞垃圾回收，促使 JavaScriptCore 向 OS 归还未使用的物理页
if (typeof (globalThis as unknown as { Bun?: { gc?: (sync: boolean) => void } }).Bun?.gc === 'function') {
  const gcTimer = setInterval(() => {
    (globalThis as unknown as { Bun: { gc: (sync: boolean) => void } }).Bun.gc(false);
  }, 5 * 60 * 1000);
  gcTimer.unref?.();
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const limited = isRateLimitedRequest(pathname, context.request.method);
  const cors = needsCors(pathname);

  // 跨域预检不消耗令牌，直接应答。
  if (context.request.method === 'OPTIONS' && cors) {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }

  // HTML 页面与静态矢量：零开销透传。
  if (!limited && !cors) return next();

  let socketAddress: string | null = null;
  try {
    socketAddress = context.clientAddress ?? null;
  } catch {
    socketAddress = null;
  }

  let rateHeaders: Record<string, string> = {};

  if (limited) {
    const result = checkRateLimit(getClientIp(context.request, socketAddress));

    if (!result.allowed) {
      return new Response(
        JSON.stringify(
          { error: 'rate_limited', limit: result.limit, retryAfter: result.retryAfter },
          null,
          2
        ),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Retry-After': String(result.retryAfter),
            'X-RateLimit-Limit': String(result.limit),
            'X-RateLimit-Remaining': '0',
            ...(cors ? corsHeaders() : {}),
          },
        }
      );
    }

    rateHeaders = {
      'X-RateLimit-Limit': String(result.limit),
      'X-RateLimit-Remaining': String(result.remaining),
    };
  }

  const response = await next();
  const extra = { ...rateHeaders, ...(cors ? corsHeaders() : {}) };
  if (Object.keys(extra).length === 0) return response;

  const merged = new Headers(response.headers);
  for (const [key, value] of Object.entries(extra)) {
    merged.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: merged,
  });
});

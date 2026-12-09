// 进程内令牌桶限流：每 IP 20 rps，容量 20。
// 只覆盖有计算或数据成本的请求（只读 API、MCP 协议报文、即时栅格图、检索页）；
// 普通 HTML 页面、静态 SVG 与已知零成本的方法级拒绝（如 /mcp 的 GET/DELETE 405）不消耗令牌。
// 真实客户端 IP 需按部署方式显式开启 TRUST_PROXY，默认不信任任何转发头。
import { stripLocalePrefix } from '../i18n/config';
import { matchRasterPath } from './assets';

export const RATE_LIMIT = 20;
const WINDOW_MS = 1000;
const IDLE_MS = 60_000;
const SWEEP_EVERY = 256;

interface Bucket {
  tokens: number;
  updatedAt: number;
}

const buckets = new Map<string, Bucket>();
let callsSinceSweep = 0;

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  /** 需要等待的秒数，仅在 allowed=false 时有意义。 */
  retryAfter: number;
}

function sweep(now: number): void {
  callsSinceSweep += 1;
  if (callsSinceSweep < SWEEP_EVERY) return;
  callsSinceSweep = 0;
  for (const [key, bucket] of buckets) {
    if (now - bucket.updatedAt > IDLE_MS) buckets.delete(key);
  }
}

/** 消费一个令牌；超限时返回 allowed=false 与建议等待秒数。 */
export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  sweep(now);

  const refillPerMs = RATE_LIMIT / WINDOW_MS;
  const bucket = buckets.get(key) ?? { tokens: RATE_LIMIT, updatedAt: now };
  const elapsed = now - bucket.updatedAt;
  if (elapsed > 0) {
    bucket.tokens = Math.min(RATE_LIMIT, bucket.tokens + elapsed * refillPerMs);
    bucket.updatedAt = now;
  }

  if (bucket.tokens >= 1) {
    bucket.tokens -= 1;
    buckets.set(key, bucket);
    return {
      allowed: true,
      limit: RATE_LIMIT,
      remaining: Math.floor(bucket.tokens),
      retryAfter: 0,
    };
  }

  buckets.set(key, bucket);
  return {
    allowed: false,
    limit: RATE_LIMIT,
    remaining: 0,
    retryAfter: Math.max(1, Math.ceil((1 - bucket.tokens) / RATE_LIMIT)),
  };
}

/** 测试与运行观测用：清空当前所有桶。 */
export function resetRateLimits(): void {
  buckets.clear();
  callsSinceSweep = 0;
}

/**
 * 转发头信任模式，由 `TRUST_PROXY` 环境变量控制：
 * - `off`（默认）：只认套接字地址；转发头可被客户端任意伪造，源站可直连时必须用这个；
 * - `cloudflare`：只认 Cloudflare 边缘写入并覆盖的 `cf-connecting-ip`，缺失则回退套接字地址；
 * - `forwarded`：认 `X-Forwarded-For` 首跳与 `X-Real-IP`，仅当反向代理会自行覆盖这些头时使用。
 */
export type ProxyTrustMode = 'off' | 'cloudflare' | 'forwarded';

export function proxyTrustMode(): ProxyTrustMode {
  const raw = process.env.TRUST_PROXY?.trim().toLowerCase();
  return raw === 'cloudflare' || raw === 'forwarded' ? raw : 'off';
}

/** 客户端标识：默认取套接字地址；只有显式开启 TRUST_PROXY 才采信转发头。 */
export function getClientIp(request: Request, socketAddress?: string | null): string {
  const socket = socketAddress?.trim() || 'unknown';
  const mode = proxyTrustMode();

  if (mode === 'cloudflare') {
    return request.headers.get('cf-connecting-ip')?.trim() || socket;
  }

  if (mode === 'forwarded') {
    const forwarded = request.headers.get('x-forwarded-for');
    const first = forwarded?.split(',')[0]?.trim();
    return first || request.headers.get('x-real-ip')?.trim() || socket;
  }

  return socket;
}

/** 需要开放跨域读取的路径：/api/*、/mcp、/logos/*.{png,jpg,jpeg,webp}。 */
function isCorsPath(pathname: string): boolean {
  if (pathname === '/mcp') return true;
  if (pathname === '/api' || pathname.startsWith('/api/')) return true;
  return matchRasterPath(pathname) !== null;
}

/** 检索页（/search 及各语言前缀）：每次请求都会执行检索并渲染，与 API 一样按 IP 限流；HTML 本身不跨域。 */
export function isSearchPagePath(pathname: string): boolean {
  return stripLocalePrefix(pathname).barePath === '/search';
}

/** 限流的作用路径：跨域路径与检索页。 */
export function isRateLimitedPath(pathname: string): boolean {
  return isCorsPath(pathname) || isSearchPagePath(pathname);
}

/**
 * MCP 无状态协议端点对 GET / HEAD / DELETE 固定返回 405（见 AGENTS.md 9.3），
 * 这类请求不读写数据库也不做渲染，消耗令牌只会让攻击者用空请求挤掉正常 POST。
 */
function isZeroCostMethod(pathname: string, method: string): boolean {
  if (pathname !== '/mcp') return false;
  const normalized = method.toUpperCase();
  return normalized === 'GET' || normalized === 'HEAD' || normalized === 'DELETE';
}

/** 需要消耗限流令牌的请求：路径命中且不属于已知的零成本拒绝。 */
export function isRateLimitedRequest(pathname: string, method: string): boolean {
  return isRateLimitedPath(pathname) && !isZeroCostMethod(pathname, method);
}

/** 需要开放跨域读取的路径：只读 API、MCP 协议端点、栅格图。 */
export function needsCors(pathname: string): boolean {
  return isCorsPath(pathname);
}

export function corsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version',
    'Access-Control-Max-Age': '86400',
  };
}

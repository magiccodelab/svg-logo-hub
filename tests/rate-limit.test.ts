import { beforeEach, describe, expect, it } from 'bun:test';
import {
  RATE_LIMIT,
  checkRateLimit,
  getClientIp,
  isRateLimitedPath,
  isRateLimitedRequest,
  needsCors,
  resetRateLimits,
} from '../src/server/rate-limit';

beforeEach(() => resetRateLimits());

/** 在指定 TRUST_PROXY 模式下执行；结束后恢复原值，避免测试互相污染。 */
function withProxyTrust<T>(mode: string | undefined, run: () => T): T {
  const original = process.env.TRUST_PROXY;
  if (mode === undefined) delete process.env.TRUST_PROXY;
  else process.env.TRUST_PROXY = mode;
  try {
    return run();
  } finally {
    if (original === undefined) delete process.env.TRUST_PROXY;
    else process.env.TRUST_PROXY = original;
  }
}

describe('令牌桶限流', () => {
  it('容量 20：第 20 次通过，第 21 次 429', () => {
    const now = 1_700_000_000_000;
    for (let i = 0; i < RATE_LIMIT; i++) {
      expect(checkRateLimit('1.2.3.4', now).allowed).toBe(true);
    }

    const denied = checkRateLimit('1.2.3.4', now);
    expect(denied.allowed).toBe(false);
    expect(denied.remaining).toBe(0);
    expect(denied.retryAfter).toBeGreaterThanOrEqual(1);
  });

  it('不同 IP 互不影响', () => {
    const now = 1_700_000_000_000;
    for (let i = 0; i < RATE_LIMIT; i++) checkRateLimit('a', now);
    expect(checkRateLimit('a', now).allowed).toBe(false);
    expect(checkRateLimit('b', now).allowed).toBe(true);
  });

  it('按时间线性补充令牌', () => {
    const start = 1_700_000_000_000;
    for (let i = 0; i < RATE_LIMIT; i++) checkRateLimit('c', start);
    expect(checkRateLimit('c', start).allowed).toBe(false);

    // 20 rps：每 50ms 补 1 个令牌
    const refilled = checkRateLimit('c', start + 50);
    expect(refilled.allowed).toBe(true);
  });

  it('剩余量随消耗递减', () => {
    const now = 1_700_000_000_000;
    const first = checkRateLimit('d', now);
    const second = checkRateLimit('d', now);
    expect(first.remaining).toBe(RATE_LIMIT - 1);
    expect(second.remaining).toBe(RATE_LIMIT - 2);
    expect(first.limit).toBe(RATE_LIMIT);
  });
});

describe('客户端 IP 解析', () => {
  it('默认不信任任何转发头，只认套接字地址', () => {
    withProxyTrust(undefined, () => {
      const request = new Request('http://localhost/mcp', {
        headers: {
          'cf-connecting-ip': '203.0.113.9',
          'x-forwarded-for': '198.51.100.7, 10.0.0.1',
          'x-real-ip': '198.51.100.8',
        },
      });
      expect(getClientIp(request, '127.0.0.1')).toBe('127.0.0.1');
    });
  });

  it('TRUST_PROXY=off 时伪造转发头无法改变身份', () => {
    withProxyTrust('off', () => {
      const request = new Request('http://localhost/api/stats', {
        headers: { 'x-forwarded-for': '203.0.113.250' },
      });
      expect(getClientIp(request, '10.0.0.9')).toBe('10.0.0.9');
    });
  });

  it('TRUST_PROXY=cloudflare 只认 cf-connecting-ip', () => {
    withProxyTrust('cloudflare', () => {
      const request = new Request('http://localhost/mcp', {
        headers: {
          'cf-connecting-ip': '203.0.113.9',
          'x-forwarded-for': '198.51.100.7',
        },
      });
      expect(getClientIp(request, '10.0.0.9')).toBe('203.0.113.9');
    });
  });

  it('TRUST_PROXY=cloudflare 缺少专用头时回退套接字地址，不采信 XFF', () => {
    withProxyTrust('cloudflare', () => {
      const request = new Request('http://localhost/mcp', {
        headers: { 'x-forwarded-for': '198.51.100.7' },
      });
      expect(getClientIp(request, '10.0.0.9')).toBe('10.0.0.9');
    });
  });

  it('TRUST_PROXY=forwarded 取 XFF 首跳，其次 X-Real-IP，最后套接字', () => {
    withProxyTrust('forwarded', () => {
      const chained = new Request('http://localhost/api/stats', {
        headers: { 'x-forwarded-for': '198.51.100.7, 10.0.0.1' },
      });
      expect(getClientIp(chained, '10.0.0.9')).toBe('198.51.100.7');

      const realOnly = new Request('http://localhost/api/stats', {
        headers: { 'x-real-ip': '198.51.100.8' },
      });
      expect(getClientIp(realOnly, '10.0.0.9')).toBe('198.51.100.8');

      expect(getClientIp(new Request('http://localhost/api/stats'), '10.0.0.9')).toBe('10.0.0.9');
    });
  });

  it('非法 TRUST_PROXY 值按 off 处理', () => {
    withProxyTrust('yes-please', () => {
      const request = new Request('http://localhost/api/stats', {
        headers: { 'x-forwarded-for': '203.0.113.250' },
      });
      expect(getClientIp(request, '10.0.0.9')).toBe('10.0.0.9');
    });
  });

  it('无套接字地址时使用 unknown', () => {
    withProxyTrust(undefined, () => {
      expect(getClientIp(new Request('http://localhost/api/stats'), null)).toBe('unknown');
    });
  });
});

describe('限流路径与请求范围', () => {
  it('覆盖 API、MCP 与栅格图', () => {
    expect(isRateLimitedPath('/api/search')).toBe(true);
    expect(isRateLimitedPath('/api')).toBe(true);
    expect(isRateLimitedPath('/mcp')).toBe(true);
    expect(isRateLimitedPath('/logos/alipay.png')).toBe(true);
    expect(isRateLimitedPath('/logos/alipay.webp')).toBe(true);
  });

  it('不限 HTML 与静态矢量', () => {
    expect(isRateLimitedPath('/')).toBe(false);
    expect(isRateLimitedPath('/ai/api')).toBe(false);
    expect(isRateLimitedPath('/logos/alipay.svg')).toBe(false);
    expect(isRateLimitedPath('/logos/library/svglogo/pay/alipay.svg')).toBe(false);
  });

  it('MCP 无状态的 GET/HEAD/DELETE 属于零成本拒绝，不消耗令牌', () => {
    expect(isRateLimitedRequest('/mcp', 'GET')).toBe(false);
    expect(isRateLimitedRequest('/mcp', 'head')).toBe(false);
    expect(isRateLimitedRequest('/mcp', 'DELETE')).toBe(false);
    expect(isRateLimitedRequest('/mcp', 'POST')).toBe(true);
  });

  it('其余限流路径的所有方法都消耗令牌', () => {
    expect(isRateLimitedRequest('/api/stats', 'GET')).toBe(true);
    expect(isRateLimitedRequest('/logos/alipay.png', 'GET')).toBe(true);
    expect(isRateLimitedRequest('/', 'GET')).toBe(false);
  });

  it('CORS 范围与限流路径一致', () => {
    expect(needsCors('/api/logos')).toBe(true);
    expect(needsCors('/mcp')).toBe(true);
    expect(needsCors('/logos/alipay.jpg')).toBe(true);
    expect(needsCors('/logo/alipay')).toBe(false);
  });
});

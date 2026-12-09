// LogoHub 原生 Bun 生产服务器入口（由 logohub-bun-adapter 编译为 dist/server/entry.mjs）：
// 1. 直接基于 Bun.serve() 原生 Web Request/Response 运行，零 Node IncomingMessage/ServerResponse 桥接损耗；
// 2. 静态矢量与构建产物按前缀精准命中 Bun.file() 零拷贝 sendfile，动态路由零 fs.stat 系统调用；
// 3. /api/*、/mcp、栅格图、robots.txt、sitemap*.xml、llms*.txt、/ai/*.md 直走轻量函数快路径，跳过 Astro 渲染上下文；
// 4. HTML 页面支持同 URL 并发合并（Singleflight）与严格受控的 4MB 双层 Gzip 压缩内存 LRU 缓存（3.5MB 规范页 + 512KB 搜索页）。
import { existsSync, readdirSync, statSync } from 'node:fs';
import { extname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from 'astro/app/entrypoint';
import { setGetEnv } from 'astro/env/setup';
import { aiDocMarkdownResponse, skillMarkdownResponse, withRouteLocale } from './ai-markdown';
import { matchRasterPath } from './assets';
import {
  buildCategorySitemapArtifact,
  buildLlmsFullTxtArtifact,
  buildLlmsTxtArtifact,
  buildSitemapIndexArtifact,
  buildStaticSitemapArtifact,
  serveArtifactResponse,
} from './bulk-artifacts';
import {
  getLogoBySlug,
  getRelatedLogos,
  getSeedRevision,
  getStats,
  isDatabaseReady,
  resolveDbPath,
  searchLogos,
} from './db';
import { handleMcpRequest } from './mcp';
import { rasterResponse } from './raster';
import {
  checkRateLimit,
  corsHeaders,
  getClientIp,
  isRateLimitedRequest,
  needsCors,
} from './rate-limit';
import {
  invalidLocaleResponse,
  parseLocale,
  parseOrder,
  parseQuery,
  parseSort,
  publicLimit,
  publicOffset,
  toLocalizedPublicLogo,
} from './serialize';
import { getSiteUrl } from './site';

setGetEnv((key) => process.env[key]);

const app = createApp({ streaming: false });

const SERVER_DIR = resolve(fileURLToPath(new URL('.', import.meta.url)));
const CLIENT_DIR = resolve(SERVER_DIR, '../client');

// 收集 dist/client 顶层静态文件名集合（如 /favicon.ico、/og-cover.png），避免对动态页面做磁盘探测
const ROOT_STATIC_FILES = new Set<string>();
if (existsSync(CLIENT_DIR)) {
  try {
    for (const entry of readdirSync(CLIENT_DIR)) {
      if (entry.startsWith('.') || entry === '_prebaked') continue;
      const full = join(CLIENT_DIR, entry);
      if (statSync(full).isFile()) {
        ROOT_STATIC_FILES.add(`/${entry}`);
      }
    }
  } catch {}
}

const MIME_BY_EXT: Record<string, string> = {
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

// 周期性触发非阻塞 GC，促使 JSC 归还空闲物理页
if (typeof Bun !== 'undefined' && typeof Bun.gc === 'function') {
  const timer = setInterval(() => {
    Bun.gc(false);
  }, 5 * 60 * 1000);
  timer.unref?.();
}

// ---------------- 双层受控 Gzip HTML 页面缓存（总上限严格 <= 4.0 MB） ----------------
interface CompressedHtmlEntry {
  gzip: Uint8Array;
  cacheControl: string;
}

class BoundedGzipCache {
  private readonly map = new Map<string, CompressedHtmlEntry>();
  private bytes = 0;

  constructor(private readonly maxBytes: number) {}

  get(key: string): CompressedHtmlEntry | undefined {
    const hit = this.map.get(key);
    if (!hit) return undefined;
    this.map.delete(key);
    this.map.set(key, hit);
    return hit;
  }

  set(key: string, entry: CompressedHtmlEntry): void {
    const existing = this.map.get(key);
    if (existing) {
      this.bytes -= existing.gzip.byteLength;
      this.map.delete(key);
    }
    if (entry.gzip.byteLength > this.maxBytes) return;
    this.map.set(key, entry);
    this.bytes += entry.gzip.byteLength;
    while (this.bytes > this.maxBytes) {
      const oldest = this.map.keys().next();
      if (oldest.done) break;
      const victim = this.map.get(oldest.value);
      this.map.delete(oldest.value);
      if (victim) this.bytes -= victim.gzip.byteLength;
    }
  }

  clear(): void {
    this.map.clear();
    this.bytes = 0;
  }
}

const canonicalHtmlCache = new BoundedGzipCache(4096 * 1024); // 4.0 MB（约容纳 400~500 个规范页面）
let htmlCacheRevision: string | null = null;

interface InFlightHtmlResult {
  status: number;
  headers: Array<[string, string]>;
  cacheControl: string;
  rawBytes: Uint8Array<ArrayBuffer>;
  gzipBytes: Uint8Array<ArrayBuffer> | null;
}

const inFlightPages = new Map<string, Promise<InFlightHtmlResult>>();

function ensureHtmlCacheFresh(): void {
  const rev = getSeedRevision() ?? 'unseeded';
  if (htmlCacheRevision !== rev) {
    htmlCacheRevision = rev;
    canonicalHtmlCache.clear();
  }
}

function buildHtmlResponseFromEntry(
  entry: CompressedHtmlEntry,
  acceptsGzip: boolean,
  isHead: boolean
): Response {
  if (acceptsGzip) {
    const gz = entry.gzip as unknown as Uint8Array<ArrayBuffer>;
    return new Response(isHead ? null : gz, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Encoding': 'gzip',
        'Content-Length': String(gz.byteLength),
        'Cache-Control': entry.cacheControl,
        Vary: 'Accept-Encoding',
      },
    });
  }
  const raw = Bun.gunzipSync(entry.gzip as Uint8Array<ArrayBuffer>) as unknown as Uint8Array<ArrayBuffer>;
  return new Response(isHead ? null : raw, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': String(raw.byteLength),
      'Cache-Control': entry.cacheControl,
      Vary: 'Accept-Encoding',
    },
  });
}

// ---------------- 静态文件零拷贝快路径 ----------------
function isStaticCandidate(pathname: string): boolean {
  if (ROOT_STATIC_FILES.has(pathname)) return true;
  if (pathname.startsWith('/_astro/') || pathname.startsWith('/.well-known/')) {
    return true;
  }
  if (pathname.startsWith('/logos/')) {
    return matchRasterPath(pathname) === null;
  }
  return false;
}

async function tryServeStatic(pathname: string, method: string, request: Request): Promise<Response | null> {
  if (method !== 'GET' && method !== 'HEAD') return null;
  if (!isStaticCandidate(pathname)) return null;

  let decoded: string;
  try {
    decoded = decodeURI(pathname);
  } catch {
    return null;
  }

  const normalized = posix.normalize(decoded);
  if (
    normalized.includes('\0') ||
    normalized.startsWith('/_prebaked/') ||
    (normalized.includes('/.') && !normalized.startsWith('/.well-known/'))
  ) {
    return null;
  }

  const fullPath = resolve(CLIENT_DIR, `.${normalized}`);
  if (fullPath !== CLIENT_DIR && !fullPath.startsWith(`${CLIENT_DIR}/`)) {
    return null;
  }

  const file = Bun.file(fullPath);
  if (!(await file.exists())) return null;

  // 防止把目录（如 /logos/library）误当作文件流输出
  const ext = extname(fullPath).toLowerCase();
  if (!ext) {
    try {
      if (!statSync(fullPath).isFile()) return null;
    } catch {
      return null;
    }
  }

  const etag = `W/"${file.size}-${Math.trunc(file.lastModified)}"`;
  const cacheControl = normalized.startsWith('/_astro/')
    ? 'public, max-age=31536000, immutable'
    : 'public, max-age=86400';

  if (request.headers.get('if-none-match') === etag) {
    return new Response(null, {
      status: 304,
      headers: { ETag: etag, 'Cache-Control': cacheControl },
    });
  }

  const contentType = MIME_BY_EXT[ext] ?? file.type ?? 'application/octet-stream';
  return new Response(method === 'HEAD' ? null : file, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Content-Length': String(file.size),
      'Cache-Control': cacheControl,
      ETag: etag,
    },
  });
}

// ---------------- JSON 与文本快路径 ----------------
function fastJsonResponse(
  data: unknown,
  status: number,
  maxAge: number,
  extraHeaders?: Record<string, string>
): Response {
  const body = JSON.stringify(data);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': `public, max-age=${maxAge}`,
    'X-Robots-Tag': 'noindex',
    ...extraHeaders,
  };
  return new Response(body, { status, headers });
}

function attachExtraHeaders(response: Response, extra?: Record<string, string>): Response {
  if (!extra || Object.keys(extra).length === 0) return response;
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(extra)) {
    headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

let cachedStatsRevision: string | null = null;
let cachedStatsJson = '';

function getFastStatsJson(): string {
  const rev = getSeedRevision() ?? 'unseeded';
  if (cachedStatsJson && cachedStatsRevision === rev) return cachedStatsJson;
  cachedStatsRevision = rev;
  cachedStatsJson = JSON.stringify(getStats());
  return cachedStatsJson;
}

let cachedRobotsSite = '';
let cachedRobotsBody = '';

function getRobotsText(): string {
  const siteUrl = getSiteUrl();
  if (cachedRobotsBody && cachedRobotsSite === siteUrl) return cachedRobotsBody;
  cachedRobotsSite = siteUrl;
  cachedRobotsBody = `# LogoHub Robots Configuration
# ${siteUrl}
# 核心数据与资源对搜索引擎与 AI 智能体 100% 开放

User-agent: *
Allow: /
Allow: /mcp
Allow: /ai/
# 拦截动态关键词查询、搜索接口与带参数的分页列表接口，防止爬虫无限组合陷入死循环（Spider Trap）
Disallow: /*?*q=
Disallow: /*?*sort=
Disallow: /api/search
Disallow: /api/logos?

# ===== 全球通用搜索引擎 (Google / Bing / Apple / DuckDuckGo / Yandex) =====
User-agent: Googlebot
User-agent: Google-Extended
User-agent: Bingbot
User-agent: Applebot
User-agent: Applebot-Extended
User-agent: DuckDuckBot
User-agent: YandexBot
Allow: /
Allow: /mcp
Allow: /ai/
Disallow: /*?*q=
Disallow: /*?*sort=
Disallow: /api/search
Disallow: /api/logos?

# ===== 中国主流搜索引擎 (百度 / 字节豆包 / 搜狗 / 360) =====
User-agent: Baiduspider
User-agent: Bytespider
User-agent: Sogouspider
User-agent: 360Spider
Allow: /
Allow: /mcp
Allow: /ai/
Disallow: /*?*q=
Disallow: /*?*sort=
Disallow: /api/search
Disallow: /api/logos?

# ===== AI 智能体与大语言模型 (OpenAI / Anthropic / Perplexity / Meta / CC) =====
User-agent: GPTBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-Web
User-agent: anthropic-ai
User-agent: PerplexityBot
User-agent: CCBot
User-agent: meta-externalagent
User-agent: Cohere-ai
User-agent: YouBot
Allow: /
Allow: /mcp
Allow: /ai/
Disallow: /*?*q=
Disallow: /*?*sort=
Disallow: /api/search
Disallow: /api/logos?

# ===== 规范索引与地图声明 =====
Sitemap: ${siteUrl}/sitemap.xml
# llms.txt: ${siteUrl}/llms.txt
# llms-full.txt: ${siteUrl}/llms-full.txt
`;
  return cachedRobotsBody;
}

function handleApiRoute(pathname: string, url: URL, extraHeaders: Record<string, string>): Response | null {
  if (pathname === '/api/health') {
    const ready = isDatabaseReady();
    const stats = ready ? getStats() : null;
    return fastJsonResponse(
      {
        status: ready ? 'ok' : 'degraded',
        database: {
          ready,
          path: resolveDbPath(),
          total: stats?.total ?? 0,
          seededAt: stats?.lastUpdated ?? null,
        },
        runtime: {
          bun: typeof Bun !== 'undefined' ? Bun.version : null,
          node: process.version,
        },
      },
      ready ? 200 : 503,
      0,
      extraHeaders
    );
  }

  if (pathname === '/api/stats') {
    return new Response(getFastStatsJson(), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
        'X-Robots-Tag': 'noindex',
        ...extraHeaders,
      },
    });
  }

  if (pathname === '/api/search') {
    const params = url.searchParams;
    const lang = parseLocale(params.get('lang'));
    if (!lang.ok) return attachExtraHeaders(invalidLocaleResponse(), extraHeaders);

    const q = parseQuery(params.get('q')) ?? '';
    if (!q) {
      return fastJsonResponse(
        { error: 'missing_query', locale: lang.locale, items: [], total: 0 },
        400,
        60,
        extraHeaders
      );
    }

    const result = searchLogos({
      q,
      category: params.get('category') ?? undefined,
      sort: parseSort(params.get('sort')),
      order: parseOrder(params.get('order')),
      limit: publicLimit(params.get('limit')),
      offset: publicOffset(params.get('offset')),
      locale: lang.locale,
    });

    return fastJsonResponse(
      {
        locale: lang.locale,
        query: q,
        total: result.total,
        limit: result.limit,
        offset: result.offset,
        items: result.items.map((logo) => toLocalizedPublicLogo(logo, lang.locale, false)),
      },
      200,
      60,
      extraHeaders
    );
  }

  if (pathname === '/api/logos') {
    const params = url.searchParams;
    const includeSvg = params.get('include') === 'svg';
    const lang = parseLocale(params.get('lang'));
    if (!lang.ok) return attachExtraHeaders(invalidLocaleResponse(), extraHeaders);

    const q = parseQuery(params.get('q'));
    if (q === '') {
      return fastJsonResponse(
        { error: 'missing_query', locale: lang.locale, items: [], total: 0 },
        400,
        60,
        extraHeaders
      );
    }

    const result = searchLogos({
      q: q ?? undefined,
      category: params.get('category') ?? undefined,
      sort: parseSort(params.get('sort')),
      order: parseOrder(params.get('order')),
      limit: publicLimit(params.get('limit')),
      offset: publicOffset(params.get('offset')),
      includeContent: includeSvg,
      locale: lang.locale,
    });

    return fastJsonResponse(
      {
        locale: lang.locale,
        total: result.total,
        limit: result.limit,
        offset: result.offset,
        items: result.items.map((logo) => toLocalizedPublicLogo(logo, lang.locale, includeSvg)),
      },
      200,
      60,
      extraHeaders
    );
  }

  if (pathname.startsWith('/api/logos/')) {
    const rawSlug = pathname.slice('/api/logos/'.length);
    if (!rawSlug || rawSlug.includes('/')) return null;
    let slug: string;
    try {
      slug = decodeURIComponent(rawSlug);
    } catch {
      return null;
    }

    const lang = parseLocale(url.searchParams.get('lang'));
    if (!lang.ok) return attachExtraHeaders(invalidLocaleResponse(), extraHeaders);

    const logo = getLogoBySlug(slug, lang.locale);
    if (!logo) {
      return fastJsonResponse({ error: 'not_found', locale: lang.locale, slug }, 404, 0, extraHeaders);
    }

    return fastJsonResponse(
      {
        locale: lang.locale,
        logo: toLocalizedPublicLogo(logo, lang.locale, true),
        related: getRelatedLogos(logo.slug, 4, lang.locale).map((item) =>
          toLocalizedPublicLogo(item, lang.locale, false)
        ),
      },
      200,
      300,
      extraHeaders
    );
  }

  return null;
}

function handleAiMarkdownRoute(pathname: string, url: URL): Response | null {
  if (pathname === '/ai/api.md') return aiDocMarkdownResponse('api', 'zh-CN');
  if (pathname === '/ai/mcp.md') return aiDocMarkdownResponse('mcp', 'zh-CN');
  if (pathname === '/ai/skills/SKILL.md') return skillMarkdownResponse('zh-CN');

  const localeMdMatch = /^\/([^/]+)\/ai\/(api\.md|mcp\.md|skills\/SKILL\.md)$/.exec(pathname);
  if (!localeMdMatch) return null;
  const rawLocale = localeMdMatch[1];
  const target = localeMdMatch[2];
  return withRouteLocale(rawLocale, url, (loc) => {
    if (target === 'api.md') return aiDocMarkdownResponse('api', loc);
    if (target === 'mcp.md') return aiDocMarkdownResponse('mcp', loc);
    return skillMarkdownResponse(loc);
  });
}

// ---------------- 核心请求分发入口 ----------------
export async function fetch(request: Request, serverOrIp?: { requestIP?: (req: Request) => { address: string } | null } | string | null): Promise<Response> {
  let url: URL;
  try {
    url = new URL(request.url);
    decodeURI(url.pathname);
  } catch {
    return new Response('Bad request.', { status: 400 });
  }

  const { pathname } = url;
  const method = request.method.toUpperCase();

  // 1. 静态资产零拷贝快路径
  const staticRes = await tryServeStatic(pathname, method, request);
  if (staticRes) return staticRes;

  const clientAddress =
    typeof serverOrIp === 'string'
      ? serverOrIp
      : serverOrIp && typeof serverOrIp.requestIP === 'function'
        ? (serverOrIp.requestIP(request)?.address ?? null)
        : null;

  // 2. 限流与跨域路径（/api/*、/mcp、/logos/*.{png,jpg,jpeg,webp}）
  if (needsCors(pathname)) {
    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    let extraHeaders: Record<string, string> = corsHeaders();
    if (isRateLimitedRequest(pathname, method)) {
      const rl = checkRateLimit(getClientIp(request, clientAddress));
      if (!rl.allowed) {
        return new Response(
          JSON.stringify({ error: 'rate_limited', limit: rl.limit, retryAfter: rl.retryAfter }),
          {
            status: 429,
            headers: {
              'Content-Type': 'application/json; charset=utf-8',
              'Retry-After': String(rl.retryAfter),
              'X-RateLimit-Limit': String(rl.limit),
              'X-RateLimit-Remaining': '0',
              ...extraHeaders,
            },
          }
        );
      }
      extraHeaders = {
        'X-RateLimit-Limit': String(rl.limit),
        'X-RateLimit-Remaining': String(rl.remaining),
        ...extraHeaders,
      };
    }

    if (pathname === '/mcp') {
      const mcpRes = await handleMcpRequest(request);
      return attachExtraHeaders(mcpRes, extraHeaders);
    }

    const rasterMatch = matchRasterPath(pathname);
    if (rasterMatch && (method === 'GET' || method === 'HEAD')) {
      const rRes = await rasterResponse(rasterMatch.slug, rasterMatch.ext);
      return attachExtraHeaders(rRes, extraHeaders);
    }

    if (method === 'GET' || method === 'HEAD') {
      const apiRes = handleApiRoute(pathname, url, extraHeaders);
      if (apiRes) {
        return method === 'HEAD' ? new Response(null, { status: apiRes.status, headers: apiRes.headers }) : apiRes;
      }
    }
  }

  // 3. 公开爬虫协议、大体积索引与 AI Markdown 快路径
  if (method === 'GET' || method === 'HEAD') {
    if (pathname === '/robots.txt') {
      return new Response(method === 'HEAD' ? null : getRobotsText(), {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        },
      });
    }
    if (pathname === '/llms.txt') {
      return serveArtifactResponse(buildLlmsTxtArtifact(), request);
    }
    if (pathname === '/llms-full.txt') {
      return serveArtifactResponse(buildLlmsFullTxtArtifact(), request);
    }
    if (pathname === '/sitemap.xml') {
      return serveArtifactResponse(buildSitemapIndexArtifact(), request);
    }
    if (pathname === '/sitemaps/static.xml') {
      return serveArtifactResponse(buildStaticSitemapArtifact(), request);
    }
    if (pathname.startsWith('/sitemaps/') && pathname.endsWith('.xml')) {
      const cat = pathname.slice('/sitemaps/'.length, -'.xml'.length);
      if (cat && !cat.includes('/')) {
        const artifact = buildCategorySitemapArtifact(cat);
        return artifact
          ? serveArtifactResponse(artifact, request)
          : new Response('Not Found', { status: 404 });
      }
    }
    if (pathname.includes('/ai/')) {
      const mdRes = handleAiMarkdownRoute(pathname, url);
      if (mdRes) return mdRes;
    }
  }

  // 4. HTML 页面 SSR（含 Singleflight 请求合并 + 双层受控 Gzip 缓存）
  if (method !== 'GET' && method !== 'HEAD') {
    return app.render(request, { addCookieHeader: false, clientAddress: clientAddress ?? undefined });
  }

  ensureHtmlCacheFresh();
  const isHead = method === 'HEAD';
  const acceptsGzip = (request.headers.get('accept-encoding') ?? '').includes('gzip');
  const hasQueryFilter = url.searchParams.has('q');
  const cacheKey = `${pathname}${url.search}`;

  if (!hasQueryFilter) {
    const cachedEntry = canonicalHtmlCache.get(cacheKey);
    if (cachedEntry) {
      return buildHtmlResponseFromEntry(cachedEntry, acceptsGzip, isHead);
    }
  }

  let flight = inFlightPages.get(cacheKey);
  if (!flight) {
    const ssrReq = isHead ? new Request(url.toString(), { method: 'GET', headers: request.headers }) : request;
    flight = (async (): Promise<InFlightHtmlResult> => {
      const res = await app.render(ssrReq, {
        addCookieHeader: false,
        clientAddress: clientAddress ?? undefined,
      });
      const rawBuf = new Uint8Array(await res.arrayBuffer());
      const contentType = res.headers.get('content-type') ?? '';
      const isHtml200 = res.status === 200 && contentType.includes('text/html');
      const cacheControl =
        res.headers.get('cache-control') ??
        (hasQueryFilter
          ? 'public, max-age=30'
          : 'public, max-age=60, s-maxage=300, stale-while-revalidate=600');

      let gzipBytes: Uint8Array<ArrayBuffer> | null = null;
      // 仅对规范页面（无动态关键词参数）写入受控 Gzip LRU 缓存，避免随机检索词造成缓存抖动与额外压缩开销
      if (isHtml200 && !hasQueryFilter) {
        gzipBytes = Bun.gzipSync(rawBuf, { level: 1 }) as unknown as Uint8Array<ArrayBuffer>;
        canonicalHtmlCache.set(cacheKey, { gzip: gzipBytes, cacheControl });
      }

      const headerPairs: Array<[string, string]> = [];
      res.headers.forEach((v, k) => {
        if (k.toLowerCase() !== 'content-length') headerPairs.push([k, v]);
      });
      if (isHtml200 && !res.headers.has('cache-control')) {
        headerPairs.push(['Cache-Control', cacheControl]);
      }

      return {
        status: res.status,
        headers: headerPairs,
        cacheControl,
        rawBytes: rawBuf,
        gzipBytes,
      };
    })().finally(() => {
      inFlightPages.delete(cacheKey);
    });
    inFlightPages.set(cacheKey, flight);
  }

  const rendered = await flight;
  // 冷渲染完成时若客户端接受 gzip：有缓存压缩块则直出，搜索页按需轻量 level-1 压缩；不接受 gzip 时直出原始字节，杜绝冗余解压
  if (rendered.status === 200 && acceptsGzip) {
    const gz =
      rendered.gzipBytes ??
      (Bun.gzipSync(rendered.rawBytes, { level: 1 }) as unknown as Uint8Array<ArrayBuffer>);
    return new Response(isHead ? null : gz, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Encoding': 'gzip',
        'Content-Length': String(gz.byteLength),
        'Cache-Control': rendered.cacheControl,
        Vary: 'Accept-Encoding',
      },
    });
  }

  const outHeaders = new Headers(rendered.headers);
  outHeaders.set('Content-Length', String(rendered.rawBytes.byteLength));
  if (rendered.status === 200) {
    outHeaders.set('Vary', 'Accept-Encoding');
  }
  return new Response(isHead ? null : rendered.rawBytes, {
    status: rendered.status,
    headers: outHeaders,
  });
}

let activeServer: ReturnType<typeof Bun.serve> | null = null;

export function startServer() {
  if (activeServer) return activeServer;
  const port = Number(process.env.PORT || 34567);
  const hostname = process.env.HOST || '0.0.0.0';

  activeServer = Bun.serve({
    port,
    hostname,
    maxRequestBodySize: 1024 * 1024,
    fetch(req, srv) {
      return fetch(req, srv);
    },
    error(err) {
      console.error('[server] Unhandled request error:', err);
      return new Response('Internal Server Error', { status: 500 });
    },
  });

  if (process.env.ASTRO_NODE_LOGGING !== 'disabled') {
    console.log(`[logohub] Bun SSR server listening on http://${hostname}:${activeServer.port}`);
  }
  return activeServer;
}

if (process.env.ASTRO_NODE_AUTOSTART !== 'disabled') {
  startServer();
}

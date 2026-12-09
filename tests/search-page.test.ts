import { describe, expect, it } from 'bun:test';
import { join } from 'node:path';
import { buildSearchUrl, canonicalSearchState, loadSearchPageData, type SearchPageLoadResult } from '../src/server/page-loaders';
import { getCategoryKeys } from '../src/server/db';
import { parseQuery, normalizeSearchText, SEARCH_QUERY_MAX_LENGTH, SEARCH_QUERY_MAX_TERMS } from '../src/server/serialize';
import { isRateLimitedPath, isSearchPagePath, needsCors } from '../src/server/rate-limit';
import { getSiteUrl } from '../src/server/site';
import type { Locale } from '../src/i18n/config';

const BASE = 'https://example.com';

function load(path: string, locale: Locale = 'zh-CN'): SearchPageLoadResult {
  return loadSearchPageData(new URL(path, BASE), locale);
}

function expectRedirect(result: SearchPageLoadResult): string {
  expect(result.kind).toBe('redirect');
  if (result.kind !== 'redirect') throw new Error('expected redirect');
  expect(result.status).toBe(301);
  return result.location;
}

describe('检索词归一化（搜索页与 API 共用）', () => {
  it('去掉控制字符、折叠空白，并限制词数与长度', () => {
    expect(normalizeSearchText('  a \t b\n\u0000c  ')).toBe('a b c');
    expect(normalizeSearchText(Array.from({ length: 12 }, (_, i) => `w${i}`).join(' ')).split(' ')).toHaveLength(
      SEARCH_QUERY_MAX_TERMS
    );
    expect(Array.from(normalizeSearchText('x'.repeat(300))).length).toBe(SEARCH_QUERY_MAX_LENGTH);
    expect(Array.from(normalizeSearchText('𝒜'.repeat(300))).length).toBe(SEARCH_QUERY_MAX_LENGTH);
  });

  it('归一化是幂等的，重复应用结果不变', () => {
    const once = normalizeSearchText(' 支付宝   zfb \t ');
    expect(normalizeSearchText(once)).toBe(once);
    expect(once).toBe('支付宝 zfb');
  });

  it('parseQuery：缺省为 null，只有空白时返回空串交由调用方返回 400', () => {
    expect(parseQuery(null)).toBeNull();
    expect(parseQuery('   ')).toBe('');
    expect(parseQuery(' ai  ')).toBe('ai');
  });
});

describe('搜索页参数规范化与 301 收敛', () => {
  it('无检索条件时展示入口页，地址为规范路径', () => {
    const result = load('/search');
    expect(result.kind).toBe('ok');
    if (result.kind !== 'ok') return;
    expect(result.mode).toBe('landing');
    expect(result.canonicalUrl).toBe('/search');
    expect(result.categories.find((c) => c.key === 'all')?.count ?? 0).toBeGreaterThan(10000);
  });

  it('常见同义参数统一 301 到规范 q 参数', () => {
    expect(expectRedirect(load('/search?query=支付宝'))).toBe(`/search?q=${encodeURIComponent('支付宝')}`);
    expect(expectRedirect(load('/search?keyword=github'))).toBe('/search?q=github');
    expect(expectRedirect(load('/search?wd=%20a%20%20b%20'))).toBe('/search?q=a+b');
  });

  it('同义参数同时出现时以 q 为准，空值参数被忽略', () => {
    expect(expectRedirect(load('/search?q=&keyword=vue'))).toBe('/search?q=vue');
    expect(expectRedirect(load('/search?q=vue&query=react'))).toBe('/search?q=vue');
  });

  it('未知参数、未知分类与冗余页码都会被去掉', () => {
    expect(expectRedirect(load('/search?q=pay&utm_source=x'))).toBe('/search?q=pay');
    expect(expectRedirect(load('/search?q=pay&category=bogus'))).toBe('/search?q=pay');
    expect(expectRedirect(load('/search?q=pay&page=1'))).toBe('/search?q=pay');
    expect(expectRedirect(load('/search?q=pay&lang=en'))).toBe('/search?q=pay');
  });

  it('分类别名 cat 转为 category；自然方向的 order 不写入规范地址', () => {
    expect(expectRedirect(load('/search?q=pay&cat=pay&sort=name&order=asc'))).toBe(
      '/search?q=pay&category=pay&sort=name'
    );
    expect(expectRedirect(load('/search?sort=latest&order=desc'))).toBe('/search?sort=latest');
    expect(load('/search?sort=latest&order=asc').kind).toBe('ok');
  });

  it('推荐排序没有方向；非法排序与无条件的排序回落为入口页', () => {
    expect(expectRedirect(load('/search?sort=default&order=desc'))).toBe('/search');
    expect(expectRedirect(load('/search?sort=weird'))).toBe('/search');
  });

  it('只带分类或只带排序也是有效的结果页，不返回 404', () => {
    const byCategory = load('/search?category=pay');
    expect(byCategory.kind).toBe('ok');
    if (byCategory.kind === 'ok') {
      expect(byCategory.mode).toBe('results');
      expect(byCategory.currentCategory?.key).toBe('pay');
      expect(byCategory.logos.length).toBeGreaterThan(0);
    }

    const bySort = load('/search?sort=latest');
    expect(bySort.kind).toBe('ok');
    if (bySort.kind === 'ok') expect(bySort.mode).toBe('results');
  });

  it('关键词结果页包含分类页签计数，搜索态 totalAll 保留全库总量', () => {
    const result = load(`/search?q=${encodeURIComponent('支付宝')}`);
    expect(result.kind).toBe('ok');
    if (result.kind !== 'ok') return;
    expect(result.mode).toBe('results');
    expect(result.total).toBeGreaterThan(0);
    expect(result.totalAll).toBeGreaterThan(10000);
    expect(result.categories.find((c) => c.key === 'all')?.count).toBe(result.total);
    expect(result.currentCategory).toBeUndefined();
  });

  it('无结果的检索依然返回 200 的结果页，不返回 404', () => {
    const result = load('/search?q=zzzqqxxnomatch');
    expect(result.kind).toBe('ok');
    if (result.kind === 'ok') {
      expect(result.mode).toBe('results');
      expect(result.total).toBe(0);
      expect(result.logos).toHaveLength(0);
    }
  });

  it('页码超过末页时跳转到末页，末页本身可以正常访问', () => {
    const location = expectRedirect(load('/search?q=pay&page=99999'));
    expect(location).toMatch(/^\/search\?q=pay&page=\d+$/);
    const last = load(location);
    expect(last.kind).toBe('ok');
    if (last.kind === 'ok') {
      expect(last.page).toBe(last.totalPages);
    }
  });

  it('语言前缀保留在规范地址中，不同语言各自收敛', () => {
    expect(expectRedirect(load('/zh-tw/search?query=pay', 'zh-TW'))).toBe('/zh-tw/search?q=pay');
    expect(load('/zh-tw/search?q=pay', 'zh-TW').kind).toBe('ok');
    expect(load('/ja/search', 'ja').kind).toBe('ok');
  });

  it('任何输入经过一次重定向后都落在规范地址，不会形成重定向循环', () => {
    const inputs = [
      '/search?query=%E6%94%AF%E4%BB%98%E5%AE%9D',
      '/search?wd=%20a%20%20b%20&utm_source=x',
      '/search?q=pay&category=pay&sort=name&order=asc',
      '/search?q=pay&page=99999',
      '/search?category=pay&sort=latest&order=desc&page=3',
      '/search?sort=weird&cat=nope&p=0',
      '/search?q=' + 'x'.repeat(300),
      '/search?q=' + Array.from({ length: 20 }, () => 'ab').join('+'),
    ];
    for (const input of inputs) {
      const first = load(input);
      const target = first.kind === 'redirect' ? first.location : input;
      const second = load(target);
      expect(second.kind).toBe('ok');
      if (second.kind === 'ok') {
        expect(second.canonicalUrl).toBe(target);
      }
    }
  });

  it('规范地址构造与解析互为逆运算', () => {
    const state = canonicalSearchState(
      new URLSearchParams('q=pay&category=pay&sort=name&order=desc&page=2'),
      new Set(getCategoryKeys())
    );
    const url = buildSearchUrl(state, 'zh-CN');
    expect(url).toBe('/search?q=pay&category=pay&sort=name&order=desc&page=2');
    const again = canonicalSearchState(new URLSearchParams(url.split('?')[1]), new Set(getCategoryKeys()));
    expect(again).toEqual(state);
  });
});

describe('搜索页限流与跨域边界', () => {
  it('检索页参与按 IP 限流，但不开放跨域读取', () => {
    expect(isSearchPagePath('/search')).toBe(true);
    expect(isSearchPagePath('/zh-tw/search')).toBe(true);
    expect(isSearchPagePath('/en/search')).toBe(true);
    expect(isSearchPagePath('/search-history')).toBe(false);
    expect(isSearchPagePath('/category/search')).toBe(false);

    expect(isRateLimitedPath('/search')).toBe(true);
    expect(needsCors('/search')).toBe(false);
    expect(needsCors('/api/search')).toBe(true);
    expect(isRateLimitedPath('/logo/alipay')).toBe(false);
  });
});

describe('搜索页生产入口（dist/server/entry.mjs）', () => {
  // dist 缺失时本用例会现场执行完整生产构建，远超 bun:test 默认 5s 超时，必须显式放宽
  it('入口页与结果页返回 200 且不被索引，规范地址与语言前缀正确，未知语言仍为 404', async () => {
    const { existsSync } = await import('node:fs');
    const { join } = await import('node:path');
    const entryPath = join(process.cwd(), 'dist/server/entry.mjs');
    if (!existsSync(entryPath)) {
      const build = Bun.spawnSync(['bun', 'run', 'dist'], { cwd: process.cwd(), stdout: 'inherit', stderr: 'inherit' });
      expect(build.exitCode).toBe(0);
    }
    process.env.ASTRO_NODE_AUTOSTART = 'disabled';
    const prod = (await import(entryPath)) as {
      fetch: (req: Request, ip?: string | null) => Promise<Response>;
    };
    const origin = getSiteUrl();
    const get = (path: string, ip: string) => prod.fetch(new Request(origin + path), ip);

    const landing = await get('/search', '10.61.0.1');
    expect(landing.status).toBe(200);
    const landingHtml = await landing.text();
    expect(landingHtml).toContain('data-explorer-mode="landing"');
    expect(landingHtml).toContain('<meta name="robots" content="noindex, follow"');
    expect(landingHtml).toContain(`<link rel="canonical" href="${origin}/search"`);
    expect(landingHtml).not.toContain('<link rel="alternate" hreflang=');

    const results = await get(`/search?q=${encodeURIComponent('支付宝')}`, '10.61.0.2');
    expect(results.status).toBe(200);
    const resultsHtml = await results.text();
    expect(resultsHtml).toContain('data-explorer-mode="results"');
    expect(resultsHtml).toContain('id="logo-grid"');
    expect(resultsHtml).toContain('class="logo-art');

    const alias = await get('/search?query=%E6%94%AF%E4%BB%98%E5%AE%9D', '10.61.0.3');
    expect(alias.status).toBe(301);
    expect(alias.headers.get('Location')).toBe('/search?q=%E6%94%AF%E4%BB%98%E5%AE%9D');

    const zhTw = await get('/zh-tw/search?q=pay', '10.61.0.4');
    expect(zhTw.status).toBe(200);
    expect(await zhTw.text()).toContain(`<link rel="canonical" href="${origin}/zh-tw/search?q=pay"`);

    const unknownLocale = await get('/fr/search', '10.61.0.5');
    expect(unknownLocale.status).toBe(404);
  }, 300_000);

  it('检索页按 IP 限流：超过令牌桶容量后返回 429 与 Retry-After，且不带跨域头', async () => {
    const prod = (await import(join(process.cwd(), 'dist/server/entry.mjs'))) as {
      fetch: (req: Request, ip?: string | null) => Promise<Response>;
    };
    const { resetRateLimits } = await import('../src/server/rate-limit');
    resetRateLimits();
    const origin = getSiteUrl();
    const responses = await Promise.all(
      Array.from({ length: 30 }, (_, i) => prod.fetch(new Request(`${origin}/search?q=probe${i}`), '10.62.0.1'))
    );
    const statuses = responses.map((res) => res.status);
    const limited = responses.find((res) => res.status === 429);
    expect(statuses).toContain(200);
    expect(statuses).toContain(429);
    expect(limited?.headers.get('Retry-After')).not.toBeNull();
    expect(limited?.headers.get('Access-Control-Allow-Origin')).toBeNull();
    resetRateLimits();
  }, 60_000);
});

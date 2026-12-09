import { afterAll, beforeAll, describe, expect, it } from 'bun:test';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// 独立临时库：不读开发者本地的 data/logos.db，验证「种子写入拼音列 → 加权检索」全链路。
const prevDbPath = process.env.LOGOS_DB_PATH;
const tempDir = mkdtempSync(join(tmpdir(), 'logohub-search-'));
process.env.LOGOS_DB_PATH = join(tempDir, 'logos.db');

import { closeDb, getCategories, getCategoryLastMods, getDb, getLogoBySlug, searchLogos } from '../src/server/db';
import { handleMcpRequest, SERVER_VERSION } from '../src/server/mcp';
import { loadCategoryPageData, loadHomePageData } from '../src/server/page-loaders';
import { buildLogoTranslations, loadLocaleOverrides, seedDatabase } from '../scripts/seed-db';
import { LOCALES } from '../src/i18n/config';
import { localizeLogo } from '../src/i18n/dictionaries';
import { useTranslations } from '../src/i18n/messages';

const MCP_URL = 'http://localhost:34567/mcp';
const MCP_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' };

function jsonRpcRequest(id: number, method: string, params: unknown = {}): Request {
  return new Request(MCP_URL, {
    method: 'POST',
    headers: MCP_HEADERS,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });
}

/** Streamable HTTP 的 POST 响应为 SSE，取出 data 行中的 JSON-RPC 报文。 */
async function readJsonRpc(response: Response): Promise<any> {
  const text = await response.text();
  try {
    if (!response.ok) {
      throw new Error(`unexpected status ${response.status}`);
    }
    const dataLine = text
      .split('\n')
      .find((line) => line.startsWith('data:'));
    if (!dataLine) {
      throw new Error('no data line in response');
    }
    return JSON.parse(dataLine.slice('data:'.length).trim());
  } catch (error) {
    throw new Error(
      `读取 MCP 响应失败（status=${response.status}）：${error instanceof Error ? error.message : String(error)}；body=${text.slice(0, 200)}`
    );
  }
}

function topSlug(query: string): string | undefined {
  return searchLogos({ q: query, limit: 5 }).items[0]?.slug;
}

beforeAll(() => {
  const result = seedDatabase({ reset: true });
  expect(result.logos).toBeGreaterThan(0);
}, 120_000);

afterAll(() => {
  closeDb();
  rmSync(tempDir, { recursive: true, force: true });
  if (prevDbPath === undefined) {
    delete process.env.LOGOS_DB_PATH;
  } else {
    process.env.LOGOS_DB_PATH = prevDbPath;
  }
});

describe('种子写入拼音列', () => {
  it('支付宝 / 微信 的拼音与首字母已入库', () => {
    const rows = getDb()
      .query<{ slug: string; pinyin: string; pinyin_initials: string }, [string, string]>(
        'SELECT slug, pinyin, pinyin_initials FROM logos WHERE slug IN (?1, ?2)'
      )
      .all('alipay', 'weixin');

    const alipay = rows.find((row) => row.slug === 'alipay');
    const weixin = rows.find((row) => row.slug === 'weixin');
    expect(alipay?.pinyin.split(' ')).toContain('zhifubao');
    expect(alipay?.pinyin_initials.split(' ')).toContain('zfb');
    expect(weixin?.pinyin.split(' ')).toContain('weixin');
    expect(weixin?.pinyin_initials.split(' ')).toContain('wx');
  });
});

describe('加权检索', () => {
  it('中文全等命中', () => {
    expect(topSlug('支付宝')).toBe('alipay');
    expect(topSlug('微信')).toBe('weixin');
  });

  it('繁体中文检索自动归一命中简体入库品牌（跨语种无感互通）', () => {
    expect(topSlug('支付寶')).toBe('alipay');
    expect(topSlug('微信')).toBe('weixin');
    expect(topSlug('嗶哩嗶哩')).toBe('bilibili');
    expect(topSlug('百度翻譯')).toBe('baidufanyi');
  });

  it('英文名全等命中', () => {
    expect(topSlug('alipay')).toBe('alipay');
    expect(topSlug('ALIPAY')).toBe('alipay');
  });

  it('拼音全等命中', () => {
    expect(topSlug('zhifubao')).toBe('alipay');
    expect(topSlug('weixin')).toBe('weixin');
  });

  it('拼音首字母命中', () => {
    expect(topSlug('zfb')).toBe('alipay');
    expect(topSlug('wx')).toBe('weixin');
  });

  it('全等优先于包含', () => {
    // 微信 全等权重高于 微信支付 / 企业微信 的包含命中
    const items = searchLogos({ q: '微信', limit: 5 }).items.map((item) => item.slug);
    expect(items[0]).toBe('weixin');
    expect(items).toContain('weixinpay');
  });

  it('多词按 AND 组合', () => {
    const result = searchLogos({ q: '支付宝 alipay', limit: 5 });
    expect(result.items[0]?.slug).toBe('alipay');

    expect(searchLogos({ q: '支付宝 google', limit: 5 }).total).toBe(0);
  });

  it('LIKE 通配符按字面量匹配，不放大结果集', () => {
    expect(searchLogos({ q: 'a%b', limit: 5 }).total).toBe(0);
  });

  it('无命中返回空集', () => {
    const result = searchLogos({ q: '不存在的品牌关键词xyz', limit: 5 });
    expect(result.total).toBe(0);
    expect(result.items).toHaveLength(0);
  });

  it('分类过滤与关键词同时生效', () => {
    const result = searchLogos({ q: '支付', category: 'pay', limit: 20 });
    expect(result.items.length).toBeGreaterThan(0);
    for (const item of result.items) {
      expect(item.category).toBe('pay');
    }
  });

  it('搜索态下分类计数按关键词动态聚合，并将有命中分类前置', () => {
    const cats = getCategories('zh-CN', { q: 'sdhk' });
    const allCat = cats.find((c) => c.key === 'all');
    const airlineCat = cats.find((c) => c.key === 'airline');
    const aigcCat = cats.find((c) => c.key === 'aigc');

    expect(allCat?.count).toBe(2);
    expect(airlineCat?.count).toBe(2);
    expect(aigcCat?.count).toBe(0);
    // 紧随 all 之后的第一项应当是有命中结果的 airline 分类
    expect(cats[1]?.key).toBe('airline');
  });

  it('页面级加载器在搜索态保留全库总量 totalAll 并返回搜索细分分类计数', () => {
    const homeData = loadHomePageData(new URL('http://localhost:34567/?q=sdhk'), 'zh-CN');
    expect(homeData.kind).toBe('ok');
    if (homeData.kind === 'ok') {
      expect(homeData.total).toBe(2);
      expect(homeData.totalAll).toBeGreaterThan(10000);
      expect(homeData.categories.find((c) => c.key === 'all')?.count).toBe(2);
      expect(homeData.categories.find((c) => c.key === 'airline')?.count).toBe(2);
    }

    const catData = loadCategoryPageData(
      'airline',
      new URL('http://localhost:34567/category/airline?q=sdhk'),
      'zh-CN'
    );
    expect(catData.kind).toBe('ok');
    if (catData.kind === 'ok') {
      expect(catData.total).toBe(2);
      expect(catData.currentCategory.count).toBe(2);
      expect(catData.categories.find((c) => c.key === 'all')?.count).toBe(2);
    }
  });

  it('多源新增资产入库后支持中文、拼音与英文跨分类检索', () => {
    // 1. 中国国家一级博物馆 (museum)
    expect(topSlug('故宫博物院')).toBe('museum-gugongbowuyuan');
    expect(topSlug('ggbwy')).toBe('museum-gugongbowuyuan');

    // 2. 中国高校校徽扩展 (china-uni)
    expect(topSlug('华东理工大学')).toBe('ecust');
    expect(topSlug('ECUST')).toBe('ecust');

    // 3. AI / LLM 生态专项 (lobe-icons)
    expect(topSlug('博查')).toBe('bocha');
    expect(searchLogos({ q: 'bocha', category: 'aigc', limit: 5 }).items[0]?.slug).toBe('bocha');

    // 4. 汽车品牌扩展 (vehiclespecs)
    expect(topSlug('Alfa Romeo')).toBe('alfa-romeo');
    expect(searchLogos({ q: 'Alfa Romeo', category: 'automotive', limit: 5 }).items[0]?.slug).toBe(
      'alfa-romeo'
    );

    // 5. 商业银行扩展 (bank-logos)
    expect(topSlug('珠海农商银行')).toBe('zhnsb');
    expect(searchLogos({ q: '珠海农商', category: 'pay', limit: 5 }).items[0]?.slug).toBe('zhnsb');

    // 6. 国家地区旗帜 (flag-icons)：含 zh-hongkong / zh-macau 规范 slug 且严格过滤台湾数据
    const flagsCat = getCategories('zh-CN').find((c) => c.key === 'flags');
    expect(flagsCat?.name).toBe('国家地区');
    expect(flagsCat?.count).toBe(269);

    expect(searchLogos({ q: '中国', category: 'flags', limit: 5 }).items[0]?.slug).toBe('china');
    expect(searchLogos({ q: '香港', category: 'flags', limit: 5 }).items[0]?.slug).toBe('zh-hongkong');
    expect(searchLogos({ q: '澳门', category: 'flags', limit: 5 }).items[0]?.slug).toBe('zh-macau');
    expect(getLogoBySlug('zh-hongkong')?.category).toBe('flags');
    expect(getLogoBySlug('zh-macau')?.category).toBe('flags');

    expect(getLogoBySlug('tw')).toBeUndefined();
    expect(getLogoBySlug('taiwan')).toBeUndefined();
    expect(searchLogos({ q: 'taiwan', limit: 10 }).total).toBe(0);
    expect(searchLogos({ q: '台湾', limit: 10 }).total).toBe(0);
  });
});

describe('分类最近更新时间（sitemap lastmod 数据源）', () => {
  it('返回每个分类的 ISO 日期且非空', () => {
    const mods = getCategoryLastMods();
    expect(mods.size).toBeGreaterThan(0);
    for (const value of mods.values()) {
      expect(value).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(mods.has('pay')).toBe(true);
  });
});

describe('MCP 协议端点', () => {
  it('initialize 返回服务信息与 tools 能力', async () => {
    const response = await handleMcpRequest(jsonRpcRequest(1, 'initialize', {
      protocolVersion: '2025-06-18',
      capabilities: {},
      clientInfo: { name: 'test', version: '1.0.0' },
    }));

    expect(response.status).toBe(200);
    const payload = await readJsonRpc(response);
    expect(payload.result.serverInfo.name).toBe('logohub');
    expect(payload.result.capabilities.tools).toBeDefined();
  });

  it('tools/list 暴露三个只读工具', async () => {
    const payload = await readJsonRpc(await handleMcpRequest(jsonRpcRequest(2, 'tools/list')));
    const names = payload.result.tools.map((tool: { name: string }) => tool.name).sort();
    expect(names).toEqual(['get_logo', 'get_logos', 'search_logos']);
  });

  it('search_logos 返回 urls 且不含 SVG 源码', async () => {
    const payload = await readJsonRpc(
      await handleMcpRequest(
        jsonRpcRequest(3, 'tools/call', { name: 'search_logos', arguments: { q: 'zhifubao', limit: 2 } })
      )
    );
    const output = JSON.parse(payload.result.content[0].text);
    expect(output.items[0].slug).toBe('alipay');
    expect(output.items[0].urls.png).toBe('/logos/alipay.png');
    expect('svgContent' in output.items[0]).toBe(false);
    expect('wordmarkSvgContent' in output.items[0]).toBe(false);
  });

  it('search_logos 支持 offset 翻页', async () => {
    const first = JSON.parse(
      (
        await readJsonRpc(
          await handleMcpRequest(
            jsonRpcRequest(7, 'tools/call', {
              name: 'search_logos',
              arguments: { q: 'a', limit: 3, offset: 0 },
            })
          )
        )
      ).result.content[0].text
    );
    const second = JSON.parse(
      (
        await readJsonRpc(
          await handleMcpRequest(
            jsonRpcRequest(8, 'tools/call', {
              name: 'search_logos',
              arguments: { q: 'a', limit: 3, offset: 3 },
            })
          )
        )
      ).result.content[0].text
    );

    expect(first.offset).toBe(0);
    expect(second.offset).toBe(3);
    expect(second.total).toBe(first.total);
    const firstSlugs = first.items.map((item: { slug: string }) => item.slug);
    const secondSlugs = second.items.map((item: { slug: string }) => item.slug);
    expect(secondSlugs).not.toEqual(firstSlugs);
  });

  it('get_logo 返回内联 SVG 源码', async () => {
    const payload = await readJsonRpc(
      await handleMcpRequest(
        jsonRpcRequest(4, 'tools/call', { name: 'get_logo', arguments: { slug: 'alipay' } })
      )
    );
    const output = JSON.parse(payload.result.content[0].text);
    expect(output.logo.slug).toBe('alipay');
    expect(typeof output.logo.svgContent).toBe('string');
    expect(output.logo.svgContent.length).toBeGreaterThan(0);
  });

  it('get_logos 部分缺失返回 missing 而不是整体失败', async () => {
    const payload = await readJsonRpc(
      await handleMcpRequest(
        jsonRpcRequest(5, 'tools/call', { name: 'get_logos', arguments: { slugs: ['alipay', 'definitely-not-a-logo'] } })
      )
    );
    const output = JSON.parse(payload.result.content[0].text);
    expect(output.count).toBe(1);
    expect(output.missing).toEqual(['definitely-not-a-logo']);
  });

  it('批量上限 20：21 个 slug 被 schema 拒绝', async () => {
    const slugs = Array.from({ length: 21 }, (_, index) => `slug-${index}`);
    const payload = await readJsonRpc(
      await handleMcpRequest(jsonRpcRequest(6, 'tools/call', { name: 'get_logos', arguments: { slugs } }))
    );
    expect(payload.result.isError).toBe(true);
    expect(payload.result.content[0].text).toContain('20');
  });
});

describe('MCP 语言契约', () => {
  async function callTool(id: number, name: string, args: Record<string, unknown>) {
    const payload = await readJsonRpc(
      await handleMcpRequest(jsonRpcRequest(id, 'tools/call', { name, arguments: args }))
    );
    return payload.result;
  }

  it('initialize 返回 1.1.0 版本与说明语言参数的 instructions', async () => {
    const payload = await readJsonRpc(
      await handleMcpRequest(
        jsonRpcRequest(20, 'initialize', {
          protocolVersion: '2025-06-18',
          capabilities: {},
          clientInfo: { name: 'test', version: '1.0.0' },
        })
      )
    );
    expect(payload.result.serverInfo.version).toBe(SERVER_VERSION);
    expect(SERVER_VERSION).toBe('1.1.0');
    for (const locale of LOCALES) expect(payload.result.instructions).toContain(locale);
  });

  it('三个工具的 locale 参数枚举与语言注册表一致', async () => {
    const payload = await readJsonRpc(await handleMcpRequest(jsonRpcRequest(21, 'tools/list')));
    for (const tool of payload.result.tools) {
      expect(tool.inputSchema.properties.locale.enum).toEqual([...LOCALES]);
      expect(tool.inputSchema.required ?? []).not.toContain('locale');
    }
  });

  it('不传 locale 时按默认语言返回，且顶层与每条结果都带语言标识', async () => {
    const output = JSON.parse((await callTool(22, 'search_logos', { q: 'zhifubao', limit: 2 })).content[0].text);
    expect(output.locale).toBe('zh-CN');
    expect(output.items[0].locale).toBe('zh-CN');
    expect(output.items[0].name).toBe('支付宝');
    expect(output.items[0].urls.page).toBe('/logo/alipay');
    expect(Object.keys(output.items[0].alternates)).toEqual([...LOCALES]);
  });

  it('locale=ja 返回日语字段、/ja 详情页地址与全部语言 alternates', async () => {
    const result = await callTool(23, 'get_logo', { slug: 'alipay', locale: 'ja' });
    const output = JSON.parse(result.content[0].text);
    expect(output.locale).toBe('ja');
    expect(output.logo.locale).toBe('ja');
    expect(output.logo.name).toBe('Alipay');
    expect(output.logo.nameZhCN).toBe('支付宝');
    expect(output.logo.categoryName).toBe('金融・決済');
    expect(output.logo.description).toContain('公式ベクターロゴ');
    expect(output.logo.urls.page).toBe('/ja/logo/alipay');
    expect(output.logo.alternates['zh-TW']).toMatch(/\/zh-tw\/logo\/alipay$/);
    expect(typeof output.logo.svgContent).toBe('string');
    for (const item of output.related) expect(item.locale).toBe('ja');
    expect(result.structuredContent.locale).toBe('ja');
  });

  it('locale=zh-TW 返回繁体字段', async () => {
    const tw = JSON.parse((await callTool(25, 'get_logos', { slugs: ['bilibili', 'nope'], locale: 'zh-TW' })).content[0].text);
    expect(tw.locale).toBe('zh-TW');
    expect(tw.missing).toEqual(['nope']);
    expect(tw.items[0].name).toBe('嗶哩嗶哩');
    expect(tw.items[0].categoryName).toBe('社群媒體');
    expect(tw.items[0].description).toContain('向量');
    expect(tw.items[0].urls.page).toBe('/zh-tw/logo/bilibili');
  });

  it('非法 locale 被 schema 拒绝，大小写不规范同样拒绝', async () => {
    for (const locale of ['fr', 'zh-HK', 'zh-tw', 'JA']) {
      const result = await callTool(26, 'search_logos', { q: 'alipay', locale });
      expect(result.isError).toBe(true);
    }
  });
});

describe('多语言品牌数据入库与检索', () => {
  it('入库为每个非默认语言生成本地化行', () => {
    const rows = getDb()
      .query<{ locale: string; name: string }, [string]>('SELECT locale, name FROM logo_i18n WHERE slug = ?1 ORDER BY locale')
      .all('alipay');
    expect(rows).toEqual([
      { locale: 'en', name: 'Alipay' },
      { locale: 'ja', name: 'Alipay' },
      { locale: 'zh-TW', name: '支付寶' },
    ]);
  });

  it('查询按语言附带入库文本，默认语言不附带', () => {
    expect(getLogoBySlug('alipay')?.localized).toBeUndefined();
    expect(getLogoBySlug('alipay', 'zh-TW')?.localized?.name).toBe('支付寶');
    const item = searchLogos({ q: 'alipay', limit: 1, locale: 'ja' }).items[0];
    expect(item.localized?.locale).toBe('ja');
  });

  it('繁体名与各语言展示名可直接检索', () => {
    expect(topSlug('支付寶')).toBe('alipay');
    expect(topSlug('嗶哩嗶哩')).toBe('bilibili');
    expect(topSlug('Baidu Netdisk')).toBe('baidupan');
    const wechat = searchLogos({ q: 'WeChat', limit: 10 }).items.map((logo) => logo.slug);
    expect(wechat).toContain('weixin');
  });

  it('覆盖文件优先于规则生成，非法覆盖文件中断入库', () => {
    const dir = mkdtempSync(join(tmpdir(), 'logohub-overrides-'));
    try {
      writeFileSync(join(dir, 'en.json'), JSON.stringify({ alipay: { name: 'Alipay+', tags: ['Payments'] } }));
      const overrides = loadLocaleOverrides(dir);
      const texts = buildLogoTranslations(
        { slug: 'alipay', name: '支付宝', enName: 'Alipay', category: 'pay', categoryName: '金融支付', description: '', tags: [] },
        overrides
      );
      const en = texts.find((item) => item.locale === 'en')!.text;
      expect(en.name).toBe('Alipay+');
      expect(en.tags).toEqual(['Payments']);
      expect(en.description.length).toBeGreaterThan(0);
      expect(texts.find((item) => item.locale === 'ja')!.text.name).toBe('Alipay');

      writeFileSync(join(dir, 'ja.json'), JSON.stringify({ alipay: { title: 'typo' } }));
      expect(() => loadLocaleOverrides(dir)).toThrow();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('列表页按语言加载本地化数据', () => {
    const data = loadCategoryPageData('pay', new URL('http://localhost:34567/zh-tw/category/pay'), 'zh-TW');
    expect(data.kind).toBe('ok');
    if (data.kind === 'ok') {
      expect(data.logos.every((logo) => logo.localized?.locale === 'zh-TW')).toBe(true);
    }
  });
});

describe('排序方向（升序 / 降序）', () => {
  const names = (order: 'asc' | 'desc') =>
    searchLogos({ sort: 'name', order, limit: 50 }).items.map((logo) => logo.name.toLowerCase());

  it('名称排序：asc 与 desc 互为逆序，缺省为 A→Z', () => {
    const asc = names('asc');
    const desc = names('desc');
    expect(asc.length).toBeGreaterThan(2);
    expect(searchLogos({ sort: 'name', limit: 50 }).items.map((l) => l.name.toLowerCase())).toEqual(asc);
    const total = searchLogos({ sort: 'name', limit: 1 }).total;
    if (total <= 50) expect(desc).toEqual([...asc].reverse());
    expect(asc[0] <= asc[asc.length - 1]).toBe(true);
    expect(desc[0] >= desc[desc.length - 1]).toBe(true);
  });

  it('最近更新：缺省新→旧，asc 为旧→新', () => {
    const latest = searchLogos({ sort: 'latest', limit: 20 }).items.map((l) => l.updatedAt ?? '');
    const oldest = searchLogos({ sort: 'latest', order: 'asc', limit: 20 }).items.map((l) => l.updatedAt ?? '');
    expect([...latest].sort().reverse()).toEqual(latest);
    expect([...oldest].sort()).toEqual(oldest);
  });

  it('推荐排序忽略方向参数', () => {
    const base = searchLogos({ limit: 10 }).items.map((l) => l.slug);
    expect(searchLogos({ order: 'desc', limit: 10 }).items.map((l) => l.slug)).toEqual(base);
  });

  it('页面加载器：自然方向归一，非法方向回退自然方向', () => {
    const named = loadHomePageData(new URL('http://localhost:34567/?sort=name&order=desc'), 'zh-CN');
    expect(named.kind === 'ok' && named.order).toBe('desc');
    const fallback = loadHomePageData(new URL('http://localhost:34567/?sort=latest&order=sideways'), 'zh-CN');
    expect(fallback.kind === 'ok' && fallback.order).toBe('desc');
    const featured = loadHomePageData(new URL('http://localhost:34567/?order=desc'), 'zh-CN');
    expect(featured.kind === 'ok' && featured.sort).toBe('default');
    expect(featured.kind === 'ok' && featured.order).toBe('asc');
  });

  it('旧分类参数与冗余 ?page=1 永久 301 跳转并保留排序方向', () => {
    const redirect = loadHomePageData(new URL('http://localhost:34567/?category=pay&sort=name&order=desc'), 'zh-CN');
    expect(redirect.kind).toBe('redirect');
    expect(redirect.kind === 'redirect' && redirect.location).toBe('/category/pay?sort=name&order=desc');

    const homePage1 = loadHomePageData(new URL('http://localhost:34567/?page=1'), 'zh-CN');
    expect(homePage1).toEqual({ kind: 'redirect', location: '/', status: 301 });

    const catAll = loadHomePageData(new URL('http://localhost:34567/?category=all'), 'zh-CN');
    expect(catAll).toEqual({ kind: 'redirect', location: '/', status: 301 });

    const catPage1 = loadCategoryPageData('pay', new URL('http://localhost:34567/en/category/pay?page=1'), 'en');
    expect(catPage1).toEqual({ kind: 'redirect', location: '/en/category/pay', status: 301 });
  });
});

describe('多维品牌搜索别名（Aliases）与“宁缺毋滥，拒绝硬翻”置信度过滤', () => {
  it('知名品牌可通过国内高频俗称、简称与黑话直接搜出（R星/阿星/B站/油管/推特/K8s）', () => {
    expect(topSlug('R星')).toBe('rockstar-games');
    expect(topSlug('阿星')).toBe('rockstar-games');
    expect(topSlug('摇滚之星')).toBe('rockstar-games');
    expect(topSlug('B站')).toBe('bilibili');
    expect(topSlug('小破站')).toBe('bilibili');
    expect(topSlug('油管')).toBe('youtube');
    expect(topSlug('推特')).toBe('twitter');
    expect(topSlug('电报')).toBe('telegram');
    expect(topSlug('K8s')).toBe('kubernetes');
  });

  it('俗称与别名的全拼（rxing / bzhan / youguan）可命中对应品牌', () => {
    const rxingSlugs = searchLogos({ q: 'rxing', limit: 5 }).items.map((i) => i.slug);
    expect(rxingSlugs).toContain('rockstar-games');
    expect(topSlug('bzhan')).toBe('bilibili');
    expect(topSlug('youguan')).toBe('youtube');
  });

  it('小众品牌与纯英文开源项目保持英文原名（拒绝生硬机翻），且能通过中文分类标签搜出', () => {
    const raycast = getLogoBySlug('raycast');
    const homebrew = getLogoBySlug('homebrew');
    const warp = getLogoBySlug('warp');
    expect(raycast?.name).toBe('Raycast');
    expect(homebrew?.name).toBe('Homebrew');
    expect(warp?.name).toBe('Warp');

    // 通过中文功能/行业标签命中纯英文品牌
    const terminalSlugs = searchLogos({ q: '命令行终端', limit: 10 }).items.map((i) => i.slug);
    expect(terminalSlugs).toContain('warp');
    const brewSlugs = searchLogos({ q: '包管理器', limit: 10 }).items.map((i) => i.slug);
    expect(brewSlugs).toContain('homebrew');
  });

  it('前端本地化与多键 SEO 标题：知名品牌附带俗称副名，小众品牌保持干净英文无多余括号', () => {
    const rockstar = getLogoBySlug('rockstar-games')!;
    const locZh = localizeLogo(rockstar, 'zh-CN');
    expect(locZh.displayName).toBe('Rockstar Games');
    expect(locZh.secondaryName).toBe('R星');
    expect(locZh.localizedAliases).toContain('阿星');

    const titleZh = useTranslations('zh-CN').detail.title({
      name: locZh.displayName,
      secondary: locZh.secondaryName,
      aliases: locZh.localizedAliases,
      color: rockstar.brandColor,
    });
    expect(titleZh).toContain('Rockstar Games（R星 / 阿星）');

    const bilibili = getLogoBySlug('bilibili')!;
    const biliZh = localizeLogo(bilibili, 'zh-CN');
    const biliTitleZh = useTranslations('zh-CN').detail.title({
      name: biliZh.displayName,
      secondary: biliZh.secondaryName,
      aliases: biliZh.localizedAliases,
      color: bilibili.brandColor,
    });
    expect(biliTitleZh).toContain('哔哩哔哩（Bilibili / B站）');

    const raycast = getLogoBySlug('raycast')!;
    const rayLoc = localizeLogo(raycast, 'zh-CN');
    const rayTitle = useTranslations('zh-CN').detail.title({
      name: rayLoc.displayName,
      secondary: rayLoc.secondaryName,
      aliases: rayLoc.localizedAliases,
      tags: rayLoc.localizedTags,
      color: raycast.brandColor,
    });
    expect(rayTitle.startsWith('Raycast Logo')).toBe(true);
    expect(rayTitle).not.toContain('（');
    expect(rayTitle).toContain('效率工具矢量图与高清图标下载');

    const rockstarDesc = useTranslations('zh-CN').detail.description({
      name: locZh.displayName,
      secondary: locZh.secondaryName,
      aliases: locZh.localizedAliases,
      tags: locZh.localizedTags,
      category: locZh.localizedCategoryName,
      size: '1.2 KB',
      viewBox: '0 0 24 24',
      color: rockstar.brandColor,
      rgb: 'rgb(255, 165, 0)',
    });
    expect(rockstarDesc).toContain('游戏公司');

    const zjuTitle = useTranslations('zh-CN').detail.title({
      name: '浙江大学',
      secondary: 'Zhejiang University',
      aliases: ['浙大', 'ZJU'],
      categoryKey: 'school',
      color: '#003F88',
    });
    expect(zjuTitle).toContain('校徽矢量图下载');

    // 城商行去省市前缀简称与首字母检索（如“重庆三峡银行” -> “三峡银行” / “sxyh”）
    const sanxiaSlugs = searchLogos({ q: '三峡银行', limit: 5 }).items.map((i) => i.slug);
    expect(sanxiaSlugs[0]).toBe('ccqtgb');
    const sxyhSlugs = searchLogos({ q: 'sxyh', limit: 5 }).items.map((i) => i.slug);
    expect(sxyhSlugs).toContain('ccqtgb');
  });
});

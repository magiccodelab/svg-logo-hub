// 只读 MCP 服务：与页面 / HTTP API 共用同一数据层与序列化契约。
// 同一进程内提供 Streamable HTTP 协议端点 /mcp，无会话状态（sessionIdGenerator 关闭）。
//
// 性能优化：所有 Zod 参数校验 Schema 在模块初始化期一次性构建并复用，批量接口只拉取轻量摘要，不读磁盘 SVG。
import { McpServer, createMcpHandler } from '@modelcontextprotocol/server';
import { z } from 'zod';
import { DEFAULT_LOCALE, LOCALE_DEFS, LOCALES, type Locale } from '../i18n/config';
import { getLogoBySlug, getLogoSummaryBySlug, getRelatedLogos, searchLogos } from './db';
import { PUBLIC_API_LIMIT_MAX, toLocalizedPublicLogo } from './serialize';

const SERVER_NAME = 'logohub';
export const SERVER_VERSION = '1.1.0';
const DEFAULT_SEARCH_LIMIT = 10;

const LOCALE_SUMMARY = LOCALE_DEFS.map((def) => `${def.code}（${def.label}）`).join('、');

const SERVER_INSTRUCTIONS = [
  'LogoHub 品牌矢量标志只读服务：search_logos 检索、get_logo 取单个品牌（含 SVG 源码）、get_logos 按 slug 批量取。',
  `语言版本：三个工具都接受可选参数 locale，取值 ${LOCALES.join(' / ')}，缺省为 ${DEFAULT_LOCALE}。`,
  '返回顶层与每条结果都带 locale；name、categoryName、description、tags 为该语言的值，nameZhCN 保留简体原名；',
  'urls.page 是该语言的详情页路径，alternates 是全部语言版本详情页的完整地址，引用来源时请按读者语言选择。',
].join('\n');

const localeSchema = z
  .enum(LOCALES as unknown as [Locale, ...Locale[]])
  .optional()
  .describe(`返回内容的语言版本：${LOCALE_SUMMARY}；缺省为 ${DEFAULT_LOCALE}`);

const searchLogosInputSchema = z.object({
  q: z.string().min(1).describe('关键词：中文名（简繁体）、英文名、拼音全拼或拼音首字母'),
  category: z.string().min(1).optional().describe('分类 key，例如 aigc、pay、school'),
  limit: z
    .number()
    .int()
    .min(1)
    .max(PUBLIC_API_LIMIT_MAX)
    .optional()
    .describe(`返回条数，1-${PUBLIC_API_LIMIT_MAX}，默认 ${DEFAULT_SEARCH_LIMIT}`),
  offset: z.number().int().min(0).optional().describe('跳过的条数，用于翻页，默认 0'),
  locale: localeSchema,
});

const getLogoInputSchema = z.object({
  slug: z.string().min(1).optional().describe('品牌 slug，例如 alipay'),
  id: z.string().min(1).optional().describe('品牌 id，与 slug 等价；slug 与 id 至少提供一个'),
  locale: localeSchema,
});

const getLogosInputSchema = z.object({
  slugs: z
    .array(z.string().min(1))
    .min(1)
    .max(PUBLIC_API_LIMIT_MAX)
    .describe(`品牌 slug 数组，1-${PUBLIC_API_LIMIT_MAX} 个`),
  locale: localeSchema,
});

type ToolPayload = Record<string, unknown>;

function toolResult(payload: ToolPayload) {
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(payload, null, 2) }],
    structuredContent: payload,
  };
}

function toolError(message: string) {
  return {
    isError: true,
    content: [{ type: 'text' as const, text: message }],
  };
}

function createServer(): McpServer {
  const server = new McpServer(
    { name: SERVER_NAME, version: SERVER_VERSION },
    { instructions: SERVER_INSTRUCTIONS }
  );

  server.registerTool(
    'search_logos',
    {
      title: '检索品牌标志',
      description: `按关键词、拼音或分类检索品牌标志元数据，单次最多 ${PUBLIC_API_LIMIT_MAX} 条，可用 offset 翻页。返回元数据、资源 URL 与各语言版本地址，不含 SVG 源码。可用 locale 指定语言（${LOCALES.join(' / ')}）。`,
      inputSchema: searchLogosInputSchema,
    },
    async ({ q, category, limit, offset, locale }) => {
      const resolved = locale ?? DEFAULT_LOCALE;
      const result = searchLogos({ q, category, limit: limit ?? DEFAULT_SEARCH_LIMIT, offset, locale: resolved });
      return toolResult({
        locale: resolved,
        query: q,
        category: category ?? null,
        total: result.total,
        limit: result.limit,
        offset: result.offset,
        items: result.items.map((logo) => toLocalizedPublicLogo(logo, resolved, false)),
      });
    }
  );

  server.registerTool(
    'get_logo',
    {
      title: '获取单个品牌标志',
      description: `按 slug 或 id 获取单个品牌：元数据、内联 SVG 源码、资源 URL 与各语言版本地址。可用 locale 指定语言（${LOCALES.join(' / ')}）。`,
      inputSchema: getLogoInputSchema,
    },
    async ({ slug, id, locale }) => {
      const resolved = locale ?? DEFAULT_LOCALE;
      const key = slug ?? id;
      if (!key) return toolError('需要提供 slug 或 id。');

      const logo = getLogoBySlug(key, resolved);
      if (!logo) return toolError(`未找到品牌：${key}`);

      return toolResult({
        locale: resolved,
        logo: toLocalizedPublicLogo(logo, resolved, true),
        related: getRelatedLogos(logo.slug, 4, resolved).map((item) => toLocalizedPublicLogo(item, resolved, false)),
      });
    }
  );

  server.registerTool(
    'get_logos',
    {
      title: '批量获取品牌标志',
      description: `按 slug 批量获取品牌元数据，1-${PUBLIC_API_LIMIT_MAX} 条。返回元数据、资源 URL 与各语言版本地址，不含 SVG 源码；未收录的 slug 在 missing 中列出。可用 locale 指定语言（${LOCALES.join(' / ')}）。`,
      inputSchema: getLogosInputSchema,
    },
    async ({ slugs, locale }) => {
      const resolved = locale ?? DEFAULT_LOCALE;
      const items: ToolPayload[] = [];
      const missing: string[] = [];
      for (const slug of slugs) {
        const logo = getLogoSummaryBySlug(slug, resolved);
        if (logo) items.push(toLocalizedPublicLogo(logo, resolved, false));
        else missing.push(slug);
      }
      return toolResult({ locale: resolved, count: items.length, missing, items });
    }
  );

  return server;
}

const handler = createMcpHandler(createServer, {
  onerror: (error) => console.error('[mcp] 请求处理失败', error),
});

export function handleMcpRequest(request: Request): Promise<Response> {
  return handler.fetch(request);
}

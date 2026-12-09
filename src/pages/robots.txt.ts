import type { APIRoute } from 'astro';
import { getSiteUrl } from '../server/site';

/**
 * 爬虫协议与开放索引配置（robots.txt）
 * 遵循开放 Web 与大模型生态规范：
 * 1. 核心品牌页面、静态资源与核心数据 API（/api/logos、/api/stats）完全开放；
 * 2. 拦截站内动态检索参数（/*?*q=）、搜索接口与带参数的列表分页接口，杜绝无休止的爬虫黑洞；
 * 3. 覆盖主流通用搜索引擎与 AI 智能体，明确关联标准 sitemap 与 llms.txt。
 *
 * 注意：爬虫只遵循与其最匹配的 User-agent 分组，具名分组会覆盖 `*` 分组，
 * 因此每组必须重复同一套 Disallow 规则，不能只写在 `*` 里。
 */
export const GET: APIRoute = async () => {
  const siteUrl = getSiteUrl();

  const content = `# LogoHub Robots Configuration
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

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
};

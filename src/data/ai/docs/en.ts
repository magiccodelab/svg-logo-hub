// English AI integration docs (/en/ai/api, /en/ai/mcp, /en/ai/skills).
import type { AiDocContext, AiDocSet } from './types';

export function buildEnDocs(ctx: AiDocContext): AiDocSet {
  const { siteUrl, localeList } = ctx;
  const usage =
    "All brand logos and trademarks belong to their respective owners. Indexed on LogoHub pursuant to Article 24 of the Copyright Law of the People's Republic of China strictly for non-commercial personal study, academic research, technical evaluation, and design reference.";
  const skillUrl = `${siteUrl}${ctx.path('/ai/skills/SKILL.md')}`;
  const cursorConfig = `{\n  "mcpServers": {\n    "logohub": {\n      "url": "${siteUrl}/mcp"\n    }\n  }\n}`;
  const claudeConfig = `{\n  "mcpServers": {\n    "logohub": {\n      "type": "http",\n      "url": "${siteUrl}/mcp"\n    }\n  }\n}`;
  const codexConfig = `[mcp_servers.logohub]\nurl = "${siteUrl}/mcp"`;

  return {
    api: {
      slug: 'api',
      eyebrow: 'Open Interface',
      title: 'Open HTTP API',
      lead: 'Brand metadata, inline SVG source code, and 1024px raster exports are publicly accessible via read-only JSON endpoints. No registration or API key required.',
      endpoint: {
        protocol: 'HTTPS · GET',
        url: `${siteUrl}/api`,
        note: 'Returns application/json; charset=utf-8, rate-limited to 20 requests/sec per IP',
      },
      sections: [
        {
          heading: 'Endpoints',
          rows: [
            {
              code: `GET ${siteUrl}/api/search?q=&category=&sort=&order=&limit=&offset=&lang=`,
              desc: 'Keyword search across English names, Chinese names (Simplified & Traditional), and Pinyin; q is required, up to 20 items per request, sort accepts latest / name, order accepts asc / desc (defaults: newest first, A–Z)',
            },
            {
              code: `GET ${siteUrl}/api/logos/:slug?lang=`,
              desc: 'Single brand metadata including inline SVG source code, color palette, asset URLs, and related logos',
            },
            {
              code: `GET ${siteUrl}/api/logos?q=&category=&sort=&order=&limit=&offset=&lang=`,
              desc: 'Paginated list & category filter (SVG source omitted by default); limit max 20',
            },
            { code: `GET ${siteUrl}/api/stats`, desc: 'Total indexed logos, per-category counts, and last seed timestamp' },
            { code: `GET ${siteUrl}/api/health`, desc: 'Service and SQLite database readiness probe (returns 503 if not ready)' },
          ],
        },
        {
          heading: 'Languages',
          intro: `Search, list, and detail endpoints accept an optional lang parameter: ${localeList} (case-insensitive, defaults to zh-CN).`,
          rows: [
            { code: 'locale', desc: 'Present on the response and on every item, identifying the language version of the returned content' },
            { code: 'name, enName', desc: 'Primary and secondary brand names for that language; nameZhCN always keeps the original Simplified Chinese name' },
            { code: 'categoryName, description, tags', desc: 'Localized category, description, and tags; tags are not machine-translated' },
            { code: 'urls.page', desc: 'Detail page path for that language, e.g. /ja/logo/{slug}' },
            { code: 'alternates', desc: 'Absolute detail page URLs for every language version, keyed by language code' },
          ],
          note: 'An unsupported lang value returns HTTP 400 with { "error": "invalid_locale", "supported": [...] }.',
        },
        {
          heading: 'Asset URLs',
          intro: 'Every logo JSON object includes a urls field with ready-to-use paths for vector and raster formats.',
          rows: [
            { code: 'page', desc: `${siteUrl}/logo/{slug} — Brand detail page (localized when lang is set)` },
            { code: 'svg', desc: `${siteUrl}/logos/{svgFile} — Original lossless SVG file` },
            { code: 'png', desc: `${siteUrl}/logos/{slug}.png — 1024×1024 transparent PNG` },
            { code: 'jpg', desc: `${siteUrl}/logos/{slug}.jpg — 1024×1024 white-background JPEG` },
            { code: 'webp', desc: `${siteUrl}/logos/{slug}.webp — 1024×1024 transparent WebP` },
          ],
          note: 'Raster images are rendered on-demand at 1024×1024 with Cache-Control: public, max-age=31536000 for long-term CDN caching.',
        },
        {
          heading: 'Rate Limiting',
          bullets: [
            `${siteUrl}/api/*, ${siteUrl}/mcp, and raster image routes are limited to 20 requests/sec per client IP.`,
            'Exceeding the limit returns HTTP 429 with Retry-After, X-RateLimit-Limit, and X-RateLimit-Remaining headers.',
            'HTML pages and static SVG vector files are never rate-limited.',
          ],
        },
        {
          heading: 'Examples',
          examples: [
            { label: 'Keyword search', code: `curl "${siteUrl}/api/search?q=alipay&limit=5&lang=en"` },
            { label: 'Single brand detail (Japanese)', code: `curl "${siteUrl}/api/logos/alipay?lang=ja"` },
            { label: 'Category filter', code: `curl "${siteUrl}/api/logos?category=school&limit=5&lang=en"` },
            { label: 'Download 1024px PNG', code: `curl -o alipay.png "${siteUrl}/logos/alipay.png"` },
          ],
        },
      ],
      usage,
      meta: {
        title: 'Open HTTP API',
        description:
          'LogoHub read-only JSON API: search brand logos in four languages, inspect SVG source code, filter categories, and fetch 1024px PNG / JPEG / WebP raster assets.',
        keywords: 'Logo API, Vector Logo API, SVG API, PNG Download API, Brand Logo JSON API',
      },
      copyPath: ctx.path('/ai/api.md'),
      copyLabel: 'Copy Markdown',
    },

    mcp: {
      slug: 'mcp',
      eyebrow: 'Model Context Protocol',
      title: 'AI MCP Server',
      lead: 'LogoHub provides a hosted Streamable HTTP MCP endpoint so AI coding agents can search brand logos, read inline SVG source code, and retrieve 1024px raster URLs without local setup.',
      endpoint: {
        protocol: 'Streamable HTTP',
        url: `${siteUrl}/mcp`,
        note: 'Send JSON-RPC payloads via POST; stateless mode (GET / DELETE return 405)',
      },
      sections: [
        {
          heading: 'Tools',
          rows: [
            { code: 'search_logos', desc: 'Search by keyword, Pinyin, or category with limit/offset pagination; returns metadata and asset URLs without inline SVG' },
            { code: 'get_logo', desc: 'Fetch a single brand by slug or id, including inline SVG source code, asset URLs, and related logos' },
            { code: 'get_logos', desc: 'Batch-fetch up to 20 brands by slug; missing slugs are reported in the missing array' },
          ],
          note: 'Search and batch tools return at most 20 items per call to protect context window budgets.',
        },
        {
          heading: 'Languages',
          intro: `All three tools accept an optional locale argument: ${localeList} (defaults to zh-CN). Unsupported values are rejected by schema validation.`,
          rows: [
            { code: 'locale', desc: 'Present on the result and on every item, identifying the language version of the content' },
            { code: 'name, categoryName, description, tags', desc: 'Localized fields for that locale; nameZhCN keeps the original Simplified Chinese name' },
            { code: 'urls.page', desc: 'Detail page path for that language' },
            { code: 'alternates', desc: 'Absolute detail page URLs for every language version, so citations can match the reader' },
          ],
        },
        {
          heading: 'Client Configuration',
          examples: [
            { label: 'Cursor (~/.cursor/mcp.json or .cursor/mcp.json)', code: cursorConfig },
            { label: 'Claude Desktop / Claude Code (claude_desktop_config.json)', code: claudeConfig },
            { label: 'Codex (~/.codex/config.toml)', code: codexConfig },
          ],
        },
        {
          heading: 'Conventions',
          bullets: [
            'All tools are strictly read-only and stateless.',
            'Tool arguments are validated with JSON Schema; batch requests above 20 slugs or unknown locales are rejected.',
            'Weighted search prioritizes exact slug/name matches over prefix and substring matches across English, Chinese (Simplified & Traditional), and Pinyin.',
            `Endpoint ${siteUrl}/mcp shares the 20 requests/sec per-IP rate limit with the HTTP API.`,
          ],
        },
      ],
      usage,
      meta: {
        title: 'AI MCP Server',
        description:
          'LogoHub MCP Server: search brand vector logos, inspect SVG source code, and get 1024px raster URLs directly inside Cursor, Claude, and Codex, with localized results in four languages.',
        keywords: 'MCP, Model Context Protocol, Logo MCP, AI Agent, Cursor MCP, Claude MCP, Codex MCP',
      },
      copyPath: ctx.path('/ai/mcp.md'),
      copyLabel: 'Copy Markdown',
    },

    skills: {
      slug: 'skills',
      eyebrow: 'Agent Skill',
      title: 'AI Skills',
      lead: 'Installable SKILL.md for AI agents with MCP or HTTP tool access, covering search ranking rules, asset URL patterns, batch limits, language versions, and fair-use guidelines.',
      endpoint: {
        protocol: 'Markdown',
        url: skillUrl,
        note: 'Returns text/markdown; charset=utf-8 with the site domain injected per environment',
        href: skillUrl,
      },
      sections: [
        {
          heading: 'Capabilities Covered',
          rows: [
            { code: 'Search & Batch', desc: 'Unified weighted search across English, Chinese, and Pinyin; capped at 20 items per call' },
            { code: 'Asset URLs', desc: 'Direct links to detail pages, lossless SVG files, and 1024px PNG / JPEG / WebP exports' },
            { code: 'Languages', desc: `Pick a language with lang (HTTP API) or locale (MCP): ${localeList}; results carry locale and alternates` },
            { code: 'Transport Choice', desc: `Use MCP (${siteUrl}/mcp) for agent tool orchestration, or the HTTP API for scripts and one-off fetches` },
            { code: 'Rate Limit & Cache', desc: '20 requests/sec per IP; raster exports carry 1-year Cache-Control headers' },
          ],
        },
        {
          heading: 'Installation',
          intro: 'Save the skill file into your agent skill directory (the example below uses the `.claude/skills` layout).',
          examples: [
            {
              label: 'Install to project skill directory',
              code: `mkdir -p .claude/skills/logohub\ncurl -o .claude/skills/logohub/SKILL.md ${skillUrl}`,
            },
          ],
        },
        {
          heading: 'Companion Endpoints',
          bullets: [
            `MCP Server: ${ctx.page('/ai/mcp')} — invoke search and retrieval tools inside Cursor, Claude, and Codex.`,
            `Open HTTP API: ${ctx.page('/ai/api')} — read-only JSON endpoints and 1024px raster URLs.`,
          ],
        },
      ],
      usage,
      meta: {
        title: 'AI Skills',
        description:
          'LogoHub AI Skill documentation (SKILL.md): search, retrieve, and export brand vector SVG and 1024px PNG logos via MCP or HTTP API.',
        keywords: 'AI Skill, SKILL.md, Logo Skill, Agent Skill, Claude Skill, Codex Skill',
      },
      copyPath: ctx.path('/ai/skills/SKILL.md'),
      copyLabel: 'Copy Markdown (SKILL.md)',
    },
  };
}

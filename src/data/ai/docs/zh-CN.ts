// 简体中文 AI 接入文档（/ai/api、/ai/mcp、/ai/skills）。zh-HK / zh-TW 版本由此文件生成。
import type { AiDocContext, AiDocSet } from './types';

export function buildZhCNDocs(ctx: AiDocContext): AiDocSet {
  const { siteUrl, localeList } = ctx;
  const usage =
    '全部品牌标志与商标的知识产权归原权利人所有。内容依据《中华人民共和国著作权法》第二十四条仅供个人学习、学术交流、技术研发与设计鉴赏，禁止未经授权的商业使用。';
  const skillUrl = `${siteUrl}${ctx.path('/ai/skills/SKILL.md')}`;
  const cursorConfig = `{\n  "mcpServers": {\n    "logohub": {\n      "url": "${siteUrl}/mcp"\n    }\n  }\n}`;
  const claudeConfig = `{\n  "mcpServers": {\n    "logohub": {\n      "type": "http",\n      "url": "${siteUrl}/mcp"\n    }\n  }\n}`;
  const codexConfig = `[mcp_servers.logohub]\nurl = "${siteUrl}/mcp"`;

  return {
    api: {
      slug: 'api',
      eyebrow: '开放接口',
      title: '开放 API',
      lead: '品牌元数据、矢量源码与栅格图均可直接读取。接口全部为只读公共资源，无需注册、无需密钥。',
      endpoint: {
        protocol: 'HTTPS · GET',
        url: `${siteUrl}/api`,
        note: '统一返回 application/json; charset=utf-8，按来源 IP 限流 20 请求/秒',
      },
      sections: [
        {
          heading: '接口一览',
          rows: [
            { code: `GET ${siteUrl}/api/search?q=&category=&sort=&order=&limit=&offset=&lang=`, desc: '关键词检索，支持中文名（简繁体）、英文名、拼音全拼与拼音首字母；q 必填，单次最多返回 20 条，sort 取 latest / name，order 取 asc / desc（缺省时最近更新为新→旧、名称为 A→Z）' },
            { code: `GET ${siteUrl}/api/logos/:slug?lang=`, desc: '单个品牌元数据，包含内联 SVG 源码、资源 URL 与同类推荐' },
            { code: `GET ${siteUrl}/api/logos?q=&category=&sort=&order=&limit=&offset=&lang=`, desc: '列表与筛选，默认不含 SVG 源码；limit 上限 20，sort 与 order 取值同检索接口' },
            { code: `GET ${siteUrl}/api/stats`, desc: '收录总量、各分类计数与最近入库时间' },
            { code: `GET ${siteUrl}/api/health`, desc: '服务与数据库健康状态，数据库未就绪时返回 503' },
          ],
        },
        {
          heading: '多语言',
          intro: `检索、列表与详情接口接受可选参数 lang，取值 ${localeList}，大小写不敏感，缺省为 zh-CN。`,
          rows: [
            { code: 'locale', desc: '响应顶层与每条结果都带 locale，标明本次返回内容的语言版本' },
            { code: 'name, enName', desc: '该语言的品牌主名与副名；nameZhCN 始终保留简体原名，便于跨语言对齐' },
            { code: 'categoryName, description, tags', desc: '该语言的分类名、描述与标签；标签不做翻译，繁体只转换字形' },
            { code: 'urls.page', desc: '该语言的详情页地址，例如 /ja/logo/{slug}' },
            { code: 'alternates', desc: '全部语言版本详情页的完整地址，键为语言代码' },
          ],
          note: 'lang 取值不在列表内时返回 400，响应体为 { "error": "invalid_locale", "supported": [...] }。',
        },
        {
          heading: '资源 URL',
          intro: '每条 logo JSON 附带 urls 字段，直接在响应内给出下列地址，无需自行拼接路径。',
          rows: [
            { code: 'page', desc: `${siteUrl}/logo/{slug}　品牌详情页（带 lang 时为对应语言的地址）` },
            { code: 'svg', desc: `${siteUrl}/logos/{svgFile}　原始矢量文件，静态直出` },
            { code: 'png', desc: `${siteUrl}/logos/{slug}.png　1024×1024 透明 PNG` },
            { code: 'jpg', desc: `${siteUrl}/logos/{slug}.jpg　1024×1024 白底 JPEG` },
            { code: 'webp', desc: `${siteUrl}/logos/{slug}.webp　1024×1024 透明 WebP` },
          ],
          note: '栅格图按 slug 即时生成，固定等比装入 1024×1024。PNG 与 WebP 保留透明通道，JPEG 为白底，响应头带 Cache-Control: public, max-age=31536000，可安全长期缓存。',
        },
        {
          heading: '限流',
          bullets: [
            `${siteUrl}/api/*、${siteUrl}/mcp 与栅格图按来源 IP 限制 20 请求/秒。`,
            '超限返回 429 与 Retry-After，响应头携带 X-RateLimit-Limit 与 X-RateLimit-Remaining。',
            'HTML 页面与静态矢量文件不限流。',
          ],
        },
        {
          heading: '示例',
          examples: [
            { label: '拼音检索', code: `curl "${siteUrl}/api/search?q=zhifubao&limit=5"` },
            { label: '单品牌详情（日语版本）', code: `curl "${siteUrl}/api/logos/alipay?lang=ja"` },
            { label: '分类列表', code: `curl "${siteUrl}/api/logos?category=school&limit=5"` },
            { label: '下载 1024px PNG', code: `curl -o alipay.png "${siteUrl}/logos/alipay.png"` },
          ],
        },
      ],
      usage,
      meta: {
        title: '开放 API',
        description: 'LogoHub 只读 JSON API：品牌检索、详情、分类列表与统计，支持多语言返回，单次最多 20 条，并可直接获取 1024px PNG / JPEG / WebP 栅格图。',
        keywords: 'Logo API, 矢量标志 API, SVG API, PNG 下载接口, 品牌 Logo 接口',
      },
      copyPath: ctx.path('/ai/api.md'),
      copyLabel: '复制 Markdown',
    },

    mcp: {
      slug: 'mcp',
      eyebrow: '模型上下文协议',
      title: 'AI MCP',
      lead: 'LogoHub 提供 MCP 服务端点，AI 客户端可以直接检索品牌标志、读取矢量源码与获取栅格图地址。服务只读、免鉴权，无需单独部署。',
      endpoint: {
        protocol: 'Streamable HTTP',
        url: `${siteUrl}/mcp`,
        note: 'POST 发送 JSON-RPC 报文；无会话状态，GET / DELETE 返回 405',
      },
      sections: [
        {
          heading: '工具',
          rows: [
            { code: 'search_logos', desc: '按关键词、拼音或分类检索，支持 limit 与 offset 翻页，返回元数据与资源 URL，不返回 SVG 源码' },
            { code: 'get_logo', desc: '按 slug 或 id 获取单个品牌，包含内联 SVG 源码、资源 URL 与同类推荐' },
            { code: 'get_logos', desc: '按 slug 批量获取元数据，最多 20 条，缺失项单独列出' },
          ],
          note: '检索与批量工具单次最多 20 条，避免一次性拉取全库源码。栅格图地址位于返回结果的 urls 字段。',
        },
        {
          heading: '多语言',
          intro: `三个工具都接受可选参数 locale，取值 ${localeList}，缺省为 zh-CN；取值不在列表内时由协议层拒绝。`,
          rows: [
            { code: 'locale', desc: '返回顶层与每条结果都带 locale，标明内容所属的语言版本' },
            { code: 'name, categoryName, description, tags', desc: '按 locale 返回本地化字段，nameZhCN 保留简体原名' },
            { code: 'urls.page', desc: '该语言的详情页地址' },
            { code: 'alternates', desc: '全部语言版本详情页的完整地址，引用来源时可按读者语言选择' },
          ],
        },
        {
          heading: '客户端配置',
          examples: [
            { label: 'Cursor（~/.cursor/mcp.json 或项目内 .cursor/mcp.json）', code: cursorConfig },
            { label: 'Claude Desktop / Claude Code（claude_desktop_config.json）', code: claudeConfig },
            { label: 'Codex（~/.codex/config.toml）', code: codexConfig },
          ],
        },
        {
          heading: '调用约定',
          bullets: [
            '全部工具只读，不产生写操作，也不写入任何状态。',
            '工具入参使用 JSON Schema 校验，超出批量上限或 locale 取值非法会被协议层拒绝。',
            '检索走同一套加权规则：全等优先于前缀，中文简繁体、英文与拼音均可命中。',
            `端点 ${siteUrl}/mcp 按来源 IP 限制 20 请求/秒，与 HTTP API 共用配额。`,
          ],
        },
      ],
      usage,
      meta: {
        title: 'AI MCP',
        description: 'LogoHub MCP 服务：在 Cursor、Claude、Codex 等 AI 客户端内直接检索品牌矢量标志、读取 SVG 源码并获取 1024px 栅格图，支持多语言返回。',
        keywords: 'MCP, Model Context Protocol, Logo MCP, AI 客户端, Cursor MCP, Claude MCP, Codex MCP',
      },
      copyPath: ctx.path('/ai/mcp.md'),
      copyLabel: '复制 Markdown',
    },

    skills: {
      slug: 'skills',
      eyebrow: '智能体技能',
      title: 'AI Skills',
      lead: '面向具备 MCP 或 HTTP 调用能力的智能体，提供一份可直接安装的 SKILL.md，说明检索规则、资源地址、批量上限、语言版本与使用范围。',
      endpoint: {
        protocol: 'Markdown',
        url: skillUrl,
        note: '返回 text/markdown; charset=utf-8，站点域名按运行环境注入',
        href: skillUrl,
      },
      sections: [
        {
          heading: '技能覆盖',
          rows: [
            { code: '检索与批量', desc: '中英文名、拼音全拼与拼音首字母共用一套加权规则，单次最多 20 条，避免拉取全库源码' },
            { code: '资源地址', desc: '返回结果直接给出详情页、原始 SVG 与 1024px PNG / JPEG / WebP 的完整地址' },
            { code: '语言版本', desc: `HTTP API 用 lang、MCP 用 locale 指定语言（${localeList}），返回内容带 locale 与 alternates` },
            { code: '接口选择', desc: `需要工具编排时接入 MCP（${siteUrl}/mcp），只需一次取用或写脚本时直接调 HTTP API` },
            { code: '限流与缓存', desc: '按来源 IP 20 请求/秒，栅格图带一年期 Cache-Control，可放心交给 CDN' },
          ],
        },
        {
          heading: '安装',
          intro: '将文件放入客户端的技能目录即可；路径以客户端约定为准，下面以 Claude 风格目录为例。',
          examples: [
            {
              label: '安装到项目技能目录',
              code: `mkdir -p .claude/skills/logohub\ncurl -o .claude/skills/logohub/SKILL.md ${skillUrl}`,
            },
          ],
        },
        {
          heading: '配套入口',
          bullets: [
            `MCP 服务：${ctx.page('/ai/mcp')}，在 Cursor、Claude、Codex 内直接调用检索与读取工具。`,
            `开放 API：${ctx.page('/ai/api')}，只读 JSON 接口与 1024px 栅格图直链，无需鉴权。`,
          ],
        },
      ],
      usage,
      meta: {
        title: 'AI Skills',
        description: 'LogoHub Skill 说明文档：检索、单条与批量获取品牌矢量标志，读取 SVG 源码与 1024px 栅格图，含 MCP 与 HTTP API 的选择建议。',
        keywords: 'AI Skill, SKILL.md, Logo Skill, 智能体技能, Claude Skill, Codex Skill',
      },
      copyPath: ctx.path('/ai/skills/SKILL.md'),
      copyLabel: '复制 Markdown（技能文件）',
    },
  };
}

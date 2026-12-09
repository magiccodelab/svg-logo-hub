// 本文件由 scripts/i18n/generate-traditional.ts 从 src/data/ai/docs/zh-CN.ts 生成，请勿手改；
// 修改简体源文件或 scripts/i18n/opencc.ts 词表后执行 bun i18n:traditional。
import type { AiDocContext, AiDocSet } from './types';

export function buildZhTWDocs(ctx: AiDocContext): AiDocSet {
  const { siteUrl, localeList } = ctx;
  const usage =
    '全部品牌標誌與商標的智慧財產權歸原權利人所有。內容依據《中華人民共和國著作權法》第二十四條僅供個人學習、學術交流、技術研發與設計鑑賞，禁止未經授權的商業使用。';
  const skillUrl = `${siteUrl}${ctx.path('/ai/skills/SKILL.md')}`;
  const cursorConfig = `{\n  "mcpServers": {\n    "logohub": {\n      "url": "${siteUrl}/mcp"\n    }\n  }\n}`;
  const claudeConfig = `{\n  "mcpServers": {\n    "logohub": {\n      "type": "http",\n      "url": "${siteUrl}/mcp"\n    }\n  }\n}`;
  const codexConfig = `[mcp_servers.logohub]\nurl = "${siteUrl}/mcp"`;

  return {
    api: {
      slug: 'api',
      eyebrow: '開放介面',
      title: '開放 API',
      lead: '品牌後設資料、向量原始碼與柵格圖均可直接讀取。介面全部為只讀公共資源，無需註冊、無需金鑰。',
      endpoint: {
        protocol: 'HTTPS · GET',
        url: `${siteUrl}/api`,
        note: '統一返回 application/json; charset=utf-8，按來源 IP 限流 20 請求/秒',
      },
      sections: [
        {
          heading: '介面一覽',
          rows: [
            { code: `GET ${siteUrl}/api/search?q=&category=&sort=&order=&limit=&offset=&lang=`, desc: '關鍵詞檢索，支援中文名（簡繁體）、英文名、拼音全拼與拼音首字母；q 必填，單次最多返回 20 條，sort 取 latest / name，order 取 asc / desc（預設時最近更新為新→舊、名稱為 A→Z）' },
            { code: `GET ${siteUrl}/api/logos/:slug?lang=`, desc: '單個品牌後設資料，包含內聯 SVG 原始碼、資源 URL 與同類推薦' },
            { code: `GET ${siteUrl}/api/logos?q=&category=&sort=&order=&limit=&offset=&lang=`, desc: '列表與篩選，預設不含 SVG 原始碼；limit 上限 20，sort 與 order 取值同檢索介面' },
            { code: `GET ${siteUrl}/api/stats`, desc: '收錄總量、各分類計數與最近入庫時間' },
            { code: `GET ${siteUrl}/api/health`, desc: '服務與資料庫健康狀態，資料庫未就緒時返回 503' },
          ],
        },
        {
          heading: '多語言',
          intro: `檢索、列表與詳情介面接受可選參數 lang，取值 ${localeList}，大小寫不敏感，預設為 zh-CN。`,
          rows: [
            { code: 'locale', desc: '回應頂層與每條結果都帶 locale，標明本次返回內容的語言版本' },
            { code: 'name, enName', desc: '該語言的品牌主名與副名；nameZhCN 始終保留簡體原名，便於跨語言對齊' },
            { code: 'categoryName, description, tags', desc: '該語言的分類名、描述與標籤；標籤不做翻譯，繁體只轉換字形' },
            { code: 'urls.page', desc: '該語言的詳情頁地址，例如 /ja/logo/{slug}' },
            { code: 'alternates', desc: '全部語言版本詳情頁的完整地址，鍵為語言代碼' },
          ],
          note: 'lang 取值不在列表內時返回 400，回應體為 { "error": "invalid_locale", "supported": [...] }。',
        },
        {
          heading: '資源 URL',
          intro: '每條 logo JSON 附帶 urls 欄位，直接在回應內給出下列地址，無需自行拼接路徑。',
          rows: [
            { code: 'page', desc: `${siteUrl}/logo/{slug}　品牌詳情頁（帶 lang 時為對應語言的地址）` },
            { code: 'svg', desc: `${siteUrl}/logos/{svgFile}　原始向量檔案，靜態直出` },
            { code: 'png', desc: `${siteUrl}/logos/{slug}.png　1024×1024 透明 PNG` },
            { code: 'jpg', desc: `${siteUrl}/logos/{slug}.jpg　1024×1024 白底 JPEG` },
            { code: 'webp', desc: `${siteUrl}/logos/{slug}.webp　1024×1024 透明 WebP` },
          ],
          note: '柵格圖按 slug 即時生成，固定等比裝入 1024×1024。PNG 與 WebP 保留透明通道，JPEG 為白底，回應頭帶 Cache-Control: public, max-age=31536000，可安全長期快取。',
        },
        {
          heading: '限流',
          bullets: [
            `${siteUrl}/api/*、${siteUrl}/mcp 與柵格圖按來源 IP 限制 20 請求/秒。`,
            '超限返回 429 與 Retry-After，回應頭攜帶 X-RateLimit-Limit 與 X-RateLimit-Remaining。',
            'HTML 頁面與靜態向量檔案不限流。',
          ],
        },
        {
          heading: '示例',
          examples: [
            { label: '拼音檢索', code: `curl "${siteUrl}/api/search?q=zhifubao&limit=5"` },
            { label: '單品牌詳情（日語版本）', code: `curl "${siteUrl}/api/logos/alipay?lang=ja"` },
            { label: '分類列表', code: `curl "${siteUrl}/api/logos?category=school&limit=5"` },
            { label: '下載 1024px PNG', code: `curl -o alipay.png "${siteUrl}/logos/alipay.png"` },
          ],
        },
      ],
      usage,
      meta: {
        title: '開放 API',
        description: 'LogoHub 只讀 JSON API：品牌檢索、詳情、分類列表與統計，支援多語言返回，單次最多 20 條，並可直接獲取 1024px PNG / JPEG / WebP 柵格圖。',
        keywords: 'Logo API, 向量標誌 API, SVG API, PNG 下載介面, 品牌 Logo 介面',
      },
      copyPath: ctx.path('/ai/api.md'),
      copyLabel: '複製 Markdown',
    },

    mcp: {
      slug: 'mcp',
      eyebrow: '模型上下文協議',
      title: 'AI MCP',
      lead: 'LogoHub 提供 MCP 服務端點，AI 客戶端可以直接檢索品牌標誌、讀取向量原始碼與獲取柵格圖地址。服務只讀、免鑑權，無需單獨部署。',
      endpoint: {
        protocol: 'Streamable HTTP',
        url: `${siteUrl}/mcp`,
        note: 'POST 傳送 JSON-RPC 報文；無會話狀態，GET / DELETE 返回 405',
      },
      sections: [
        {
          heading: '工具',
          rows: [
            { code: 'search_logos', desc: '按關鍵詞、拼音或分類檢索，支援 limit 與 offset 翻頁，返回後設資料與資源 URL，不返回 SVG 原始碼' },
            { code: 'get_logo', desc: '按 slug 或 id 獲取單個品牌，包含內聯 SVG 原始碼、資源 URL 與同類推薦' },
            { code: 'get_logos', desc: '按 slug 批次獲取後設資料，最多 20 條，缺失項單獨列出' },
          ],
          note: '檢索與批次工具單次最多 20 條，避免一次性拉取全庫原始碼。柵格圖地址位於返回結果的 urls 欄位。',
        },
        {
          heading: '多語言',
          intro: `三個工具都接受可選參數 locale，取值 ${localeList}，預設為 zh-CN；取值不在列表內時由協議層拒絕。`,
          rows: [
            { code: 'locale', desc: '返回頂層與每條結果都帶 locale，標明內容所屬的語言版本' },
            { code: 'name, categoryName, description, tags', desc: '按 locale 返回本地化欄位，nameZhCN 保留簡體原名' },
            { code: 'urls.page', desc: '該語言的詳情頁地址' },
            { code: 'alternates', desc: '全部語言版本詳情頁的完整地址，引用來源時可按讀者語言選擇' },
          ],
        },
        {
          heading: '客戶端配置',
          examples: [
            { label: 'Cursor（~/.cursor/mcp.json 或專案內 .cursor/mcp.json）', code: cursorConfig },
            { label: 'Claude Desktop / Claude Code（claude_desktop_config.json）', code: claudeConfig },
            { label: 'Codex（~/.codex/config.toml）', code: codexConfig },
          ],
        },
        {
          heading: '呼叫約定',
          bullets: [
            '全部工具只讀，不產生寫操作，也不寫入任何狀態。',
            '工具入參使用 JSON Schema 校驗，超出批次上限或 locale 取值非法會被協議層拒絕。',
            '檢索走同一套加權規則：全等優先於前綴，中文簡繁體、英文與拼音均可命中。',
            `端點 ${siteUrl}/mcp 按來源 IP 限制 20 請求/秒，與 HTTP API 共用配額。`,
          ],
        },
      ],
      usage,
      meta: {
        title: 'AI MCP',
        description: 'LogoHub MCP 服務：在 Cursor、Claude、Codex 等 AI 客戶端內直接檢索品牌向量標誌、讀取 SVG 原始碼並獲取 1024px 柵格圖，支援多語言返回。',
        keywords: 'MCP, Model Context Protocol, Logo MCP, AI 客戶端, Cursor MCP, Claude MCP, Codex MCP',
      },
      copyPath: ctx.path('/ai/mcp.md'),
      copyLabel: '複製 Markdown',
    },

    skills: {
      slug: 'skills',
      eyebrow: '智慧體技能',
      title: 'AI Skills',
      lead: '面向具備 MCP 或 HTTP 呼叫能力的智慧體，提供一份可直接安裝的 SKILL.md，說明檢索規則、資源地址、批次上限、語言版本與使用範圍。',
      endpoint: {
        protocol: 'Markdown',
        url: skillUrl,
        note: '返回 text/markdown; charset=utf-8，站點域名按執行環境注入',
        href: skillUrl,
      },
      sections: [
        {
          heading: '技能覆蓋',
          rows: [
            { code: '檢索與批次', desc: '中英文名、拼音全拼與拼音首字母共用一套加權規則，單次最多 20 條，避免拉取全庫原始碼' },
            { code: '資源地址', desc: '返回結果直接給出詳情頁、原始 SVG 與 1024px PNG / JPEG / WebP 的完整地址' },
            { code: '語言版本', desc: `HTTP API 用 lang、MCP 用 locale 指定語言（${localeList}），返回內容帶 locale 與 alternates` },
            { code: '介面選擇', desc: `需要工具編排時接入 MCP（${siteUrl}/mcp），只需一次取用或寫指令碼時直接調 HTTP API` },
            { code: '限流與快取', desc: '按來源 IP 20 請求/秒，柵格圖帶一年期 Cache-Control，可放心交給 CDN' },
          ],
        },
        {
          heading: '安裝',
          intro: '將檔案放入客戶端的技能目錄即可；路徑以客戶端約定為準，下面以 Claude 風格目錄為例。',
          examples: [
            {
              label: '安裝到專案技能目錄',
              code: `mkdir -p .claude/skills/logohub\ncurl -o .claude/skills/logohub/SKILL.md ${skillUrl}`,
            },
          ],
        },
        {
          heading: '配套入口',
          bullets: [
            `MCP 服務：${ctx.page('/ai/mcp')}，在 Cursor、Claude、Codex 內直接呼叫檢索與讀取工具。`,
            `開放 API：${ctx.page('/ai/api')}，只讀 JSON 介面與 1024px 柵格圖直鏈，無需鑑權。`,
          ],
        },
      ],
      usage,
      meta: {
        title: 'AI Skills',
        description: 'LogoHub Skill 說明文件：檢索、單條與批次獲取品牌向量標誌，讀取 SVG 原始碼與 1024px 柵格圖，含 MCP 與 HTTP API 的選擇建議。',
        keywords: 'AI Skill, SKILL.md, Logo Skill, 智慧體技能, Claude Skill, Codex Skill',
      },
      copyPath: ctx.path('/ai/skills/SKILL.md'),
      copyLabel: '複製 Markdown（技能檔案）',
    },
  };
}

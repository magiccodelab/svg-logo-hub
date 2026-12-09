// /ai/api、/ai/mcp、/ai/skills 三页的内容契约：页面渲染与可复制的 Markdown 出自同一份数据。

export interface AiDocRow {
  code: string;
  desc: string;
}

export interface AiDocExample {
  label: string;
  code: string;
}

export interface AiDocSection {
  heading: string;
  intro?: string;
  bullets?: string[];
  rows?: AiDocRow[];
  examples?: AiDocExample[];
  note?: string;
}

export interface AiEndpointSpec {
  protocol: string;
  url: string;
  note: string;
  /** 可直接打开的地址（如技能文件），缺省时端点仅作展示。 */
  href?: string;
}

export interface AiDocMeta {
  title: string;
  description: string;
  keywords: string;
}

export type AiDocSlug = 'api' | 'mcp' | 'skills';

export interface AiDoc {
  slug: AiDocSlug;
  eyebrow: string;
  title: string;
  lead: string;
  endpoint: AiEndpointSpec;
  sections: AiDocSection[];
  usage: string;
  meta: AiDocMeta;
  /** 「复制 Markdown」按钮取用的站内地址，指向本语言的同一份内容或技能文件。 */
  copyPath: string;
  copyLabel: string;
}

/** 各语言文档构建函数的入参：所有对外地址都由这里拼接为「协议 + 域名 + 路径」的完整形式。 */
export interface AiDocContext {
  siteUrl: string;
  /** 本语言站内路径，例如 path('/ai/mcp') → /ja/ai/mcp */
  path: (barePath: string) => string;
  /** 本语言完整页面地址，例如 page('/ai/mcp') → https://…/ja/ai/mcp */
  page: (barePath: string) => string;
  /** 全部语言代码，按注册表顺序，用「 / 」连接 */
  localeList: string;
}

export type AiDocSet = Record<AiDocSlug, AiDoc>;

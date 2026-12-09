// 语言注册表：全站支持的语言及其路由、SEO 与展示属性的唯一来源。
// 新增语言只需在这里登记一项，再补一份 src/i18n/messages/{code}.ts 字典；
// 路由、hreflang、sitemap、语言菜单、API 的 lang 参数与 MCP 的 locale 参数都从这里派生。
//
// 约束：语言切换只区分语言与书写体系，展示名一律用语言名 + 语言代码，不出现国家或地区名称。

export interface LocaleDef {
  /** BCP 47 语言代码，同时用作 html lang、JSON-LD inLanguage、API lang 与 MCP locale 的取值 */
  code: string;
  /** URL 前缀（不含斜杠，全小写）；默认语言为空字符串，挂在根路径 */
  prefix: string;
  /** 301 归一到本语言的额外前缀与历史代码（全小写），例如 /zh-hans → 根路径、/zh-hk → /zh-tw */
  aliasPrefixes: readonly string[];
  /** hreflang 取值：第一个是本语言自身，其余为同书写体系或合并地区的兜底代码 */
  hreflang: readonly string[];
  /** Open Graph og:locale */
  ogLocale: string;
  /** Intl 数字与日期格式化区域 */
  intl: string;
  /** ISO 15924 书写体系：决定品牌数据的本地化规则（简体原样、繁体转换、其余语言用英文名与本语言模板） */
  script: 'Hans' | 'Hant' | 'Jpan' | 'Latn';
  /** 语言菜单与页脚展示名（用目标语言书写） */
  label: string;
  /** 浏览器偏好与当前页面不同时的切换提示，用目标语言书写，避免访客读不懂提示本身 */
  prompt: { suggest: string; action: string; dismiss: string };
}

export const LOCALE_DEFS = [
  {
    code: 'zh-CN',
    prefix: '',
    aliasPrefixes: ['zh-cn', 'zh-hans'],
    hreflang: ['zh-CN', 'zh-Hans'],
    ogLocale: 'zh_CN',
    intl: 'zh-CN',
    script: 'Hans',
    label: '简体中文',
    prompt: { suggest: '此页面提供简体中文版本', action: '切换到简体中文', dismiss: '关闭' },
  },
  {
    code: 'zh-TW',
    prefix: 'zh-tw',
    // 繁体中文统一收敛至 /zh-tw：原 /zh-hk 与 /zh-hant 访问全部 301 到 /zh-tw，集中繁体权重并节省抓取配额
    aliasPrefixes: ['zh-hant', 'zh-hk', 'zh-mo'],
    hreflang: ['zh-TW', 'zh-HK', 'zh-Hant'],
    ogLocale: 'zh_TW',
    intl: 'zh-TW',
    script: 'Hant',
    label: '繁體中文',
    prompt: { suggest: '此頁面提供繁體中文版本', action: '切換到繁體中文', dismiss: '關閉' },
  },
  {
    code: 'ja',
    prefix: 'ja',
    aliasPrefixes: [],
    hreflang: ['ja'],
    ogLocale: 'ja_JP',
    intl: 'ja-JP',
    script: 'Jpan',
    label: '日本語',
    prompt: { suggest: 'このページは日本語でもご覧いただけます', action: '日本語に切り替える', dismiss: '閉じる' },
  },
  {
    code: 'en',
    prefix: 'en',
    aliasPrefixes: [],
    hreflang: ['en'],
    ogLocale: 'en_US',
    intl: 'en-US',
    script: 'Latn',
    label: 'English',
    prompt: { suggest: 'This page is available in English', action: 'Switch to English', dismiss: 'Dismiss' },
  },
] as const satisfies readonly LocaleDef[];

export type Locale = (typeof LOCALE_DEFS)[number]['code'];

export const LOCALES = LOCALE_DEFS.map((def) => def.code) as unknown as readonly [Locale, ...Locale[]];

export const DEFAULT_LOCALE: Locale = 'zh-CN';

/** 繁体中文语言（品牌数据由简体转换生成） */
export type TraditionalLocale = Extract<(typeof LOCALE_DEFS)[number], { script: 'Hant' }>['code'];

const DEF_BY_CODE = new Map<string, LocaleDef>(LOCALE_DEFS.map((def) => [def.code, def]));
const ALIAS_TO_LOCALE = new Map<string, Locale>();
for (const def of LOCALE_DEFS) {
  ALIAS_TO_LOCALE.set(def.code.toLowerCase(), def.code);
  if (def.prefix) ALIAS_TO_LOCALE.set(def.prefix.toLowerCase(), def.code);
  for (const alias of def.aliasPrefixes) ALIAS_TO_LOCALE.set(alias.toLowerCase(), def.code);
}

export function getLocaleDef(locale: Locale): LocaleDef {
  return DEF_BY_CODE.get(locale)!;
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && DEF_BY_CODE.has(value);
}

/** 大小写不敏感地把外部输入（API lang、历史语言别名如 zh-hk / zh-hant）解析为规范语言代码 */
export function normalizeLocale(value: string | null | undefined): Locale | undefined {
  if (!value) return undefined;
  return ALIAS_TO_LOCALE.get(value.trim().toLowerCase());
}

export function isTraditionalLocale(locale: Locale): locale is TraditionalLocale {
  return getLocaleDef(locale).script === 'Hant';
}

function recordOf<T>(pick: (def: LocaleDef) => T): Record<Locale, T> {
  return Object.fromEntries(LOCALE_DEFS.map((def) => [def.code, pick(def)])) as Record<Locale, T>;
}

export const LOCALE_LABELS = recordOf((def) => def.label);
export const LOCALE_OG_MAP = recordOf((def) => def.ogLocale);
export const LOCALE_INTL = recordOf((def) => def.intl);
export const LOCALE_PROMPTS = recordOf((def) => def.prompt);
/** 每种语言的路径前缀，含前导斜杠；默认语言为空字符串 */
export const LOCALE_TO_PREFIX = recordOf((def) => (def.prefix ? `/${def.prefix}` : ''));

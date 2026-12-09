// 品牌数据本地化规则：分类名、品牌名、描述与标签按语言生成。
// 同一套规则在两处使用：scripts/seed-db.ts 入库时用 OpenCC 生成 logo_i18n 表，
// 运行时 localizeLogo 优先读入库结果，缺失时（未重新入库、测试数据）按同一规则现场生成。
import type { LogoItem, LocalizedLogoText } from '../server/types';
import { getLocaleDef, isTraditionalLocale, type Locale, type TraditionalLocale } from './locales';
import { useTranslations } from './messages';
import { hasChinese, toTraditional } from './zh-convert';

/** 简体 → 繁体转换函数；运行时用内置字表，入库脚本注入 OpenCC 词组级转换 */
export type ZhConverter = (text: string, target: TraditionalLocale) => string;

const builtinConverter: ZhConverter = (text, target) => toTraditional(text, target);

export function getLocalizedCategoryName(
  key: string,
  locale: Locale = 'zh-CN',
  fallbackName?: string,
  convert: ZhConverter = builtinConverter
): string {
  const mapped = (useTranslations(locale).categories as Record<string, string>)[key];
  if (mapped) return mapped;
  const raw = fallbackName || key;
  return isTraditionalLocale(locale) ? convert(raw, locale) : raw;
}

const KNOWN_EN_BRAND_OVERRIDES: Record<string, string> = {
  alipay: 'Alipay',
  weixin: 'WeChat',
  weixinpay: 'WeChat Pay',
  wechat: 'WeChat',
  bytedance: 'ByteDance',
  bilibili: 'Bilibili',
  tencent: 'Tencent',
  alibaba: 'Alibaba',
  aliyun: 'Alibaba Cloud',
  antgroup: 'Ant Group',
  baidu: 'Baidu',
  baidufanyi: 'Baidu Translate',
  baidupan: 'Baidu Netdisk',
  jd: 'JD.com',
  taobao: 'Taobao',
  tmall: 'Tmall',
  meituan: 'Meituan',
  pinduoduo: 'Pinduoduo',
  xiaohongshu: 'Xiaohongshu (RED)',
  douyin: 'Douyin',
  kuaishou: 'Kuaishou',
  feishu: 'Feishu (Lark)',
  dingtalk: 'DingTalk',
  xiaomi: 'Xiaomi',
  huawei: 'Huawei',
  harmonyos: 'HarmonyOS',
  netease: 'NetEase',
  inspur: 'Inspur',
  sinopec: 'Sinopec',
  chinamobile: 'China Mobile',
  chinalife: 'China Life',
  stategrid: 'State Grid',
  chinatelecom: 'China Telecom',
  chinaunicom: 'China Unicom',
  chatglm: 'ChatGLM',
  coze: 'Coze',
  gitee: 'Gitee',
  iconfont: 'Iconfont',
  byd: 'BYD',
  nio: 'NIO',
  xpeng: 'XPeng',
};

/**
 * 规范化品牌的英文展示名（en / ja 的主名）：
 * 1. 优先命中权威英文品牌名表
 * 2. 将 camelCase（如 chinaMobile）或纯小写（如 xiaomi）格式化为标准首字母大写
 */
export function formatBrandEnName(enName: string, fallbackName: string, slug?: string): string {
  const lowerSlug = (slug || enName || '').toLowerCase().trim();
  if (KNOWN_EN_BRAND_OVERRIDES[lowerSlug]) {
    return KNOWN_EN_BRAND_OVERRIDES[lowerSlug];
  }

  const trimmed = (enName || '').trim();
  if (!trimmed) return fallbackName;

  // 已是良好大小写（如 Alipay、DeepSeek、SZPRD、OpenAI）时保留原样
  if (/^[A-Z]/.test(trimmed)) {
    return trimmed;
  }

  // 小驼峰（chinaMobile → China Mobile）
  if (/[a-z][A-Z]/.test(trimmed)) {
    const spaced = trimmed.replace(/([a-z])([A-Z])/g, '$1 $2');
    return spaced.charAt(0).toUpperCase() + spaced.slice(1);
  }

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export type LocalizableLogo = Pick<
  LogoItem,
  'slug' | 'name' | 'enName' | 'aliases' | 'category' | 'categoryName' | 'description' | 'tags'
>;

const KANA_PATTERN = /[\u3040-\u30ff]/;

function normalizeAlphaNum(value: string): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9\u3400-\u9fff\u3040-\u30ff]+/g, '');
}

function dedupeAliases(candidates: string[], excluded: string[]): string[] {
  const seen = new Set(excluded.map((item) => item.trim().toLowerCase()).filter(Boolean));
  const out: string[] = [];
  for (const raw of candidates) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
  }
  return out;
}

/**
 * 过滤掉旧模板入库时写死且与当前权威分类不一致的历史分类标签/描述：
 * 例如 AI 重分类把 Android 从 tools 归入 company 后，旧 tags/description 里若仍写着「工具产品」，
 * 直接原样透传会导致页面与 JSON-LD 出现分类串台。
 */
function hasStaleGenericDescription(desc: string | undefined, currentZhCategory: string): boolean {
  if (!desc) return true;
  // 匹配 import-library.ts 或 logos.ts 的自动模板描述：「... 官方标志，XXX分类，...」或「... 矢量标志及品牌图形资产...」
  if (desc.includes('矢量标志及品牌图形资产')) return true;
  const match = desc.match(/官方标志，([^，]+)分类，提供 SVG 矢量图下载/);
  if (match) {
    return match[1] !== currentZhCategory || !desc.includes('（');
  }
  return false;
}

function normalizeTagsWithCategory(tags: string[], currentCategoryName: string, oldCategoryName?: string): string[] {
  const staleNames = new Set(
    [
      oldCategoryName,
      '主流互联网平台',
      '编程语言与开发',
      '操作系统与生态',
      '人工智能与大模型',
      '云原生与基础设施',
      '数字化工具与服务',
      'AI 产品',
      '航空公司',
      '汽车品牌',
      '企业组织',
      '消费品牌',
      '美妆品牌',
      '黄金珠宝',
      '金融支付',
      '大学校徽',
      '社交媒体',
      '工具产品',
      '气象预警',
      '国家地区',
      '其他',
      '未分类',
    ].filter((n): n is string => Boolean(n && n !== currentCategoryName))
  );
  const out = new Set<string>();
  let replacedStale = false;
  for (const t of tags) {
    if (staleNames.has(t)) {
      if (currentCategoryName) {
        out.add(currentCategoryName);
        replacedStale = true;
      }
    } else {
      out.add(t);
    }
  }
  if (!replacedStale && tags.length === 0 && currentCategoryName) {
    out.add(currentCategoryName);
  }
  return Array.from(out);
}

/**
 * 按语言生成品牌的名称、描述与标签（不含分类名）。
 * - 简体：原样输出（自动修正陈旧分类模板描述与重名括号）
 * - 繁体：简体原文做字形与用词转换，标签同样只转换字形
 * - 日语、英语：中文品牌以英文名为主名、原中文名为副名，描述用本语言模板；
 *   中文标签只保留已登记译名的通用标签，其余不展示，避免机器翻译造成的标签混乱
 */
export function buildLocalizedText(
  logo: LocalizableLogo,
  locale: Locale,
  convert: ZhConverter = builtinConverter
): LocalizedLogoText {
  const def = getLocaleDef(locale);
  const messages = useTranslations(locale);
  const zhCategory = getLocalizedCategoryName(logo.category, 'zh-CN', logo.categoryName);
  const category = getLocalizedCategoryName(logo.category, locale, logo.categoryName, convert);
  const rawTags = normalizeTagsWithCategory(logo.tags ?? [], zhCategory, logo.categoryName);
  const rawAliases = (logo.aliases ?? []).map((a) => a.trim()).filter(Boolean);

  if (def.script === 'Hans') {
    const zhCompatibleAliases = rawAliases.filter((a) => !KANA_PATTERN.test(a));
    const primaryZhAlias = !hasChinese(logo.name) ? zhCompatibleAliases.find((a) => hasChinese(a)) : undefined;
    const sameBaseName = normalizeAlphaNum(logo.enName || logo.name) === normalizeAlphaNum(logo.name);
    const secondaryName =
      primaryZhAlias && sameBaseName ? primaryZhAlias : logo.enName || logo.name;
    const aliases = dedupeAliases(zhCompatibleAliases, [logo.name, secondaryName, logo.enName]);
    const description = hasStaleGenericDescription(logo.description, zhCategory)
      ? messages.brand.description({ name: logo.name, secondary: secondaryName, category })
      : logo.description;
    return {
      name: logo.name,
      secondaryName,
      ...(aliases.length > 0 ? { aliases } : {}),
      description,
      tags: rawTags,
    };
  }

  if (isTraditionalLocale(locale)) {
    const name = convert(logo.name, locale);
    const zhCompatibleAliases = rawAliases.filter((a) => !KANA_PATTERN.test(a));
    const convertedAliases = zhCompatibleAliases.map((a) => convert(a, locale));
    const primaryZhAlias = !hasChinese(logo.name) ? convertedAliases.find((a) => hasChinese(a)) : undefined;
    const sameBaseName = normalizeAlphaNum(logo.enName || logo.name) === normalizeAlphaNum(logo.name);
    const secondaryName =
      primaryZhAlias && sameBaseName ? primaryZhAlias : logo.enName || name;
    const aliases = dedupeAliases(convertedAliases, [name, secondaryName, logo.enName]);
    const zhSecondary =
      !hasChinese(logo.name) && sameBaseName
        ? (zhCompatibleAliases.find((a) => hasChinese(a)) ?? (logo.enName || logo.name))
        : logo.enName || logo.name;
    const zhDescription = hasStaleGenericDescription(logo.description, zhCategory)
      ? useTranslations('zh-CN').brand.description({ name: logo.name, secondary: zhSecondary, category: zhCategory })
      : logo.description;
    return {
      name,
      secondaryName,
      ...(aliases.length > 0 ? { aliases } : {}),
      description: convert(zhDescription, locale),
      tags: rawTags.map((tag) => convert(tag, locale)),
    };
  }

  const nameHasZh = hasChinese(logo.name);
  const name = nameHasZh ? formatBrandEnName(logo.enName, logo.name, logo.slug) : logo.name;
  const secondaryName = nameHasZh ? logo.name : logo.enName || logo.name;
  // 日语保留片假名/平假名别名与国际通用拉丁简称；英语仅保留拉丁简称，不在日英界面混入中文俚语
  const filteredAliases =
    locale === 'ja'
      ? rawAliases.filter((a) => KANA_PATTERN.test(a) || !hasChinese(a))
      : rawAliases.filter((a) => !hasChinese(a) && !KANA_PATTERN.test(a));
  const aliases = dedupeAliases(filteredAliases, [name, secondaryName, logo.name, logo.enName]);

  // 拉丁文字语言可直接沿用不含汉字的原始描述（多为上游英文简介）；其余情况用本语言模板
  const keepOriginal = def.script === 'Latn' && Boolean(logo.description) && !hasChinese(logo.description);
  const description = keepOriginal ? logo.description : messages.brand.description({ name, secondary: secondaryName, category });

  const tagSet = new Set<string>([name]);
  if (nameHasZh) tagSet.add(logo.name);
  tagSet.add(category);
  for (const tag of rawTags) {
    const translated = messages.brand.tagTranslations[tag];
    if (translated) tagSet.add(translated);
    else if (!hasChinese(tag)) tagSet.add(tag);
  }
  for (const extra of messages.brand.extraTags) tagSet.add(extra);

  return {
    name,
    secondaryName,
    ...(aliases.length > 0 ? { aliases } : {}),
    description,
    tags: Array.from(tagSet),
  };
}

export interface LocalizedLogo extends LogoItem {
  locale: Locale;
  displayName: string;
  secondaryName: string;
  localizedAliases: string[];
  localizedCategoryName: string;
  localizedDescription: string;
  localizedTags: string[];
}

/** 页面、API 与 MCP 共用的品牌本地化入口：优先使用入库生成的 logo_i18n 数据 */
export function localizeLogo(logo: LogoItem, locale: Locale = 'zh-CN'): LocalizedLogo {
  const stored = logo.localized && logo.localized.locale === locale ? logo.localized : undefined;
  const text = stored ?? buildLocalizedText(logo, locale);
  return {
    ...logo,
    locale,
    displayName: text.name,
    secondaryName: text.secondaryName,
    localizedAliases: text.aliases ?? [],
    localizedCategoryName: getLocalizedCategoryName(logo.category, locale, logo.categoryName),
    localizedDescription: text.description,
    localizedTags: text.tags,
  };
}

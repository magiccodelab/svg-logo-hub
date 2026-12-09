// 全站共享的数据契约：页面、API 与 SQLite 数据层共用同一套类型。
// 分类 key 与 src/data/categories.ts 的 CATEGORY_DEFS 保持一致。
// 说明：设计理念/视觉规范（LogoAnalysis）已整体下线，分类仍由 AI 自动分类写入 category 字段。
import type { SvgMeta } from './svg-meta';

export type CategoryKey = string;

export interface LogoItem {
  id: string;
  name: string;
  enName: string;
  slug: string;
  aliases?: string[];
  svgFile: string;
  darkSvgFile?: string;
  wordmarkFile?: string;
  category: CategoryKey;
  categoryName: string;
  brandColor: string;
  palette: string[];
  description: string;
  tags: string[];
  svgContent: string;
  darkSvgContent?: string;
  wordmarkSvgContent?: string;
  sourceUrl?: string;
  createdAt?: string;
  updatedAt?: string;
  /**
   * 入库生成的本地化文本（logo_i18n 表），仅在按非默认语言查询时附带。
   * 只供 localizeLogo 读取，对外序列化前会剥离。
   */
  localized?: LocalizedLogoText & { locale: string };
  /** 入库期预计算的 SVG 几何与对比度指标，仅服务端内部渲染使用，对外序列化前剥离 */
  svgMeta?: SvgMeta;
}

/** 一种语言下的品牌名称、描述与标签 */
export interface LocalizedLogoText {
  name: string;
  secondaryName: string;
  aliases?: string[];
  description: string;
  tags: string[];
}

export interface Category {
  key: string;
  name: string;
  count: number;
}

export interface LogoStats {
  total: number;
  categories: Category[];
  lastUpdated: string | null;
}

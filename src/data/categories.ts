// 分类真相源：采用 SVGLOGO 的 13 个分类目录（key 与 static/library 的 folder 一致）。
import type { Locale } from '../i18n/config';
import { getLocalizedCategoryName } from '../i18n/dictionaries';

export interface CategoryDef {
  key: string;
  name: string;
  /** Lucide 图标名，用于底部分类菜单等需要图形识别的位置 */
  icon: string;
}

export const CATEGORY_DEFS: CategoryDef[] = [
  { key: 'aigc', name: 'AI 产品', icon: 'Sparkles' },
  { key: 'airline', name: '航空公司', icon: 'Plane' },
  { key: 'automotive', name: '汽车品牌', icon: 'Car' },
  { key: 'company', name: '企业组织', icon: 'Building2' },
  { key: 'consumerBrands', name: '消费品牌', icon: 'ShoppingBag' },
  { key: 'cosmetic', name: '美妆品牌', icon: 'Flower2' },
  { key: 'goldJewelry', name: '黄金珠宝', icon: 'Gem' },
  { key: 'pay', name: '金融支付', icon: 'Wallet' },
  { key: 'school', name: '大学校徽', icon: 'GraduationCap' },
  { key: 'social', name: '社交媒体', icon: 'MessagesSquare' },
  { key: 'tools', name: '工具产品', icon: 'Wrench' },
  { key: 'weather', name: '气象预警', icon: 'CloudSun' },
  { key: 'flags', name: '国家地区', icon: 'Flag' },
  { key: 'other', name: '其他', icon: 'Ellipsis' },
];

const CATEGORY_BY_KEY = new Map(CATEGORY_DEFS.map((c) => [c.key, c]));

export function getCategoryName(key: string, locale: Locale = 'zh-CN'): string {
  const baseName = CATEGORY_BY_KEY.get(key)?.name ?? key;
  return getLocalizedCategoryName(key, locale, baseName);
}

/** 分类图标；'all'（全部收录）与未登记的分类都有兜底，调用方无需判空 */
export function getCategoryIcon(key: string): string {
  if (key === 'all') return 'LayoutGrid';
  return CATEGORY_BY_KEY.get(key)?.icon ?? 'Shapes';
}

export function isCategoryKey(key: string): boolean {
  return CATEGORY_BY_KEY.has(key);
}

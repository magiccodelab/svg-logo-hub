// 探索页（首页、分类页、搜索页）共用的标题与摘要文案，数字按当前语言格式化。
import { LOCALE_INTL, type Locale } from './config';
import { useTranslations } from './messages';

export function formatCount(locale: Locale, value: number): string {
  return new Intl.NumberFormat(LOCALE_INTL[locale]).format(value);
}

export interface ExplorerHeroInput {
  q: string;
  activeCategory: string;
  activeCategoryName: string;
  total: number;
  totalAll: number;
}

export interface ExplorerHeroCopy {
  badge: string;
  title: string;
  desc: string;
}

export function explorerHeroCopy(locale: Locale, input: ExplorerHeroInput): ExplorerHeroCopy {
  const m = useTranslations(locale).explorer;
  const isAll = input.activeCategory === 'all';
  const name = input.activeCategoryName;
  const total = formatCount(locale, input.total);
  return {
    badge: isAll
      ? m.heroBadgeAll(formatCount(locale, input.totalAll))
      : input.q
        ? m.heroBadgeQuery(name, total)
        : m.heroBadgeCategory(name, total),
    title: input.q ? m.heroTitleQuery(input.q) : isAll ? m.heroTitleAll : m.heroTitleCategory(name),
    desc: input.q ? m.heroDescQuery(input.q, input.total) : isAll ? m.heroDescAll : m.heroDescCategory(name, input.total),
  };
}

export interface ExplorerResultInput {
  q: string;
  activeCategory: string;
  activeCategoryName: string;
  total: number;
  page: number;
  totalPages: number;
}

export function explorerResultCopy(locale: Locale, input: ExplorerResultInput): { title: string; meta: string } {
  const m = useTranslations(locale).explorer;
  const isAll = input.activeCategory === 'all';
  const title = input.q
    ? isAll
      ? m.resultTitleQueryAll(input.q)
      : m.resultTitleQueryCategory(input.activeCategoryName, input.q)
    : isAll
      ? m.resultTitleAll
      : input.activeCategoryName;
  return {
    title,
    meta: m.resultMeta(formatCount(locale, input.total), input.page, input.totalPages),
  };
}

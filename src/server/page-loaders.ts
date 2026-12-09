// 页面级共享查询解析器（首页、分类页与搜索页共用）
import { localePath, type Locale } from '../i18n/config';
import {
  DEFAULT_SORT_ORDER,
  getCategories,
  getCategoryKeys,
  searchLogosWithFacets,
  type SortOption,
  type SortOrder,
} from './db';
import { normalizeSearchText, parseOrder, parseSort } from './serialize';
import type { Category, LogoItem } from './types';

export const PAGE_SIZE = 48;

/**
 * 列表页的排序参数：推荐排序没有方向；方向与该排序的自然方向相同时归一为自然方向，
 * 保证同一结果只对应一种 URL（?sort=name 与 ?sort=name&order=asc 等价）。
 */
export function parseListingSort(params: URLSearchParams): { sort: SortOption; order: SortOrder } {
  const sort = parseSort(params.get('sort'));
  const order = sort === 'default' ? DEFAULT_SORT_ORDER.default : parseOrder(params.get('order')) ?? DEFAULT_SORT_ORDER[sort];
  return { sort, order };
}

/** 生成列表 URL 的 sort / order 查询参数，自然方向不写 order。 */
export function applySortParams(params: URLSearchParams, sort: SortOption, order: SortOrder): void {
  if (sort === 'default') return;
  params.set('sort', sort);
  if (order !== DEFAULT_SORT_ORDER[sort]) params.set('order', order);
}

/** 页码：缺省、非法或小于 1 的值回落为第 1 页，小数向下取整。 */
export function parsePageNumber(value: string | null | undefined): number {
  const raw = Number(value ?? '1');
  const floored = Number.isFinite(raw) ? Math.floor(raw) : 1;
  return floored >= 1 ? floored : 1;
}

export interface ListingUrlState {
  category: string;
  q: string;
  page: number;
  sort: SortOption;
  order: SortOrder;
}

export type ListingUrlOverrides = Partial<ListingUrlState>;

/**
 * 首页与分类页共用的列表 URL：分类走 /category/{key}，「全部」走 /；
 * 切换分类时页码归 1。路径形态与旧版保持一致，只在非自然方向时多出 order 参数。
 */
export function buildListingUrl(current: ListingUrlState, overrides: ListingUrlOverrides, locale: Locale): string {
  const category = overrides.category ?? current.category;
  const isCategoryChange = overrides.category !== undefined && overrides.category !== current.category;
  const next: ListingUrlState = {
    category,
    q: overrides.q ?? current.q,
    page: isCategoryChange ? 1 : overrides.page ?? current.page,
    sort: overrides.sort ?? current.sort,
    order: overrides.order ?? (overrides.sort !== undefined ? DEFAULT_SORT_ORDER[overrides.sort] : current.order),
  };
  const params = new URLSearchParams();
  if (next.q) params.set('q', next.q);
  applySortParams(params, next.sort, next.order);
  if (next.page > 1) params.set('page', String(next.page));
  const query = params.toString();
  const base = !category || category === 'all' ? '/' : `/category/${encodeURIComponent(category)}`;
  return localePath(query ? `${base}?${query}` : base, locale);
}

interface ListingQueryInput {
  q: string;
  category: string;
  activeCategory: string;
  sort: SortOption;
  order: SortOrder;
  page: number;
  locale: Locale;
}

interface ListingQueryData {
  logos: LogoItem[];
  categories: Category[];
  total: number;
  totalAll: number;
  totalPages: number;
}

/**
 * 首页、分类页与搜索页共用的列表查询：执行检索、计算分类页签的命中数并给出总页数。
 * 页码是否越界由调用方决定（首页与分类页越界返回 404，搜索页改为跳转到末页）。
 */
function queryListing(input: ListingQueryInput): ListingQueryData {
  const allCategories = getCategories(input.locale);
  const totalAll = allCategories.find((c) => c.key === 'all')?.count ?? 0;
  const result = searchLogosWithFacets({
    q: input.q || undefined,
    category: input.category,
    sort: input.sort,
    order: input.order,
    limit: PAGE_SIZE,
    offset: (input.page - 1) * PAGE_SIZE,
    locale: input.locale,
    includeFacets: Boolean(input.q),
  });
  const categories = input.q
    ? getCategories(input.locale, {
        q: input.q,
        activeCategory: input.activeCategory,
        countsOverride: result.categoryCounts ?? undefined,
      })
    : allCategories;
  return {
    logos: result.items,
    categories,
    total: result.total,
    totalAll,
    totalPages: Math.max(1, Math.ceil(result.total / PAGE_SIZE)),
  };
}

export type HomePageLoadResult =
  | { kind: 'redirect'; location: string; status: 301 }
  | { kind: 'not_found' }
  | {
      kind: 'ok';
      logos: LogoItem[];
      categories: Category[];
      total: number;
      totalAll: number;
      page: number;
      totalPages: number;
      pageSize: number;
      q: string;
      sort: SortOption;
      order: SortOrder;
    };

export function loadHomePageData(url: URL, locale: Locale): HomePageLoadResult {
  const params = url.searchParams;
  const q = normalizeSearchText(params.get('q') ?? '');
  const categoryParam = params.get('category')?.trim();

  const rawPageParam = params.get('page');
  const requestedPage = parsePageNumber(rawPageParam);

  const { sort, order } = parseListingSort(params);

  // 永久 301 规范化重定向：将旧的 /?category=xxx 或冗余的 ?page=1 引导至规范路由
  if ((categoryParam && categoryParam !== 'all') || categoryParam === 'all' || rawPageParam === '1') {
    return {
      kind: 'redirect',
      location: buildListingUrl(
        {
          category: categoryParam && categoryParam !== 'all' ? categoryParam : 'all',
          q,
          page: requestedPage,
          sort,
          order,
        },
        {},
        locale
      ),
      status: 301,
    };
  }

  const data = queryListing({ q, category: 'all', activeCategory: 'all', sort, order, page: requestedPage, locale });
  if (requestedPage > data.totalPages) {
    return { kind: 'not_found' };
  }

  return {
    kind: 'ok',
    logos: data.logos,
    categories: data.categories,
    total: data.total,
    totalAll: data.totalAll,
    page: requestedPage,
    totalPages: data.totalPages,
    pageSize: PAGE_SIZE,
    q,
    sort,
    order,
  };
}

export type CategoryPageLoadResult =
  | { kind: 'redirect'; location: string; status: 301 }
  | { kind: 'not_found' }
  | {
      kind: 'ok';
      categoryKey: string;
      currentCategory: Category;
      logos: LogoItem[];
      categories: Category[];
      total: number;
      totalAll: number;
      page: number;
      totalPages: number;
      pageSize: number;
      q: string;
      sort: SortOption;
      order: SortOrder;
    };

export function loadCategoryPageData(
  categoryParam: string | undefined,
  url: URL,
  locale: Locale
): CategoryPageLoadResult {
  const cleanCat = categoryParam?.trim();
  if (!cleanCat || cleanCat === 'all') {
    const qs = url.searchParams.toString();
    return { kind: 'redirect', location: localePath(qs ? `/?${qs}` : '/', locale), status: 301 };
  }

  const allCategories = getCategories(locale);
  const baseCategory = allCategories.find((c) => c.key === cleanCat);
  if (!baseCategory) {
    return { kind: 'not_found' };
  }

  const params = url.searchParams;
  const q = normalizeSearchText(params.get('q') ?? '');
  const rawPageParam = params.get('page');
  const requestedPage = parsePageNumber(rawPageParam);

  const { sort, order } = parseListingSort(params);

  // 永久 301 规范化重定向：消除冗余的 ?page=1
  if (rawPageParam === '1') {
    return {
      kind: 'redirect',
      location: buildListingUrl({ category: cleanCat, q, page: 1, sort, order }, {}, locale),
      status: 301,
    };
  }

  const data = queryListing({
    q,
    category: cleanCat,
    activeCategory: cleanCat,
    sort,
    order,
    page: requestedPage,
    locale,
  });
  if (requestedPage > data.totalPages) {
    return { kind: 'not_found' };
  }

  const currentCategory = data.categories.find((c) => c.key === cleanCat) ?? baseCategory;
  return {
    kind: 'ok',
    categoryKey: cleanCat,
    currentCategory,
    logos: data.logos,
    categories: data.categories,
    total: data.total,
    totalAll: data.totalAll,
    page: requestedPage,
    totalPages: data.totalPages,
    pageSize: PAGE_SIZE,
    q,
    sort,
    order,
  };
}

// ---------------- 搜索页（/search）----------------

export const SEARCH_PATH = '/search';

/**
 * 搜索页接受的常见参数名（同义参数取首个非空值）。访问任何别名都会 301 到规范参数，
 * 因此同一结果只有一个地址，未知参数也一并去掉，不会因参数不同而产生重复页面。
 */
const SEARCH_QUERY_KEYS = ['q', 'query', 'keyword', 'keywords', 'search', 'wd', 'kw', 's', 'k'] as const;
const SEARCH_CATEGORY_KEYS = ['category', 'cat'] as const;
const SEARCH_PAGE_KEYS = ['page', 'p'] as const;

function firstNonEmptyParam(params: URLSearchParams, keys: readonly string[]): string {
  for (const key of keys) {
    const value = params.get(key);
    if (value !== null && value.trim() !== '') return value;
  }
  return '';
}

export interface SearchPageState {
  q: string;
  category: string;
  sort: SortOption;
  order: SortOrder;
  page: number;
}

/** 有关键词、分类或非推荐排序任一条件时才执行检索；否则展示检索入口页。 */
export function hasSearchCriteria(state: SearchPageState): boolean {
  return Boolean(state.q) || state.category !== 'all' || state.sort !== 'default';
}

/** 由查询串得到规范状态：未知分类视为「全部」，非法排序与页码回落默认值。 */
export function canonicalSearchState(params: URLSearchParams, categoryKeys: ReadonlySet<string>): SearchPageState {
  const q = normalizeSearchText(firstNonEmptyParam(params, SEARCH_QUERY_KEYS));
  const rawCategory = firstNonEmptyParam(params, SEARCH_CATEGORY_KEYS).trim();
  const category = categoryKeys.has(rawCategory) ? rawCategory : 'all';
  const { sort, order } = parseListingSort(params);
  const page = parsePageNumber(firstNonEmptyParam(params, SEARCH_PAGE_KEYS));
  return { q, category, sort, order, page };
}

/** 规范 URL：无检索条件时只剩路径；page 仅在大于 1 时写出。 */
export function buildSearchUrl(state: SearchPageState, locale: Locale): string {
  if (!hasSearchCriteria(state)) return localePath(SEARCH_PATH, locale);
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.category !== 'all') params.set('category', state.category);
  applySortParams(params, state.sort, state.order);
  if (state.page > 1) params.set('page', String(state.page));
  const query = params.toString();
  return localePath(query ? `${SEARCH_PATH}?${query}` : SEARCH_PATH, locale);
}

export type SearchPageLoadResult =
  | { kind: 'redirect'; location: string; status: 301 }
  | {
      kind: 'ok';
      mode: 'landing' | 'results';
      state: SearchPageState;
      canonicalUrl: string;
      currentCategory?: Category;
      logos: LogoItem[];
      categories: Category[];
      total: number;
      totalAll: number;
      page: number;
      totalPages: number;
      pageSize: number;
    };

/**
 * 搜索页数据：参数不规范、带别名或带未知参数时 301 到规范地址；
 * 页码超过末页时跳到末页。搜索页不返回 404，任何查询都有可展示的页面。
 */
export function loadSearchPageData(url: URL, locale: Locale): SearchPageLoadResult {
  const categoryKeys = new Set(getCategoryKeys());
  const state = canonicalSearchState(url.searchParams, categoryKeys);
  const canonicalUrl = buildSearchUrl(state, locale);
  if (url.pathname + url.search !== canonicalUrl) {
    return { kind: 'redirect', location: canonicalUrl, status: 301 };
  }

  if (!hasSearchCriteria(state)) {
    const categories = getCategories(locale);
    return {
      kind: 'ok',
      mode: 'landing',
      state,
      canonicalUrl,
      logos: [],
      categories,
      total: 0,
      totalAll: categories.find((c) => c.key === 'all')?.count ?? 0,
      page: 1,
      totalPages: 1,
      pageSize: PAGE_SIZE,
    };
  }

  const data = queryListing({
    q: state.q,
    category: state.category,
    activeCategory: state.category,
    sort: state.sort,
    order: state.order,
    page: state.page,
    locale,
  });
  if (state.page > data.totalPages) {
    return {
      kind: 'redirect',
      location: buildSearchUrl({ ...state, page: data.totalPages }, locale),
      status: 301,
    };
  }

  return {
    kind: 'ok',
    mode: 'results',
    state,
    canonicalUrl,
    currentCategory: state.category === 'all' ? undefined : data.categories.find((c) => c.key === state.category),
    logos: data.logos,
    categories: data.categories,
    total: data.total,
    totalAll: data.totalAll,
    page: state.page,
    totalPages: data.totalPages,
    pageSize: PAGE_SIZE,
  };
}

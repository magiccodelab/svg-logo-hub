// SQLite 数据访问层（Bun 运行时，bun:sqlite）。
// 全站唯一的数据真相源：页面、API 与 MCP 共用此层，结合 SQLite 查询与按需矢量文件读取，
// 将常规列表、多语种加权搜索与聚合统计保持在亚毫秒级 CPU 与极低物理内存占用。
import { Database, type Statement } from 'bun:sqlite';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { DEFAULT_LOCALE, type Locale } from '../i18n/locales';
import { getLocalizedCategoryName } from '../i18n/dictionaries';
import { formatIsoDate } from './seo';
import { ensureSvgViewBox, type SvgMeta } from './svg-meta';
import { toSimplified } from '../i18n/zh-convert';
import type { Category, CategoryKey, LogoItem, LogoStats } from './types';

const DEFAULT_DB_PATH = resolve(process.cwd(), 'data/logos.db');

interface LogoRow {
  rowid?: number;
  id: string;
  slug: string;
  name: string;
  en_name: string;
  aliases?: string | null;
  svg_file: string;
  dark_svg_file: string | null;
  wordmark_file: string | null;
  category: string;
  category_name: string;
  brand_color: string;
  palette: string;
  description: string;
  tags: string;
  svg_content: string;
  dark_svg_content: string | null;
  wordmark_svg_content: string | null;
  svg_meta?: string | null;
  source_url: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

interface I18nRow {
  locale: string;
  name: string;
  secondary_name: string;
  aliases?: string | null;
  description: string;
  tags: string;
}

interface SchemaFeatures {
  hasI18n: boolean;
  hasI18nAliases: boolean;
  hasAliases: boolean;
  hasAliasesList: boolean;
  hasSvgMeta: boolean;
}

interface PreparedQueries {
  summaryCols: string;
  detailCols: string;
  summaryByRowid: Statement<LogoRow, [number]>;
  detailByRowid: Statement<LogoRow, [number]>;
  detailBySlugOrId: Statement<LogoRow, [string, string]>;
  summaryBySlugOrId: Statement<LogoRow, [string, string]>;
  svgSourceBySlugOrId: Statement<{ slug: string; svg_file: string; svg_content: string }, [string, string]>;
  rowidAndCategoryBySlugOrId: Statement<{ rowid: number; slug: string; category: string }, [string, string]>;
  i18nBySlugAndLocale: Statement<I18nRow, [string, string]> | null;
  metaByKey: Statement<{ value: string }, [string]>;
}

interface MemoizedCatalogMeta {
  revision: string;
  totalRows: number;
  categoriesRaw: Array<{ key: string; name: string }>;
  categoryKeys: string[];
  categoryCounts: Record<string, number>;
  categoryLastMods: Map<string, string>;
  sourceCounts: Record<string, number> | null;
}

let cachedDb: Database | null = null;
let cachedDbPath: string | null = null;
let cachedFeatures: SchemaFeatures | null = null;
let cachedStmts: PreparedQueries | null = null;
let cachedMeta: MemoizedCatalogMeta | null = null;
let cachedProdRevision: string | null | undefined = undefined;

export function resolveDbPath(): string {
  return process.env.LOGOS_DB_PATH
    ? resolve(process.cwd(), process.env.LOGOS_DB_PATH)
    : DEFAULT_DB_PATH;
}

let cachedAssetRoots: string[] | null = null;
function getSvgAssetRoots(): string[] {
  if (process.env.PUBLIC_LOGOS_DIR) {
    return [
      resolve(process.cwd(), process.env.PUBLIC_LOGOS_DIR),
      resolve(process.cwd(), 'dist/client/logos'),
      resolve(process.cwd(), 'public/logos'),
    ];
  }
  if (cachedAssetRoots) return cachedAssetRoots;
  const candidates = [
    resolve(process.cwd(), 'dist/client/logos'),
    resolve(process.cwd(), 'public/logos'),
  ];
  const existing = candidates.filter((dir) => existsSync(dir));
  cachedAssetRoots = existing.length > 0 ? existing : candidates;
  return cachedAssetRoots;
}

/** 按需从磁盘静态目录加载矢量源码（入库去冗余后，logos 表不再重复内联上百兆 SVG 文本） */
export function resolveSvgAssetContent(
  relativeFile: string | null | undefined,
  inlineContent: string | null | undefined
): string | undefined {
  if (inlineContent && inlineContent.length > 0) return inlineContent;
  if (!relativeFile) return undefined;
  for (const root of getSvgAssetRoots()) {
    const full = join(root, relativeFile);
    if (existsSync(full)) {
      try {
        return ensureSvgViewBox(readFileSync(full, 'utf8'));
      } catch {
        // 继续尝试备选目录
      }
    }
  }
  return undefined;
}

export function ensureSchema(db: Database): void {
  db.run(`
    CREATE TABLE IF NOT EXISTS logos (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      en_name TEXT NOT NULL,
      aliases TEXT NOT NULL DEFAULT '[]',
      svg_file TEXT NOT NULL,
      dark_svg_file TEXT,
      wordmark_file TEXT,
      category TEXT NOT NULL,
      category_name TEXT NOT NULL,
      brand_color TEXT NOT NULL,
      palette TEXT NOT NULL,
      description TEXT NOT NULL,
      tags TEXT NOT NULL,
      svg_content TEXT NOT NULL,
      dark_svg_content TEXT,
      wordmark_svg_content TEXT,
      svg_meta TEXT,
      source_url TEXT,
      pinyin TEXT NOT NULL DEFAULT '',
      pinyin_initials TEXT NOT NULL DEFAULT '',
      search_aliases TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  db.run('CREATE INDEX IF NOT EXISTS idx_logos_category ON logos (category)');
  db.run('CREATE INDEX IF NOT EXISTS idx_logos_sort_default ON logos (sort_order ASC, id ASC)');
  db.run('CREATE INDEX IF NOT EXISTS idx_logos_cat_sort ON logos (category, sort_order ASC, id ASC)');

  db.run(`
    CREATE TABLE IF NOT EXISTS categories (
      key TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS analyses (
      slug TEXT PRIMARY KEY,
      markdown TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS logo_i18n (
      slug TEXT NOT NULL,
      locale TEXT NOT NULL,
      name TEXT NOT NULL,
      secondary_name TEXT NOT NULL,
      aliases TEXT NOT NULL DEFAULT '[]',
      description TEXT NOT NULL,
      tags TEXT NOT NULL,
      PRIMARY KEY (slug, locale)
    )
  `);

  const existingColumns = new Set(
    db.query<{ name: string }, []>('PRAGMA table_info(logos)').all().map((row) => row.name)
  );
  const addedColumns: Array<[string, string]> = [
    ['aliases', "TEXT NOT NULL DEFAULT '[]'"],
    ['wordmark_file', 'TEXT'],
    ['wordmark_svg_content', 'TEXT'],
    ['svg_meta', 'TEXT'],
    ['source_url', 'TEXT'],
    ['pinyin', "TEXT NOT NULL DEFAULT ''"],
    ['pinyin_initials', "TEXT NOT NULL DEFAULT ''"],
    ['search_aliases', "TEXT NOT NULL DEFAULT ''"],
  ];
  for (const [column, type] of addedColumns) {
    if (!existingColumns.has(column)) {
      db.run(`ALTER TABLE logos ADD COLUMN ${column} ${type}`);
    }
  }

  db.run('CREATE INDEX IF NOT EXISTS idx_logos_sort_latest ON logos (updated_at DESC)');
  db.run(
    'CREATE INDEX IF NOT EXISTS idx_logos_sort_name ON logos (name COLLATE NOCASE ASC, en_name COLLATE NOCASE ASC, id ASC)'
  );

  const i18nColumns = new Set(
    db.query<{ name: string }, []>('PRAGMA table_info(logo_i18n)').all().map((row) => row.name)
  );
  if (i18nColumns.size > 0 && !i18nColumns.has('aliases')) {
    db.run("ALTER TABLE logo_i18n ADD COLUMN aliases TEXT NOT NULL DEFAULT '[]'");
  }
}

export function getDb(): Database {
  const dbPath = resolveDbPath();
  if (cachedDb && cachedDbPath === dbPath) return cachedDb;
  if (cachedDb && cachedDbPath !== dbPath) {
    closeDb();
  }

  const dir = dirname(dbPath);
  if (!existsSync(dir)) {
    try {
      mkdirSync(dir, { recursive: true });
    } catch {
      // 只读文件系统下忽略目录创建失败
    }
  }

  const isProd = process.env.NODE_ENV === 'production';
  if (isProd && existsSync(dbPath)) {
    const db = new Database(dbPath, { readonly: true });
    db.run('PRAGMA cache_size = -2000;'); // ~2MB 页缓存
    db.run('PRAGMA mmap_size = 0;');
    db.run('PRAGMA temp_store = MEMORY;');
    cachedDb = db;
    cachedDbPath = dbPath;
    return db;
  }

  try {
    const db = new Database(dbPath, { create: true });
    db.run('PRAGMA journal_mode = WAL;');
    db.run('PRAGMA foreign_keys = ON;');
    ensureSchema(db);
    cachedDb = db;
    cachedDbPath = dbPath;
    return db;
  } catch (error) {
    if (existsSync(dbPath)) {
      const db = new Database(dbPath, { readonly: true });
      cachedDb = db;
      cachedDbPath = dbPath;
      return db;
    }
    throw error;
  }
}

export function closeDb(): void {
  cachedDb?.close();
  cachedDb = null;
  cachedDbPath = null;
  cachedFeatures = null;
  cachedStmts = null;
  cachedMeta = null;
  cachedProdRevision = undefined;
}

function getSchemaFeatures(): SchemaFeatures {
  if (cachedFeatures) return cachedFeatures;
  const db = getDb();
  const hasI18n = Boolean(
    db
      .query<{ name: string }, [string]>("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?1")
      .get('logo_i18n')
  );
  const logoCols = new Set(
    db.query<{ name: string }, []>('PRAGMA table_info(logos)').all().map((row) => row.name)
  );
  const hasAliases = logoCols.has('search_aliases');
  const hasAliasesList = logoCols.has('aliases');
  const hasSvgMeta = logoCols.has('svg_meta');
  const hasI18nAliases = hasI18n
    ? db
        .query<{ name: string }, []>('PRAGMA table_info(logo_i18n)')
        .all()
        .some((row) => row.name === 'aliases')
    : false;
  cachedFeatures = { hasI18n, hasI18nAliases, hasAliases, hasAliasesList, hasSvgMeta };
  return cachedFeatures;
}

function getPrepared(): PreparedQueries {
  getDb(); // 确保连接与路径对齐
  if (cachedStmts) return cachedStmts;
  const db = getDb();
  const f = getSchemaFeatures();
  const extraCols = `${f.hasAliasesList ? ', aliases' : ''}${f.hasSvgMeta ? ', svg_meta' : ''}`;

  const summaryCols = `id, slug, name, en_name, svg_file, dark_svg_file, wordmark_file,
    category, category_name, brand_color, palette, description, tags,
    '' AS svg_content, NULL AS dark_svg_content, NULL AS wordmark_svg_content,
    source_url, created_at, updated_at${extraCols}`;

  const detailCols = `id, slug, name, en_name, svg_file, dark_svg_file, wordmark_file,
    category, category_name, brand_color, palette, description, tags,
    svg_content, dark_svg_content, wordmark_svg_content,
    source_url, created_at, updated_at${extraCols}`;

  const i18nCols = f.hasI18nAliases
    ? 'locale, name, secondary_name, aliases, description, tags'
    : "locale, name, secondary_name, '[]' AS aliases, description, tags";

  cachedStmts = {
    summaryCols,
    detailCols,
    summaryByRowid: db.prepare<LogoRow, [number]>(`SELECT ${summaryCols} FROM logos WHERE rowid = ?1`),
    detailByRowid: db.prepare<LogoRow, [number]>(`SELECT ${detailCols} FROM logos WHERE rowid = ?1`),
    detailBySlugOrId: db.prepare<LogoRow, [string, string]>(
      `SELECT ${detailCols} FROM logos WHERE slug = ?1 OR id = ?2 LIMIT 1`
    ),
    summaryBySlugOrId: db.prepare<LogoRow, [string, string]>(
      `SELECT ${summaryCols} FROM logos WHERE slug = ?1 OR id = ?2 LIMIT 1`
    ),
    svgSourceBySlugOrId: db.prepare<{ slug: string; svg_file: string; svg_content: string }, [string, string]>(
      'SELECT slug, svg_file, svg_content FROM logos WHERE slug = ?1 OR id = ?2 LIMIT 1'
    ),
    rowidAndCategoryBySlugOrId: db.prepare<{ rowid: number; slug: string; category: string }, [string, string]>(
      'SELECT rowid, slug, category FROM logos WHERE slug = ?1 OR id = ?2 LIMIT 1'
    ),
    i18nBySlugAndLocale: f.hasI18n
      ? db.prepare<I18nRow, [string, string]>(
          `SELECT ${i18nCols} FROM logo_i18n WHERE slug = ?1 AND locale = ?2`
        )
      : null,
    metaByKey: db.prepare<{ value: string }, [string]>('SELECT value FROM meta WHERE key = ?1'),
  };
  return cachedStmts;
}

export function getSeedRevision(): string | null {
  if (process.env.NODE_ENV === 'production' && cachedProdRevision !== undefined) {
    return cachedProdRevision;
  }
  try {
    const rev = getPrepared().metaByKey.get('seeded_at')?.value ?? null;
    if (process.env.NODE_ENV === 'production') {
      cachedProdRevision = rev;
    }
    return rev;
  } catch {
    return null;
  }
}

function getCatalogMeta(): MemoizedCatalogMeta {
  const rev = getSeedRevision() ?? 'unseeded';
  if (cachedMeta && cachedMeta.revision === rev) {
    return cachedMeta;
  }

  const db = getDb();
  const stmts = getPrepared();
  const categoriesRaw = db
    .query<{ key: string; name: string }, []>('SELECT key, name FROM categories ORDER BY sort_order ASC')
    .all();
  const categoryKeys = categoriesRaw.map((r) => r.key);

  let categoryCounts: Record<string, number> | null = null;
  const rawCountsJson = stmts.metaByKey.get('category_counts')?.value;
  if (rawCountsJson) {
    try {
      categoryCounts = JSON.parse(rawCountsJson) as Record<string, number>;
    } catch {
      categoryCounts = null;
    }
  }
  if (!categoryCounts) {
    const rows = db
      .query<{ category: string; n: number }, []>('SELECT category, COUNT(*) AS n FROM logos GROUP BY category')
      .all();
    categoryCounts = Object.fromEntries(rows.map((r) => [r.category, r.n]));
  }
  const totalRows = Object.values(categoryCounts).reduce((sum, n) => sum + n, 0);

  let categoryLastMods: Map<string, string> | null = null;
  const rawLastModsJson = stmts.metaByKey.get('category_last_mods')?.value;
  if (rawLastModsJson) {
    try {
      const parsed = JSON.parse(rawLastModsJson) as Record<string, string>;
      categoryLastMods = new Map(Object.entries(parsed));
    } catch {
      categoryLastMods = null;
    }
  }
  if (!categoryLastMods) {
    const rows = db
      .query<{ category: string; max_date: string }, []>(
        'SELECT category, MAX(updated_at) AS max_date FROM logos GROUP BY category'
      )
      .all();
    categoryLastMods = new Map(rows.map((row) => [row.category, formatIsoDate(row.max_date)]));
  }

  let sourceCounts: Record<string, number> | null = null;
  const rawSourceJson = stmts.metaByKey.get('source_counts')?.value;
  if (rawSourceJson) {
    try {
      sourceCounts = JSON.parse(rawSourceJson) as Record<string, number>;
    } catch {
      sourceCounts = null;
    }
  }

  cachedMeta = {
    revision: rev,
    totalRows,
    categoriesRaw,
    categoryKeys,
    categoryCounts,
    categoryLastMods,
    sourceCounts,
  };
  return cachedMeta;
}

export function isDatabaseReady(): boolean {
  try {
    return getCatalogMeta().totalRows > 0;
  } catch {
    return false;
  }
}

function parseJsonArray(value: string | null | undefined): string[] {
  if (!value || value === '[]') return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function parseSvgMeta(value: string | null | undefined): SvgMeta | undefined {
  if (!value) return undefined;
  try {
    return JSON.parse(value) as SvgMeta;
  } catch {
    return undefined;
  }
}

function loadLocalizedForSlug(slug: string, locale: Locale | undefined): LogoItem['localized'] {
  if (!locale || locale === DEFAULT_LOCALE) return undefined;
  const stmt = getPrepared().i18nBySlugAndLocale;
  if (!stmt) return undefined;
  const row = stmt.get(slug, locale);
  if (!row) return undefined;
  const aliases = parseJsonArray(row.aliases);
  return {
    locale: row.locale,
    name: row.name,
    secondaryName: row.secondary_name || row.name,
    ...(aliases.length > 0 ? { aliases } : {}),
    description: row.description ?? '',
    tags: parseJsonArray(row.tags),
  };
}

function rowToLogo(row: LogoRow, locale: Locale | undefined, hydrateSvg: boolean): LogoItem {
  const aliases = parseJsonArray(row.aliases);
  const svgMeta = parseSvgMeta(row.svg_meta);
  const svgContent = hydrateSvg
    ? (resolveSvgAssetContent(row.svg_file, row.svg_content) ?? '')
    : row.svg_content;
  const darkSvgContent = hydrateSvg
    ? resolveSvgAssetContent(row.dark_svg_file, row.dark_svg_content)
    : (row.dark_svg_content ?? undefined);
  const wordmarkSvgContent = hydrateSvg
    ? resolveSvgAssetContent(row.wordmark_file, row.wordmark_svg_content)
    : (row.wordmark_svg_content ?? undefined);

  return {
    id: row.id,
    name: row.name,
    enName: row.en_name,
    slug: row.slug,
    ...(aliases.length > 0 ? { aliases } : {}),
    svgFile: row.svg_file,
    darkSvgFile: row.dark_svg_file ?? undefined,
    wordmarkFile: row.wordmark_file ?? undefined,
    category: row.category as CategoryKey,
    categoryName: row.category_name,
    brandColor: row.brand_color,
    palette: parseJsonArray(row.palette),
    description: row.description,
    tags: parseJsonArray(row.tags),
    svgContent,
    darkSvgContent,
    wordmarkSvgContent,
    ...(svgMeta ? { svgMeta } : {}),
    sourceUrl: row.source_url ?? undefined,
    createdAt: row.created_at ?? undefined,
    updatedAt: row.updated_at ?? undefined,
    localized: loadLocalizedForSlug(row.slug, locale),
  };
}

export function getLogoSummaries(): LogoItem[] {
  const f = getSchemaFeatures();
  const extraCols = f.hasAliasesList ? ', aliases' : '';
  const rows = getDb()
    .query<LogoRow, []>(
      `SELECT id, slug, name, en_name, svg_file, dark_svg_file, wordmark_file,
              category, category_name, brand_color, palette, description, tags,
              '' AS svg_content, NULL AS dark_svg_content, NULL AS wordmark_svg_content,
              source_url, created_at, updated_at${extraCols}
       FROM logos
       ORDER BY sort_order ASC, id ASC`
    )
    .all();
  return rows.map((row) => rowToLogo(row, undefined, false));
}

/** 按 slug 或 id 取单个品牌（按需加载磁盘 SVG 源码与本地化文本） */
export function getLogoBySlug(slug: string, locale?: Locale): LogoItem | undefined {
  const row = getPrepared().detailBySlugOrId.get(slug, slug);
  return row ? rowToLogo(row, locale, true) : undefined;
}

/** 按 slug 或 id 取轻量摘要（不加载 SVG 源码，供全局搜索推荐位等内部组件复用） */
export function getLogoSummaryBySlug(slug: string, locale?: Locale): LogoItem | undefined {
  const row = getPrepared().summaryBySlugOrId.get(slug, slug);
  return row ? rowToLogo(row, locale, false) : undefined;
}

/** 轻量查询单个品牌的主图 SVG 源码（仅供 raster.ts 使用，省去 i18n 与 JSON 元数据反序列化） */
export function getLogoSvgSource(slug: string): { slug: string; svgContent: string } | null {
  const row = getPrepared().svgSourceBySlugOrId.get(slug, slug);
  if (!row) return null;
  const svgContent = resolveSvgAssetContent(row.svg_file, row.svg_content);
  if (!svgContent) return null;
  return { slug: row.slug, svgContent };
}

export function getRelatedLogos(slug: string, limit = 6, locale?: Locale): LogoItem[] {
  const stmts = getPrepared();
  const current = stmts.rowidAndCategoryBySlugOrId.get(slug, slug);
  const rows = current
    ? getDb()
        .query<LogoRow, [string, number, number]>(
          `SELECT ${stmts.summaryCols} FROM logos WHERE category = ?1 AND rowid != ?2 ORDER BY sort_order ASC, id ASC LIMIT ?3`
        )
        .all(current.category, current.rowid, limit)
    : getDb()
        .query<LogoRow, [number]>(
          `SELECT ${stmts.summaryCols} FROM logos ORDER BY sort_order ASC, id ASC LIMIT ?1`
        )
        .all(limit);
  return rows.map((row) => rowToLogo(row, locale, false));
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, '\\$&');
}

function parseSearchTerms(q: string | undefined): string[] {
  const trimmed = q?.trim() ?? '';
  if (!trimmed) return [];
  return toSimplified(trimmed).trim().toLowerCase().split(/\s+/).filter(Boolean);
}

function buildTermWhereSql(
  terms: string[],
  hasAliases: boolean,
  params: (string | number)[]
): string {
  const termConds: string[] = [];
  for (const term of terms) {
    const esc = escapeLike(term);
    const containsP = `?${params.push(`%${esc}%`)}`;
    const tokenPrefixP = `?${params.push(`% ${esc}%`)}`;
    const fields = [
      `LOWER(id) LIKE ${containsP} ESCAPE '\\'`,
      `LOWER(slug) LIKE ${containsP} ESCAPE '\\'`,
      `LOWER(name) LIKE ${containsP} ESCAPE '\\'`,
      `LOWER(en_name) LIKE ${containsP} ESCAPE '\\'`,
      `LOWER(tags) LIKE ${containsP} ESCAPE '\\'`,
      `LOWER(description) LIKE ${containsP} ESCAPE '\\'`,
      `(' ' || LOWER(pinyin) || ' ') LIKE ${tokenPrefixP} ESCAPE '\\'`,
      `(' ' || LOWER(pinyin_initials) || ' ') LIKE ${tokenPrefixP} ESCAPE '\\'`,
    ];
    if (hasAliases) {
      fields.push(`LOWER(search_aliases) LIKE ${containsP} ESCAPE '\\'`);
    }
    termConds.push(`(${fields.join(' OR ')})`);
  }
  return termConds.join(' AND ');
}

function buildTermScoreSql(
  terms: string[],
  hasAliases: boolean,
  params: (string | number)[]
): string {
  const p = (v: string | number) => `?${params.push(v)}`;
  const scoreParts: string[] = [];

  for (const term of terms) {
    const esc = escapeLike(term);
    const exactP = p(term);
    const containsP = p(`%${esc}%`);
    const prefixP = p(`${esc}%`);
    const tokenExactP = p(`% ${esc} %`);
    const tokenPrefixP = p(`% ${esc}%`);
    const aliasExactP = hasAliases ? p(`%|${esc}|%`) : '';
    const aliasPrefixP = hasAliases ? p(`%|${esc}%`) : '';

    const branches = [
      `WHEN LOWER(slug) = ${exactP} OR LOWER(id) = ${exactP} THEN 1000`,
      `WHEN LOWER(name) = ${exactP} OR LOWER(en_name) = ${exactP} THEN 900`,
      ...(hasAliases ? [`WHEN LOWER(search_aliases) LIKE ${aliasExactP} ESCAPE '\\' THEN 850`] : []),
      `WHEN (' ' || LOWER(pinyin) || ' ') LIKE ${tokenExactP} ESCAPE '\\' OR (' ' || LOWER(pinyin_initials) || ' ') LIKE ${tokenExactP} ESCAPE '\\' THEN 800`,
      `WHEN LOWER(slug) LIKE ${prefixP} ESCAPE '\\' OR LOWER(id) LIKE ${prefixP} ESCAPE '\\' OR LOWER(name) LIKE ${prefixP} ESCAPE '\\' OR LOWER(en_name) LIKE ${prefixP} ESCAPE '\\' THEN 600`,
      ...(hasAliases ? [`WHEN LOWER(search_aliases) LIKE ${aliasPrefixP} ESCAPE '\\' THEN 550`] : []),
      `WHEN (' ' || LOWER(pinyin) || ' ') LIKE ${tokenPrefixP} ESCAPE '\\' OR (' ' || LOWER(pinyin_initials) || ' ') LIKE ${tokenPrefixP} ESCAPE '\\' THEN 500`,
      `WHEN LOWER(tags) LIKE ${containsP} ESCAPE '\\' THEN 400`,
      `WHEN LOWER(name) LIKE ${containsP} ESCAPE '\\' OR LOWER(en_name) LIKE ${containsP} ESCAPE '\\'${hasAliases ? ` OR LOWER(search_aliases) LIKE ${containsP} ESCAPE '\\'` : ''} THEN 300`,
      `WHEN LOWER(description) LIKE ${containsP} ESCAPE '\\' THEN 200`,
    ];
    scoreParts.push(`(CASE ${branches.join(' ')} ELSE 0 END)`);
  }

  return scoreParts.join(' + ');
}

export function getCategoryCounts(q?: string): Record<string, number> {
  const terms = parseSearchTerms(q);
  if (terms.length === 0) {
    return { ...getCatalogMeta().categoryCounts };
  }
  const f = getSchemaFeatures();
  const params: (string | number)[] = [];
  const whereSql = buildTermWhereSql(terms, f.hasAliases, params);
  const rows = getDb()
    .query<{ category: string; n: number }, (string | number)[]>(
      `SELECT category, COUNT(*) AS n FROM logos WHERE ${whereSql} GROUP BY category`
    )
    .all(...params);
  const counts: Record<string, number> = {};
  for (const row of rows) {
    if (row.n > 0) counts[row.category] = row.n;
  }
  return counts;
}

export function getCategoryKeys(): string[] {
  return [...getCatalogMeta().categoryKeys];
}

export interface SitemapEntry {
  slug: string;
  category: string;
  name: string;
  enName: string;
  svgFile: string;
  description: string;
  updatedAt: string;
}

export function getSitemapEntries(category?: string): SitemapEntry[] {
  const db = getDb();
  if (category) {
    const rows = db
      .query<
        {
          slug: string;
          category: string;
          name: string;
          en_name: string;
          svg_file: string;
          description: string;
          updated_at: string;
        },
        [string]
      >(
        'SELECT slug, category, name, en_name, svg_file, description, updated_at FROM logos WHERE category = ?1 ORDER BY sort_order ASC, id ASC'
      )
      .all(category);

    return rows.map((r) => ({
      slug: r.slug,
      category: r.category,
      name: r.name,
      enName: r.en_name,
      svgFile: r.svg_file,
      description: r.description,
      updatedAt: r.updated_at,
    }));
  }

  const rows = db
    .query<
      {
        slug: string;
        category: string;
        name: string;
        en_name: string;
        svg_file: string;
        description: string;
        updated_at: string;
      },
      []
    >('SELECT slug, category, name, en_name, svg_file, description, updated_at FROM logos ORDER BY sort_order ASC, id ASC')
    .all();

  return rows.map((r) => ({
    slug: r.slug,
    category: r.category,
    name: r.name,
    enName: r.en_name,
    svgFile: r.svg_file,
    description: r.description,
    updatedAt: r.updated_at,
  }));
}

export interface GetCategoriesOptions {
  q?: string;
  activeCategory?: string;
  /** 已在同一次检索中算出的分类命中计数，传入后不再二次扫描索引 */
  countsOverride?: Record<string, number>;
}

export function getCategories(locale: Locale = 'zh-CN', options?: GetCategoriesOptions): Category[] {
  const q = options?.q?.trim() || '';
  const activeCategory = options?.activeCategory;
  const meta = getCatalogMeta();
  const counts = options?.countsOverride ?? (q ? getCategoryCounts(q) : meta.categoryCounts);
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);

  const items: Category[] = meta.categoriesRaw.map((r) => ({
    key: r.key,
    name: getLocalizedCategoryName(r.key, locale, r.name),
    count: counts[r.key] ?? 0,
  }));

  if (q) {
    const originalIndex = new Map(items.map((item, idx) => [item.key, idx]));
    items.sort((a, b) => {
      const aHas = a.count > 0 || a.key === activeCategory ? 1 : 0;
      const bHas = b.count > 0 || b.key === activeCategory ? 1 : 0;
      if (aHas !== bHas) return bHas - aHas;
      if (a.count !== b.count) return b.count - a.count;
      return (originalIndex.get(a.key) ?? 0) - (originalIndex.get(b.key) ?? 0);
    });
  }

  return [
    { key: 'all', name: getLocalizedCategoryName('all', locale, '全部收录'), count: total },
    ...items,
  ];
}

export function getAllAnalyses(): Map<string, string> {
  const rows = getDb()
    .query<{ slug: string; markdown: string }, []>('SELECT slug, markdown FROM analyses')
    .all();
  return new Map(rows.map((row) => [row.slug, row.markdown]));
}

export type SortOption = 'default' | 'latest' | 'name';
export type SortOrder = 'asc' | 'desc';

export const DEFAULT_SORT_ORDER: Record<SortOption, SortOrder> = {
  default: 'asc',
  latest: 'desc',
  name: 'asc',
};

export function buildSortOrderBy(sort: SortOption = 'default', order?: SortOrder): string {
  const direction = (order ?? DEFAULT_SORT_ORDER[sort]) === 'desc' ? 'DESC' : 'ASC';
  if (sort === 'latest') return `updated_at ${direction}, rowid ${direction}`;
  if (sort === 'name') {
    return `name COLLATE NOCASE ${direction}, en_name COLLATE NOCASE ${direction}, id ${direction}`;
  }
  return 'sort_order ASC, id ASC';
}

export interface SearchOptions {
  q?: string;
  category?: string;
  sort?: SortOption;
  order?: SortOrder;
  limit?: number;
  offset?: number;
  includeContent?: boolean;
  locale?: Locale;
}

export interface SearchResult {
  items: LogoItem[];
  total: number;
  limit: number;
  offset: number;
}

export interface SearchWithFacetsResult extends SearchResult {
  categoryCounts: Record<string, number> | null;
}

export function searchLogosWithFacets(
  options: SearchOptions & { includeFacets?: boolean } = {}
): SearchWithFacetsResult {
  const limit = Math.min(Math.max(options.limit ?? 60, 1), 200);
  const offset = Math.max(options.offset ?? 0, 0);
  const category = options.category && options.category !== 'all' ? options.category : null;
  const includeContent = Boolean(options.includeContent);
  const sort = options.sort ?? 'default';
  const terms = parseSearchTerms(options.q);

  const db = getDb();
  const stmts = getPrepared();
  const cols = includeContent ? stmts.detailCols : stmts.summaryCols;
  const meta = getCatalogMeta();

  if (terms.length === 0) {
    if (category && !(category in meta.categoryCounts) && !meta.categoryKeys.includes(category)) {
      return { items: [], total: 0, limit, offset, categoryCounts: null };
    }
    const total = category ? (meta.categoryCounts[category] ?? 0) : meta.totalRows;
    if (total === 0 || offset >= total) {
      return { items: [], total, limit, offset, categoryCounts: null };
    }
    const orderBy = buildSortOrderBy(sort, options.order);
    const params: (string | number)[] = [];
    const whereClause = category ? `WHERE category = ?${params.push(category)} ` : '';
    const limitP = `?${params.push(limit)}`;
    const offsetP = `?${params.push(offset)}`;
    const rows = db
      .query<LogoRow, (string | number)[]>(
        `SELECT ${cols} FROM logos ${whereClause}ORDER BY ${orderBy} LIMIT ${limitP} OFFSET ${offsetP}`
      )
      .all(...params);
    return {
      items: rows.map((row) => rowToLogo(row, options.locale, includeContent)),
      total,
      limit,
      offset,
      categoryCounts: null,
    };
  }

  const f = getSchemaFeatures();
  const countParams: (string | number)[] = [];
  const whereSql = buildTermWhereSql(terms, f.hasAliases, countParams);

  let categoryCounts: Record<string, number> | null = null;
  let total = 0;

  if (options.includeFacets) {
    const facetRows = db
      .query<{ category: string; n: number }, (string | number)[]>(
        `SELECT category, COUNT(*) AS n FROM logos WHERE ${whereSql} GROUP BY category`
      )
      .all(...countParams);
    categoryCounts = {};
    for (const row of facetRows) {
      if (row.n > 0) categoryCounts[row.category] = row.n;
    }
    total = category
      ? (categoryCounts[category] ?? 0)
      : Object.values(categoryCounts).reduce((sum, n) => sum + n, 0);
  } else {
    const catCond = category ? ` AND category = ?${countParams.push(category)}` : '';
    total =
      db
        .query<{ n: number }, (string | number)[]>(
          `SELECT COUNT(*) AS n FROM logos WHERE ${whereSql}${catCond}`
        )
        .get(...countParams)?.n ?? 0;
  }

  if (total === 0 || offset >= total) {
    return { items: [], total, limit, offset, categoryCounts };
  }

  const queryParams: (string | number)[] = [];
  const queryWhere = buildTermWhereSql(terms, f.hasAliases, queryParams);
  const fullWhere = category ? `${queryWhere} AND category = ?${queryParams.push(category)}` : queryWhere;
  const orderBy =
    sort === 'default'
      ? `${buildTermScoreSql(terms, f.hasAliases, queryParams)} DESC, sort_order ASC, id ASC`
      : buildSortOrderBy(sort, options.order);
  const limitP = `?${queryParams.push(limit)}`;
  const offsetP = `?${queryParams.push(offset)}`;

  const rows = db
    .query<LogoRow, (string | number)[]>(
      `SELECT ${cols} FROM logos WHERE ${fullWhere} ORDER BY ${orderBy} LIMIT ${limitP} OFFSET ${offsetP}`
    )
    .all(...queryParams);

  return {
    items: rows.map((row) => rowToLogo(row, options.locale, includeContent)),
    total,
    limit,
    offset,
    categoryCounts,
  };
}

export function searchLogos(options: SearchOptions = {}): SearchResult {
  const { items, total, limit, offset } = searchLogosWithFacets(options);
  return { items, total, limit, offset };
}

export function getCategoryLastMods(): Map<string, string> {
  return new Map(getCatalogMeta().categoryLastMods);
}

export function getStats(): LogoStats {
  const categories = getCategories();
  return {
    total: categories.find((c) => c.key === 'all')?.count ?? 0,
    categories,
    lastUpdated: getSeedRevision(),
  };
}

export function getSourceCounts(): Record<string, number> {
  const meta = getCatalogMeta();
  if (meta.sourceCounts) {
    return { ...meta.sourceCounts };
  }
  const rows = getDb().query<{ svg_file: string }, []>('SELECT svg_file FROM logos').all();
  const counts: Record<string, number> = {};
  for (const row of rows) {
    const file = String(row.svg_file ?? '').replace(/\\/g, '/');
    const source = file.startsWith('library/') ? file.split('/')[1] || 'other' : 'local';
    counts[source] = (counts[source] ?? 0) + 1;
  }
  meta.sourceCounts = counts;
  return { ...counts };
}

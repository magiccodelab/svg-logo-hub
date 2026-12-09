// 数据入库脚本：读取生成的清单 src/data/library.generated.json，把矢量源码从 public/logos
// 读入并写入 SQLite。幂等：重复执行只更新清单内的行，并清理清单已删除的分类与品牌孤儿行。
// 运行：bun seed（或 bun run db:seed）；先执行 bun import:library 生成清单。
// 说明：设计解读 Markdown 取自 src/data/analysis/*.md，写入 analyses 表供 llms-full.txt 读取（页面层不展示）。
// 多语言：为每个非默认语言生成品牌名、描述与标签写入 logo_i18n（繁体用 OpenCC 词组级转换），
// 再合并 src/data/i18n/overrides/{locale}.json 的人工修正；各语言展示名同时写入 logos.search_aliases 供检索。
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { Database } from 'bun:sqlite';
import { z } from 'zod';
import { CATEGORY_DEFS, getCategoryName, isCategoryKey } from '../src/data/categories';
import { loadAllBrandEnrichments, resolveBrandEnrichment } from '../src/data/brand-aliases';
import { buildLocalizedText, type LocalizableLogo } from '../src/i18n/dictionaries';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '../src/i18n/locales';
import { hasChinese, toSimplified } from '../src/i18n/zh-convert';
import { ensureSchema, resolveDbPath } from '../src/server/db';
import { buildPinyinFields } from '../src/server/pinyin';
import { formatIsoDate } from '../src/server/seo';
import { ensureSvgViewBox, extractSvgMeta } from '../src/server/svg-meta';
import type { LocalizedLogoText } from '../src/server/types';
import { convertToTraditional } from './i18n/opencc';
// 静态分类映射文件（由离线整理沉淀在 src/data/ai-categories.json）
const AI_CATEGORIES_FILE = join(process.cwd(), 'src/data/ai-categories.json');

function loadMapping(): Record<string, string> {
  try {
    const parsed = JSON.parse(readFileSync(AI_CATEGORIES_FILE, 'utf8')) as {
      items?: Record<string, string>;
    };
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed.items ?? {})) {
      const key = v === 'uncategorized' ? 'other' : v;
      if (typeof key === 'string' && isCategoryKey(key)) out[k] = key;
    }
    return out;
  } catch {
    return {};
  }
}

const SOURCE_PUBLIC_LOGOS_DIR = join(process.cwd(), 'public/logos');
const PUBLIC_LOGOS_DIR = process.env.PUBLIC_LOGOS_DIR
  ? process.env.PUBLIC_LOGOS_DIR
  : SOURCE_PUBLIC_LOGOS_DIR;
const MANIFEST_PATH = process.env.MANIFEST_PATH
  ? process.env.MANIFEST_PATH
  : join(process.cwd(), 'src/data/library.generated.json');
const ANALYSIS_DIR = join(process.cwd(), 'src/data/analysis');
const OVERRIDES_DIR = process.env.I18N_OVERRIDES_DIR
  ? process.env.I18N_OVERRIDES_DIR
  : join(process.cwd(), 'src/data/i18n/overrides');

/** 需要入库生成本地化文本的语言（默认语言直接使用 logos 表原文） */
const LOCALIZED_LOCALES = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

const overrideEntrySchema = z
  .object({
    name: z.string().trim().min(1).optional(),
    secondaryName: z.string().trim().min(1).optional(),
    aliases: z.array(z.string().trim().min(1)).optional(),
    description: z.string().trim().min(1).optional(),
    tags: z.array(z.string().trim().min(1)).optional(),
  })
  .strict();
const overrideFileSchema = z.record(z.string().min(1), overrideEntrySchema);
type LocaleOverrides = z.infer<typeof overrideFileSchema>;

/**
 * 读取按语言的人工修正文件（slug → 字段）。文件缺失视为没有修正；格式非法直接报错中断入库，
 * 避免一处拼写错误让整份修正被静默忽略。
 */
export function loadLocaleOverrides(dir = OVERRIDES_DIR): Map<Locale, LocaleOverrides> {
  const result = new Map<Locale, LocaleOverrides>();
  for (const locale of LOCALIZED_LOCALES) {
    const file = join(dir, `${locale}.json`);
    if (!existsSync(file)) continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(readFileSync(file, 'utf8'));
    } catch (error) {
      throw new Error(`多语言覆盖文件不是合法 JSON：${file}（${(error as Error).message}）`);
    }
    const checked = overrideFileSchema.safeParse(parsed);
    if (!checked.success) {
      throw new Error(`多语言覆盖文件格式错误：${file}\n${z.prettifyError(checked.error)}`);
    }
    result.set(locale, checked.data);
  }
  return result;
}

/** 生成一个品牌在全部非默认语言下的本地化文本：规则生成 → 人工修正覆盖 */
export function buildLogoTranslations(
  logo: LocalizableLogo,
  overrides: Map<Locale, LocaleOverrides>
): Array<{ locale: Locale; text: LocalizedLogoText }> {
  return LOCALIZED_LOCALES.map((locale) => {
    const generated = buildLocalizedText(logo, locale, convertToTraditional);
    const override = overrides.get(locale)?.[logo.slug];
    return { locale, text: override ? { ...generated, ...override } : generated };
  });
}

/** 检索别名：各语言展示名与品牌别名去重、小写，以 `|` 分隔并首尾包裹，便于 SQL 做整名与前缀匹配 */
export function buildSearchAliases(
  logo: Pick<LocalizableLogo, 'name' | 'enName' | 'aliases'>,
  texts: LocalizedLogoText[]
): string {
  const base = new Set([logo.name.toLowerCase(), logo.enName.toLowerCase()]);
  const aliases = new Set<string>();
  const addAlias = (raw: string | undefined) => {
    if (!raw) return;
    for (const candidate of [raw, toSimplified(raw)]) {
      const normalized = candidate.trim().toLowerCase().replaceAll('|', ' ');
      if (normalized && !base.has(normalized)) aliases.add(normalized);
    }
  };
  for (const a of logo.aliases ?? []) addAlias(a);
  for (const text of texts) {
    for (const value of [text.name, text.secondaryName, ...(text.aliases ?? [])]) {
      addAlias(value);
    }
  }
  return aliases.size > 0 ? `|${Array.from(aliases).join('|')}|` : '';
}

interface LibraryEntry {
  id: string;
  slug: string;
  name: string;
  enName: string;
  aliases?: string[];
  category: string;
  file: string;
  darkFile?: string;
  wordmarkFile?: string;
  sourceUrl?: string;
  brandColor: string;
  palette: string[];
  description: string;
  tags: string[];
  source: string;
}

interface LibraryManifest {
  generatedAt: string;
  source?: string;
  sources?: string[];
  total: number;
  entries: LibraryEntry[];
}

function loadManifest(): LibraryManifest {
  if (!existsSync(MANIFEST_PATH)) {
    throw new Error(
      `未找到清单 ${MANIFEST_PATH}，请先执行 bun import:library。`,
    );
  }

  let raw: string;
  try {
    raw = readFileSync(MANIFEST_PATH, 'utf8');
  } catch (error) {
    throw new Error(`清单读取失败 ${MANIFEST_PATH}：${(error as Error).message}`);
  }

  try {
    const parsed = JSON.parse(raw) as LibraryManifest;
    // 空清单是导入失败/写入中断的产物，绝不能被当作「清单里没有品牌」：
    // 下游按清单清理孤儿行时，空集合会删除全部品牌行。
    if (!Array.isArray(parsed.entries) || parsed.entries.length === 0) {
      throw new Error('entries 为空');
    }
    return parsed;
  } catch (error) {
    throw new Error(
      `清单解析失败 ${MANIFEST_PATH}（文件损坏、写入中断或条目为空，请重新执行 bun import:library）：${(error as Error).message}`,
    );
  }
}

/**
 * 读取设计解读 Markdown。src/data/analysis/*.md 是唯一真相源：
 * 该目录随仓库提交，入库在宿主机构建阶段完成，产物 data/logos.db 再打进部署镜像。
 */
function loadAnalysisMarkdown(): Record<string, string> {
  const result: Record<string, string> = {};
  let files: string[] = [];
  try {
    files = readdirSync(ANALYSIS_DIR).filter((file) => file.endsWith('.md'));
  } catch {
    // 目录不存在时视为无解读数据，不阻断入库。
    return result;
  }
  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const markdown = readFileSync(join(ANALYSIS_DIR, file), 'utf8').trim();
    if (markdown) result[slug] = markdown;
  }
  return result;
}

function readAsset(relativePath: string | undefined): { file: string | null; content: string | null } {
  if (!relativePath) return { file: null, content: null };
  const full = join(PUBLIC_LOGOS_DIR, relativePath);
  if (existsSync(full)) return { file: relativePath, content: ensureSvgViewBox(readFileSync(full, 'utf8')) };
  const fallback = join(SOURCE_PUBLIC_LOGOS_DIR, relativePath);
  if (existsSync(fallback)) return { file: relativePath, content: ensureSvgViewBox(readFileSync(fallback, 'utf8')) };
  return { file: null, content: null };
}

export interface SeedResult {
  dbPath: string;
  logos: number;
  translations: number;
  analyses: number;
  pruned: number;
  reset: boolean;
  missingAssets: number;
}

/** 将清单数据幂等写入 SQLite；reset=true 时先清空已有数据。 */
export function seedDatabase(options: { reset?: boolean } = {}): SeedResult {
  const reset = options.reset ?? false;
  const manifest = loadManifest();
  const dbPath = resolveDbPath();

  mkdirSync(dirname(dbPath), { recursive: true });
  const db = new Database(dbPath, { create: true });
  db.run('PRAGMA journal_mode = WAL;');
  ensureSchema(db);

  const keepInlineSvg = PUBLIC_LOGOS_DIR !== SOURCE_PUBLIC_LOGOS_DIR;

  // 非 reset 以清单为唯一真相源：更新清单内的行，并清理清单已移除的分类、品牌与解读孤儿行。
  // reset 的整表清空放进同一个事务，避免中途失败后留下空库。

  const upsertLogo = db.prepare(`
    INSERT INTO logos (
      id, slug, name, en_name, aliases, svg_file, dark_svg_file, wordmark_file, category, category_name,
      brand_color, palette, description, tags, svg_content, dark_svg_content, wordmark_svg_content, svg_meta,
      source_url, pinyin, pinyin_initials, search_aliases, sort_order, updated_at
    ) VALUES (
      $id, $slug, $name, $enName, $aliases, $svgFile, $darkSvgFile, $wordmarkFile, $category, $categoryName,
      $brandColor, $palette, $description, $tags, $svgContent, $darkSvgContent, $wordmarkSvgContent, $svgMeta,
      $sourceUrl, $pinyin, $pinyinInitials, $searchAliases, $sortOrder, datetime('now')
    )
    ON CONFLICT(slug) DO UPDATE SET
      id = excluded.id,
      name = excluded.name,
      en_name = excluded.en_name,
      aliases = excluded.aliases,
      svg_file = excluded.svg_file,
      dark_svg_file = excluded.dark_svg_file,
      wordmark_file = excluded.wordmark_file,
      category = excluded.category,
      category_name = excluded.category_name,
      brand_color = excluded.brand_color,
      palette = excluded.palette,
      description = excluded.description,
      tags = excluded.tags,
      svg_content = excluded.svg_content,
      dark_svg_content = excluded.dark_svg_content,
      wordmark_svg_content = excluded.wordmark_svg_content,
      svg_meta = excluded.svg_meta,
      source_url = excluded.source_url,
      pinyin = excluded.pinyin,
      pinyin_initials = excluded.pinyin_initials,
      search_aliases = excluded.search_aliases,
      sort_order = excluded.sort_order,
      updated_at = datetime('now')
  `);

  const upsertCategory = db.prepare(`
    INSERT INTO categories (key, name, sort_order)
    VALUES ($key, $name, $sortOrder)
    ON CONFLICT(key) DO UPDATE SET name = excluded.name, sort_order = excluded.sort_order
  `);

  const insertTranslation = db.prepare(`
    INSERT INTO logo_i18n (slug, locale, name, secondary_name, aliases, description, tags)
    VALUES ($slug, $locale, $name, $secondaryName, $aliases, $description, $tags)
  `);

  const upsertAnalysis = db.prepare(`
    INSERT INTO analyses (slug, markdown, updated_at)
    VALUES ($slug, $markdown, datetime('now'))
    ON CONFLICT(slug) DO UPDATE SET markdown = excluded.markdown, updated_at = excluded.updated_at
  `);

  let missingAssets = 0;
  // AI 自动分类覆盖：classify-batch 产出，入库时优先于清单自带分类；缺失或非法时静默回退。
  const aiOverrides = loadMapping();
  if (Object.keys(aiOverrides).length > 0) {
    console.log(`[db:seed] 采用 AI 分类覆盖：${Object.keys(aiOverrides).length} 条`);
  }
  const analysisMarkdown = loadAnalysisMarkdown();
  const localeOverrides = loadLocaleOverrides();
  const brandEnrichments = loadAllBrandEnrichments();
  let prunedCount = 0;
  let translationCount = 0;

  const FORBIDDEN_GEO_RE = /taiwan|taipei|republic\s*of\s*china|台湾|臺灣|中华民国|中華民國/i;

  const seededAt = new Date().toISOString();

  const seedAll = db.transaction(() => {
    // 整表清空与随后的写入在同一事务内提交：任一步失败都回滚，不会留下空库。
    if (reset) {
      db.run('DELETE FROM logos');
      db.run('DELETE FROM categories');
      db.run('DELETE FROM analyses');
      db.run('DELETE FROM meta');
    }
    // 本地化文本完全由清单与覆盖文件派生：每次入库整表重建，自然清理已下架品牌与已删除的覆盖项
    db.run('DELETE FROM logo_i18n');

    CATEGORY_DEFS.forEach((cat, index) => {
      upsertCategory.run({ $key: cat.key, $name: cat.name, $sortOrder: index });
    });
    // 清理历史遗留的分类 key（例如 uncategorized → other 改名后的空壳行），避免空分类页面进入 sitemap。
    db.prepare(
      `DELETE FROM categories WHERE key NOT IN (${CATEGORY_DEFS.map(() => '?').join(', ')})`,
    ).run(...CATEGORY_DEFS.map((cat) => cat.key));

    // 清单内 slug 的临时索引：用于清理改名/下架后遗留的品牌孤儿行。
    db.run('CREATE TEMP TABLE IF NOT EXISTS manifest_slugs (slug TEXT PRIMARY KEY)');
    db.run('DELETE FROM manifest_slugs');
    const trackSlug = db.prepare('INSERT OR IGNORE INTO manifest_slugs (slug) VALUES ($slug)');

    manifest.entries.forEach((entry, index) => {
      trackSlug.run({ $slug: entry.slug });
      const main = readAsset(entry.file);
      if (!main.content) {
        missingAssets += 1;
        return;
      }
      const dark = readAsset(entry.darkFile);
      const wordmark = readAsset(entry.wordmarkFile);
      // AI 自动分类优先（非法 key 在读入时已过滤），无覆盖时沿用清单分类。
      // 国家地区分类（flags）保持固定，不走 AI 覆盖。
      // 暗色副本与主版共用一份分类：先查自身，再查去后缀的主 slug。
      const baseSlug = entry.slug.replace(/_on_dark$/, "").replace(/-on-dark$/, "");
      const aiCat =
        entry.category === "flags"
          ? "flags"
          : (aiOverrides[entry.slug] ?? (baseSlug !== entry.slug ? aiOverrides[baseSlug] : undefined));
      // 数据迁移：旧 uncategorized 统一归入 other。
      const norm = (k: string) => (k === "uncategorized" ? "other" : k);
      const catKey = norm(aiCat ?? norm(entry.category));
      const categoryName = getCategoryName(catKey);

      // 品牌多维度别名与置信度过滤（“宁缺毋滥，拒绝硬翻”）
      const enrichment = resolveBrandEnrichment(entry, brandEnrichments);
      let effectiveName = entry.name;
      // 若上游源带有生硬中文机翻，而 AI/精选词典明确标记 has_common_zh=false，则回退为干净的英文原名
      if (
        enrichment &&
        !enrichment.has_common_zh &&
        entry.source !== 'local' &&
        entry.source !== 'svglogo' &&
        hasChinese(effectiveName) &&
        (enrichment.original_name || entry.enName) &&
        !hasChinese(enrichment.original_name || entry.enName)
      ) {
        effectiveName = enrichment.original_name || entry.enName;
      }

      const primaryZhName =
        hasChinese(effectiveName)
          ? effectiveName
          : enrichment?.has_common_zh && enrichment.zh_name
            ? enrichment.zh_name
            : '';
      const derivedInstitutionalAliases: string[] = [];
      if (primaryZhName) {
        // “重庆三峡银行 / 云南红塔银行 / 宁波通商银行” -> 自动补入去省市前缀的字号简称“三峡银行 / 红塔银行 / 通商银行”
        const prefixBankMatch = primaryZhName.match(
          /^(?:中国|北京|上海|天津|重庆|广东|浙江|江苏|山东|四川|湖北|湖南|河南|河北|福建|安徽|辽宁|陕西|江西|广西|云南|贵州|山西|吉林|黑龙江|内蒙古|新疆|宁夏|青海|西藏|海南|深圳|广州|杭州|南京|苏州|武汉|成都|西安|宁波|青岛|厦门|大连|沈阳|长春|哈尔滨|济南|郑州|长沙|福州|合肥|南昌|昆明|贵阳|太原|石家庄|南宁|乌鲁木齐|兰州|银川|西宁|海口|珠海|佛山|东莞|无锡|常州|温州|绍兴|嘉兴|金华|台州|泉州|烟台|潍坊|临沂|威海|日照|淄博|唐山|保定|邯郸|邢台|沧州|洛阳|宜昌|襄阳|岳阳|常德|株洲|湘潭|赣州|九江|上饶|芜湖|绵阳|宜宾|泸州|南充|遵义|曲靖|柳州|桂林|包头|鄂尔多斯|鞍山|营口|锦州|铁岭|延边)([\u4e00-\u9fa5]{2,4}银行)$/
        );
        if (
          prefixBankMatch &&
          !/^(?:商业|农村|农商|人民|农业|建设|工商|交通|进出|开发|民生|邮政)银行$/.test(prefixBankMatch[1])
        ) {
          derivedInstitutionalAliases.push(prefixBankMatch[1]);
        }
        // “曲靖市商业银行 / 绵阳市商业银行” -> 自动补入“曲靖银行 / 曲靖商行”
        const cityBankMatch = primaryZhName.match(/^([\u4e00-\u9fa5]{2,4})市商业银行$/);
        if (cityBankMatch) {
          derivedInstitutionalAliases.push(`${cityBankMatch[1]}银行`, `${cityBankMatch[1]}商行`);
        }
      }

      const rawAliasCandidates = [
        ...(enrichment?.has_common_zh && enrichment.zh_name ? [enrichment.zh_name] : []),
        ...(enrichment?.aliases ?? []),
        ...derivedInstitutionalAliases,
        ...(enrichment?.ja_name ? [enrichment.ja_name] : []),
        ...(entry.aliases ?? []),
      ];
      const seenAliasKeys = new Set<string>();
      const mergedAliases: string[] = [];
      for (const candidate of rawAliasCandidates) {
        const trimmed = String(candidate ?? '').trim();
        if (!trimmed || FORBIDDEN_GEO_RE.test(trimmed)) continue;
        const lower = trimmed.toLowerCase();
        if (seenAliasKeys.has(lower)) continue;
        seenAliasKeys.add(lower);
        mergedAliases.push(trimmed);
      }

      // 当 AI/精选字典明确判定 has_common_zh=false 时，中文关联词只进入底层搜索索引（search_aliases / pinyin），
      // 不进入前端展示别名（displayAliases），确保纯英文/小众品牌的卡片与标题不会出现中文括号副标题或生硬译名。
      const displayAliases =
        enrichment && !enrichment.has_common_zh
          ? mergedAliases.filter((a) => !hasChinese(a))
          : mergedAliases;

      const mergedRawTags = [
        ...(enrichment?.category_tags ?? []),
        ...(entry.tags ?? []),
      ].filter((t) => Boolean(t && !FORBIDDEN_GEO_RE.test(t)));

      const zhLogo = buildLocalizedText(
        {
          slug: entry.slug,
          name: effectiveName,
          enName: entry.enName,
          aliases: displayAliases,
          category: catKey,
          categoryName,
          description: entry.description,
          tags: mergedRawTags,
        },
        DEFAULT_LOCALE,
        convertToTraditional
      );
      // 拼音字段预计算：品牌名 + 全部搜索别名（含隐藏中文俗称） + 含汉字标签，运行时不加载拼音词库。
      const pinyinFields = buildPinyinFields(effectiveName, [
        ...(zhLogo.secondaryName ? [zhLogo.secondaryName] : []),
        ...mergedAliases,
        ...zhLogo.tags,
      ]);
      const translations = buildLogoTranslations(
        {
          slug: entry.slug,
          name: effectiveName,
          enName: entry.enName,
          aliases: displayAliases,
          category: catKey,
          categoryName,
          description: zhLogo.description,
          tags: zhLogo.tags,
        },
        localeOverrides
      );

      const finalAliases = Array.from(
        new Set(
          [
            ...(zhLogo.secondaryName && zhLogo.secondaryName.toLowerCase() !== effectiveName.toLowerCase()
              ? [zhLogo.secondaryName]
              : []),
            ...(zhLogo.aliases ?? []),
          ].filter(Boolean)
        )
      );

      const svgMeta = extractSvgMeta(main.content, entry.brandColor);

      upsertLogo.run({
        $id: entry.id,
        $slug: entry.slug,
        $name: effectiveName,
        $enName: entry.enName,
        $aliases: JSON.stringify(finalAliases),
        $svgFile: main.file,
        $darkSvgFile: dark.file,
        $wordmarkFile: wordmark.file,
        $category: catKey,
        $categoryName: categoryName,
        $brandColor: entry.brandColor,
        $palette: JSON.stringify(entry.palette ?? []),
        $description: zhLogo.description,
        $tags: JSON.stringify(zhLogo.tags),
        $svgContent: keepInlineSvg ? main.content : '',
        $darkSvgContent: keepInlineSvg ? dark.content : null,
        $wordmarkSvgContent: keepInlineSvg ? wordmark.content : null,
        $svgMeta: JSON.stringify(svgMeta),
        $sourceUrl: entry.sourceUrl ?? null,
        $pinyin: pinyinFields.pinyin,
        $pinyinInitials: pinyinFields.pinyinInitials,
        $searchAliases: buildSearchAliases(
          { name: effectiveName, enName: entry.enName, aliases: mergedAliases },
          [zhLogo, ...translations.map((item) => item.text)]
        ),
        $sortOrder: index,
      });

      for (const { locale, text } of translations) {
        insertTranslation.run({
          $slug: entry.slug,
          $locale: locale,
          $name: text.name,
          $secondaryName: text.secondaryName,
          $aliases: JSON.stringify(text.aliases ?? []),
          $description: text.description,
          $tags: JSON.stringify(text.tags),
        });
        translationCount += 1;
      }
    });

    // 品牌改名或下架后，旧 slug 的行不会被 slug 冲突更新命中，必须按清单显式清理，否则重复品牌与陈旧 sitemap 条目会残留。
    const pruneResult = db
      .prepare('DELETE FROM logos WHERE slug NOT IN (SELECT slug FROM manifest_slugs)')
      .run();
    prunedCount = pruneResult.changes;

    // 设计解读：逐条 upsert，并按 *.md 文件列表清理已删除的解读行，避免旧解读继续被 llms-full.txt 输出。
    db.run('CREATE TEMP TABLE IF NOT EXISTS analysis_slugs (slug TEXT PRIMARY KEY)');
    db.run('DELETE FROM analysis_slugs');
    const trackAnalysis = db.prepare('INSERT OR IGNORE INTO analysis_slugs (slug) VALUES ($slug)');
    for (const [slug, markdown] of Object.entries(analysisMarkdown)) {
      trackAnalysis.run({ $slug: slug });
      upsertAnalysis.run({ $slug: slug, $markdown: markdown });
    }
    // 空解读目录是合法状态（尚未生成任何解读），此时清空全部解读行即正确结果。
    db.prepare('DELETE FROM analyses WHERE slug NOT IN (SELECT slug FROM analysis_slugs)').run();

    // 预计算聚合统计写入 meta 表，运行时 getCategories / getCategoryLastMods / getSourceCounts 无需再扫描全表
    const catCountRows = db
      .query<{ category: string; n: number }, []>('SELECT category, COUNT(*) AS n FROM logos GROUP BY category')
      .all();
    const categoryCounts = Object.fromEntries(catCountRows.map((r) => [r.category, r.n]));

    const lastModRows = db
      .query<{ category: string; max_date: string }, []>(
        'SELECT category, MAX(updated_at) AS max_date FROM logos GROUP BY category'
      )
      .all();
    const categoryLastMods = Object.fromEntries(
      lastModRows.map((r) => [r.category, formatIsoDate(r.max_date)])
    );

    const svgFiles = db.query<{ svg_file: string }, []>('SELECT svg_file FROM logos').all();
    const sourceCounts: Record<string, number> = {};
    for (const row of svgFiles) {
      const file = String(row.svg_file ?? '').replace(/\\/g, '/');
      const source = file.startsWith('library/') ? file.split('/')[1] || 'other' : 'local';
      sourceCounts[source] = (sourceCounts[source] ?? 0) + 1;
    }

    const upsertMeta = db.prepare(
      `INSERT INTO meta (key, value) VALUES ($key, $value)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`
    );
    upsertMeta.run({ $key: 'seeded_at', $value: seededAt });
    upsertMeta.run({ $key: 'category_counts', $value: JSON.stringify(categoryCounts) });
    upsertMeta.run({ $key: 'category_last_mods', $value: JSON.stringify(categoryLastMods) });
    upsertMeta.run({ $key: 'source_counts', $value: JSON.stringify(sourceCounts) });
  });

  seedAll();

  // 入库完成后将 WAL 完整合并回主库文件并截断；若旧库体积虚高（曾内联 SVG），自动执行 VACUUM 物理瘦身。
  db.run('PRAGMA wal_checkpoint(TRUNCATE);');
  if (!keepInlineSvg && existsSync(dbPath) && statSync(dbPath).size > 60 * 1024 * 1024) {
    db.run('VACUUM;');
    db.run('PRAGMA wal_checkpoint(TRUNCATE);');
  }

  const logos = db.query<{ n: number }, []>('SELECT COUNT(*) AS n FROM logos').get()?.n ?? 0;
  const analyses = db.query<{ n: number }, []>('SELECT COUNT(*) AS n FROM analyses').get()?.n ?? 0;
  db.close();

  return { dbPath, logos, translations: translationCount, analyses, pruned: prunedCount, reset, missingAssets };
}

if (import.meta.main) {
  const reset = process.argv.includes('--reset');
  console.log(`[db:seed] 目标数据库：${resolveDbPath()}`);
  if (reset) console.log('[db:seed] 已清空现有数据，开始重新写入');
  const result = seedDatabase({ reset });
  if (result.missingAssets > 0) {
    console.warn(`[db:seed] 跳过缺失矢量文件：${result.missingAssets}`);
  }
  if (result.pruned > 0) {
    console.log(`[db:seed] 清理清单外的品牌行：${result.pruned}`);
  }
  console.log(`[db:seed] 完成：logos=${result.logos} translations=${result.translations} analyses=${result.analyses}`);
}

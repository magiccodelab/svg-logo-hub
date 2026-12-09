// 开发 / 启动前置检查：数据库缺失、为空或与清单不同步时自动入库。
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { Database } from 'bun:sqlite';
import { resolveDbPath } from '../src/server/db';
import { seedDatabase } from './seed-db';

const MANIFEST_PATH = join(process.cwd(), 'src/data/library.generated.json');

interface ManifestMeta {
  generatedAt: string | null;
  total: number | null;
}

function readManifestMeta(): ManifestMeta | null {
  if (!existsSync(MANIFEST_PATH)) return null;
  try {
    const data = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as {
      generatedAt?: string;
      total?: number;
      entries?: unknown[];
    };
    return {
      generatedAt: data.generatedAt ?? null,
      total: data.total ?? (Array.isArray(data.entries) ? data.entries.length : null),
    };
  } catch {
    return null;
  }
}

interface DatabaseState {
  exists: boolean;
  count: number;
  seededAt: string | null;
  /** 是否存在已计算拼音的行：全空说明库来自 pinyin 列出现之前，必须重新入库回填。 */
  hasPinyinIndex: boolean;
  /** 是否已生成多语言品牌数据：缺表或为空说明库来自多语言之前，必须重新入库回填。 */
  hasI18nIndex: boolean;
  /** 是否已完成 SVG 工程参数预计算与主表去冗余瘦身 */
  hasSvgMeta: boolean;
}

function readDatabaseState(): DatabaseState {
  const dbPath = resolveDbPath();
  const missing: DatabaseState = {
    exists: false,
    count: 0,
    seededAt: null,
    hasPinyinIndex: false,
    hasI18nIndex: false,
    hasSvgMeta: false,
  };
  if (!existsSync(dbPath)) return missing;
  try {
    const isBloated = statSync(dbPath).size > 60 * 1024 * 1024;
    const db = new Database(dbPath, { readonly: true });
    const count = db.query<{ n: number }, []>('SELECT COUNT(*) AS n FROM logos').get()?.n ?? 0;
    const seededAt =
      db
        .query<{ value: string }, [string]>('SELECT value FROM meta WHERE key = ?1')
        .get('seeded_at')?.value ?? null;
    const hasPinyinIndex =
      db.query<{ n: number }, []>("SELECT COUNT(*) AS n FROM logos WHERE pinyin <> ''").get()?.n! > 0;
    const hasI18nTable = Boolean(
      db.query<{ name: string }, []>("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'logo_i18n'").get()
    );
    const hasI18nIndex =
      hasI18nTable && (db.query<{ n: number }, []>('SELECT COUNT(*) AS n FROM logo_i18n').get()?.n ?? 0) > 0;
    const cols = new Set(
      db.query<{ name: string }, []>('PRAGMA table_info(logos)').all().map((r) => r.name)
    );
    const hasSvgMeta =
      !isBloated &&
      cols.has('svg_meta') &&
      (db.query<{ n: number }, []>('SELECT COUNT(*) AS n FROM logos WHERE svg_meta IS NOT NULL').get()?.n ?? 0) > 0;
    db.close();
    return {
      exists: true,
      count,
      seededAt,
      hasPinyinIndex,
      hasI18nIndex,
      hasSvgMeta,
    };
  } catch {
    return missing;
  }
}

/** 确保数据库可用且与清单同步：缺失/过期时自动入库，已就绪时跳过。 */
export function ensureDatabase(): void {
  const manifest = readManifestMeta();
  const state = readDatabaseState();

  if (!state.exists || state.count === 0) {
    console.log('[db] 未检测到品牌数据，自动执行初始入库');
  } else if (manifest) {
    const isFresh =
      !manifest.generatedAt || !state.seededAt || state.seededAt >= manifest.generatedAt;
    if (isFresh && state.hasPinyinIndex && state.hasI18nIndex && state.hasSvgMeta) {
      console.log('[db] 数据已就绪，跳过初始入库');
      return;
    }
    if (!state.hasPinyinIndex) {
      console.log('[db] 检测到拼音索引缺失（旧库迁移），重新入库以回填拼音字段');
    } else if (!state.hasI18nIndex) {
      console.log('[db] 检测到多语言品牌数据缺失（旧库迁移），重新入库以生成各语言版本');
    } else if (!state.hasSvgMeta) {
      console.log('[db] 检测到数据库尚未瘦身或缺失预计算 SVG 参数，执行升级入库');
    } else {
      console.log('[db] 清单已更新，重新入库以同步数据');
    }
  } else {
    console.log('[db] 数据已就绪，跳过初始入库');
    return;
  }

  // 非破坏性入库：清单内的行按 slug upsert 覆盖（含重新计算拼音），并清理清单外的孤儿行，
  // 因此启动期无需整表清空。整表重建只由显式 `bun reset` 触发。
  const result = seedDatabase({ reset: false });
  console.log(`[db] 完成：logos=${result.logos}`);
}

if (import.meta.main) {
  ensureDatabase();
}

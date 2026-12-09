#!/usr/bin/env bun
/**
 * LogoHub SVG 静态资源增量同步工具
 *
 * 功能：
 * 1. manifest <logos-dir> [out-tsv]
 *    扫描本地 SVG 资源目录，计算每个文件的相对路径、大小与 SHA-1 哈希，按路径升序生成清单。
 * 2. diff <local-tsv> <remote-tsv> [out-json]
 *    比对本地与远端清单，输出新增、修改、删除和未变更统计 JSON，并可在标准输出摘要。
 * 3. pack <logos-dir> <files-list> <out-archive>
 *    将指定相对路径列表的文件从 logos-dir 打包为 tar.gz 增量压缩包。
 * 4. pack-all <logos-dir> <out-archive>
 *    将 logos-dir 下的所有资源全量打包为 tar.gz 压缩包。
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';

interface FileEntry {
  path: string;
  size: number;
  sha1: string;
}

interface DiffResult {
  totalLocal: number;
  totalRemote: number;
  added: string[];
  modified: string[];
  deleted: string[];
  unchangedCount: number;
  needsSync: boolean;
}

function normalizePath(p: string): string {
  return p.replace(/\\/g, '/');
}

/**
 * 递归收集目录下的全部文件，忽略隐藏文件（如 .DS_Store、.manifest* 等）
 */
function collectFiles(dir: string, baseDir: string = dir): FileEntry[] {
  if (!existsSync(dir)) return [];
  const entries: FileEntry[] = [];
  const items = readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    if (item.name.startsWith('.')) continue;
    const fullPath = join(dir, item.name);
    if (item.isDirectory()) {
      entries.push(...collectFiles(fullPath, baseDir));
    } else if (item.isFile()) {
      const relPath = normalizePath(relative(baseDir, fullPath));
      const buf = readFileSync(fullPath);
      const sha1 = createHash('sha1').update(buf).digest('hex');
      entries.push({
        path: relPath,
        size: buf.length,
        sha1,
      });
    }
  }

  return entries;
}

/**
 * 生成 TSV 清单文本
 */
export function generateManifest(logosDir: string): string {
  const files = collectFiles(logosDir);
  files.sort((a, b) => a.path.localeCompare(b.path));
  return files.map((f) => `${f.path}\t${f.size}\t${f.sha1}`).join('\n') + (files.length > 0 ? '\n' : '');
}

/**
 * 解析 TSV 清单文本为 Map
 */
export function parseManifest(content: string): Map<string, { size: number; sha1: string }> {
  const map = new Map<string, { size: number; sha1: string }>();
  const lines = content.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const parts = trimmed.split('\t');
    if (parts.length >= 3) {
      const [path, sizeStr, sha1] = parts;
      map.set(path, { size: Number(sizeStr), sha1 });
    }
  }
  return map;
}

/**
 * 比对本地与远端清单
 */
export function diffManifests(localContent: string, remoteContent: string): DiffResult {
  const localMap = parseManifest(localContent);
  const remoteMap = parseManifest(remoteContent);

  const added: string[] = [];
  const modified: string[] = [];
  const deleted: string[] = [];
  let unchangedCount = 0;

  for (const [path, localMeta] of localMap.entries()) {
    const remoteMeta = remoteMap.get(path);
    if (!remoteMeta) {
      added.push(path);
    } else if (remoteMeta.sha1 !== localMeta.sha1 || remoteMeta.size !== localMeta.size) {
      modified.push(path);
    } else {
      unchangedCount++;
    }
  }

  for (const path of remoteMap.keys()) {
    if (!localMap.has(path)) {
      deleted.push(path);
    }
  }

  added.sort();
  modified.sort();
  deleted.sort();

  return {
    totalLocal: localMap.size,
    totalRemote: remoteMap.size,
    added,
    modified,
    deleted,
    unchangedCount,
    needsSync: added.length > 0 || modified.length > 0 || deleted.length > 0,
  };
}

/**
 * 打包清单中的文件列表为 tar.gz
 */
export function packFiles(logosDir: string, fileListPath: string, outArchive: string): void {
  mkdirSync(dirname(outArchive), { recursive: true });
  const result = spawnSync('tar', ['-czf', outArchive, '-C', logosDir, '-T', fileListPath], {
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    throw new Error(`tar pack failed with exit code ${result.status}`);
  }
}

/**
 * 全量打包 logos 目录为 tar.gz
 */
export function packAll(logosDir: string, outArchive: string): void {
  mkdirSync(dirname(outArchive), { recursive: true });
  const result = spawnSync('tar', ['-czf', outArchive, '-C', logosDir, '.'], {
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    throw new Error(`tar pack-all failed with exit code ${result.status}`);
  }
}

// ---- CLI 入口 ----
function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === '--help' || command === '-h') {
    console.log(`用法:
  bun run scripts/sync-logos.ts manifest <logos-dir> [out-tsv]
  bun run scripts/sync-logos.ts diff <local-tsv> <remote-tsv> [out-json]
  bun run scripts/sync-logos.ts pack <logos-dir> <files-list> <out-archive>
  bun run scripts/sync-logos.ts pack-all <logos-dir> <out-archive>`);
    process.exit(0);
  }

  if (command === 'manifest') {
    const logosDir = args[1] || 'public/logos';
    const outFile = args[2];
    const manifest = generateManifest(logosDir);
    if (outFile) {
      mkdirSync(dirname(outFile), { recursive: true });
      writeFileSync(outFile, manifest, 'utf8');
    } else {
      process.stdout.write(manifest);
    }
  } else if (command === 'diff') {
    const localFile = args[1];
    const remoteFile = args[2];
    const outFile = args[3];
    if (!localFile || !remoteFile) {
      console.error('错误: diff 命令需要 <local-tsv> 和 <remote-tsv> 参数');
      process.exit(1);
    }

    const localContent = existsSync(localFile) ? readFileSync(localFile, 'utf8') : '';
    const remoteContent = existsSync(remoteFile) ? readFileSync(remoteFile, 'utf8') : '';
    const diff = diffManifests(localContent, remoteContent);

    const json = JSON.stringify(diff, null, 2);
    if (outFile) {
      mkdirSync(dirname(outFile), { recursive: true });
      writeFileSync(outFile, json, 'utf8');
    } else {
      console.log(json);
    }
  } else if (command === 'pack') {
    const logosDir = args[1] || 'public/logos';
    const listFile = args[2];
    const outArchive = args[3];
    if (!listFile || !outArchive) {
      console.error('错误: pack 命令需要 <logos-dir> <files-list> <out-archive> 参数');
      process.exit(1);
    }
    packFiles(logosDir, listFile, outArchive);
  } else if (command === 'pack-all') {
    const logosDir = args[1] || 'public/logos';
    const outArchive = args[2];
    if (!outArchive) {
      console.error('错误: pack-all 命令需要 <logos-dir> <out-archive> 参数');
      process.exit(1);
    }
    packAll(logosDir, outArchive);
  } else {
    console.error(`未知命令: ${command}`);
    process.exit(1);
  }
}

if (import.meta.main) {
  main();
}

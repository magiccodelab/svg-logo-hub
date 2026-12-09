import { describe, expect, it } from 'bun:test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

// 悬浮提示统一走 data-tooltip（src/client/tooltip.ts）。
// 这里静态扫描源码，防止新增的原生 title 提示绕过统一组件。

const ROOT = join(import.meta.dir, '..');
const SRC = join(ROOT, 'src');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(SRC).filter((file) => /\.(astro|ts)$/.test(file));

/** 文档元数据标签上的 title 是语义信息（如 alternate 链接名），不是悬浮提示 */
const META_TAGS = new Set(['link', 'meta', 'style', 'script', 'title']);

describe('原生 title 提示', () => {
  it('HTML 元素不再写 title 属性（组件属性与文档元数据除外）', () => {
    const violations: string[] = [];
    for (const file of files.filter((f) => f.endsWith('.astro'))) {
      const source = readFileSync(file, 'utf8');
      const pattern = /\stitle=/g;
      for (let match = pattern.exec(source); match; match = pattern.exec(source)) {
        const before = source.slice(0, match.index);
        const opener = [...before.matchAll(/<([A-Za-z][\w.:-]*)/g)].pop();
        const tag = opener?.[1] ?? '';
        const isHtmlElement = /^[a-z]/.test(tag) && !META_TAGS.has(tag);
        if (isHtmlElement) {
          const line = before.split('\n').length;
          violations.push(`${relative(ROOT, file)}:${line} <${tag}> 使用了 title`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('脚本不再给元素写 title', () => {
    const violations: string[] = [];
    for (const file of files) {
      // tooltip.ts 负责把遗留 title 迁移为 data-tooltip，允许读写 title
      if (file.endsWith(join('client', 'tooltip.ts'))) continue;
      const source = readFileSync(file, 'utf8');
      const patterns = [/\.title\s*=(?!=)/g, /setAttribute\(\s*['"]title['"]/g, /\stitle=["'`]/g];
      for (const pattern of patterns) {
        for (let match = pattern.exec(source); match; match = pattern.exec(source)) {
          const before = source.slice(0, match.index);
          // document.title 是页面标题，不是悬浮提示
          if (before.endsWith('document')) continue;
          // .astro 的 HTML 属性由上一条用例检查
          if (file.endsWith('.astro') && pattern.source.startsWith('\\stitle')) continue;
          violations.push(`${relative(ROOT, file)}:${before.split('\n').length}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });
});

describe('悬浮提示接入', () => {
  it('Layout 全局加载 tooltip 模块', () => {
    const layout = readFileSync(join(SRC, 'layouts', 'Layout.astro'), 'utf8');
    expect(layout).toContain("import { initTooltips } from '../client/tooltip'");
  });

  it('data-tooltip 的文案不为空表达式', () => {
    const empty: string[] = [];
    for (const file of files.filter((f) => f.endsWith('.astro'))) {
      const source = readFileSync(file, 'utf8');
      for (const match of source.matchAll(/data-tooltip=(?:""|\{\s*\}|'')/g)) {
        empty.push(`${relative(ROOT, file)}:${source.slice(0, match.index).split('\n').length}`);
      }
    }
    expect(empty).toEqual([]);
  });
});

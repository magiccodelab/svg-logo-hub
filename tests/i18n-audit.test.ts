import { describe, expect, it } from 'bun:test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

// 静态审计：界面文案只能来自 src/i18n/messages/*.ts 字典。
// 在组件里按语言写三元或 pick(en, zhCN, zhTW)，新增语言时类型检查发现不了，会静默显示成其他语言。
const ROOT = join(import.meta.dir, '..');
const SCAN_DIRS = ['src/views', 'src/components', 'src/layouts', 'src/pages', 'src/client'];
const SCAN_FILES = ['src/server/seo.ts', 'src/server/serialize.ts', 'src/server/mcp.ts', 'src/server/ai-markdown.ts'];

function collect(dir: string): string[] {
  const full = join(ROOT, dir);
  return readdirSync(full).flatMap((name) => {
    const path = join(full, name);
    if (statSync(path).isDirectory()) return collect(relative(ROOT, path));
    return /\.(astro|ts)$/.test(name) ? [relative(ROOT, path)] : [];
  });
}

const files = [...SCAN_DIRS.flatMap(collect), ...SCAN_FILES];

/** 去掉注释，避免说明文字触发误报 */
function stripComments(source: string): string {
  return source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
}

const RULES: Array<{ name: string; pattern: RegExp }> = [
  { name: '按语言写死的比较分支', pattern: /\b\w*[lL]ocale\s*[!=]==?\s*['"`]/ },
  { name: 'pick(en, zhCN, zhTW) 文案选择器', pattern: /\bpick\s*\(/ },
  { name: '脚本内置的中文兜底文案', pattern: /\|\|\s*['"`][^'"`\n]*[\u4e00-\u9fff]/ },
];

describe('多语言文案审计', () => {
  it('扫描范围内有文件', () => {
    expect(files.length).toBeGreaterThan(30);
  });

  for (const rule of RULES) {
    it(`不出现${rule.name}`, () => {
      const offenders: string[] = [];
      for (const file of files) {
        const lines = stripComments(readFileSync(join(ROOT, file), 'utf8')).split('\n');
        lines.forEach((line, index) => {
          if (rule.pattern.test(line)) offenders.push(`${file}:${index + 1}  ${line.trim()}`);
        });
      }
      expect(offenders).toEqual([]);
    });
  }
});

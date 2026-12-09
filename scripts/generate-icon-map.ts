// 离线预编译 Lucide 图标集：扫描 src/ 实际使用的图标名称，生成全站共享 <symbol> 精灵表与轻量 <use> 引用器写入 src/data/icon-map.ts。
// 1. 消除运行时加载整个 lucide 包（2100+ 图标 AST 对象）的内存开销；
// 2. 消除每页 160+ 次动态组件帧与重复内联 <path> 节点，单页 HTML 体积减少约 35KB。
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as lucideIcons from 'lucide';
import { CATEGORY_DEFS } from '../src/data/categories';

const ROOT = process.cwd();
const SRC_DIR = join(ROOT, 'src');
const OUT_FILE = join(ROOT, 'src/data/icon-map.ts');

function walkFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...walkFiles(full));
    } else if (/\.(astro|ts)$/.test(entry) && full !== OUT_FILE) {
      out.push(full);
    }
  }
  return out;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function collectUsedIconNames(): string[] {
  const names = new Set<string>(['LayoutGrid', 'Shapes']);
  for (const def of CATEGORY_DEFS) {
    names.add(def.icon);
  }

  const patterns = [
    /<Icon\s+[^>]*?\bname="([A-Z][A-Za-z0-9]*)"/g,
    /<Icon\s+[^>]*?\bname=\{'([A-Z][A-Za-z0-9]*)'\}/g,
    /\bicon:\s*['"]([A-Z][A-Za-z0-9]*)['"]/g,
    /\?\s*['"]([A-Z][A-Za-z0-9]*)['"]\s*:\s*['"]([A-Z][A-Za-z0-9]*)['"]/g,
    /\?\?\s*['"]([A-Z][A-Za-z0-9]*)['"]/g,
    /renderIconSvg\(\s*['"]([A-Z][A-Za-z0-9]*)['"]/g,
  ];

  for (const file of walkFiles(SRC_DIR)) {
    const text = readFileSync(file, 'utf8');
    for (const re of patterns) {
      re.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        for (let i = 1; i < m.length; i++) {
          const candidate = m[i];
          if (candidate && candidate in lucideIcons) {
            names.add(candidate);
          }
        }
      }
    }
  }

  return Array.from(names).sort();
}

export function serializeIconBody(name: string): string | null {
  const def = (lucideIcons as Record<string, unknown>)[name];
  if (!Array.isArray(def)) return null;
  return (def as Array<[string, Record<string, string | number>]>)
    .map(([tag, attrs]) => {
      const serializedAttrs = Object.entries(attrs)
        .map(([k, v]) => `${k}="${escapeAttr(String(v))}"`)
        .join(' ');
      return serializedAttrs ? `<${tag} ${serializedAttrs}/>` : `<${tag}/>`;
    })
    .join('');
}

export function buildIconMapSource(): string {
  const names = collectUsedIconNames();
  const entries: string[] = [];
  const symbols: string[] = [];
  for (const name of names) {
    const body = serializeIconBody(name);
    if (body !== null) {
      entries.push(`  ${JSON.stringify(name)}: ${JSON.stringify(body)},`);
      symbols.push(
        `<symbol id="ico-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`
      );
    }
  }

  const spriteSvg = `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>${symbols.join('')}</defs></svg>`;

  return `// 由 scripts/generate-icon-map.ts 离线生成，请勿手改；新增图标后执行 bun run icons:map。
// 全站共享单个隐藏 <svg><defs><symbol> 精灵表，页面内所有图标通过轻量 <use href="#ico-..." /> 复用几何节点。

export const ICON_BODIES: Record<string, string> = {
${entries.join('\n')}
};

export const ICON_SPRITE_HTML = ${JSON.stringify(spriteSvg)};

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderIconSvg(
  name: string,
  size: number | string = 20,
  className = '',
  strokeWidth = 2
): string {
  if (!(name in ICON_BODIES)) return '';
  const cls = className ? \` class="\${escapeHtmlAttr(className)}"\` : '';
  const sz = escapeHtmlAttr(String(size));
  return \`<svg width="\${sz}" height="\${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="\${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"\${cls} aria-hidden="true"><use href="#ico-\${name}"/></svg>\`;
}
`;
}

if (import.meta.main) {
  const content = buildIconMapSource();
  writeFileSync(OUT_FILE, content, 'utf8');
  console.log(`[icons:map] 已生成 ${OUT_FILE}（共 ${collectUsedIconNames().length} 个图标）`);
}

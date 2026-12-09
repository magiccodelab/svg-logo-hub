// 由简体源文件生成 zh-TW 繁体版本：界面字典、AI 接入文档与 SKILL.md。
// 简体文件是唯一手写源；繁体版本的用词修正集中在 scripts/i18n/opencc.ts 的词表里，
// 因此生成结果可重复，tests/i18n-traditional.test.ts 会校验仓库内的繁体文件与重新生成的结果一致。
//
// 运行：bun i18n:traditional（修改任何简体源文件后执行）
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { convertToTraditional, type TraditionalLocale } from './opencc';

const ROOT = process.cwd();
const TARGETS: TraditionalLocale[] = ['zh-TW'];

const GENERATED_NOTE = (source: string) =>
  `// 本文件由 scripts/i18n/generate-traditional.ts 从 ${source} 生成，请勿手改；\n// 修改简体源文件或 scripts/i18n/opencc.ts 词表后执行 bun i18n:traditional。\n`;

interface TsTarget {
  source: string;
  output: (locale: TraditionalLocale) => string;
  /** 简体源文件中导出的标识符，以及繁体版本对应的标识符 */
  rename: (locale: TraditionalLocale) => Array<[string, string]>;
  /** 对转换后的源码做结构性改写（如 satisfies 约束） */
  finalize?: (code: string, locale: TraditionalLocale) => string;
}

const ident = (_locale: TraditionalLocale) => 'TW';

const TS_TARGETS: TsTarget[] = [
  {
    source: 'src/i18n/messages/zh-CN.ts',
    output: (locale) => `src/i18n/messages/${locale}.ts`,
    rename: (locale) => [['export const zhCN = {', `export const zh${ident(locale)} = {`]],
    finalize: (code) =>
      code
        .replace(/\n};\n\nexport type Messages = typeof zhCN;\n?$/, '\n} satisfies Messages;\n')
        .replace(
          "import type { SvgMeta } from '../../server/svg-meta';",
          "import type { SvgMeta } from '../../server/svg-meta';\nimport type { Messages } from './zh-CN';"
        ),
  },
  {
    source: 'src/data/ai/docs/zh-CN.ts',
    output: (locale) => `src/data/ai/docs/${locale}.ts`,
    rename: (locale) => [['export function buildZhCNDocs(', `export function buildZh${ident(locale)}Docs(`]],
  },
];

const MD_TARGETS = [
  { source: 'src/data/skills/SKILL.md', output: (locale: TraditionalLocale) => `src/data/skills/SKILL.${locale}.md` },
];

function stripLeadingComments(code: string): string {
  const lines = code.split('\n');
  let index = 0;
  while (index < lines.length && lines[index].startsWith('//')) index += 1;
  return lines.slice(index).join('\n');
}

export function generateTraditionalFiles(): Array<{ path: string; content: string }> {
  const outputs: Array<{ path: string; content: string }> = [];

  for (const target of TS_TARGETS) {
    const source = readFileSync(join(ROOT, target.source), 'utf8');
    for (const locale of TARGETS) {
      let code = convertToTraditional(stripLeadingComments(source), locale);
      for (const [from, to] of target.rename(locale)) {
        if (!code.includes(from)) throw new Error(`${target.source} 中找不到 ${from}`);
        code = code.replace(from, to);
      }
      if (target.finalize) code = target.finalize(code, locale);
      outputs.push({ path: target.output(locale), content: `${GENERATED_NOTE(target.source)}${code}` });
    }
  }

  for (const target of MD_TARGETS) {
    const source = readFileSync(join(ROOT, target.source), 'utf8');
    for (const locale of TARGETS) {
      outputs.push({ path: target.output(locale), content: convertToTraditional(source, locale) });
    }
  }

  return outputs;
}

if (import.meta.main) {
  for (const file of generateTraditionalFiles()) {
    writeFileSync(join(ROOT, file.path), file.content);
    console.log(`[i18n] 已生成 ${file.path}`);
  }
}

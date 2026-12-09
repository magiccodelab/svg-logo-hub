// AI 接入文档入口：按语言选取文档源，页面渲染、/ai/*.md 与「复制 Markdown」共用同一份数据。
import { LOCALES, localePath, type Locale } from '../../../i18n/config';
import { useTranslations } from '../../../i18n/messages';
import { buildEnDocs } from './en';
import { buildJaDocs } from './ja';
import type { AiDoc, AiDocContext, AiDocSet, AiDocSlug } from './types';
import { buildZhCNDocs } from './zh-CN';
import { buildZhTWDocs } from './zh-TW';

export type { AiDoc, AiDocRow, AiDocSection, AiDocSlug } from './types';

const BUILDERS: Record<Locale, (ctx: AiDocContext) => AiDocSet> = {
  'zh-CN': buildZhCNDocs,
  'zh-TW': buildZhTWDocs,
  ja: buildJaDocs,
  en: buildEnDocs,
};

export const AI_DOC_SLUGS: readonly AiDocSlug[] = ['api', 'mcp', 'skills'];

export function buildAiDoc(slug: AiDocSlug, siteUrl: string, locale: Locale = 'zh-CN'): AiDoc {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const ctx: AiDocContext = {
    siteUrl: cleanSite,
    path: (barePath) => localePath(barePath, locale),
    page: (barePath) => `${cleanSite}${localePath(barePath, locale)}`,
    localeList: LOCALES.join(' / '),
  };
  return BUILDERS[locale](ctx)[slug];
}

/** 把文档渲染为 Markdown，供「复制 Markdown」与 /ai/*.md 路由复用；结构小标题跟随文档语言。 */
export function aiDocMarkdown(doc: AiDoc, locale: Locale = 'zh-CN'): string {
  const h = useTranslations(locale).aiMarkdown;
  const blocks: string[] = [
    `# ${doc.title}`,
    '',
    doc.lead,
    '',
    `## ${h.endpoint}`,
    '',
    `- ${h.protocol}: ${doc.endpoint.protocol}`,
    `- ${h.url}: ${doc.endpoint.url}`,
    `- ${doc.endpoint.note}`,
  ];

  for (const section of doc.sections) {
    blocks.push('', `## ${section.heading}`);
    if (section.intro) blocks.push('', section.intro);
    if (section.bullets?.length) blocks.push('', ...section.bullets.map((item) => `- ${item}`));
    if (section.rows?.length) {
      blocks.push('', `| ${h.item} | ${h.desc} |`, '|---|---|');
      for (const row of section.rows) blocks.push(`| \`${row.code}\` | ${row.desc} |`);
    }
    if (section.note) blocks.push('', `> ${section.note}`);
    for (const example of section.examples ?? []) {
      blocks.push('', `### ${example.label}`, '', '```bash', example.code, '```');
    }
  }

  blocks.push('', `## ${h.usage}`, '', doc.usage);
  return `${blocks.join('\n')}\n`;
}

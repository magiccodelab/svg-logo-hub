import type { APIRoute } from 'astro';
import { skillMarkdownResponse } from '../../../server/ai-markdown';

// 默认语言的技能文件；各语言版本见 src/pages/[locale]/ai/skills/SKILL.md.ts。
export const GET: APIRoute = () => skillMarkdownResponse('zh-CN');

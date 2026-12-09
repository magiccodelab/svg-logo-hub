// 拼音字段预计算：仅由入库脚本与测试使用，运行时（页面 / API / MCP）不加载拼音词库。
// 输出存入 logos.pinyin / logos.pinyin_initials 两列，作为拉丁查询的索引。
import { pinyin } from 'pinyin-pro';

const HAN_PATTERN = /[\u3400-\u4dbf\u4e00-\u9fff]/;

export interface PinyinFields {
  pinyin: string;
  pinyinInitials: string;
}

export function hasHan(text: string): boolean {
  return HAN_PATTERN.test(text);
}

function compact(value: string): string {
  return value.replace(/\s+/g, '').toLowerCase();
}

/**
 * 单个文本片段的全拼与首字母；不含汉字时返回 null（拉丁原文已在 name/en_name 列参与匹配）。
 * 支付宝 → { full: 'zhifubao', initials: 'zfb' }
 */
export function pinyinTokens(text: string): { full: string; initials: string } | null {
  const trimmed = text.trim();
  if (!trimmed || !hasHan(trimmed)) return null;

  const options = { toneType: 'none', type: 'array', nonZh: 'consecutive' } as const;
  const full = compact(pinyin(trimmed, options).join(''));
  const initials = compact(pinyin(trimmed, { ...options, pattern: 'first' }).join(''));
  if (!full) return null;

  return { full, initials };
}

/**
 * 品牌名与中文标签的合并拼音字段。
 * 多个来源以空格分隔成词元列表，便于搜索时区分「整词命中」与「前缀命中」。
 */
export function buildPinyinFields(name: string, tags: string[] = []): PinyinFields {
  const fullTokens: string[] = [];
  const initialTokens: string[] = [];

  const candidates = [name, ...tags];
  for (const candidate of candidates) {
    const token = pinyinTokens(candidate);
    if (!token || fullTokens.includes(token.full)) continue;
    fullTokens.push(token.full);
    initialTokens.push(token.initials);
  }

  return {
    pinyin: fullTokens.join(' '),
    pinyinInitials: initialTokens.join(' '),
  };
}

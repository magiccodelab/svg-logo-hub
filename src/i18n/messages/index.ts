// 界面字典入口：按语言取一份完整字典。每种语言一个文件，键集合由 zh-CN 的类型约束。
import type { Locale } from '../locales';
import { en } from './en';
import { ja } from './ja';
import { zhCN, type Messages } from './zh-CN';
import { zhTW } from './zh-TW';

export type { Messages } from './zh-CN';

export const MESSAGES: Record<Locale, Messages> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  en,
};

export function useTranslations(locale: Locale = 'zh-CN'): Messages {
  return MESSAGES[locale] ?? MESSAGES['zh-CN'];
}

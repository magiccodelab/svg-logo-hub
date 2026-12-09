// 简体 → 繁体（zh-TW）词组级转换，只在入库与离线生成脚本中使用，不进运行时 bundle。
// zh-TW 用 OpenCC s2twp（含常用繁体词汇），并把中文弯引号换成直角引号。
import * as OpenCC from 'opencc-js';
import type { TraditionalLocale } from '../../src/i18n/locales';

export type { TraditionalLocale };

const QUOTES: Array<[string, string]> = [
  ['“', '「'],
  ['”', '」'],
  ['‘', '『'],
  ['’', '』'],
];

// s2twp 之后的补充修正：OpenCC 词典未覆盖、但繁体界面普遍使用的说法，
// 以及 s2twp 误转的词（如「严禁用于」被切成「嚴停用於」、品牌名「银河录像局」被改写）
const TW_WORDS: Array<[string, string]> = [
  ['社交媒體', '社群媒體'],
  ['全屏', '全螢幕'],
  ['後臺', '後台'],
  ['平臺', '平台'],
  ['高質量', '高品質'],
  ['質量', '品質'],
  ['源碼', '原始碼'],
  ['自定義', '自訂'],
  ['打開', '開啟'],
  ['嚴停用', '嚴禁用'],
  ['引數', '參數'],
  ['通過以下', '透過以下'],
  ['廣告營銷', '廣告行銷'],
  ['服務端渲染', '伺服器端渲染'],
  ['服務端即時', '伺服器端即時'],
  ['語言程式碼', '語言代碼'],
  ['響應', '回應'],
  ['字首', '前綴'],
  ['銀河錄影局', '銀河錄像局'],
];

// 自定义词表作为独立的最后一级转换，作用在 OpenCC 输出的繁体文本上
const toTW = OpenCC.ConverterFactory(OpenCC.Locale.from.cn, OpenCC.Locale.to.twp, [QUOTES, TW_WORDS]);

export function convertToTraditional(text: string, _target: TraditionalLocale = 'zh-TW'): string {
  if (!text) return text;
  return toTW(text);
}

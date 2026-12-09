import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { convertToTraditional } from '../scripts/i18n/opencc';
import { generateTraditionalFiles } from '../scripts/i18n/generate-traditional';

describe('繁体版本与简体源文件同步', () => {
  it('仓库内的 zh-TW 文件与重新生成的结果一致（改简体后需执行 bun i18n:traditional）', () => {
    for (const file of generateTraditionalFiles()) {
      const committed = readFileSync(join(process.cwd(), file.path), 'utf8');
      expect({ path: file.path, same: committed === file.content }).toEqual({ path: file.path, same: true });
    }
  });

  it('OpenCC 转换使用繁体常用词汇，并修正已知误转', () => {
    expect(convertToTraditional('人工智能与高清图标', 'zh-TW')).toBe('人工智慧與高畫質圖示');
    expect(convertToTraditional('软件网络信息', 'zh-TW')).toBe('軟體網路資訊');
    expect(convertToTraditional('严禁用于商业牟利', 'zh-TW')).toBe('嚴禁用於商業牟利');
    expect(convertToTraditional('搜索“支付宝”', 'zh-TW')).toBe('搜尋「支付寶」');
    expect(convertToTraditional('银河录像局', 'zh-TW')).toBe('銀河錄像局');
  });
});

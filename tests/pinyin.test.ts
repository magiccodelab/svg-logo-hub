import { describe, expect, it } from 'bun:test';
import { buildPinyinFields, hasHan, pinyinTokens } from '../src/server/pinyin';

describe('拼音预计算', () => {
  it('支付宝 生成全拼与首字母', () => {
    const fields = buildPinyinFields('支付宝');
    expect(fields.pinyin).toBe('zhifubao');
    expect(fields.pinyinInitials).toBe('zfb');
  });

  it('微信 生成全拼与首字母', () => {
    const fields = buildPinyinFields('微信');
    expect(fields.pinyin).toBe('weixin');
    expect(fields.pinyinInitials).toBe('wx');
  });

  it('中文标签并入词元列表并保持首字母对齐', () => {
    const fields = buildPinyinFields('支付宝', ['移动支付', '蚂蚁金服']);
    expect(fields.pinyin.split(' ')).toEqual(['zhifubao', 'yidongzhifu', 'mayijinfu']);
    expect(fields.pinyinInitials.split(' ')).toEqual(['zfb', 'ydzf', 'myjf']);
  });

  it('重复词元只保留一次', () => {
    const fields = buildPinyinFields('微信', ['微信']);
    expect(fields.pinyin).toBe('weixin');
    expect(fields.pinyinInitials).toBe('wx');
  });

  it('纯拉丁文本不生成拼音', () => {
    expect(pinyinTokens('Alipay')).toBeNull();
    expect(buildPinyinFields('Alipay', ['payment'])).toEqual({ pinyin: '', pinyinInitials: '' });
  });

  it('hasHan 识别汉字', () => {
    expect(hasHan('支付')).toBe(true);
    expect(hasHan('Alipay')).toBe(false);
    expect(hasHan('')).toBe(false);
  });
});

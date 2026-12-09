import { describe, expect, it } from 'bun:test';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { crc32, createZip, encodeIco, sanitizeFileName } from '../src/client/export-kit';
import { collectCssColors, normalizeColor, replaceCssColors } from '../src/client/svg-colors';
import { localizeLogo } from '../src/i18n/dictionaries';
import type { LogoItem } from '../src/server/types';

const encoder = new TextEncoder();

describe('ZIP 打包', () => {
  it('crc32 与标准值一致', () => {
    expect(crc32(encoder.encode('hello'))).toBe(0x3610a686);
    expect(crc32(new Uint8Array())).toBe(0);
  });

  it('生成可被 unzip 正确识别的压缩包，中文路径不乱码', async () => {
    const zip = createZip([
      { path: '支付宝/支付宝.svg', data: encoder.encode('<svg/>') },
      { path: '支付宝/PNG/支付宝-16.png', data: new Uint8Array([1, 2, 3]) },
    ]);
    const view = new DataView(zip.buffer);
    expect(view.getUint32(0, true)).toBe(0x04034b50);
    expect(view.getUint16(6, true) & 0x0800).toBe(0x0800);
    const endOffset = zip.length - 22;
    expect(view.getUint32(endOffset, true)).toBe(0x06054b50);
    expect(view.getUint16(endOffset + 10, true)).toBe(2);

    const unzip = Bun.which('unzip');
    if (!unzip) return;
    const dir = mkdtempSync(join(tmpdir(), 'logohub-zip-'));
    const file = join(dir, 'bundle.zip');
    writeFileSync(file, zip);
    const test = Bun.spawnSync([unzip, '-tq', file]);
    expect(test.exitCode).toBe(0);
    const list = Bun.spawnSync([unzip, '-Z1', file]).stdout.toString();
    expect(list).toContain('支付宝/支付宝.svg');
    expect(list).toContain('支付宝/PNG/支付宝-16.png');
  });

  it('重复路径只保留最后一份', () => {
    const zip = createZip([
      { path: 'a.txt', data: encoder.encode('1') },
      { path: 'a.txt', data: encoder.encode('2') },
    ]);
    const view = new DataView(zip.buffer);
    expect(view.getUint16(zip.length - 22 + 10, true)).toBe(1);
  });
});

describe('ICO 编码', () => {
  it('写入多尺寸目录，256px 记为 0', () => {
    const ico = encodeIco([
      { size: 16, png: new Uint8Array(10) },
      { size: 256, png: new Uint8Array(20) },
    ]);
    const view = new DataView(ico.buffer);
    expect(view.getUint16(2, true)).toBe(1);
    expect(view.getUint16(4, true)).toBe(2);
    expect(ico[6]).toBe(16);
    expect(ico[22]).toBe(0);
    expect(view.getUint32(6 + 12, true)).toBe(6 + 32);
    expect(ico.length).toBe(6 + 32 + 30);
  });
});

describe('导出文件名', () => {
  it('去除非法字符并保留中文', () => {
    expect(sanitizeFileName('支付宝')).toBe('支付宝');
    expect(sanitizeFileName('a/b:c*?')).toBe('a b c');
    expect(sanitizeFileName('  ..  ')).toBe('logo');
    expect(sanitizeFileName('CON', 'fallback')).toBe('fallback');
  });

  it('压缩包名称跟随页面语言：支付宝 / 支付寶 / Alipay', () => {
    const fixture = {
      id: 'alipay',
      slug: 'alipay',
      name: '支付宝',
      enName: 'Alipay',
      category: 'pay',
      categoryName: '金融支付',
      brandColor: '#1677FF',
      palette: ['#1677FF'],
      description: '',
      tags: [],
      svgFile: 'alipay.svg',
      svgContent: '<svg/>',
    } as unknown as LogoItem;
    expect(sanitizeFileName(localizeLogo(fixture, 'zh-CN').displayName)).toBe('支付宝');
    expect(sanitizeFileName(localizeLogo(fixture, 'zh-TW').displayName)).toBe('支付寶');
    expect(sanitizeFileName(localizeLogo(fixture, 'en').displayName)).toBe('Alipay');
  });
});

describe('SVG 颜色工具', () => {
  it('规范化常见颜色写法', () => {
    expect(normalizeColor('#FFF')).toBe('#ffffff');
    expect(normalizeColor('#1677ffcc')).toBe('#1677ff');
    expect(normalizeColor('rgb(22, 119, 255)')).toBe('#1677ff');
    expect(normalizeColor('currentColor')).toBe('#000000');
    expect(normalizeColor('white')).toBe('#ffffff');
    expect(normalizeColor('none')).toBeNull();
    expect(normalizeColor('url(#grad)')).toBeNull();
  });

  it('只替换颜色声明，不误伤 id 选择器与 background-color', () => {
    const css = '#a1b2c3{fill:#FF0000;stroke: red !important}.x{background-color:#ff0000}';
    const out = replaceCssColors(css, (v) => (normalizeColor(v) === '#ff0000' ? '#00ff00' : v));
    expect(out).toBe('#a1b2c3{fill:#00ff00;stroke: #00ff00 !important}.x{background-color:#ff0000}');
    expect(collectCssColors('fill:#fff;stop-color:rgb(0,0,0)')).toEqual(['#ffffff', '#000000']);
  });
});

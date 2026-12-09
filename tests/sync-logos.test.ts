import { describe, expect, it } from 'bun:test';
import { diffManifests, parseManifest } from '../scripts/sync-logos';

describe('SVG 增量同步清单算法', () => {
  it('解析空清单或注释行', () => {
    const parsed = parseManifest('# comment\n\n   \n');
    expect(parsed.size).toBe(0);
  });

  it('解析包含制表符的规范清单', () => {
    const raw = 'alipay.svg\t1234\tabcdef123456\nlibrary/tech/docker.svg\t5678\t789012abcdef\n';
    const parsed = parseManifest(raw);
    expect(parsed.size).toBe(2);
    expect(parsed.get('alipay.svg')).toEqual({ size: 1234, sha1: 'abcdef123456' });
    expect(parsed.get('library/tech/docker.svg')).toEqual({ size: 5678, sha1: '789012abcdef' });
  });

  it('两份清单完全一致时返回无变更', () => {
    const manifest = 'alipay.svg\t1234\thash1\nvue.svg\t2345\thash2\n';
    const diff = diffManifests(manifest, manifest);
    expect(diff.needsSync).toBe(false);
    expect(diff.unchangedCount).toBe(2);
    expect(diff.added.length).toBe(0);
    expect(diff.modified.length).toBe(0);
    expect(diff.deleted.length).toBe(0);
  });

  it('准确识别新增、修改与删除条目', () => {
    const local = [
      'alipay.svg\t1234\thash1',           // 未变
      'docker.svg\t9999\thash_docker_v2', // 修改（hash 改变）
      'deepseek.svg\t3000\thash_new',     // 新增
    ].join('\n');

    const remote = [
      'alipay.svg\t1234\thash1',           // 未变
      'docker.svg\t8888\thash_docker_v1', // 旧版
      'old-brand.svg\t500\thash_old',     // 远端有，本地无 -> 删除
    ].join('\n');

    const diff = diffManifests(local, remote);
    expect(diff.needsSync).toBe(true);
    expect(diff.totalLocal).toBe(3);
    expect(diff.totalRemote).toBe(3);
    expect(diff.unchangedCount).toBe(1);
    expect(diff.added).toEqual(['deepseek.svg']);
    expect(diff.modified).toEqual(['docker.svg']);
    expect(diff.deleted).toEqual(['old-brand.svg']);
  });

  it('远端清单为空时视为全量新增', () => {
    const local = 'alipay.svg\t1234\thash1\nvue.svg\t2345\thash2\n';
    const diff = diffManifests(local, '');
    expect(diff.needsSync).toBe(true);
    expect(diff.totalLocal).toBe(2);
    expect(diff.totalRemote).toBe(0);
    expect(diff.added).toEqual(['alipay.svg', 'vue.svg']);
    expect(diff.modified.length).toBe(0);
    expect(diff.deleted.length).toBe(0);
  });
});

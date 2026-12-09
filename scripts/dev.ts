// 开发服务器启动器：确保数据库就绪 → 结束已有 dev 服务 → 在当前 Bun 运行时启动 Astro 开发服务。
// 关键点：
// 1. 直接用 Bun 执行 Astro 的 mjs 入口，避免 `.bin/astro` 的 node shebang 让开发服务落到 Node 运行时（bun:sqlite 会失效）。
// 2. 设置 ASTRO_DEV_BACKGROUND 关闭 Agent 自动后台检测，使服务在前台当前进程运行、Ctrl+C 可直接停止，
//    同时仍写入锁文件，方便 `astro dev stop` 与重复执行 `bun dev` 时自动替换旧实例。
// 额外参数会原样透传给 astro dev，例如 `bun dev --force`、`bun dev --open`。
import { resolve } from 'node:path';
import { ensureDatabase } from './ensure-db';

ensureDatabase();

Bun.spawnSync({
  cmd: ['bun', 'x', 'astro', 'dev', 'stop'],
  stdin: 'ignore',
  stdout: 'ignore',
  stderr: 'ignore',
});

const astroBin = resolve(import.meta.dir, '../node_modules/astro/bin/astro.mjs');
const args = [
  'bun',
  astroBin,
  'dev',
  '--port',
  '34567',
  '--host',
  '0.0.0.0',
  ...process.argv.slice(2),
];

const child = Bun.spawn({
  cmd: args,
  env: { ...process.env, ASTRO_DEV_BACKGROUND: '1' },
  stdio: ['inherit', 'inherit', 'inherit'],
});

process.exit(await child.exited);

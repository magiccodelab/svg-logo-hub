/**
 * 站点规范根 URL 与公开联系邮箱工具模块
 *
 * 域名优先由运行期环境变量决定，方便自托管与 Docker 部署时在 `.env` 中直接覆盖：
 * 1. 运行时 `process.env.SITE_URL`；
 * 2. 构建期常量 `__SITE_URL__`（由 `astro.config.mjs` 注入）；
 * 3. 默认本地地址 `http://localhost:34567`。
 */

const DEFAULT_ORIGIN = 'http://localhost:34567';
const DEFAULT_CONTACT_EMAIL = 'legal@example.com';

function normalize(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.replace(/\/$/, '') : null;
}

export function getSiteUrl(): string {
  const runtime = normalize(process.env.SITE_URL);
  if (runtime) return runtime;

  // typeof 保护：非 Vite 环境（bun test / 离线脚本）下构建期常量不存在，退化为默认值。
  const configured = normalize(typeof __SITE_URL__ === 'string' ? __SITE_URL__ : null);
  if (configured) return configured;

  return DEFAULT_ORIGIN;
}

export function getContactEmail(): string {
  const raw = process.env.CONTACT_EMAIL;
  if (typeof raw === 'string' && raw.trim()) {
    return raw.trim();
  }
  return DEFAULT_CONTACT_EMAIL;
}

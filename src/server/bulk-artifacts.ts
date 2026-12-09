// 大体积文本与开放索引文件的零堆内存磁盘流式生成器：
// 覆盖 /llms.txt、/llms-full.txt、/sitemap.xml、/sitemaps/static.xml 与 /sitemaps/{category}.xml。
// 核心策略：
// 1. 构建阶段（postbuild）可预先把所有确定性产物及 .gz 压缩副本写入 dist/client/_prebaked/；
// 2. 运行时或测试环境下若未命中预烘焙目录，则按 (seedRevision, siteUrl) 分块查询 SQLite 并直接流式写入系统临时目录文件，
//    绝不在 JS 堆内驻留多兆字节的整库大字符串，也绝不一次性反序列化 1.5 万个完整对象；
// 3. 响应统一以 Bun.file() 零拷贝文件句柄返回，自动协商 ETag / 304 与 gzip 传输编码。
import { createHash } from 'node:crypto';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, statSync, writeFileSync, writeSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { DEFAULT_LOCALE, LOCALE_DEFS, LOCALES, localePath } from '../i18n/config';
import { buildLogoUrls, svgUrl } from './assets';
import {
  getAllAnalyses,
  getCategories,
  getCategoryKeys,
  getCategoryLastMods,
  getDb,
  getSeedRevision,
  getSitemapEntries,
} from './db';
import { escapeXml, formatIsoDate, maxIsoDate, renderSitemapAlternates } from './seo';
import { getSiteUrl } from './site';

export interface DiskArtifact {
  rawPath: string;
  gzPath: string;
  etag: string;
  contentType: string;
  cacheControl: string;
  noindex: boolean;
}

const PREBAKED_ROOT = resolve(process.cwd(), 'dist/client/_prebaked');
const RUNTIME_CACHE_ROOT = join(tmpdir(), 'logohub-bulk-v1');
const artifactIndex = new Map<string, DiskArtifact>();

function signatureKey(name: string, revision: string, siteUrl: string): string {
  const hash = createHash('sha1').update(`${revision}|${siteUrl}`).digest('hex').slice(0, 14);
  return `${hash}/${name}`;
}

function writeGzipSibling(rawPath: string, gzPath: string): void {
  const rawBytes = readFileSync(rawPath);
  const gzBytes = Bun.gzipSync(new Uint8Array(rawBytes), { level: 6 });
  mkdirSync(dirname(gzPath), { recursive: true });
  writeFileSync(gzPath, gzBytes);
}

function resolveOrBuildArtifact(
  logicalName: string,
  opts: {
    contentType: string;
    cacheControl: string;
    noindex: boolean;
    etagPrefix: string;
    writeRaw: (fd: number, siteUrl: string) => void;
  },
  targetDirOverride?: string
): DiskArtifact {
  const siteUrl = getSiteUrl();
  const revision = getSeedRevision() ?? 'unseeded';
  const sig = signatureKey(logicalName, revision, siteUrl);

  if (!targetDirOverride) {
    const memHit = artifactIndex.get(sig);
    if (memHit && existsSync(memHit.rawPath)) {
      return memHit;
    }

    // 检查生产构建期预烘焙产物（meta.json 校验 revision 与 siteUrl 一致）
    const prebakedMetaPath = join(PREBAKED_ROOT, 'manifest.json');
    if (existsSync(prebakedMetaPath)) {
      try {
        const meta = JSON.parse(readFileSync(prebakedMetaPath, 'utf8')) as {
          revision: string;
          siteUrl: string;
        };
        if (meta.revision === revision && meta.siteUrl === siteUrl) {
          const preRaw = join(PREBAKED_ROOT, logicalName);
          const preGz = `${preRaw}.gz`;
          if (existsSync(preRaw)) {
            const entry: DiskArtifact = {
              rawPath: preRaw,
              gzPath: existsSync(preGz) ? preGz : '',
              etag: `"${opts.etagPrefix}-${createHash('sha1').update(sig).digest('hex').slice(0, 12)}"`,
              contentType: opts.contentType,
              cacheControl: opts.cacheControl,
              noindex: opts.noindex,
            };
            artifactIndex.set(sig, entry);
            return entry;
          }
        }
      } catch {
        // 预烘焙元数据损坏时自动回退运行时临时文件生成
      }
    }
  }

  const baseRoot = targetDirOverride ?? join(RUNTIME_CACHE_ROOT, sig.split('/')[0]);
  const rawPath = join(baseRoot, logicalName);
  const gzPath = `${rawPath}.gz`;

  if (!existsSync(rawPath) || targetDirOverride) {
    mkdirSync(dirname(rawPath), { recursive: true });
    const tmpRaw = `${rawPath}.${process.pid}.tmp`;
    const fd = openSync(tmpRaw, 'w');
    try {
      opts.writeRaw(fd, siteUrl);
    } finally {
      closeSync(fd);
    }
    const finalBytes = readFileSync(tmpRaw);
    writeFileSync(rawPath, finalBytes);
    try {
      Bun.spawnSync(['rm', '-f', tmpRaw]);
    } catch {}
    writeGzipSibling(rawPath, gzPath);
  } else if (!existsSync(gzPath)) {
    writeGzipSibling(rawPath, gzPath);
  }

  const entry: DiskArtifact = {
    rawPath,
    gzPath,
    etag: `"${opts.etagPrefix}-${createHash('sha1').update(sig).digest('hex').slice(0, 12)}"`,
    contentType: opts.contentType,
    cacheControl: opts.cacheControl,
    noindex: opts.noindex,
  };
  if (!targetDirOverride) {
    artifactIndex.set(sig, entry);
  }
  return entry;
}

export function serveArtifactResponse(artifact: DiskArtifact, request?: Request): Response {
  const ifNoneMatch = request?.headers.get('if-none-match');
  if (ifNoneMatch && ifNoneMatch === artifact.etag) {
    const headers304: Record<string, string> = {
      ETag: artifact.etag,
      'Cache-Control': artifact.cacheControl,
    };
    if (artifact.noindex) headers304['X-Robots-Tag'] = 'noindex';
    return new Response(null, { status: 304, headers: headers304 });
  }

  const acceptEncoding = request?.headers.get('accept-encoding') ?? '';
  const useGzip = Boolean(acceptEncoding.includes('gzip') && artifact.gzPath && existsSync(artifact.gzPath));
  const targetPath = useGzip ? artifact.gzPath : artifact.rawPath;
  const size = statSync(targetPath).size;

  const headers: Record<string, string> = {
    'Content-Type': artifact.contentType,
    'Content-Length': String(size),
    'Cache-Control': artifact.cacheControl,
    ETag: artifact.etag,
    Vary: 'Accept-Encoding',
  };
  if (artifact.noindex) {
    headers['X-Robots-Tag'] = 'noindex';
  }
  if (useGzip) {
    headers['Content-Encoding'] = 'gzip';
  }

  return new Response(Bun.file(targetPath), { status: 200, headers });
}

const CHUNK_SIZE = 1000;

export function buildLlmsTxtArtifact(targetDir?: string): DiskArtifact {
  return resolveOrBuildArtifact(
    'llms.txt',
    {
      contentType: 'text/plain; charset=utf-8',
      cacheControl: 'public, max-age=3600, s-maxage=86400',
      noindex: true,
      etagPrefix: 'llms',
      writeRaw(fd, siteUrl) {
        const categories = getCategories();
        const total = categories.find((c) => c.key === 'all')?.count ?? 0;

        const localeEntries = LOCALE_DEFS.map((def) => {
          const suffix = def.code === DEFAULT_LOCALE ? '（默认）' : '';
          return `- [${def.label}](${siteUrl}${localePath('/', def.code)}): 语言代码 ${def.code}${suffix}，详情页地址形如 ${siteUrl}${localePath('/logo/{slug}', def.code)}`;
        }).join('\n');

        const localeDocEntries = LOCALE_DEFS.map(
          (def) =>
            `- ${def.label}：[API](${siteUrl}${localePath('/ai/api.md', def.code)})、[MCP](${siteUrl}${localePath('/ai/mcp.md', def.code)})、[Skill](${siteUrl}${localePath('/ai/skills/SKILL.md', def.code)})`
        ).join('\n');

        const categoryLines = categories
          .filter((c) => c.key !== 'all')
          .map((c) => `- [${c.name}](${siteUrl}/category/${c.key}): 收录 ${c.count} 个品牌矢量标志`)
          .join('\n');

        const header = `# LogoHub 品牌矢量标志资源库

> LogoHub 是一个面向开发者、设计师与 AI Agent 的高清纯矢量品牌 Logo 检索平台，收录 ${total} 个主流科技企业、人工智能大模型、开发框架及开源项目的高精度 SVG 与高清 PNG 资源，并提供官方多阶色彩与行业分类。

本项目所有资源与元数据均公开可读，支持直接读取、解析与下载引用。

## 核心入口

- [网站首页（简体中文，默认）](${siteUrl}/): 完整品牌矢量标志目录、多维度筛选与全局搜索
- [版权与合规指引](${siteUrl}/copyright): 依据《中华人民共和国著作权法》第二十四条的个人学习参考声明与侵权下架申请（DMCA）
- [开源数据源与许可证声明](${siteUrl}/licenses): 全站聚合的 29 个 GitHub 上游矢量仓库名录、维护者署名与开源协议声明

## 语言版本

每个页面都提供以下语言版本，页面 head 以 hreflang 互相声明，x-default 指向简体中文：

${localeEntries}

## 智能体接入

- [MCP 服务](${siteUrl}/ai/mcp): Streamable HTTP 端点 ${siteUrl}/mcp，提供 search_logos / get_logo / get_logos 三个只读工具
- [开放 API 文档](${siteUrl}/ai/api): 只读 JSON 接口、资源 URL 规则与限流说明
- [Skill 文档](${siteUrl}/ai/skills): 可直接安装的 SKILL.md，说明检索规则、批量上限与使用范围
- Markdown 版本（可直接抓取）：

${localeDocEntries}

## 开放只读 API 端点 (免鉴权 / JSON)

为了方便 AI Agent 自动化消费，平台提供以下标准只读接口：

- [品牌列表与筛选 API](${siteUrl}/api/logos): \`GET /api/logos?category={category}&limit={limit}&offset={offset}\`，单次最多 20 条
- [单品牌详情与源码 API](${siteUrl}/api/logos/deepseek): \`GET /api/logos/:slug\`，包含内联原始 SVG 源码、多阶调色板与资源 URL
- [关键词搜索 API](${siteUrl}/api/search?q=ai): \`GET /api/search?q={query}&category={category}\`，支持中文名（简繁体）、英文名、拼音全拼与拼音首字母
- [全站统计 API](${siteUrl}/api/stats): \`GET /api/stats\`，包含收录总量与各分类条目数

检索、列表与详情接口接受 \`lang\` 参数（${LOCALES.join(' / ')}，缺省 zh-CN），MCP 工具接受同样取值的 \`locale\` 参数；
返回顶层与每条结果都带 \`locale\`，并以 \`alternates\` 给出全部语言版本详情页的完整地址。

每条 logo JSON 的 \`urls\` 字段给出详情页、原始 SVG 与 1024×1024 栅格图地址：
\`page\` 为 /logo/{slug}，\`svg\` 为 /logos/{svgFile}，\`png\`/\`jpg\`/\`webp\` 为 /logos/{slug}.{ext}。
栅格图按 slug 即时生成，等比装入 1024×1024，PNG 与 WebP 透明、JPEG 白底，响应带一年期 Cache-Control。
接口与栅格图按来源 IP 限制 20 请求/秒，超限返回 429 与 Retry-After。

## 关联免费工具与 Agent Skill 生态

获取品牌矢量标志后，如需进一步做前端 SVG 工程处理、全端图标打包、品牌二维码、截图样机美化或接入更多实战 Skill，可使用关联平台资速达（https://www.zisuda.com/）提供的纯本地免费工具与技能库：

- [资速达免费在线工具箱](https://www.zisuda.com/tools): 23 款纯浏览器本地运行工具，涵盖 SVG 代码压缩与 React/Vue 组件编译、全端 Favicon/PWA/App 图标套件、带品牌 Logo 的艺术二维码、截图样机与品牌角标美化、多平台封面安全区预览与 AI Markdown 转 Word
- [资速达 Agent Skill 实战技能库](https://www.zisuda.com/skills): 17 个兼容 Claude Code / Gemini / Codex / Devin 的中文实战 Skill，覆盖 Skill 安全审计、代码评审、提示词优化、SEO 写作与内容运营

## 分类目录

${categoryLines}

## 品牌标志清单 (共 ${total} 项)

`;
        writeSync(fd, header);

        const stmt = getDb().prepare<
          { slug: string; svg_file: string; name: string; en_name: string; category_name: string; brand_color: string },
          [number, number]
        >(
          `SELECT slug, svg_file, name, en_name, category_name, brand_color
           FROM logos
           ORDER BY sort_order ASC, id ASC
           LIMIT ?1 OFFSET ?2`
        );

        let first = true;
        for (let offset = 0; ; offset += CHUNK_SIZE) {
          const rows = stmt.all(CHUNK_SIZE, offset);
          if (rows.length === 0) break;
          const lines = rows.map(
            (r) =>
              `- [${r.name} (${r.en_name}) 矢量标志](${siteUrl}${buildLogoUrls({ slug: r.slug, svgFile: r.svg_file }).page}): ${r.category_name}，官方品牌主色 ${r.brand_color.toUpperCase()}，提供矢量 SVG 与 1024px PNG`
          );
          writeSync(fd, (first ? '' : '\n') + lines.join('\n'));
          first = false;
          if (rows.length < CHUNK_SIZE) break;
        }

        const footer = `

## Optional

- [完整大模型知识库 (llms-full.txt)](${siteUrl}/llms-full.txt): 包含全站 ${total} 个品牌的完整技术参数、多阶调色板与行业分类
- [网站地图 (sitemap.xml)](${siteUrl}/sitemap.xml): 搜索引擎标准 XML Sitemap 索引，按分类拆分并集成 Google 图像扩展
- [爬虫访问协议 (robots.txt)](${siteUrl}/robots.txt): 搜索引擎与 AI 爬虫抓取许可规则，全站公开开放
`;
        writeSync(fd, footer);
      },
    },
    targetDir
  );
}

export function buildLlmsFullTxtArtifact(targetDir?: string): DiskArtifact {
  return resolveOrBuildArtifact(
    'llms-full.txt',
    {
      contentType: 'text/plain; charset=utf-8',
      cacheControl: 'public, max-age=3600, s-maxage=86400',
      noindex: true,
      etagPrefix: 'llms-full',
      writeRaw(fd, siteUrl) {
        const categories = getCategories();
        const total = categories.find((c) => c.key === 'all')?.count ?? 0;
        const analyses = getAllAnalyses();

        const header = `# LogoHub 完整品牌矢量资源知识库 (llms-full.txt)

> LogoHub 全量结构化知识库，收录全部 ${total} 个品牌的高精度矢量资源、官方色彩提取数据与行业分类。

本文件专为大语言模型（LLM）与自动化 Agent 设计，提供单文件全站上下文，支持检索增强生成（RAG）与代码辅助。全站数据对 AI 引擎完全开放。

## 智能体接入

- MCP 端点: ${siteUrl}/mcp（Streamable HTTP，只读工具 search_logos / get_logo / get_logos）
- 开放 API 文档: ${siteUrl}/ai/api
- Skill 文档: ${siteUrl}/ai/skills
- 检索权重: slug/id 全等 > 中英名全等 > 拼音全等 > 前缀 > 标签 > 包含；支持拼音全拼与首字母
- 限流: /api/*、/mcp 与栅格图按来源 IP 20 请求/秒

`;
        writeSync(fd, header);

        const stmt = getDb().prepare<
          {
            slug: string;
            name: string;
            en_name: string;
            svg_file: string;
            dark_svg_file: string | null;
            wordmark_file: string | null;
            category: string;
            category_name: string;
            brand_color: string;
            palette: string;
            tags: string;
            source_url: string | null;
          },
          [number, number]
        >(
          `SELECT slug, name, en_name, svg_file, dark_svg_file, wordmark_file, category, category_name,
                  brand_color, palette, tags, source_url
           FROM logos
           ORDER BY sort_order ASC, id ASC
           LIMIT ?1 OFFSET ?2`
        );

        let first = true;
        for (let offset = 0; ; offset += CHUNK_SIZE) {
          const rows = stmt.all(CHUNK_SIZE, offset);
          if (rows.length === 0) break;
          const blocks = rows.map((r) => {
            const urls = buildLogoUrls({ slug: r.slug, svgFile: r.svg_file });
            let paletteList: string[] = [];
            let tagsList: string[] = [];
            try {
              paletteList = JSON.parse(r.palette) as string[];
            } catch {}
            try {
              tagsList = JSON.parse(r.tags) as string[];
            } catch {}

            const tagsStr = tagsList.length > 0 ? tagsList.join(', ') : '';
            const sourceStr = r.source_url ? `\n- 官方来源链接: ${r.source_url}` : '';
            const tagsLine = tagsStr ? `\n- 关联搜索标签: ${tagsStr}` : '';
            const darkSvgStr = r.dark_svg_file ? `\n- 暗色版本文件: ${siteUrl}${svgUrl(r.dark_svg_file)}` : '';
            const wordmarkStr = r.wordmark_file ? `\n- 带字标版本文件: ${siteUrl}${svgUrl(r.wordmark_file)}` : '';
            const baseSlug = r.slug.replace(/_on_dark$/, '').replace(/-on-dark$/, '');
            const analysis = analyses.get(r.slug) ?? (baseSlug !== r.slug ? analyses.get(baseSlug) : undefined);
            const analysisBlock = analysis
              ? `\n#### 设计解读\n\n${analysis.replace(/^### /gm, '#### ')}\n`
              : '';

            return `### ${r.name} (${r.en_name})

- 页面详情地址: ${siteUrl}${urls.page}
- 矢量文件下载: ${siteUrl}${urls.svg}${darkSvgStr}${wordmarkStr}
- 栅格直链: ${siteUrl}${urls.png} (1024×1024 透明) / ${siteUrl}${urls.jpg} (白底) / ${siteUrl}${urls.webp} (透明)
- 行业分类: ${r.category_name} (${r.category})
- 官方品牌主色: ${r.brand_color.toUpperCase()}
- 提取调色板: ${paletteList.map((c) => String(c).toUpperCase()).join(', ')}${sourceStr}${tagsLine}
- 授权与合规声明: 依据《中华人民共和国著作权法》第二十四条关于合理使用之规定，仅供个人学习、技术交流与研究参考，严禁商业牟利与侵权使用
${analysisBlock}`;
          });

          writeSync(fd, (first ? '' : '\n') + blocks.join('\n'));
          first = false;
          if (rows.length < CHUNK_SIZE) break;
        }
        writeSync(fd, '\n');
      },
    },
    targetDir
  );
}

export function buildSitemapIndexArtifact(targetDir?: string): DiskArtifact {
  return resolveOrBuildArtifact(
    'sitemap.xml',
    {
      contentType: 'application/xml; charset=utf-8',
      cacheControl: 'public, max-age=3600, s-maxage=86400',
      noindex: false,
      etagPrefix: 'sitemap-idx',
      writeRaw(fd, siteUrl) {
        const categoryLastMods = getCategoryLastMods();
        const latestGlobalDate =
          maxIsoDate(categoryLastMods.values()) ?? new Date().toISOString().split('T')[0];
        const categoryKeys = getCategoryKeys();
        const subSitemaps = [
          { loc: `${siteUrl}/sitemaps/static.xml`, lastmod: latestGlobalDate },
          ...categoryKeys.map((key) => ({
            loc: `${siteUrl}/sitemaps/${key}.xml`,
            lastmod: categoryLastMods.get(key) || latestGlobalDate,
          })),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${subSitemaps
  .map(
    (sm) => `  <sitemap>
    <loc>${escapeXml(encodeURI(sm.loc))}</loc>
    <lastmod>${sm.lastmod}</lastmod>
  </sitemap>`
  )
  .join('\n')}
</sitemapindex>`;
        writeSync(fd, xml);
      },
    },
    targetDir
  );
}

export function buildStaticSitemapArtifact(targetDir?: string): DiskArtifact {
  return resolveOrBuildArtifact(
    'sitemaps/static.xml',
    {
      contentType: 'application/xml; charset=utf-8',
      cacheControl: 'public, max-age=3600, s-maxage=86400',
      noindex: false,
      etagPrefix: 'sitemap-static',
      writeRaw(fd, siteUrl) {
        const categoryLastMods = getCategoryLastMods();
        const latestGlobalDate =
          maxIsoDate(categoryLastMods.values()) ?? new Date().toISOString().split('T')[0];
        const categories = getCategories().filter((c) => c.key !== 'all');
        const logicalPages = [
          { barePath: '/', lastmod: latestGlobalDate },
          ...categories.map((cat) => ({
            barePath: `/category/${cat.key}`,
            lastmod: categoryLastMods.get(cat.key) || latestGlobalDate,
          })),
          { barePath: '/ai/api', lastmod: '2026-10-31' },
          { barePath: '/ai/mcp', lastmod: '2026-10-31' },
          { barePath: '/ai/skills', lastmod: '2026-10-31' },
          { barePath: '/copyright', lastmod: '2026-09-20' },
          { barePath: '/licenses', lastmod: latestGlobalDate },
        ];

        const urlNodes: string[] = [];
        for (const item of logicalPages) {
          const alternatesXml = renderSitemapAlternates(item.barePath, siteUrl);
          for (const locale of LOCALES) {
            const loc = `${siteUrl}${localePath(item.barePath, locale)}`;
            urlNodes.push(`  <url>
    <loc>${escapeXml(encodeURI(loc))}</loc>
    <lastmod>${item.lastmod}</lastmod>
${alternatesXml}
  </url>`);
          }
        }

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes.join('\n')}
</urlset>`;
        writeSync(fd, xml);
      },
    },
    targetDir
  );
}

export function buildCategorySitemapArtifact(category: string, targetDir?: string): DiskArtifact | null {
  if (!getCategoryKeys().includes(category)) {
    return null;
  }

  return resolveOrBuildArtifact(
    `sitemaps/${category}.xml`,
    {
      contentType: 'application/xml; charset=utf-8',
      cacheControl: 'public, max-age=3600, s-maxage=86400',
      noindex: false,
      etagPrefix: `sitemap-${category}`,
      writeRaw(fd, siteUrl) {
        const entries = getSitemapEntries(category);
        writeSync(
          fd,
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`
        );

        const batch: string[] = [];
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          const barePath = `/logo/${entry.slug}`;
          const svgImageLoc = escapeXml(encodeURI(`${siteUrl}/logos/${entry.svgFile}`));
          const pngImageLoc = escapeXml(encodeURI(`${siteUrl}/logos/${entry.slug}.png`));
          const lastmod = formatIsoDate(entry.updatedAt);

          for (const locale of LOCALES) {
            const pageLoc = escapeXml(encodeURI(`${siteUrl}${localePath(barePath, locale)}`));
            const imageBlock =
              locale === DEFAULT_LOCALE
                ? `\n    <image:image>\n      <image:loc>${svgImageLoc}</image:loc>\n    </image:image>\n    <image:image>\n      <image:loc>${pngImageLoc}</image:loc>\n    </image:image>`
                : '';
            batch.push(`  <url>\n    <loc>${pageLoc}</loc>\n    <lastmod>${lastmod}</lastmod>${imageBlock}\n  </url>`);
          }

          if (batch.length >= 800) {
            writeSync(fd, batch.join('\n') + '\n');
            batch.length = 0;
          }
        }
        if (batch.length > 0) {
          writeSync(fd, batch.join('\n') + '\n');
        }
        writeSync(fd, '</urlset>');
      },
    },
    targetDir
  );
}

/** 离线构建阶段一次性预烘焙所有开放索引文件与 .gz 压缩副本 */
export function prebakeAllBulkArtifacts(outDir = PREBAKED_ROOT): void {
  mkdirSync(outDir, { recursive: true });
  buildLlmsTxtArtifact(outDir);
  buildLlmsFullTxtArtifact(outDir);
  buildSitemapIndexArtifact(outDir);
  buildStaticSitemapArtifact(outDir);
  for (const cat of getCategoryKeys()) {
    buildCategorySitemapArtifact(cat, outDir);
  }
  writeFileSync(
    join(outDir, 'manifest.json'),
    JSON.stringify({
      revision: getSeedRevision() ?? 'unseeded',
      siteUrl: getSiteUrl(),
      generatedAt: new Date().toISOString(),
    })
  );
}

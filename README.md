# SVG Logo Hub — Self-Hosted Vector Brand Logo Directory

> 开箱即用的全栈开源品牌矢量 Logo 检索与多格式导出平台：内置 **18,325+** 去重矢量 SVG 标志、SQLite 持久化数据库、多语种检索、REST API、MCP 服务与标准 SEO / `llms.txt` 支持。

An open-source, self-hosted SVG brand logo search engine and asset toolkit built with **Bun**, **Astro SSR**, and **SQLite** (`bun:sqlite`). Ships out-of-the-box with **18,325+ deduplicated vector logos**, instant multi-format rasterization (`PNG` / `JPEG` / `WebP` / `ICO`), REST API, Model Context Protocol (`MCP`) server, and AI-ready documentation.

> 本项目已同步收录至 [**资速达开源源码专区**](https://www.zisuda.com/yuan-ma)，可前往获取更多免费开发者工具、Agent Skills 与全栈开源项目源码。

---

## 核心特性 / Features

- **18,325+ 去重矢量资产开箱即用**：内置经过清洗分类的 `public/logos/` 矢量文件与 `data/logos.db` 数据库快照，拉取代码即可直接运行，无需再配置外部 AI 清洗管线。
- **全栈 Bun + Astro SSR**：基于原生 `Bun.serve()` 与 `bun:sqlite`，无独立后端进程，单服务承载 SSR 页面、静态资源、API 与 MCP。
- **纯 SQLite 多维检索**：支持中文名、英文名、繁简自动归一、拼音全拼、拼音首字母、多词组合与别名加权排序。
- **在线调色与多格式导出**：内置交互式设计画布，支持缩放平移、明暗背景对比、SVG 颜色修改，以及 `SVG` / `1024px PNG` / `JPEG` / `WebP` / `ICO` / `ZIP` 打包下载。
- **四语种与 SEO 就绪**：内置简体中文（`/`）、繁體中文（`/zh-tw`）、日本語（`/ja`）、English（`/en`）镜像路由，完整输出 `sitemap.xml`、`robots.txt`、`hreflang` 与 Schema.org 结构化数据。
- **AI Agent 与开放协议**：
  - Streamable HTTP **MCP** 只读端点 `/mcp`（提供 `search_logos` / `get_logo` / `get_logos`）
  - 只读 **REST API**（`/api/logos`、`/api/search`、`/api/stats`、`/api/health`）与源码字段 `/api/logos/:slug`
  - 标准大模型索引 `/llms.txt`、`/llms-full.txt` 与 `/ai/api.md`、`/ai/mcp.md`、`/ai/skills/SKILL.md`

---

## 快速开始 / Quick Start

前置环境：安装 [Bun](https://bun.sh)（建议 `1.4+`）。

```bash
# 1. 克隆仓库
git clone https://github.com/magiccodelab/svg-logo-hub.git
cd svg-logo-hub

# 2. 复制环境变量配置（按需修改域名 SITE_URL 与联系邮箱 CONTACT_EMAIL）
cp .env.example .env

# 3. 安装依赖并启动开发服务（默认端口 34567）
bun install
bun dev
```

访问 `http://localhost:34567` 即可使用全量 18,000+ SVG 检索与下载功能。

### 生产构建与启动 / Production Build

```bash
# 构建生产产物（输出到 dist/client 与 dist/server）
bun dist

# 使用 Bun 启动生产服务
bun start
```

### Docker Compose 一键部署

仓库已内置 [Dockerfile](./Dockerfile) 与 [compose.production.yml](./compose.production.yml)：

```bash
cp .env.example .env
# 在 .env 中把 SITE_URL 改为你的线上域名，例如 https://logos.example.com
docker compose -f compose.production.yml up -d --build
```

---

## 环境变量配置 / Configuration

所有可配置项均在 [.env.example](./.env.example) 中提供说明，复制到 `.env` 即可生效：

| 变量名 | 默认值 | 说明 |
|---|---|---|
| `SITE_URL` | `http://localhost:34567` | 站点规范域名（影响 `canonical`、`sitemap.xml`、`robots.txt`、`llms*.txt`、API 返回的绝对地址与 MCP 文档） |
| `CONTACT_EMAIL` | `legal@example.com` | 版权合规页面（`/copyright`）展示的权利人受理联系邮箱 |
| `PORT` / `HOST` | `34567` / `0.0.0.0` | HTTP 服务监听端口与绑定地址 |
| `TRUST_PROXY` | `off` | 限流器客户端 IP 解析策略：`off`（直连）、`cloudflare`、`forwarded` |
| `LOGOS_DB_PATH` | `./data/logos.db` | SQLite 数据库文件路径 |

> 注意：`.env` 已在 `.gitignore` 中忽略，请勿将真实密钥或私密配置提交至公开仓库。

---

## 开放接口与 AI 集成 / Open API & MCP

| 端点 | 用途 | 说明 |
|---|---|---|
| `GET /api/logos` | 列表与分类筛选 | 支持 `q`、`category`、`lang`、`limit`（上限 20）、`offset`、`include=svg` |
| `GET /api/logos/:slug` | 单个品牌详情 | 返回元数据、官方色板、多尺寸 URL 与 SVG 源码 |
| `GET /api/search?q=` | 关键词检索 | 支持中文、英文、繁简、拼音全拼与首字母 |
| `GET /api/stats` | 收录统计 | 返回总收录量与 14 个分类明细计数 |
| `GET /api/health` | 健康检查 | 返回数据库就绪状态 |
| `POST /mcp` | MCP 服务 | Streamable HTTP 只读工具：`search_logos`、`get_logo`、`get_logos` |
| `GET /logos/{slug}.{png,jpg,jpeg,webp}` | 即时栅格化 | 服务端按需渲染 1024×1024 高清位图 |
| `GET /llms.txt` / `/llms-full.txt` | LLM 索引 | 遵循 `llmstxt.org` 规范的大模型上下文入口 |

所有接口与栅格图路由内置基于来源 IP 的令牌桶限流（默认 20 req/s）。完整示例可启动服务后访问 `/ai/api`、`/ai/mcp` 与 `/ai/skills`。

---

## 常用脚本 / Scripts

```bash
bun dev             # 启动本地 SSR 开发服务器
bun dist            # 构建生产产物
bun start           # 运行生产服务器
bun check           # Astro / TypeScript 类型检查
bun test            # 运行单元测试与集成测试
bun seed            # 根据 src/data/library.generated.json 幂等刷新 SQLite
bun reset           # 清空并重建 SQLite 数据库
bun import:library  # 从本地或上游开源仓库重新导入并去重 SVG
bun icons:map       # 重新扫描并生成预编译 SVG 图标精灵表
```

---

## 许可证与版权说明 / License & Attribution

- **代码许可证**：本项目源码采用 [MIT License](./LICENSE) 开源。
- **第三方矢量素材**：`public/logos/` 中聚合自上游开源项目的矢量标志继续遵循各自原仓库的开源协议（完整来源清单与协议明细见页面 `/licenses` 与 [src/data/sources.ts](./src/data/sources.ts)）。
- **商标声明**：所有品牌名称与图形商标知识产权归原权利人所有，仅限学习、研发与设计参考用途。

---

## 更多配套工具与源码 / Ecosystem

- **开源源码与项目导航**：[资速达源码专区](https://www.zisuda.com/yuan-ma)
- **配套 SVG 工程工具**：[资速达免费在线工具箱](https://www.zisuda.com/tools)（SVG 压缩、App 图标套件、二维码生成）
- **AI 编程辅助技能**：[资速达 Agent Skills 库](https://www.zisuda.com/skills)

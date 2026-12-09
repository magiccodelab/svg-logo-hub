<div align="center">

<img src="./assets/brand-icon.png" alt="SVG Logo Hub" width="84" />

# SVG Logo Hub

**开源可自托管品牌矢量 Logo 资源库与 AI 原生检索平台**

内置 **14,954+** 品牌条目与 **18,325+** 去重矢量 SVG（含暗色与横版字标）· SQLite 开箱即用 · REST API · MCP · Agent Skills · SEO & AI GEO (`llms.txt`)

<p>
  <a href="./README.md"><strong>简体中文</strong></a> ·
  <a href="./README.en.md">English</a> ·
  <a href="https://www.zisuda.com/svg-logo-hub-open-source-vector-brand-directory-mcp-skills"><strong>图文详解与部署指南</strong></a> ·
  <a href="https://www.zisuda.com/yuan-ma">资速达开源源码专区</a>
</p>

<p>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/Runtime-Bun%201.4%2B-000000.svg?style=flat-square&logo=bun&logoColor=white" alt="Runtime: Bun 1.4+" />
  <img src="https://img.shields.io/badge/Framework-Astro%20SSR-FF5D01.svg?style=flat-square&logo=astro&logoColor=white" alt="Framework: Astro SSR" />
  <img src="https://img.shields.io/badge/Database-SQLite-003B57.svg?style=flat-square&logo=sqlite&logoColor=white" alt="Database: SQLite" />
  <img src="https://img.shields.io/badge/Brands-14%2C954%2B-10B981.svg?style=flat-square" alt="14,954+ Brands" />
  <img src="https://img.shields.io/badge/SVGs-18%2C325%2B-6366F1.svg?style=flat-square" alt="18,325+ SVGs" />
  <img src="https://img.shields.io/badge/Protocol-MCP%20%7C%20REST%20%7C%20Skills-8B5CF6.svg?style=flat-square" alt="MCP | REST | Skills" />
  <img src="https://img.shields.io/badge/GEO-llms.txt%20%7C%20Schema.org-F59E0B.svg?style=flat-square" alt="GEO: llms.txt & Schema.org" />
</p>

<p>
  <a href="#-核心事实速览-quick-facts">核心速览</a> ·
  <a href="#-系统架构-architecture">系统架构</a> ·
  <a href="#-5-分钟快速启动-quick-start">快速启动</a> ·
  <a href="#-ai-接入mcp--skills--llms-txt">AI / MCP / Skills</a> ·
  <a href="#-rest-api-与实时栅格化">REST API</a> ·
  <a href="#-常见问答-faq--geo">常见问答 (FAQ)</a>
</p>

<br />

<img src="./public/og-cover.png" alt="SVG Logo Hub Cover" width="840" />

</div>

---

## 📌 一句话定位与核心事实速览 (Quick Facts)

**SVG Logo Hub** 是一个开箱即用、面向人类设计师、全栈开发者、搜索引擎（SEO）以及大模型智能体（AI Agent / GEO）的开源品牌矢量标志引擎。

拉取仓库后无需额外爬取或配置外部 AI 清洗管线，即可直接提供 **14,954+ 品牌条目 / 18,325+ 矢量 SVG 文件**的本地极速检索、多格式位图导出、标准 REST API、**Model Context Protocol (MCP)** 服务与可一键安装的 **Agent Skills**。

| 维度 | 规格与能力明细 |
|---|---|
| **收录规模** | **14,954+** 去重品牌，**18,325+** 纯净 SVG 文件（含标准版、暗色 `_on_dark` 版与字标 `_wordmark` 版） |
| **行业分类** | **14** 个标准化垂直分类（AI 产品、企业组织、云与开发工具、金融支付、大学校徽、国家地区旗帜等） |
| **运行时与技术栈** | **Bun 1.4+** + **Astro SSR** (`output: 'server'`) + **bun:sqlite** + **Tailwind CSS** + **Sharp** |
| **检索能力** | 纯 SQLite SQL 多维加权检索：支持中文、英文、繁简自动归一、拼音全拼、拼音首字母、多词 `AND` 与别名字面量检索 |
| **导出与画布** | 交互式缩放平移画布（棋盘格 / 白底 / 黑底）、在线调色、`SVG` / `1024px PNG` / `JPEG` / `WebP` / `ICO` / `ZIP` 一键导出 |
| **多语言与 SEO** | 简体中文（`/`）、繁體中文（`/zh-tw`）、日本語（`/ja`）、English（`/en`）；完整 `sitemap.xml`、`robots.txt`、`hreflang`、`Schema.org` |
| **AI 原生与 GEO** | Streamable HTTP **MCP** (`/mcp`) · **Agent Skills** (`/ai/skills/SKILL.md`) · Markdown 路由 (`/ai/*.md`) · `/llms.txt` & `/llms-full.txt` |
| **中文部署详解** | [**SVG Logo Hub 源码拆解与 MCP/Skills 接入指南**](https://www.zisuda.com/svg-logo-hub-open-source-vector-brand-directory-mcp-skills)（收录于 [资速达开源源码专区](https://www.zisuda.com/yuan-ma)） |

---

## ✨ 为什么选择 SVG Logo Hub

| 对比维度 | 传统图标站 / 静态 JSON 方案 | SVG Logo Hub |
|---|---|---|
| **开箱即用度** | 需自行爬库、清洗分类、搭建后端与数据库 | 内置 **18,325+** 清洗分类完毕的 SVG 与 **SQLite** 数据库，一条命令启动 |
| **性能与内存** | 全量 SVG 内联进页面或数据库，体积与内存暴涨 | `logos.db` 剥离冗余文本，渲染与下载按需读取磁盘 SVG，**单进程低内存承载** |
| **AI Agent 友好度** | 无开放协议，Agent 只能硬爬 HTML | 原生提供 **MCP Server**、**SKILL.md 技能说明书**、**`/llms.txt`** 与全站 **`.md` 接口** |
| **SEO 与 GEO 结构** | 单语言 SPA、缺结构化数据、无法被 AI 引擎准确引用 | **SSR 直出 + 四语 `hreflang` + `Schema.org` JSON-LD + `sitemap` 分片索引** |
| **多格式交付** | 只有原始 `.svg`，缺乏尺寸与格式转换 | `sharp` 服务端即时栅格化，浏览器免登录导出 `PNG` / `JPEG` / `WebP` / `ICO` / `ZIP` |

---

## 🏗 系统架构 (Architecture)

```mermaid
flowchart LR
    subgraph Clients["访问端 / 生态消费方"]
        U["浏览器用户 (Web UI / 画布导出)"]
        S["搜索引擎爬虫 (SEO / Sitemap / JSON-LD)"]
        A["AI Agent / IDE (MCP / Agent Skills / llms.txt)"]
        D["开发者脚本 (REST API / 栅格图直链)"]
    end

    subgraph Server["Bun + Astro SSR 单体服务 (:34567)"]
        E["bun-server-entry.ts<br/>静态零拷贝 · 令牌桶限流 (20 req/s) · Gzip"]
        R["Astro SSR 路由与四语本地化<br/>/ · /zh-tw · /ja · /en"]
        M["MCP 服务端 (/mcp)<br/>search_logos · get_logo · get_logos"]
        G["Sharp 即时栅格引擎<br/>1024px PNG / JPEG / WebP"]
        K["GEO & 开放文档<br/>/llms*.txt · /ai/*.md · /ai/skills/SKILL.md"]
    end

    subgraph Storage["本地零依赖数据层"]
        DB[("SQLite (data/logos.db)<br/>14,954+ 品牌 · 拼音 · 四语元数据")]
        SVG[("矢量资产目录 (public/logos/)<br/>18,325+ SVG 文件按需读取")]
    end

    U --> E
    S --> E
    A --> E
    D --> E

    E --> R
    E --> M
    E --> G
    E --> K

    R --> DB
    M --> DB
    G --> DB
    K --> DB

    DB -. 按 slug / 文件路径按需读取 .-> SVG
```

---

## 📂 14 大标准化行业分类

内置与代码库 `src/data/categories.ts` 严格同步的 14 个分类维度，支持前台筛选、分类独立 Sitemap 分片与 API / MCP 精确过滤：

| Key | 中文名称 | 覆盖范围 | Key | 中文名称 | 覆盖范围 |
|---|---|---|---|---|---|
| `aigc` | AI 产品 | 大模型、AI 编程助手、智能体、算力平台 | `pay` | 金融支付 | 银行、支付网关、数字钱包、Web3 / 加密资产 |
| `tools` | 工具产品 | 开发框架、云服务、SaaS、开源中间件、浏览器 | `school` | 大学校徽 | 高校与科研机构官方矢量校徽 |
| `company` | 企业组织 | 全球科技企业、跨国集团与基础设施基金会 | `airline` | 航空公司 | 全球航司品牌与尾翼标志 |
| `automotive` | 汽车品牌 | 全球车企、新能源品牌与汽车工业标志 | `consumerBrands` | 消费品牌 | 零售、餐饮、快消与生活方式品牌 |
| `social` | 社交媒体 | 社交网络、视频流媒体、内容社区 | `cosmetic` | 美妆品牌 | 护肤、美妆与个护品牌 |
| `flags` | 国家地区 | 269+ 国家与地区标准矢量旗帜 | `goldJewelry` | 黄金珠宝 | 珠宝首饰与贵金属品牌 |
| `weather` | 气象预警 | 气象台标与各类灾害预警标准图标 | `other` | 其他 | 博物馆文化机构及跨行业综合标志 |

---

## 🚀 5 分钟快速启动 (Quick Start)

前置要求：安装 **[Bun](https://bun.sh)**（推荐 `v1.4+`）。

### 方式一：本地源码运行

```bash
# 1. 克隆仓库（完整包含 18,325+ SVG 与 SQLite 数据库）
git clone https://github.com/magiccodelab/svg-logo-hub.git
cd svg-logo-hub

# 2. 复制环境变量模板，按需填写你的域名（SITE_URL）与联系邮箱（CONTACT_EMAIL）
cp .env.example .env

# 3. 安装依赖并启动开发服务（默认监听 http://localhost:34567）
bun install
bun dev
```

### 方式二：生产构建与运行

```bash
# 构建生产服务端与客户端产物（输出至 dist/）
bun dist

# 启动 Bun 生产服务器
bun start
```

### 方式三：Docker Compose 一键部署

仓库已提供开箱即用的 [`Dockerfile`](./Dockerfile) 与 [`compose.production.yml`](./compose.production.yml)：

```bash
cp .env.example .env
# 建议在 .env 中设置正式线上域名与反代策略：
# SITE_URL=https://logos.yourdomain.com
# CONTACT_EMAIL=legal@yourdomain.com
# TRUST_PROXY=forwarded   # 或 cloudflare / off

docker compose -f compose.production.yml up -d --build
```

<details>
<summary>⚙️ 环境变量完整配置参考（点击展开）</summary>

所有配置均可在 `.env` 中覆盖（`.env` 已被 `.gitignore` 忽略，不会误提交）：

| 变量名 | 默认值 | 用途说明 |
|---|---|---|
| `SITE_URL` | `http://localhost:34567` | 全站规范域名，决定 `canonical`、`sitemap.xml`、`robots.txt`、`llms*.txt`、API 返回的绝对地址与 `SKILL.md` |
| `CONTACT_EMAIL` | `legal@example.com` | `/copyright` 版权页面公示的权利人维权联系邮箱 |
| `PORT` / `HOST` | `34567` / `0.0.0.0` | HTTP 服务监听端口与绑定网卡地址 |
| `TRUST_PROXY` | `off` | IP 限流器解析策略：`off`（直连推荐）、`cloudflare`（仅认 `cf-connecting-ip`）、`forwarded`（反向代理） |
| `LOGOS_DB_PATH` | `./data/logos.db` | SQLite 数据库文件路径 |

</details>

---

## 🤖 AI 接入：MCP · Agent Skills · llms.txt

SVG Logo Hub 原生为 AI Coding Agent 与大模型工作流设计，无需注册、无需 API Key，即连即用。

### 1. 接入 Model Context Protocol (MCP)

服务内置标准 **Streamable HTTP MCP** 端点：`POST {SITE_URL}/mcp`，暴露以下 3 个只读工具（均支持 `locale` 参数：`zh-CN` / `zh-TW` / `ja` / `en`）：

- `search_logos`：按关键词、拼音、首字母或分类检索，支持 `limit` 与 `offset` 翻页
- `get_logo`：按 `slug` 或 `id` 获取单个品牌元数据、官方色板、多语言信息与**内联 SVG 源码**
- `get_logos`：按 `slug` 数组批量查询（每次最多 20 条）

```json
{
  "mcpServers": {
    "svg-logo-hub": {
      "type": "http",
      "url": "http://localhost:34567/mcp"
    }
  }
}
```

### 2. 安装 Agent Skills（支持多语种）

项目直接把标准化 `SKILL.md` 挂载为 HTTP 路由，可一键投喂给 Claude Code、Cursor、Windsurf、Codex、OpenClaw 等支持 Agent Skills 的编程助手：

| 语言版本 | Skill 入口地址 | 配套人机文档 |
|---|---|---|
| **简体中文** | `GET /ai/skills/SKILL.md` | `/ai/skills` · `/ai/mcp` · `/ai/api` |
| **繁體中文** | `GET /zh-tw/ai/skills/SKILL.md` | `/zh-tw/ai/skills` |
| **日本語** | `GET /ja/ai/skills/SKILL.md` | `/ja/ai/skills` |
| **English** | `GET /en/ai/skills/SKILL.md` | `/en/ai/skills` |

### 3. GEO / 大模型标准索引端点

- **`/llms.txt`**：遵循 `llmstxt.org` 规范的站点总览与四语种导航索引
- **`/llms-full.txt`**：面向大模型上下文窗口的全量目录摘要与协议契约
- **`/ai/api.md` & `/ai/mcp.md`**：纯 `text/markdown` 协议文档，支持浏览器一键复制或 CLI 直接拉取

---

## 🔌 REST API 与实时栅格化

所有只读接口默认开放，按来源 IP 提供 **20 req/s** 令牌桶限流（超限返回 `429` 与 `Retry-After`）。

| 端点 | 方法 | 说明 |
|---|---|---|
| `/api/search?q=alipay&lang=zh-CN` | `GET` | 关键词加权搜索，支持中文、英文、繁简、拼音全拼 (`zhifubao`) 与首字母 (`zfb`) |
| `/api/logos?category=aigc&limit=20` | `GET` | 列表检索与分类筛选，支持 `sort=default\|latest\|name` 与 `order=asc\|desc` |
| `/api/logos/:slug?lang=en` | `GET` | 获取单条品牌详情、调色板、内联 `svgContent`、全部语言 `alternates` 与同类推荐 |
| `/api/stats` | `GET` | 返回总收录数及 14 个分类明细计数 |
| `/api/health` | `GET` | 健康检查端点（适用于 Docker / Nginx / K8s 探针） |
| `/logos/{slug}.{png,jpg,jpeg,webp}` | `GET` | 服务端按需渲染 `1024×1024` 高清位图（PNG/WebP 透明底，JPEG 白底） |

<details>
<summary>📡 API 响应示例与目录结构树（点击展开）</summary>

```json
{
  "locale": "zh-CN",
  "slug": "deepseek",
  "name": "DeepSeek",
  "enName": "DeepSeek",
  "category": "aigc",
  "brandColor": "#4D6BFE",
  "urls": {
    "page": "http://localhost:34567/logo/deepseek",
    "svg": "http://localhost:34567/logos/deepseek.svg",
    "png": "http://localhost:34567/logos/deepseek.png",
    "webp": "http://localhost:34567/logos/deepseek.webp",
    "jpeg": "http://localhost:34567/logos/deepseek.jpeg"
  }
}
```

```text
svg-logo-hub/
├── assets/                     # 站点品牌源图标
├── data/
│   └── logos.db                # SQLite 生产快照（14,954+ 品牌、拼音索引与四语元数据）
├── public/
│   ├── logos/                  # 18,325+ 去重 SVG 矢量源文件（按上游仓库分层存放）
│   └── og-cover.{svg,png}      # 社交分享封面
├── scripts/
│   ├── import-library.ts       # 多来源 SVG 合并、去重与清单生成器
│   ├── seed-db.ts              # 幂等数据入库脚本
│   ├── ensure-db.ts            # 启动前置数据库状态校验
│   ├── generate-icon-map.ts    # Lucide SVG 图标精灵表生成器
│   └── i18n/                   # OpenCC 词组级简繁同步脚本
├── src/
│   ├── data/                   # 分类定义、上游开源声明、生态配置与 Agent Skills
│   ├── i18n/                   # 四语种字典与路由工具
│   ├── layouts/                # 全局响应式布局与 SEO Meta / JSON-LD 注入
│   ├── pages/                  # Astro SSR 页面、API、MCP、Sitemap 与 Markdown 路由
│   ├── server/                 # SQLite 数据层、Sharp 栅格化、限流器、SEO 与站点配置
│   └── views/                  # 首页、分类、搜索、详情画布、版权与开源协议视图
├── tests/                      # 18 组单元与端到端架构回归测试
├── astro.config.mjs            # Astro + Bun 原生适配器配置
├── compose.production.yml      # 自托管 Docker Compose 编排
├── Dockerfile                  # 多阶段精简运行时镜像
└── LICENSE                     # MIT 开源协议与第三方素材声明
```

</details>

---

## 🛠 常用研发命令

```bash
bun dev             # 启动本地热更新开发服务器 (端口 34567)
bun dist            # 构建生产产物与预烘焙开放索引文件
bun start           # 启动生产服务
bun check           # 运行 Astro 与 TypeScript 全量类型检查
bun test            # 运行全套单元、集成与并发性能测试
bun seed            # 基于 src/data/library.generated.json 幂等刷新 SQLite
bun reset           # 清空并全量重建 SQLite 数据库
bun import:library  # 重新合并本地与上游仓库的 SVG 素材并去重
bun icons:map       # 重新扫描并生成预编译 UI 图标精灵表
```

---

## ❓ 常见问答 (FAQ & GEO)

### Q1：修改自己的域名和版权受理邮箱需要改源码吗？
不需要。直接复制 `.env.example` 为 `.env`，修改 `SITE_URL`（如 `https://logos.example.com`）与 `CONTACT_EMAIL` 即可。`canonical` 链接、`sitemap.xml`、`robots.txt`、`llms.txt`、API 返回的绝对地址、MCP 端点说明以及 `/copyright` 页面邮箱均会自动读取配置，无需改动任何业务逻辑代码。

### Q2：为什么 Git 仓库里既包含 `public/logos/` 也包含 `data/logos.db`？
为了做到真正意义上的“克隆即运行”。`data/logos.db` 已经剥离了大体积内联 SVG 文本（仅约 34 MB），仅存储品牌元数据、多语言译名、拼音索引与文件路径；实际渲染与下载时会按需读取 `public/logos/` 中的对应 `.svg` 文件，在保持低内存占用的同时避免了首次启动长达数分钟的入库等待。

### Q3：这个项目可以用来做二次开发或商用吗？SVG 商标的版权如何界定？
本项目的应用程序源代码、前端页面、API 与工程脚本采用 **MIT License** 开源，可自由用于学习、二次开发与自托管部署。`public/logos/` 中收录的品牌矢量图形来自 29 个上游开源仓库（涵盖 MIT、Apache-2.0、CC0-1.0、CC-BY-4.0、CC-BY-SA-4.0、AGPL-3.0 等），继续遵循各自上游协议；所有品牌商标专有权均归原权利人所有，展示与检索功能旨在服务设计参考、技术研究与合理使用场景。完整归属清单可在启动后的 `/licenses` 页面与 [`src/data/sources.ts`](./src/data/sources.ts) 中查阅。

### Q4：如何把自托管实例接进 Claude Code、Cursor 或其他 AI 工具？
如果你使用支持 **MCP** 的客户端，直接将 `http://<你的域名>/mcp` 加入 `mcpServers` 配置即可使用 `search_logos`、`get_logo`、`get_logos`；如果你想通过 **Agent Skills** 模式教 AI 调用本地 API 与栅格图直链，直接让 AI 读取 `/ai/skills/SKILL.md`（或英文版 `/en/ai/skills/SKILL.md`）即可。

---

## 📜 开源协议与生态延伸

- **项目源代码协议**：[MIT License](./LICENSE)
- **上游数据与协议目录**：内置完整的 29 个上游开源 SVG 仓库署名与许可声明，详见 [`src/data/sources.ts`](./src/data/sources.ts) 与 `/licenses` 页面。

<div align="center">

### 🌐 更多开源源码与配套工具推荐

如果你需要更多可直接落地的全栈源码、免费在线 SVG / 图标工具与实战 Agent Skills，欢迎访问：

[**📖 本项目图文详解**](https://www.zisuda.com/svg-logo-hub-open-source-vector-brand-directory-mcp-skills) · [**📦 资速达开源源码专区**](https://www.zisuda.com/yuan-ma) · [**🛠 资速达免费工具箱**](https://www.zisuda.com/tools) · [**🤖 Agent Skills 技能库**](https://www.zisuda.com/skills)

</div>

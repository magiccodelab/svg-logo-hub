<div align="center">

<img src="./assets/brand-icon.png" alt="SVG Logo Hub" width="84" />

# SVG Logo Hub

**Open-Source, Self-Hosted Vector Brand Logo Directory & AI-Native Asset Engine**

Ships with **14,954+ Brands** & **18,325+ Deduplicated SVGs** (Light, Dark & Wordmarks) · SQLite Search · REST API · MCP Server · Agent Skills · SEO & AI GEO (`llms.txt`)

<p>
  <a href="./README.md">简体中文</a> ·
  <a href="./README.en.md"><strong>English</strong></a> ·
  <a href="https://www.zisuda.com/svg-logo-hub-open-source-vector-brand-directory-mcp-skills"><strong>Full Guide (CN)</strong></a> ·
  <a href="https://www.zisuda.com/yuan-ma">Source Code Directory</a>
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
  <a href="#-quick-facts">Quick Facts</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-ai-integration-mcp--agent-skills--llmstxt">AI / MCP / Skills</a> ·
  <a href="#-rest-api--on-demand-rasterization">REST API</a> ·
  <a href="#-faq--geo">FAQ</a>
</p>

<br />

<img src="./public/og-cover.png" alt="SVG Logo Hub Cover" width="840" />

</div>

---

## 📌 Quick Facts

**SVG Logo Hub** is an out-of-the-box, self-hosted vector logo search directory and asset delivery engine built for developers, designers, search engines (SEO), and AI coding agents (MCP, Agent Skills, and GEO).

Clone the repository and run a single server process to serve **14,954+ curated brand entries** and **18,325+ SVG vector files**—complete with live canvas editing, multi-format rasterization, JSON REST APIs, a Streamable HTTP **Model Context Protocol (MCP)** server, and multi-language **Agent Skills**.

| Dimension | Specification |
|---|---|
| **Dataset Scale** | **14,954+** deduplicated brands · **18,325+** SVG files (default, `_on_dark`, and `_wordmark` variants) |
| **Categories** | **14** vertical categories (`aigc`, `tools`, `company`, `pay`, `school`, `automotive`, `airline`, `flags`, etc.) |
| **Tech Stack** | **Bun 1.4+** · **Astro SSR** (`output: 'server'`) · **bun:sqlite** · **Tailwind CSS** · **Sharp** |
| **Search Engine** | Pure SQLite SQL weighted search supporting English, Chinese (Simplified & Traditional), Pinyin, initials, and multi-term `AND` |
| **Canvas & Export** | Interactive pan/zoom artboard (checkerboard, light & dark stage), live color editing, `SVG` / `1024px PNG` / `JPEG` / `WebP` / `ICO` / `ZIP` |
| **i18n & SEO** | 4 locales (`zh-CN` at `/`, `zh-TW` at `/zh-tw`, `ja` at `/ja`, `en` at `/en`) with `sitemap.xml`, `robots.txt`, `hreflang`, and `Schema.org` JSON-LD |
| **AI & GEO Native** | Streamable HTTP **MCP** (`/mcp`) · **Agent Skills** (`/en/ai/skills/SKILL.md`) · Markdown docs (`/en/ai/*.md`) · `/llms.txt` & `/llms-full.txt` |
| **Full Walkthrough** | [**Architecture, Screenshots & MCP/Skills Guide (CN)**](https://www.zisuda.com/svg-logo-hub-open-source-vector-brand-directory-mcp-skills) (via [Zisuda Source Code Hub](https://www.zisuda.com/yuan-ma)) |

---

## ✨ Why SVG Logo Hub

| Feature | Traditional Icon Sites / Static JSON | SVG Logo Hub |
|---|---|---|
| **Zero-Setup Dataset** | Requires scraping, cleaning, and building custom pipelines | Ships pre-indexed with **18,325+ SVGs** and a compact **SQLite** database snapshot |
| **Memory Footprint** | Inlining thousands of SVGs bloats memory and database size | `logos.db` omits raw SVG blobs and hydrates files from disk on demand |
| **Agent-Native** | Requires fragile HTML scraping by AI tools | First-class **MCP Server**, installable **SKILL.md**, **`/llms.txt`**, and **`text/markdown`** endpoints |
| **SEO & GEO Ready** | Client-side SPAs with weak crawlability | Full **SSR**, canonical & `hreflang` matrix, sharded sitemaps, and **Schema.org** structured data |
| **Instant Rasterization** | SVG-only downloads | On-the-fly **1024×1024** `PNG`, `JPEG`, and `WebP` endpoints via `sharp` |

---

## 🏗 Architecture

```mermaid
flowchart LR
    subgraph Clients["Consumers"]
        U["Web Users (Browser / Artboard / Export)"]
        S["Search Engines (SEO / Sitemap / JSON-LD)"]
        A["AI Agents & IDEs (MCP / Agent Skills / llms.txt)"]
        D["Scripts & Apps (REST API / Raster URLs)"]
    end

    subgraph Server["Bun + Astro SSR Monolith (:34567)"]
        E["bun-server-entry.ts<br/>Zero-Copy Static · Token-Bucket Rate Limit (20 req/s) · Gzip"]
        R["Astro SSR & 4-Locale Routing<br/>/ · /zh-tw · /ja · /en"]
        M["MCP Server (/mcp)<br/>search_logos · get_logo · get_logos"]
        G["Sharp Raster Engine<br/>1024px PNG / JPEG / WebP"]
        K["GEO & AI Docs<br/>/llms*.txt · /ai/*.md · /ai/skills/SKILL.md"]
    end

    subgraph Storage["Zero-Dependency Local Storage"]
        DB[("SQLite (data/logos.db)<br/>14,954+ Brands · Pinyin · 4-Locale Metadata")]
        SVG[("SVG Asset Tree (public/logos/)<br/>18,325+ Vector Files Loaded On Demand")]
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

    DB -. Hydrates SVG on demand .-> SVG
```

---

## 📂 14 Built-in Categories

Synced directly with `src/data/categories.ts` for UI filtering, sharded XML sitemaps, API queries, and MCP calls:

| Key | Category (EN) | Scope | Key | Category (EN) | Scope |
|---|---|---|---|---|---|
| `aigc` | AI Products | Foundation models, AI coding tools, agents, inference | `pay` | Finance & Payments | Banks, payment gateways, wallets, Web3 & crypto |
| `tools` | Tools & Dev | Frameworks, cloud, SaaS, databases, browsers | `school` | Universities | Official university and academic emblems |
| `company` | Companies | Global tech enterprises, organizations & foundations | `airline` | Airlines | International airlines & aviation symbols |
| `automotive` | Automotive | Automakers, EV brands & mobility logos | `consumerBrands` | Consumer Brands | Retail, food & beverage, lifestyle brands |
| `social` | Social Media | Social platforms, streaming & communities | `cosmetic` | Cosmetics | Beauty, skincare & personal care brands |
| `flags` | Countries & Regions | 269+ national and regional vector flags | `goldJewelry` | Jewelry | Luxury & jewelry brands |
| `weather` | Weather | Meteorological & hazard warning symbols | `other` | Other | Museums, cultural venues & miscellaneous emblems |

---

## 🚀 Quick Start

Prerequisite: install **[Bun](https://bun.sh)** (`v1.4+` recommended).

### Local Development

```bash
# 1. Clone the repository (includes all 18,325+ SVGs and data/logos.db)
git clone https://github.com/magiccodelab/svg-logo-hub.git
cd svg-logo-hub

# 2. Configure your public domain (SITE_URL) and contact email (CONTACT_EMAIL)
cp .env.example .env

# 3. Install dependencies and start the dev server (http://localhost:34567)
bun install
bun dev
```

### Production Build & Start

```bash
bun dist
bun start
```

### Docker Compose (Self-Hosted)

Uses the included [`Dockerfile`](./Dockerfile) and [`compose.production.yml`](./compose.production.yml):

```bash
cp .env.example .env
# Set SITE_URL=https://logos.yourdomain.com and CONTACT_EMAIL=legal@yourdomain.com in .env
docker compose -f compose.production.yml up -d --build
```

<details>
<summary>⚙️ Environment Variables Reference (click to expand)</summary>

| Variable | Default | Description |
|---|---|---|
| `SITE_URL` | `http://localhost:34567` | Canonical origin used for `<link rel="canonical">`, `sitemap.xml`, `robots.txt`, `llms*.txt`, API URLs, and `SKILL.md` |
| `CONTACT_EMAIL` | `legal@example.com` | Rights-holder contact email displayed on `/copyright` |
| `PORT` / `HOST` | `34567` / `0.0.0.0` | HTTP server listening port and bind address |
| `TRUST_PROXY` | `off` | Rate-limiter client IP strategy: `off` (direct), `cloudflare`, or `forwarded` |
| `LOGOS_DB_PATH` | `./data/logos.db` | Path to the SQLite database file |

</details>

---

## 🤖 AI Integration: MCP · Agent Skills · llms.txt

### 1. Model Context Protocol (MCP)

Connect any MCP-compatible client (Claude Desktop, Cursor, Windsurf, etc.) to `POST {SITE_URL}/mcp` (Streamable HTTP). Three read-only tools are exposed, all accepting an optional `locale` (`zh-CN`, `zh-TW`, `ja`, `en`):

- `search_logos` — weighted search by keyword, Pinyin, or category with pagination (`limit`, `offset`)
- `get_logo` — retrieve full brand metadata, palette, localized fields, URLs, and **inline SVG source**
- `get_logos` — batch lookup for up to 20 slugs at once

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

### 2. Agent Skills (`SKILL.md`)

Ready-to-use instruction packages are served directly over HTTP in four languages:

| Locale | Skill Endpoint | Human-Readable Docs |
|---|---|---|
| **English** | `GET /en/ai/skills/SKILL.md` | `/en/ai/skills` · `/en/ai/mcp` · `/en/ai/api` |
| **简体中文** | `GET /ai/skills/SKILL.md` | `/ai/skills` · `/ai/mcp` · `/ai/api` |
| **繁體中文** | `GET /zh-tw/ai/skills/SKILL.md` | `/zh-tw/ai/skills` |
| **日本語** | `GET /ja/ai/skills/SKILL.md` | `/ja/ai/skills` |

### 3. GEO / LLM Discovery Endpoints

- **`/llms.txt`** — concise site manifest and multi-language entrypoints following `llmstxt.org`
- **`/llms-full.txt`** — comprehensive catalog overview for LLM context windows
- **`/en/ai/api.md` & `/en/ai/mcp.md`** — raw `text/markdown` specifications for direct agent consumption

---

## 🔌 REST API & On-Demand Rasterization

All public read endpoints require no authentication and enforce a per-IP token-bucket rate limit (`20 req/s`).

| Endpoint | Method | Description |
|---|---|---|
| `/api/search?q=alipay&lang=en` | `GET` | Weighted search across brand names, slugs, tags, aliases, and Pinyin |
| `/api/logos?category=aigc&limit=20` | `GET` | Paginated listing with category filter and sorting (`default`, `latest`, `name`) |
| `/api/logos/:slug?lang=en` | `GET` | Single brand metadata, brand colors, inline `svgContent`, alternates, and related logos |
| `/api/stats` | `GET` | Total indexed brands and per-category counts |
| `/api/health` | `GET` | Service and SQLite readiness probe |
| `/logos/{slug}.{png,jpg,jpeg,webp}` | `GET` | On-the-fly `1024×1024` raster image generation (transparent PNG/WebP, white-bg JPEG) |

<details>
<summary>📡 Sample Response & Project Layout (click to expand)</summary>

```json
{
  "locale": "en",
  "slug": "deepseek",
  "name": "DeepSeek",
  "enName": "DeepSeek",
  "category": "aigc",
  "brandColor": "#4D6BFE",
  "urls": {
    "page": "http://localhost:34567/en/logo/deepseek",
    "svg": "http://localhost:34567/logos/deepseek.svg",
    "png": "http://localhost:34567/logos/deepseek.png",
    "webp": "http://localhost:34567/logos/deepseek.webp",
    "jpeg": "http://localhost:34567/logos/deepseek.jpeg"
  }
}
```

```text
svg-logo-hub/
├── assets/                     # Brand source icon
├── data/
│   └── logos.db                # Pre-seeded SQLite snapshot (14,954+ brands, 4-locale metadata)
├── public/
│   ├── logos/                  # 18,325+ deduplicated SVG assets
│   └── og-cover.{svg,png}      # Social sharing Open Graph cover
├── scripts/                    # Library importer, DB seeder, icon-map & i18n generators
├── src/
│   ├── data/                   # Categories, upstream license registry & Agent Skills
│   ├── i18n/                   # 4-locale dictionaries & URL routing helpers
│   ├── layouts/                # SSR layout, hreflang & Schema.org JSON-LD
│   ├── pages/                  # Astro pages, REST API, MCP, Sitemaps & Markdown endpoints
│   └── server/                 # SQLite access, Sharp rasterizer, rate limiter & SEO helpers
├── tests/                      # 18 test suites covering search, MCP, i18n, SEO & rate limiting
├── astro.config.mjs            # Astro SSR + Bun adapter configuration
├── compose.production.yml      # Self-hosted Docker Compose configuration
├── Dockerfile                  # Multi-stage Bun production image
└── LICENSE                     # MIT License + Third-Party Asset Notice
```

</details>

---

## 🛠 Scripts

```bash
bun dev             # Start local SSR dev server on port 34567
bun dist            # Build production bundle and pre-bake sitemaps / llms*.txt
bun start           # Run production server
bun check           # Run Astro & TypeScript diagnostics
bun test            # Execute full test suite
bun seed            # Idempotently sync src/data/library.generated.json into SQLite
bun reset           # Wipe and rebuild SQLite database from scratch
bun import:library  # Re-import and deduplicate SVGs from local / upstream repositories
bun icons:map       # Regenerate UI icon sprite map
```

---

## ❓ FAQ & GEO

### How do I configure a custom domain and contact email?
Copy `.env.example` to `.env` and set `SITE_URL` and `CONTACT_EMAIL`. Canonical tags, sitemaps, `robots.txt`, `llms*.txt`, API URLs, MCP endpoint references, and the `/copyright` contact email all read from environment configuration automatically.

### Why are both `public/logos/` and `data/logos.db` committed?
For instant zero-setup self-hosting. `data/logos.db` (~34 MB) omits inline SVG strings and stores only metadata, search tokens, and file pointers, while SVG contents are read on demand from `public/logos/`.

### How are licenses handled for code vs. brand logos?
Application code and tooling are licensed under the **MIT License** ([`LICENSE`](./LICENSE)). Vector assets under `public/logos/` remain governed by their respective upstream open-source repository licenses (detailed on `/licenses` and in [`src/data/sources.ts`](./src/data/sources.ts)), and all trademarks belong to their respective owners.

---

## 📜 License & Ecosystem

- **Source Code License**: [MIT License](./LICENSE)
- **Upstream Vector Attributions**: See [`src/data/sources.ts`](./src/data/sources.ts) and the `/licenses` page for all 29 upstream repositories.
- **More Open-Source Projects & SVG Tools**: [Project Walkthrough (CN)](https://www.zisuda.com/svg-logo-hub-open-source-vector-brand-directory-mcp-skills) · [Zisuda Source Code Hub](https://www.zisuda.com/yuan-ma) · [Online Tools](https://www.zisuda.com/tools) · [Agent Skills](https://www.zisuda.com/skills)

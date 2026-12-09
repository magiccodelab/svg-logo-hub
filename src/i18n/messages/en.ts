// English UI dictionary. Keys must match zh-CN exactly (enforced by `satisfies Messages`).
import type { Messages } from './zh-CN';

function formatBrandDisplay(name: string, secondary: string): string {
  const n = (name || '').trim();
  const s = (secondary || '').trim();
  if (!s || s.toLowerCase() === n.toLowerCase()) return n;
  return `${n} (${s})`;
}

export const en = {
  siteName: 'LogoHub Brand Vector Logo Library',
  siteSubtitle: 'Vector Logo Library',
  defaultTitle: 'LogoHub - Brand Vector Logo Library | Free SVG & 1024px PNG Download',
  defaultDescription:
    'LogoHub is an open vector brand logo repository covering AI models, tech enterprises, payment platforms, universities, and developer tools. Copy inline SVG code or download lossless SVG and 1024px PNG assets.',
  defaultKeywords:
    'vector logo download, SVG logo, brand logo library, AI logo, DeepSeek logo, Alipay logo, Vue logo, React logo, transparent PNG logo, brand color palette',
  orgDescription:
    'LogoHub is a high-precision brand vector logo search engine and design reference platform for developers, UI designers, and AI researchers.',
  skipToContent: 'Skip to content',
  primaryNavLabel: 'Primary',
  navAll: 'All Logos',
  navAi: 'AI Products',
  navPay: 'Finance & Pay',
  navSchool: 'Universities',
  navMcp: 'AI MCP',
  navSkills: 'AI Skills',
  searchTriggerLabel: 'Open search dialog',
  searchTriggerPlaceholder: 'Search logos...',
  themeToggleLabel: 'Toggle color theme',
  langSwitcherLabel: 'Switch language',
  footerBrandTitle: 'LogoHub Vector Repository',
  footerBrandDesc:
    'Providing lossless vector brand logos, official color palettes, and 1024px raster exports for developers, UI designers, and AI agents.',
  footerLegalTitle: 'Intellectual Property & Fair Use Basis',
  footerLegalDesc:
    "Pursuant to Article 24 of the Copyright Law of the People's Republic of China regarding fair use, all brand logos and trademarks displayed on this site belong to their respective copyright owners. Displayed strictly for personal study, academic research, technical exchange, and design reference; commercial use or infringement is strictly prohibited.",
  footerNavTitle: 'Directory',
  footerNavAll: 'All Vector Logos',
  footerNavAi: 'AI Products',
  footerNavCompany: 'Enterprises & Orgs',
  footerNavTools: 'Developer Tools',
  footerNavPay: 'Finance & Payment',
  footerNavSchool: 'University Emblems',
  footerNavCopyright: 'Copyright & DMCA Policy',
  footerNavLicenses: 'Open-Source Data & Licenses',
  footerOpenTitle: 'Open Index & AI Specs',
  footerOpenApi: 'Open HTTP API',
  footerOpenMcp: 'AI MCP Server',
  footerOpenSkills: 'AI Skills (SKILL.md)',
  footerOpenLlms: 'LLMs Index (llms.txt)',
  footerOpenLlmsFull: 'Full Knowledge Base (llms-full.txt)',
  footerOpenSitemap: 'XML Sitemap (sitemap.xml)',
  footerOpenRobots: 'Robots Policy (robots.txt)',
  footerLangTitle: 'Languages',
  footerCopyrightNotice: 'For academic & non-commercial design reference only',
  footerDisclaimer: 'Disclaimer',
  footerLicenses: 'Open Licenses',
  footerDmca: 'DMCA Takedown',
  footerSitemapShort: 'Sitemap',
  toastDefault: 'Action completed',
  breadcrumbHome: 'Home',
  backToSearch: 'Back to Directory',
  copyAction: 'Copy',
  copiedSvgToast: 'SVG vector code copied',
  copyFailedToast: 'Failed to copy',
  vectorLogoSuffix: 'Vector Logo',

  categories: {
    all: 'All Logos',
    aigc: 'AI Products',
    airline: 'Airlines',
    automotive: 'Automotive',
    company: 'Enterprises',
    consumerBrands: 'Consumer',
    cosmetic: 'Cosmetics',
    goldJewelry: 'Jewelry',
    pay: 'Finance & Pay',
    school: 'Universities',
    social: 'Social Media',
    tools: 'Dev & Tools',
    weather: 'Weather',
    flags: 'Countries & Regions',
    other: 'Others',
  },

  brand: {
    description: (p: { name: string; secondary: string; category: string }) =>
      `Official ${formatBrandDisplay(p.name, p.secondary)} vector logo in the ${p.category} category. Download lossless SVG and a 1024px transparent PNG.`,
    tagTranslations: {
      矢量Logo: 'Vector Logo',
      矢量标志: 'Vector Logo',
      SVG下载: 'SVG Download',
      高清图标: 'HD Icon',
    } as Record<string, string>,
    extraTags: ['SVG Vector', 'PNG Download'],
  },

  home: {
    title: ({ q, page }: { q: string; page: number }) => {
      const base = q ? `Search "${q}" Vector Logos` : 'Brand Vector Logo Library';
      return `LogoHub - ${page > 1 ? `${base} (Page ${page})` : base} | Free SVG & 1024px PNG Download`;
    },
    description: (p: { q: string; page: number; total: number; totalAll: number }) => {
      const base = p.q
        ? `Search results for "${p.q}" on LogoHub: ${p.total} brand vector logos with lossless SVG download and inline code copy.`
        : `Explore ${p.totalAll} official brand vector logos across AI, Finance, Universities, Weather, and Tech Enterprises. Free lossless SVG download, inline SVG code copy, and 1024px transparent PNG export.`;
      return p.page > 1 ? `${base} Page ${p.page}.` : base;
    },
    itemListName: (q: string) => (q ? `"${q}" Brand Vector Logo Search Results` : 'Brand Vector Logo Directory'),
  },

  category: {
    title: ({ q, page, name }: { q: string; page: number; name: string }) => {
      const base = q ? `Search "${q}" in ${name} Vector Logos` : `${name} Vector Logos Directory`;
      return `LogoHub - ${page > 1 ? `${base} (Page ${page})` : base} | Free SVG & 1024px PNG`;
    },
    description: (p: { q: string; page: number; name: string; total: number; count: number }) => {
      const base = p.q
        ? `Search results for "${p.q}" in the ${p.name} category on LogoHub: ${p.total} vector logos found.`
        : `Download ${p.count} official ${p.name} brand vector logos in lossless SVG and 1024×1024 transparent PNG format with official brand color palettes.`;
      return p.page > 1 ? `${base} Page ${p.page}.` : base;
    },
    keywords: (name: string) => `${name} logo, ${name} vector logo, SVG icon, brand logo download, transparent PNG`,
    collectionName: (name: string) => `${name} Vector Logos Directory`,
    itemListName: (name: string) => `${name} Vector Logos List`,
  },

  detail: {
    title: (p: {
      name: string;
      secondary: string;
      aliases?: string[];
      tags?: string[];
      categoryKey?: string;
      color?: string;
    }) =>
      `${formatBrandDisplay(p.name, p.secondary)} Logo Vector & Icon Download (SVG / Transparent PNG${p.color ? ` / ${p.color}` : ''})`,
    description: (p: {
      name: string;
      secondary: string;
      aliases?: string[];
      tags?: string[];
      category: string;
      size: string;
      viewBox: string;
      color: string;
      rgb: string;
    }) =>
      `Official ${formatBrandDisplay(p.name, p.secondary)} vector logo and icon in the ${p.category} category. Download lossless SVG (${p.size}, viewBox ${p.viewBox}), copy inline SVG source code, export 1024×1024 transparent PNG/WebP, and inspect official brand color ${p.color} (${p.rgb}).`,
    keywords: (p: {
      name: string;
      secondary: string;
      aliases?: string[];
      tags?: string[];
      category: string;
      color: string;
    }) =>
      Array.from(
        new Set([
          `${p.name} logo`,
          `${p.name} icon`,
          `${p.name} svg`,
          `${p.name} transparent png`,
          `${p.secondary} logo`,
          ...(p.aliases ?? []).slice(0, 4).map((a) => `${a} logo`),
          ...(p.tags ?? []).slice(0, 3),
          `${p.name} vector download`,
          `${p.name} brand color ${p.color}`,
          p.category,
        ])
      ).join(', '),
    ui: (m: Parameters<Messages['detail']['ui']>[0]) => ({
      breadcrumbAria: 'Breadcrumb',
      canvasTitle: 'Interactive Vector Artboard',
      bgGrid: 'Grid',
      bgLight: 'Light',
      bgDark: 'Dark',
      zoomOutLabel: 'Zoom out',
      zoomInLabel: 'Zoom in',
      fitLabel: 'Fit to canvas · F',
      actualSizeLabel: 'Back to 100% · 0',
      fullscreenLabel: 'Full screen',
      exitFullscreenLabel: 'Exit full screen',
      canvasAria: 'Logo canvas. Scroll to zoom, drag to pan, double-click to zoom in; + − 0 F and arrow keys also work.',
      resetToast: 'Artboard view reset',
      bottomHint: 'Scroll to zoom · Drag to pan · Double-click to zoom in',
      darkVariantNotice: 'Dedicated official dark-mode SVG variant available',
      variantDefault: 'Standard',
      variantDark: 'Dark Variant',
      paletteTitle: 'Brand Color Palette',
      paletteClickHint: 'Click swatch to copy HEX',
      primaryColorLabel: 'Primary Brand Color',
      accentColorPrefix: 'Secondary / Accent',
      monochromeTitle: 'Single-Color Specification',
      monochromeDesc: 'This logo uses a single official primary color; preserve its hue and contrast in layout.',
      colorCopiedPrefix: 'Brand color ',
      colorCopiedSuffix: ' copied',
      legalCardTitle: 'Legal Compliance & Fair Use Statement',
      legalCardDesc:
        "Indexed pursuant to Article 24 of the Copyright Law of the People's Republic of China strictly for personal study, design reference, and research evaluation. All trademark and copyright rights belong to the original rights holder; commercial use or infringement is strictly prohibited.",
      downloadSvgBtn: 'Download SVG Vector File',
      downloadWordmarkBtn: 'Download Wordmark SVG Variant',
      specFormatLabel: 'Vector Format',
      specResLabel: 'Raster Export',
      specViewBoxLabel: 'SVG viewBox',
      specSizeLabel: 'File Size / Nodes',
      specNodesUnit: 'paths',
      specSourceLabel: 'Official Site',
      codeCardTitle: 'Inline SVG Code Snippet',
      copyCodeBtn: 'Copy Code',
      codeOmittedNotice: '...[data omitted, click Copy or Download for full SVG]...',
      guidelinesTitle: 'Engineering & Layout Guidelines',
      guideline1: `Maintain the native ${m.aspectRatioLabel} aspect ratio (viewBox "${m.viewBox}") without non-uniform stretching.`,
      guideline2: 'Preserve at least 20% clear space around the emblem bounding box.',
      guideline3: m.hasGradient
        ? 'Contains vector gradients; avoid overriding paths with flat CSS fill: currentColor.'
        : 'Solid vector paths; supports direct inline <svg> embedding or <img> rendering.',
      specSectionTitle: 'Brand Visual Specifications & SVG Parameters',
      specSectionSub: 'Database-extracted geometry, color models & WCAG contrast metrics',
      specEntityLabel: 'Brand Entity / Display Name',
      specCategoryLabel: 'Industry Category',
      specColorModelLabel: 'Primary Color (HEX / RGB / HSL)',
      specContrastLabel: 'WCAG Surface Contrast',
      specContrastVal: `Light ${m.contrastOnWhite}:1 · Dark ${m.contrastOnDark}:1`,
      tagsTitle: 'Tags',
      relatedTitle: 'Related Brand Logos',
      relatedMore: 'View All in Category',
      downloadTitle: 'Download',
      dockDownload: 'Download',
      studioTitle: 'Edit & Export',
      studioDesc: 'Recolor, add a background or padding, then export. Everything runs locally in your browser.',
      studioReset: 'Reset',
      studioEdited: 'Edited',
      studioColors: 'Colors',
      studioMono: 'Single color',
      studioBackground: 'Background',
      bgTransparent: 'Transparent',
      bgWhite: 'White',
      bgBlack: 'Black',
      bgCustom: 'Custom',
      studioPadding: 'Padding',
      studioRadius: 'Corner radius',
      studioFormat: 'Format',
      studioSize: 'Size',
      studioDownload: 'Download',
      studioZip: 'Download all as ZIP',
      studioZipHint: 'SVG, PNG 16–2048px, JPG, WebP, ICO and a favicon set',
      canvasBgLabel: 'Canvas background',
      variantLabel: 'Variant',
      labels: {
        colorAria: 'Replace color',
        noColors: 'No editable colors found',
        edited: 'Edited',
        resetDone: 'Original style restored',
        downloading: 'Preparing…',
        packing: 'Packing',
        packed: 'ZIP download started',
        failed: 'Export failed, please try again',
        unsupported: 'This browser cannot export that format',
        darkSuffix: 'dark',
        wordmarkSuffix: 'wordmark',
      },
    }),
  },

  copyright: {
    metaTitle: 'Copyright Policy & Legal Notice - LogoHub Vector Repository',
    metaDesc:
      "LogoHub Intellectual Property & Compliance Statement. Governed by Article 24 of the Copyright Law of the People's Republic of China, clarifying trademark ownership and providing a 24-hour takedown channel.",
    breadcrumbCurrent: 'Copyright & Legal Notice',
    badge: 'Intellectual Property & Compliance',
    h1: 'Copyright Statement & Legal Compliance Guidelines',
    lead: 'LogoHub respects and protects intellectual property rights. This platform is an open, non-commercial index for technical research, developer integration, and design reference.',
    lawTitle: 'Governing PRC Law & Statutory Fair Use Basis',
    lawSub: "Article 24 of the Copyright Law of the People's Republic of China",
    lawIntro:
      "Pursuant to Article 24, Paragraph 1 of the Copyright Law of the People's Republic of China (2020 Amendment), a published work may be used without permission from, or payment of remuneration to, the copyright owner in the following circumstances, provided that the name of the author and the title of the work are mentioned, the normal use of the work is not affected, and the legitimate rights and interests of the copyright owner are not unreasonably prejudiced:",
    clause1: '(1) Use of a published work of another for personal study, research, or appreciation',
    clause2: "(2) Appropriate quotation from a published work of another in one's own work for the purpose of introducing or commenting on a work, or demonstrating a point",
    clause3: '(6) Translation, adaptation, compilation, or reproduction in a small quantity of a published work for classroom teaching or scientific research, for use by teachers or scientific researchers, provided that it is not published or distributed',
    lawOutro:
      "All vector emblems indexed on LogoHub are provided strictly for personal study, academic research, and design specification comparison within the statutory scope of Article 24 of the Copyright Law of the People's Republic of China.",
    ownerTitle: 'Trademark & Visual Identity Ownership',
    ownerDesc:
      'All brand logos, trademarks, and visual assets displayed on LogoHub remain the exclusive property and goodwill of their respective copyright holders or organizations. LogoHub claims no ownership or endorsement over third-party trademarks.',
    nonCommTitle: 'Strictly Non-Commercial Use',
    nonCommDesc:
      'Visitors, developers, and third parties must comply with applicable trademark and copyright laws. Assets downloaded from LogoHub must not be used for unauthorized commercial packaging, deceptive advertising, or brand impersonation.',
    dmcaTitle: 'Rights Holder Inquiry & 24-Hour DMCA Takedown Channel',
    dmcaSub: 'Expedited verification and asset removal procedure',
    dmcaIntro:
      'If you are the authorized trademark or copyright owner of any emblem indexed on LogoHub and wish to update or remove it, please submit a removal request:',
    dmcaEmail: 'Contact Email: {email}',
    dmcaListIntro: 'Please include in your notice:',
    dmcaItem1: 'Proof of rights holder identity or authorized representative credentials',
    dmcaItem2: 'Exact URL(s) or slug(s) of the logo page in question',
    dmcaItem3: 'Trademark registration or copyright ownership reference',
    dmcaFooter:
      'Upon receiving a valid notice, we will remove the corresponding entry and vector assets within 24 hours.',
    licensesCardTitle: 'Upstream Open-Source Repositories & License Attributions',
    licensesCardDesc:
      'In addition to locally curated assets, LogoHub aggregates deduplicated vector logos from 29 open-source GitHub repositories with explicit license notices and maintainer attributions.',
    licensesCardBtn: 'View all 29 open-source repositories & licenses',
  },

  licenses: {
    metaTitle: 'Open-Source Data Sources & License Attributions (GitHub Repositories) - LogoHub',
    metaDesc:
      'Official attribution and license directory for the 29 upstream GitHub SVG logo repositories indexed by LogoHub, covering MIT, Apache-2.0, CC-BY-4.0, CC-BY-SA-4.0, CC0-1.0, and AGPL-3.0 licenses.',
    breadcrumbCurrent: 'Open-Source Data & Licenses',
    badge: 'Open-Source Attribution & Licenses',
    h1: 'Upstream GitHub Repositories & License Attributions',
    lead: 'The LogoHub vector database is built from locally curated emblems and 29 open-source GitHub vector repositories through strict multi-stage deduplication. In compliance with each project’s license terms, we publish full maintainer credits, repository links, license texts, and deduplicated adoption counts below.',
    statReposLabel: 'GitHub Open-Source Repos',
    statLogosLabel: 'Deduplicated Vector Logos',
    statLocalLabel: 'Locally Curated Logos',
    statLicensesLabel: 'Open License Families',
    dualLayerTitle: 'Dual-Layer Rights & Licensing Structure',
    dualLayerSub: 'Distinguishing repository compilation licenses from underlying brand trademarks',
    curationTitle: 'Repository Compilation & Metadata Licenses (MIT / Apache / CC / AGPL)',
    curationDesc:
      'Each GitHub repository listed below releases its code, directory organization, color metadata, and vector normalization work under open licenses such as MIT, Apache-2.0, CC-BY-4.0, CC-BY-SA-4.0, CC-BY-NC-4.0, CC0-1.0, or AGPL-3.0. LogoHub preserves all required copyright notices, attributions, and direct links to upstream licenses.',
    trademarkTitle: 'Underlying Trademarks & Brand Ownership (Fair Use)',
    trademarkDesc:
      'Individual brand logos and emblems remain the registered trademarks and copyright property of their respective owners. LogoHub indexes these vectors strictly for non-commercial design reference, editorial identification, and academic research.',
    repoListTitle: 'Directory of Upstream GitHub Repositories',
    repoListSub: 'Sorted by deduplicated logos adopted into LogoHub, with direct links to source repositories and license files',
    colRepo: 'GitHub Repository',
    colAuthor: 'Maintainer / Org',
    colLicense: 'License',
    colAccepted: 'Adopted Count',
    acceptedUnit: 'logos',
    viewRepoBtn: 'Repository',
    viewLicenseBtn: 'License File',
    attributionBadge: 'Attribution Required',
    publicDomainBadge: 'Public Domain / CC0',
    copyrightPageLink: 'View Copyright Policy & 24-Hour DMCA Takedown Channel',
  },

  search: {
    dialogLabel: 'Search Brand Logos',
    inputPlaceholder: 'Search brand name, Chinese name, or Pinyin (e.g. DeepSeek, Google, Alipay, zfb)...',
    closeLabel: 'Close search dialog',
    featuredTitle: 'Featured Official Brand Logos',
    featuredBadge: 'Curated',
    enterHint: 'Press Enter to open',
    noMatchTitle: 'No matching brand logos found',
    noMatchDesc: 'Try another keyword or Pinyin abbreviation',
    errorTitle: 'Search service temporarily unavailable',
    errorDesc: 'Please try again shortly or browse featured logos above',
    navHintNavigate: 'Navigate',
    navHintOpen: 'Open',
    navHintExit: 'Close',
    matchPrefix: 'Found ',
    matchSuffix: ' matching logos',
  },

  searchPage: {
    keywords: 'search, brand logo search, vector logo lookup, SVG icon search, brand mark lookup',
    breadcrumbCurrent: 'Search',
    title: (p: { q: string; page: number; categoryName: string }) => {
      const base = p.q
        ? p.categoryName
          ? `Search "${p.q}" in ${p.categoryName}`
          : `Search Results for "${p.q}"`
        : p.categoryName
          ? `${p.categoryName} Vector Logo Search`
          : 'Search Vector Logos';
      return `LogoHub - ${p.page > 1 ? `${base} (Page ${p.page})` : base} | Free SVG & 1024px PNG Download`;
    },
    description: (p: { q: string; page: number; total: number; totalAll: number }) => {
      const base = p.q
        ? `Search results for "${p.q}" on LogoHub: ${p.total} brand vector logos with lossless SVG download and inline code copy.`
        : `Find any of the ${p.totalAll} brand vector logos on LogoHub by name, pinyin, or category. Lossless SVG download, code copy, and transparent PNG export.`;
      return p.page > 1 ? `${base} Page ${p.page}.` : base;
    },
    landingTitle: 'Search Vector Logos',
    landingDesc:
      'Enter a brand name, English name, pinyin, or a common nickname to find official vector logos. Download SVG, copy source code, or export transparent PNG.',
    tipsTitle: 'Search Tips',
    tips: [
      { label: 'Pinyin and initials', example: 'zfb' },
      { label: 'English names and abbreviations', example: 'GitHub' },
      { label: 'Common aliases', example: 'Twitter' },
    ],
    categoriesTitle: 'Browse by Category',
    categoriesDesc: 'Pick a category to see every logo it contains.',
  },

  explorer: {
    sortDefault: 'Featured',
    sortLatest: 'Last updated',
    sortName: 'Name',
    orderNewest: 'Newest first',
    orderOldest: 'Oldest first',
    switchToAscending: 'Switch to ascending',
    switchToDescending: 'Switch to descending',
    ascending: 'Ascending',
    descending: 'Descending',
    sortMenu: 'Sort',
    stagePaper: 'Light backdrop',
    stageInk: 'Dark backdrop',
    stageChecker: 'Transparent grid',
    stagePicker: 'Preview backdrop',
    heroBadgeAll: (total: string) => `${total} brand vector logos`,
    heroBadgeQuery: (name: string, total: string) => `${total} matches in ${name}`,
    heroBadgeCategory: (name: string, total: string) => `${total} logos in ${name}`,
    heroTitleQuery: (q: string) => `Vector logos for "${q}"`,
    heroTitleAll: 'Brand Vector Logo Library',
    heroTitleCategory: (name: string) => `${name} Official Vector Logos`,
    heroDescQuery: (q: string, total: number) =>
      `${total} results for "${q}". Download lossless SVG files, copy inline SVG source code, or export 1024px transparent PNGs.`,
    heroDescAll:
      'AI products, finance & payment, university emblems, weather warnings and global brands. Lossless SVG with one-click source copy and 1024px PNG export.',
    heroDescCategory: (name: string, total: number) =>
      `${total} official ${name} vector logos with free SVG downloads, inline SVG code copy and 1024×1024 transparent PNG exports.`,
    searchPlaceholderAll: 'Search brand name or Pinyin, e.g. DeepSeek, Alipay, zfb',
    searchPlaceholderCategory: (name: string) => `Search within ${name}`,
    searchButton: 'Search',
    clearSearch: 'Clear search',
    categoriesLabel: 'Categories',
    popularLabel: 'Popular',
    popularQueries: ['DeepSeek', 'WeChat', 'Alipay', 'GitHub', 'Vue', 'Tsinghua'],
    resultTitleQueryAll: (q: string) => `Results for "${q}"`,
    resultTitleQueryCategory: (name: string, q: string) => `${name} · "${q}"`,
    resultTitleAll: 'All vector logos',
    resultMeta: (total: string, page: number, totalPages: number) =>
      `${total} logos${totalPages > 1 ? ` · Page ${page} / ${totalPages}` : ''}`,
    noResultsTitle: 'No matching logos',
    noResultsDesc: 'Try another keyword or Pinyin abbreviation, or browse another category.',
    resetFilter: 'Clear search',
    viewAllMatches: (count: string) => `View ${count} matches in all logos`,
    featurePaletteTitle: 'Official brand colors',
    featurePaletteDesc: 'Primary HEX / RGB / HSL brand colors and multi-stop palettes for design systems and frontend work.',
    featureStudioTitle: 'Edit and export locally',
    featureStudioDesc: 'Recolor, add a background or padding, then export SVG, PNG, JPG, WebP, ICO or a ZIP bundle in your browser.',
    featureLegalTitle: 'Fair use compliance',
    featureLegalDesc:
      "Governed by Article 24 of the Copyright Law of the People's Republic of China, limited to non-commercial study and design reference, with a fast takedown channel.",
  },

  pagination: {
    navLabel: 'Pagination',
    prev: 'Prev',
    next: 'Next',
    pageLabel: (item: number, totalPages: number) =>
      item === 1 ? 'Page 1 (First)' : item === totalPages ? `Page ${totalPages} (Last)` : `Page ${item}`,
  },

  card: {
    copySvg: 'Copy SVG code',
    downloadSvg: 'Download SVG',
  },

  dock: {
    placeholder: 'Search DeepSeek, WeChat, Vue, Alipay…',
    openLabel: 'Open search dialog',
    backToTop: 'Back to top',
    dockLabel: 'Quick actions',
    home: 'Home',
    search: 'Search',
    categories: 'Categories',
    categoryMenuTitle: 'Browse by category',
    prompts: ['Search DeepSeek', 'Search WeChat / Weixin', 'Search Vue / React', 'Search Alipay', 'Search Docker / K8s', 'Search Tsinghua University'],
  },

  aiDocPage: {
    endpointSpec: 'Endpoint Specification',
    openMarkdown: 'Open Markdown file in new tab',
    usageScope: 'Terms of Use & Fair Use',
    dmcaLink: 'DMCA Takedown Request',
  },

  aiMarkdown: {
    endpoint: 'Endpoint',
    protocol: 'Protocol',
    url: 'URL',
    item: 'Item',
    desc: 'Description',
    usage: 'Terms of Use',
  },

  copyMarkdown: {
    label: 'Copy Markdown',
    copied: 'Copied Markdown',
    copiedToast: 'Markdown copied to clipboard',
    failedToast: 'Failed to copy, please open the Markdown URL directly',
  },

  seo: {
    copyrightNotice: (name: string) => `Copyright ${name}`,
    creditText: (name: string) =>
      `Trademark of ${name}; indexed by LogoHub pursuant to Article 24 of the Copyright Law of the PRC for non-commercial design reference.`,
  },

  notFound: {
    metaTitle: 'Page Not Found (404) - LogoHub Vector Repository',
    metaDesc: 'The brand logo or page you requested does not exist. Search LogoHub or return to the home page to browse vector logos.',
    h1: 'Nothing found here',
    desc: 'This page or brand logo may have been moved, removed, or the link may be incorrect. Try searching or browse the categories below.',
    home: 'Back to Home',
    exploreAi: 'Explore AI Logos',
    popular: 'Popular Categories',
  },
} satisfies Messages;

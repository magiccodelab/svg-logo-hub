// 本文件由 scripts/i18n/generate-traditional.ts 从 src/i18n/messages/zh-CN.ts 生成，请勿手改；
// 修改简体源文件或 scripts/i18n/opencc.ts 词表后执行 bun i18n:traditional。
import type { SvgMeta } from '../../server/svg-meta';
import type { Messages } from './zh-CN';

type DetailUiContext = Pick<
  SvgMeta,
  'aspectRatioLabel' | 'viewBox' | 'hasGradient' | 'contrastOnWhite' | 'contrastOnDark' | 'formattedSize'
>;

function formatBrandDisplay(name: string, secondary: string, aliases?: string[]): string {
  const n = (name || '').trim();
  const seen = new Set<string>([n.toLowerCase()]);
  const extras: string[] = [];
  const s = (secondary || '').trim();
  if (s && !seen.has(s.toLowerCase())) {
    seen.add(s.toLowerCase());
    extras.push(s);
  }
  if (aliases && aliases.length > 0) {
    for (const raw of aliases) {
      if (extras.length >= 2) break;
      const a = (raw || '').trim();
      if (a && a.length <= 12 && !seen.has(a.toLowerCase())) {
        seen.add(a.toLowerCase());
        extras.push(a);
      }
    }
  }
  if (extras.length === 0) return n;
  return `${n}（${extras.join(' / ')}）`;
}

const GENERIC_CATEGORY_LABELS = new Set(
  [
    '全部收錄',
    'AI 產品',
    '航空公司',
    '汽車品牌',
    '企業組織',
    '消費品牌',
    '美妝品牌',
    '黃金珠寶',
    '金融支付',
    '大學校徽',
    '社群媒體',
    '工具產品',
    '氣象預警',
    '國家地區',
    '其他',
  ].map((s) => s.toLowerCase())
);

function pickCoreSeoTags(
  p: { name: string; secondary: string; aliases?: string[]; category?: string; tags?: string[] },
  maxCount = 2
): string[] {
  if (!p.tags || p.tags.length === 0) return [];
  const excluded = new Set<string>([
    ...GENERIC_CATEGORY_LABELS,
    ...[p.name, p.secondary, p.category ?? '', ...(p.aliases ?? [])]
      .map((s) => (s || '').trim().toLowerCase())
      .filter(Boolean),
  ]);
  const out: string[] = [];
  // 優先提取包含中文的具體行業/功能詞（如「遊戲公司」、「命令列終端」），避免上游泛英文詞（如「brands」、「Software」）喧賓奪主
  const candidates = [
    ...p.tags.filter((t) => /[\u4e00-\u9fff]/.test(t || '')),
    ...p.tags.filter((t) => !/[\u4e00-\u9fff]/.test(t || '')),
  ];
  for (const raw of candidates) {
    if (out.length >= maxCount) break;
    const t = (raw || '').trim();
    if (!t || t.length < 2 || t.length > 12) continue;
    const lower = t.toLowerCase();
    if (excluded.has(lower)) continue;
    excluded.add(lower);
    out.push(t);
  }
  return out;
}

interface ListingTitleInput {
  q: string;
  page: number;
}

export const zhTW = {
  siteName: 'LogoHub 品牌向量Logo資源庫',
  siteSubtitle: '向量圖資源庫',
  defaultTitle: 'LogoHub - 品牌向量Logo資源庫 | 高畫質SVG與PNG下載',
  defaultDescription:
    'LogoHub 提供收錄主流網際網路、人工智慧大模型、程式語言及雲原生基礎設施的高畫質向量 Logo 資源，支援 SVG 原始碼內聯複製、原版向量檔案下載與高畫質 PNG 匯出，資料公開、服務端按需渲染',
  defaultKeywords:
    'Logo下載, 向量Logo, SVG圖示, 品牌Logo, 大模型Logo, DeepSeek Logo, Vue Logo, React Logo, 免費Logo資源, 向量素材, 標誌下載',
  orgDescription:
    'LogoHub 是一個面向開發者、UI 設計師與技術研究人員的高精度品牌向量 Logo 檢索與設計參考平台。',
  skipToContent: '跳到主要內容',
  primaryNavLabel: '主導航',
  navAll: '全部收錄',
  navAi: 'AI 產品',
  navPay: '金融支付',
  navSchool: '大學校徽',
  navMcp: 'AI MCP',
  navSkills: 'AI Skills',
  searchTriggerLabel: '開啟搜尋對話方塊',
  searchTriggerPlaceholder: '搜尋標誌...',
  themeToggleLabel: '切換明暗主題',
  langSwitcherLabel: '切換語言',
  footerBrandTitle: 'LogoHub 向量圖示庫',
  footerBrandDesc:
    '為開發者、UI 設計師與技術研究人員提供高品質純向量品牌徽標下載。資料完全公開，伺服器端即時渲染，即取即用。',
  footerLegalTitle: '智慧財產權與合理使用依據',
  footerLegalDesc:
    '依據《中華人民共和國著作權法》第二十四條關於合理使用的相關規定，本站所有展示之品牌標誌、商標圖形專有權均歸原版權方所有。展示僅用於個人學習、學術研究、技術交流與審美參考，嚴禁用於任何商業目的或侵權行為。',
  footerNavTitle: '資源導航',
  footerNavAll: '全部向量標誌',
  footerNavAi: 'AI 智慧產品',
  footerNavCompany: '企業組織',
  footerNavTools: '工具產品',
  footerNavPay: '金融支付',
  footerNavSchool: '大學校徽',
  footerNavCopyright: '版權政策與下架申訴',
  footerNavLicenses: '開源資料來源與許可證',
  footerOpenTitle: '開放索引與規範',
  footerOpenApi: '開放 API',
  footerOpenMcp: 'AI MCP',
  footerOpenSkills: 'AI Skills',
  footerOpenLlms: 'LLMs 標準索引 (llms.txt)',
  footerOpenLlmsFull: '完整大模型知識庫 (llms-full.txt)',
  footerOpenSitemap: '網站地圖 (sitemap.xml)',
  footerOpenRobots: '爬蟲協議 (robots.txt)',
  footerLangTitle: '多語言版本',
  footerCopyrightNotice: '僅供學術交流與個人研究，非商用公共索引庫',
  footerDisclaimer: '免責宣告',
  footerLicenses: '開源許可證',
  footerDmca: '侵權快速下線',
  footerSitemapShort: '網站地圖',
  toastDefault: '操作已完成',
  breadcrumbHome: '首頁',
  backToSearch: '返回檢索',
  copyAction: '複製',
  copiedSvgToast: 'SVG 向量程式碼已複製',
  copyFailedToast: '複製遇到問題',
  /** 品牌名字尾，用於圖片 alt、結構化資料條目名與麵包屑 */
  vectorLogoSuffix: '向量標誌',

  categories: {
    all: '全部收錄',
    aigc: 'AI 產品',
    airline: '航空公司',
    automotive: '汽車品牌',
    company: '企業組織',
    consumerBrands: '消費品牌',
    cosmetic: '美妝品牌',
    goldJewelry: '黃金珠寶',
    pay: '金融支付',
    school: '大學校徽',
    social: '社群媒體',
    tools: '工具產品',
    weather: '氣象預警',
    flags: '國家地區',
    other: '其他',
  },

  /** 品牌本地化規則：入庫生成與執行時兜底共用 */
  brand: {
    description: (p: { name: string; secondary: string; category: string }) =>
      `${formatBrandDisplay(p.name, p.secondary)} 官方向量標誌，歸屬${p.category}分類，提供無損 SVG 與 1024px 高畫質透明去背景 PNG 下載。`,
    /** 原始中文標籤的譯名；未登記的中文標籤在非中文語言下不展示 */
    tagTranslations: {} as Record<string, string>,
    /** 非中文語言追加的通用標籤 */
    extraTags: [] as string[],
  },

  home: {
    title: ({ q, page }: ListingTitleInput) => {
      const base = q ? `搜尋「${q}」的向量標誌` : '品牌向量標誌資源庫';
      return `LogoHub - ${page > 1 ? `${base} (第 ${page} 頁)` : base} | 高畫質SVG與PNG下載`;
    },
    description: (p: ListingTitleInput & { total: number; totalAll: number }) => {
      const base = p.q
        ? `在 LogoHub 中檢索「${p.q}」相關的向量標誌，返回 ${p.total} 個結果，支援 SVG 向量原件下載與原始碼複製。`
        : `收錄 ${p.totalAll} 個全品類品牌官方向量標誌，覆蓋 AI、支付、高校、氣象等，支援 SVG 下載、原始碼複製與高畫質透明 PNG 匯出。`;
      return p.page > 1 ? `${base} 當前為第 ${p.page} 頁。` : base;
    },
    itemListName: (q: string) => (q ? `「${q}」 相關品牌向量標誌檢索列表` : '品牌向量標誌收錄列表'),
  },

  category: {
    title: ({ q, page, name }: ListingTitleInput & { name: string }) => {
      const base = q ? `搜尋「${q}」的${name}向量標誌` : `${name}向量標誌大全`;
      return `LogoHub - ${page > 1 ? `${base} (第 ${page} 頁)` : base} | 高畫質SVG與PNG下載`;
    },
    description: (p: ListingTitleInput & { name: string; total: number; count: number }) => {
      const base = p.q
        ? `在 LogoHub 的 ${p.name} 分類中檢索「${p.q}」相關的向量標誌，返回 ${p.total} 個結果，支援 SVG 向量原件下載與原始碼複製。`
        : `收錄 ${p.count} 個精選${p.name}品牌官方向量標誌，支援免費 SVG 原件下載、程式碼剪貼與高畫質透明 PNG 匯出，純向量無損縮放。`;
      return p.page > 1 ? `${base} 當前為第 ${p.page} 頁。` : base;
    },
    keywords: (name: string) => `${name}Logo, ${name}向量標誌, SVG圖示, 品牌Logo下載, 向量素材`,
    collectionName: (name: string) => `${name}向量標誌大全`,
    itemListName: (name: string) => `${name}向量標誌列表`,
  },

  detail: {
    title: (p: {
      name: string;
      secondary: string;
      aliases?: string[];
      tags?: string[];
      categoryKey?: string;
      color?: string;
    }) => {
      const brandDisplay = formatBrandDisplay(p.name, p.secondary, p.aliases);
      const isSchool = p.categoryKey === 'school' || /大學|學院|學校/.test(brandDisplay);
      if (isSchool) {
        return `${brandDisplay} Logo 校徽向量圖下載 (SVG / 透明去背景PNG${p.color ? ` / ${p.color}` : ''})`;
      }
      const hasZhInBrand = /[\u4e00-\u9fff]/.test(brandDisplay);
      const zhTag = !hasZhInBrand
        ? pickCoreSeoTags(p, 2).find((t) => /[\u4e00-\u9fff]/.test(t) && t.length <= 6)
        : undefined;
      const suffix = zhTag ? `${zhTag}向量圖與高畫質圖示下載` : '向量圖與高畫質圖示下載';
      return `${brandDisplay} Logo ${suffix} (SVG / 透明去背景PNG${p.color ? ` / ${p.color}` : ''})`;
    },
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
    }) => {
      const brandDisplay = formatBrandDisplay(p.name, p.secondary, p.aliases);
      const coreTags = pickCoreSeoTags(p, 2);
      const categoryLabel =
        coreTags.length > 0 ? `${p.category} · ${coreTags.join(' / ')}` : `${p.category}分類`;
      return `${brandDisplay} 官方向量 Logo 標誌與高畫質圖示（${categoryLabel}），提供無損 SVG 向量原始檔免費下載（${p.size}，viewBox ${p.viewBox}）、SVG 原始碼一鍵複製、1024px 高畫質透明去背景 PNG/WebP 匯出與官方品牌色值（${p.color} / ${p.rgb}）參考`;
    },
    keywords: (p: {
      name: string;
      secondary: string;
      aliases?: string[];
      tags?: string[];
      category: string;
      color: string;
    }) => {
      const coreTags = pickCoreSeoTags(p, 3);
      const isSchool = /大學|學院|學校|校徽/.test(`${p.name} ${p.category}`);
      return Array.from(
        new Set([
          `${p.name} logo`,
          `${p.name} 圖示`,
          `${p.name} 向量圖`,
          `${p.name} logo下載`,
          `${p.name} logo去背景`,
          `${p.name} logo去背`,
          ...(isSchool ? [`${p.name} 校徽`, `${p.name} 校徽向量圖`] : []),
          `${p.secondary} svg`,
          ...(p.aliases ?? []).slice(0, 4).flatMap((a) => [`${a} logo`, `${a} 圖示`]),
          ...coreTags,
          `${p.name} 透明背景PNG`,
          `${p.name} 品牌色 ${p.color}`,
          p.category,
        ])
      ).join(', ');
    },
    ui: (m: DetailUiContext) => ({
      breadcrumbAria: '麵包屑',
      canvasTitle: '標誌視效畫布',
      bgGrid: '透明網格',
      bgLight: '淺色底',
      bgDark: '深色底',
      zoomOutLabel: '縮小畫布',
      zoomInLabel: '放大畫布',
      fitLabel: '適應畫布 · F',
      actualSizeLabel: '回到 100% · 0',
      fullscreenLabel: '全螢幕',
      exitFullscreenLabel: '退出全螢幕',
      canvasAria: '標誌畫布：滾輪縮放、拖動平移、雙擊放大，也可用 + − 0 F 與方向鍵操作',
      resetToast: '畫布已復位居中',
      bottomHint: '滾輪縮放 · 拖動平移 · 雙擊放大',
      darkVariantNotice: '該標誌提供獨立暗色模式版本',
      variantDefault: '標準版',
      variantDark: '暗色專用版',
      paletteTitle: '色彩提取',
      paletteClickHint: '點選直接複製色值',
      primaryColorLabel: '主色調 / Primary',
      accentColorPrefix: '輔助色 / Accent',
      monochromeTitle: '單色純正規範',
      monochromeDesc: '該標誌採用單一品牌官方基色，建議在排版中保持純正',
      colorCopiedPrefix: '品牌色彩 ',
      colorCopiedSuffix: ' 已複製',
      legalCardTitle: '法律合規與合理使用宣告',
      legalCardDesc:
        '本頁收錄之標誌依據《中華人民共和國著作權法》第二十四條，僅供個人學習、設計參考與研究評估之用。所有權及商標專有權歸原權利人所有，嚴禁任何未經授權的商業牟利及侵權使用。',
      downloadSvgBtn: '下載 SVG 向量檔案',
      downloadWordmarkBtn: '下載帶字標版本',
      specFormatLabel: '向量格式',
      specResLabel: '匯出解析度',
      specViewBoxLabel: '畫布視口',
      specSizeLabel: '原始碼體積',
      specNodesUnit: '個路徑節點',
      specSourceLabel: '官方來源',
      codeCardTitle: '向量程式碼片段',
      copyCodeBtn: '複製程式碼',
      codeOmittedNotice: '...[資料已省略，點選複製或下載獲取完整原始碼]...',
      guidelinesTitle: '設計應用建議',
      guideline1: `保持原生 ${m.aspectRatioLabel} 寬高比（viewBox "${m.viewBox}"）等比例縮放，切勿拉伸變形`,
      guideline2: '標誌外圍應預留不少於標誌高度 20% 的空白安全保護區',
      guideline3: m.hasGradient
        ? '內含向量漸變節點，請勿強制使用 CSS fill: currentColor 扁平覆蓋'
        : '在深色背景下建議優先選用反白、淺色襯底或官方暗色專版',
      specSectionTitle: '品牌視覺規範與工程參數檔案',
      specSectionSub: '面向設計系統與工程引用的官方色彩、視口幾何與對比度實測參數',
      specEntityLabel: '品牌實體 / 展示名稱',
      specCategoryLabel: '行業分類歸屬',
      specColorModelLabel: '官方基色 (HEX / RGB / HSL)',
      specContrastLabel: 'WCAG 亮暗底對比度與向量體積',
      specContrastVal: `白底 ${m.contrastOnWhite}:1 · 暗底 ${m.contrastOnDark}:1 · ${m.formattedSize}`,
      tagsTitle: '標籤',
      relatedTitle: '同類推薦標誌',
      relatedMore: '檢視更多同類',
      downloadTitle: '下載',
      dockDownload: '下載',
      studioTitle: '編輯與匯出',
      studioDesc: '修改顏色、新增背景或留白後匯出常用格式，全程在瀏覽器本地完成',
      studioReset: '重置',
      studioEdited: '已編輯',
      studioColors: '顏色',
      studioMono: '單色',
      studioBackground: '背景',
      bgTransparent: '透明',
      bgWhite: '白色',
      bgBlack: '黑色',
      bgCustom: '自訂',
      studioPadding: '留白',
      studioRadius: '圓角',
      studioFormat: '格式',
      studioSize: '尺寸',
      studioDownload: '下載',
      studioZip: '一鍵打包 ZIP',
      studioZipHint: '含 SVG、PNG 16–2048px、JPG、WebP、ICO 與網站圖示套裝',
      canvasBgLabel: '畫布背景',
      variantLabel: '版本',
      labels: {
        colorAria: '替換顏色',
        noColors: '未識別到可替換的顏色',
        edited: '已編輯',
        resetDone: '已恢復原始樣式',
        downloading: '正在生成…',
        packing: '正在打包',
        packed: '壓縮包已開始下載',
        failed: '匯出失敗，請重試',
        unsupported: '當前瀏覽器不支援匯出該格式',
        darkSuffix: '暗色',
        wordmarkSuffix: '字標',
      },
    }),
  },

  copyright: {
    metaTitle: '版權政策與法律宣告 - LogoHub 向量資源庫',
    metaDesc:
      'LogoHub 智慧財產權宣告與合規說明，嚴格遵守《中華人民共和國著作權法》第二十四條合理使用原則，明晰商標權利歸屬，並提供權利人侵權快速下架綠色通道',
    breadcrumbCurrent: '版權政策與法律宣告',
    badge: '智慧財產權合規宣告',
    h1: '版權宣告與法律合規指引',
    lead: 'LogoHub 尊重並致力於保護智慧財產權。本平台為開源公共學習與技術研究展示專案，不從事任何商業運營與盈利性服務。',
    lawTitle: '中國法律適用與合理使用依據',
    lawSub: '《中華人民共和國著作權法》第二十四條',
    lawIntro:
      '根據《中華人民共和國著作權法》（2020年修正版）第二十四條第一款之規定，在下列情形中，可以不經著作權人許可，不向其支付報酬，但應當指明作者姓名或者名稱、作品名稱，並且不得影響該作品的正常使用，也不得不合理地損害著作權人的合法權益：',
    clause1: '（一）為個人學習、研究或者欣賞，使用他人已經發表的作品',
    clause2: '（二）為介紹、評論某一作品或者說明某一問題，在作品中適當引用他人已經發表的作品',
    clause3: '（六）為學校課堂教學或者科學研究，翻譯、改編寫作或者少量複製已經發表的作品，供教學或者科研人員使用，但不得出版發行',
    lawOutro:
      '本站收錄展示的圖形徽標，屬於公開技術與設計交流範疇，目的在於方便設計人員比對規範、學生及開發者學術研究與個人學習，完全屬於合理使用的法定範疇。',
    ownerTitle: '商標與圖形所有權宣告',
    ownerDesc:
      '本站所收錄、展示的各品牌商標、徽標（Logo）及相關視覺資產，其全部智慧財產權、商標專有權和商譽均無條件歸原著作權人或所屬企業/組織所有。本站不因收錄而享有任何獨佔權或所有權。',
    nonCommTitle: '嚴禁用於商業牟利',
    nonCommDesc:
      '任何訪問本站的使用者、機構及第三方均應嚴格遵守相關法律法規。禁止將從本站獲取的向量素材用於任何形式的商業產品包裝、廣告行銷、冒充官方或侵害權利人合法權益的行為。',
    dmcaTitle: '權利人快速申訴與 24 小時下線通道',
    dmcaSub: '侵權核實與協同處理指引',
    dmcaIntro:
      '若您是某一商標或圖形標識的合法權利人，且認為本站收錄的內容不當或不適宜繼續展示，請透過以下方式提交權屬證明與下線請求：',
    dmcaEmail: '維權受理聯絡渠道：{email}',
    dmcaListIntro: '申訴郵件請附帶：',
    dmcaItem1: '權利人主體資格證明或授權代表身份證明',
    dmcaItem2: '涉嫌爭議的具體頁面 URL 或標識名稱',
    dmcaItem3: '權屬登記證書或商標註冊證明掃描件',
    dmcaFooter:
      '我們在接收到完整權屬憑證並核驗後的 24 小時內，將立即從程式碼庫與靜態資源中下架並刪除對應資產。',
    licensesCardTitle: '上游開源倉庫與資料許可證宣告',
    licensesCardDesc:
      '本站收錄的向量標誌除本地精選外，還聚合了 29 個 GitHub 開源向量專案的去重資料，並遵循各倉庫的開源許可條款單獨宣告署名與來源。',
    licensesCardBtn: '檢視全部 29 個開源資料來源與許可證',
  },

  licenses: {
    metaTitle: '開源資料來源與許可證宣告 (GitHub 向量倉庫名錄) - LogoHub',
    metaDesc:
      'LogoHub 上游開源向量標誌倉庫與許可證公示頁，完整列出 29 個 GitHub 資料來源、維護者署名、開源協議（MIT / Apache-2.0 / CC-BY-4.0 / CC-BY-SA-4.0 / CC0-1.0 / AGPL-3.0）及去重收錄統計。',
    breadcrumbCurrent: '開源資料來源與許可證',
    badge: '開源資料致謝與協議公示',
    h1: '上游開源向量倉庫與許可證宣告',
    lead: 'LogoHub 的標誌資料庫由本地整理資產與 29 個 GitHub 開源向量倉庫經過標準化歸一化去重構建而成。我們嚴格遵守各上游專案的開源許可協議，在此集中公示全部上游程式碼倉庫、維護者署名、許可證原文及實際收錄數量。',
    statReposLabel: 'GitHub 開源資料來源',
    statLogosLabel: '去重後向量標誌總數',
    statLocalLabel: '本地精選與原創整理',
    statLicensesLabel: '開源協議型別',
    dualLayerTitle: '雙重權利與許可說明',
    dualLayerSub: '區分「倉庫彙編開源許可」與「品牌商標原始專有權」',
    curationTitle: '開源倉庫與後設資料許可（MIT / Apache / CC / AGPL）',
    curationDesc:
      '下方列出的各 GitHub 倉庫就其專案程式碼、目錄組織、色彩後設資料及向量重繪/規範化整理成果，分別採用 MIT、Apache-2.0、CC-BY-4.0、CC-BY-SA-4.0、CC-BY-NC-4.0、CC0-1.0 或 AGPL-3.0 協議釋出。本站依據各協議要求保留完整署名、版權宣告與許可證連結。',
    trademarkTitle: '品牌商標權與著作權歸屬（合理使用）',
    trademarkDesc:
      '各倉庫所包含的具體企業、產品或機構徽標，其商標權與圖形著作權仍歸對應品牌權利人所有。本站僅在非商業學術研究、技術識別與設計參考範圍內展示；如需瞭解權利人下架申訴流程，請查閱版權政策頁面。',
    repoListTitle: 'GitHub 上游開源倉庫完整名錄',
    repoListSub: '按實際去重後採納收錄的標誌數量排序，點選可直達源倉庫與許可證檔案',
    colRepo: 'GitHub 倉庫',
    colAuthor: '維護者 / 組織',
    colLicense: '開源許可證',
    colAccepted: '去重採納數',
    acceptedUnit: '個標誌',
    viewRepoBtn: '訪問倉庫',
    viewLicenseBtn: '許可證原文',
    attributionBadge: '署名許可',
    publicDomainBadge: '公共領域 / 免署名',
    copyrightPageLink: '檢視版權政策與權利人 DMCA 下架通道',
  },

  search: {
    dialogLabel: '標誌搜尋對話方塊',
    inputPlaceholder: '搜尋品牌名稱、英文名或拼音 (例如 DeepSeek, Google, 支付寶, zfb)...',
    closeLabel: '關閉搜尋對話方塊',
    featuredTitle: '大廠官方標誌推薦',
    featuredBadge: '精選推薦',
    enterHint: '按回車直接訪問',
    noMatchTitle: '未找到匹配的品牌標誌',
    noMatchDesc: '請嘗試輸入其他關鍵詞或英文縮寫',
    errorTitle: '搜尋服務暫時不可用',
    errorDesc: '請稍後重試，或直接瀏覽上方推薦標誌',
    navHintNavigate: '切換',
    navHintOpen: '開啟',
    navHintExit: '退出',
    matchPrefix: '找到 ',
    matchSuffix: ' 個相關標誌',
  },

  /** /search 檢索頁：入口態與結果態的專用文案，結果列表與分頁複用 explorer 段 */
  searchPage: {
    keywords: '搜尋, 品牌Logo搜尋, 向量Logo檢索, SVG圖示搜尋, 品牌標誌查詢',
    breadcrumbCurrent: '搜尋',
    title: (p: { q: string; page: number; categoryName: string }) => {
      const base = p.q
        ? p.categoryName
          ? `在${p.categoryName}中搜尋「${p.q}」`
          : `搜尋「${p.q}」的向量標誌`
        : p.categoryName
          ? `${p.categoryName}向量標誌檢索`
          : '搜尋向量標誌';
      return `LogoHub - ${p.page > 1 ? `${base} (第 ${p.page} 頁)` : base} | 高畫質SVG與PNG下載`;
    },
    description: (p: { q: string; page: number; total: number; totalAll: number }) => {
      const base = p.q
        ? `在 LogoHub 中檢索「${p.q}」相關的向量標誌，返回 ${p.total} 個結果，支援 SVG 向量原件下載與原始碼複製。`
        : `在 LogoHub 收錄的 ${p.totalAll} 個品牌向量標誌中，按名稱、拼音或分類查詢，支援 SVG 下載、原始碼複製與高畫質透明 PNG 匯出。`;
      return p.page > 1 ? `${base} 當前為第 ${p.page} 頁。` : base;
    },
    landingTitle: '搜尋向量標誌',
    landingDesc: '輸入品牌名稱、英文名、拼音或常用俗稱，即可找到官方向量標誌，支援 SVG 下載、原始碼複製與透明 PNG 匯出。',
    tipsTitle: '檢索技巧',
    tips: [
      { label: '拼音與首字母', example: 'zfb' },
      { label: '英文名與縮寫', example: 'GitHub' },
      { label: '常用俗稱', example: 'B站' },
    ],
    categoriesTitle: '按分類瀏覽',
    categoriesDesc: '選擇一個分類，檢視其中收錄的全部標誌。',
  },

  explorer: {
    sortDefault: '預設推薦',
    sortLatest: '最近更新',
    sortName: '名稱',
    orderNewest: '最新在前',
    orderOldest: '最早在前',
    switchToAscending: '切換為升序',
    switchToDescending: '切換為降序',
    ascending: '升序',
    descending: '降序',
    sortMenu: '排序',
    stagePaper: '淺色底',
    stageInk: '深色底',
    stageChecker: '透明網格',
    stagePicker: '預覽底色',
    heroBadgeAll: (total: string) => `已收錄 ${total} 個品牌向量標誌`,
    heroBadgeQuery: (name: string, total: string) => `${name}分類匹配 ${total} 個標誌`,
    heroBadgeCategory: (name: string, total: string) => `${name}分類共收錄 ${total} 個標誌`,
    heroTitleQuery: (q: string) => `搜尋「${q}」的向量標誌`,
    heroTitleAll: '品牌向量標誌資源庫',
    heroTitleCategory: (name: string) => `${name}官方向量標誌`,
    heroDescQuery: (q: string, total: number) =>
      `檢索「${q}」相關的向量標誌，共 ${total} 個結果，支援 SVG 原件下載與原始碼複製。`,
    heroDescAll:
      '覆蓋 AI 產品、金融支付、大學校徽、氣象預警、企業組織等官方向量標誌，無損縮放，支援免費下載與原始碼一鍵複製。',
    heroDescCategory: (name: string, total: number) =>
      `收錄 ${total} 個${name}官方向量標誌，支援免費 SVG 原件下載、原始碼複製與高畫質透明 PNG 匯出。`,
    searchPlaceholderAll: '搜尋品牌名稱、英文名或拼音，例如 DeepSeek、支付寶、zfb',
    searchPlaceholderCategory: (name: string) => `在「${name}」中搜尋`,
    searchButton: '搜尋',
    clearSearch: '清空搜尋',
    categoriesLabel: '分類',
    popularLabel: '熱門',
    popularQueries: ['DeepSeek', '微信', '支付寶', 'GitHub', 'Vue', '清華大學'],
    resultTitleQueryAll: (q: string) => `「${q}」的檢索結果`,
    resultTitleQueryCategory: (name: string, q: string) => `${name} · 「${q}」`,
    resultTitleAll: '全部向量標誌',
    resultMeta: (total: string, page: number, totalPages: number) =>
      `共 ${total} 個${totalPages > 1 ? ` · 第 ${page} / ${totalPages} 頁` : ''}`,
    noResultsTitle: '沒有找到匹配的標誌',
    noResultsDesc: '換個關鍵詞或拼音縮寫試試，也可以切換到其他分類。',
    resetFilter: '清除搜尋條件',
    viewAllMatches: (count: string) => `在全部收錄中檢視 ${count} 個結果`,
    featurePaletteTitle: '官方色彩提取',
    featurePaletteDesc: '提取品牌官方主色與調色盤，輔助視覺設計與前端落地。',
    featureStudioTitle: '線上編輯與打包匯出',
    featureStudioDesc: '改色、加背景或留白後匯出 SVG、PNG、JPG、WebP、ICO，或一鍵打包 ZIP，全程在瀏覽器本地完成。',
    featureLegalTitle: '合法合規保障',
    featureLegalDesc: '依據《中華人民共和國著作權法》第二十四條，限定於非商用學習與設計參考，並提供快速下架申請渠道。',
  },

  pagination: {
    navLabel: '分頁導航',
    prev: '上一頁',
    next: '下一頁',
    pageLabel: (item: number, totalPages: number) =>
      item === 1 ? '第 1 頁（首頁）' : item === totalPages ? `第 ${totalPages} 頁（尾頁）` : `第 ${item} 頁`,
  },

  card: {
    copySvg: '複製 SVG 原始碼',
    downloadSvg: '下載 SVG',
  },

  dock: {
    placeholder: '搜尋 DeepSeek、微信、Vue、支付寶…',
    openLabel: '開啟搜尋面板',
    backToTop: '回到頂部',
    dockLabel: '快捷操作',
    home: '首頁',
    search: '搜尋',
    categories: '分類',
    categoryMenuTitle: '按分類瀏覽',
    prompts: ['搜尋 DeepSeek', '搜尋 微信 / WeChat', '搜尋 Vue / React', '搜尋 支付寶 / zfb', '搜尋 Docker / K8s', '搜尋 清華大學校徽'],
  },

  aiDocPage: {
    endpointSpec: '端點協議',
    openMarkdown: '在新視窗開啟 Markdown 檔案',
    usageScope: '使用範圍',
    dmcaLink: '侵權下架申請',
  },

  /** /ai/*.md 與「複製 Markdown」輸出的結構小標題 */
  aiMarkdown: {
    endpoint: '端點協議',
    protocol: '協議',
    url: '端點',
    item: '項',
    desc: '說明',
    usage: '使用範圍',
  },

  copyMarkdown: {
    label: '複製 Markdown',
    copied: '已複製 Markdown',
    copiedToast: 'Markdown 已複製，可直接傳送給 AI',
    failedToast: '複製失敗，請開啟 Markdown 地址手動複製',
  },

  seo: {
    copyrightNotice: (name: string) => `${name} 版權所有`,
    creditText: (name: string) => `${name} 版權所有；LogoHub 依《中華人民共和國著作權法》第二十四條合理使用非商用收錄`,
  },

  notFound: {
    metaTitle: '頁面未找到 (404) - LogoHub 向量資源庫',
    metaDesc: '很抱歉，您訪問的品牌向量標誌或頁面不存在。LogoHub 收錄主流科技企業與開源專案高畫質 SVG 資源，請嘗試檢索或返回首頁。',
    h1: '未檢索到對應資源',
    desc: '該頁面或品牌徽標可能已被調整、下線，或訪問的檢索連結有誤。請嘗試使用搜尋功能或瀏覽下方推薦分類。',
    home: '返回首頁',
    exploreAi: '探索 AI 標誌',
    popular: '熱門品類導航',
  },
} satisfies Messages;

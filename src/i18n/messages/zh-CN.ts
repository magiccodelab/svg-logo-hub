// 简体中文界面字典：全站文案的类型基准，其余语言用 `satisfies Messages` 对齐全部键。
// 带插值的文案写成函数，调用方只传数据，不在组件里拼接或按语言分支。
import type { SvgMeta } from '../../server/svg-meta';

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
    '全部收录',
    'AI 产品',
    '航空公司',
    '汽车品牌',
    '企业组织',
    '消费品牌',
    '美妆品牌',
    '黄金珠宝',
    '金融支付',
    '大学校徽',
    '社交媒体',
    '工具产品',
    '气象预警',
    '国家地区',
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
  // 优先提取包含中文的具体行业/功能词（如“游戏公司”、“命令行终端”），避免上游泛英文词（如“brands”、“Software”）喧宾夺主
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

export const zhCN = {
  siteName: 'LogoHub 品牌矢量Logo资源库',
  siteSubtitle: '矢量图资源库',
  defaultTitle: 'LogoHub - 品牌矢量Logo资源库 | 高清SVG与PNG下载',
  defaultDescription:
    'LogoHub 提供收录主流互联网、人工智能大模型、编程语言及云原生基础设施的高清矢量 Logo 资源，支持 SVG 源码内联复制、原版矢量文件下载与高清 PNG 导出，数据公开、服务端按需渲染',
  defaultKeywords:
    'Logo下载, 矢量Logo, SVG图标, 品牌Logo, 大模型Logo, DeepSeek Logo, Vue Logo, React Logo, 免费Logo资源, 矢量素材, 标志下载',
  orgDescription:
    'LogoHub 是一个面向开发者、UI 设计师与技术研究人员的高精度品牌矢量 Logo 检索与设计参考平台。',
  skipToContent: '跳到主要内容',
  primaryNavLabel: '主导航',
  navAll: '全部收录',
  navAi: 'AI 产品',
  navPay: '金融支付',
  navSchool: '大学校徽',
  navMcp: 'AI MCP',
  navSkills: 'AI Skills',
  searchTriggerLabel: '打开搜索对话框',
  searchTriggerPlaceholder: '搜索标志...',
  themeToggleLabel: '切换明暗主题',
  langSwitcherLabel: '切换语言',
  footerBrandTitle: 'LogoHub 矢量图标库',
  footerBrandDesc:
    '为开发者、UI 设计师与技术研究人员提供高质量纯矢量品牌徽标下载。数据完全公开，服务端实时渲染，即取即用。',
  footerLegalTitle: '知识产权与合理使用依据',
  footerLegalDesc:
    '依据《中华人民共和国著作权法》第二十四条关于合理使用的相关规定，本站所有展示之品牌标志、商标图形专有权均归原版权方所有。展示仅用于个人学习、学术研究、技术交流与审美参考，严禁用于任何商业目的或侵权行为。',
  footerNavTitle: '资源导航',
  footerNavAll: '全部矢量标志',
  footerNavAi: 'AI 智能产品',
  footerNavCompany: '企业组织',
  footerNavTools: '工具产品',
  footerNavPay: '金融支付',
  footerNavSchool: '大学校徽',
  footerNavCopyright: '版权政策与下架申诉',
  footerNavLicenses: '开源数据源与许可证',
  footerOpenTitle: '开放索引与规范',
  footerOpenApi: '开放 API',
  footerOpenMcp: 'AI MCP',
  footerOpenSkills: 'AI Skills',
  footerOpenLlms: 'LLMs 标准索引 (llms.txt)',
  footerOpenLlmsFull: '完整大模型知识库 (llms-full.txt)',
  footerOpenSitemap: '网站地图 (sitemap.xml)',
  footerOpenRobots: '爬虫协议 (robots.txt)',
  footerLangTitle: '多语言版本',
  footerCopyrightNotice: '仅供学术交流与个人研究，非商用公共索引库',
  footerDisclaimer: '免责声明',
  footerLicenses: '开源许可证',
  footerDmca: '侵权快速下线',
  footerSitemapShort: '网站地图',
  toastDefault: '操作已完成',
  breadcrumbHome: '首页',
  backToSearch: '返回检索',
  copyAction: '复制',
  copiedSvgToast: 'SVG 矢量代码已复制',
  copyFailedToast: '复制遇到问题',
  /** 品牌名后缀，用于图片 alt、结构化数据条目名与面包屑 */
  vectorLogoSuffix: '矢量标志',

  categories: {
    all: '全部收录',
    aigc: 'AI 产品',
    airline: '航空公司',
    automotive: '汽车品牌',
    company: '企业组织',
    consumerBrands: '消费品牌',
    cosmetic: '美妆品牌',
    goldJewelry: '黄金珠宝',
    pay: '金融支付',
    school: '大学校徽',
    social: '社交媒体',
    tools: '工具产品',
    weather: '气象预警',
    flags: '国家地区',
    other: '其他',
  },

  /** 品牌本地化规则：入库生成与运行时兜底共用 */
  brand: {
    description: (p: { name: string; secondary: string; category: string }) =>
      `${formatBrandDisplay(p.name, p.secondary)} 官方矢量标志，归属${p.category}分类，提供无损 SVG 与 1024px 高清透明去背景 PNG 下载。`,
    /** 原始中文标签的译名；未登记的中文标签在非中文语言下不展示 */
    tagTranslations: {} as Record<string, string>,
    /** 非中文语言追加的通用标签 */
    extraTags: [] as string[],
  },

  home: {
    title: ({ q, page }: ListingTitleInput) => {
      const base = q ? `搜索“${q}”的矢量标志` : '品牌矢量标志资源库';
      return `LogoHub - ${page > 1 ? `${base} (第 ${page} 页)` : base} | 高清SVG与PNG下载`;
    },
    description: (p: ListingTitleInput & { total: number; totalAll: number }) => {
      const base = p.q
        ? `在 LogoHub 中检索“${p.q}”相关的矢量标志，返回 ${p.total} 个结果，支持 SVG 矢量原件下载与源码复制。`
        : `收录 ${p.totalAll} 个全品类品牌官方矢量标志，覆盖 AI、支付、高校、气象等，支持 SVG 下载、源码复制与高清透明 PNG 导出。`;
      return p.page > 1 ? `${base} 当前为第 ${p.page} 页。` : base;
    },
    itemListName: (q: string) => (q ? `“${q}” 相关品牌矢量标志检索列表` : '品牌矢量标志收录列表'),
  },

  category: {
    title: ({ q, page, name }: ListingTitleInput & { name: string }) => {
      const base = q ? `搜索“${q}”的${name}矢量标志` : `${name}矢量标志大全`;
      return `LogoHub - ${page > 1 ? `${base} (第 ${page} 页)` : base} | 高清SVG与PNG下载`;
    },
    description: (p: ListingTitleInput & { name: string; total: number; count: number }) => {
      const base = p.q
        ? `在 LogoHub 的 ${p.name} 分类中检索“${p.q}”相关的矢量标志，返回 ${p.total} 个结果，支持 SVG 矢量原件下载与源码复制。`
        : `收录 ${p.count} 个精选${p.name}品牌官方矢量标志，支持免费 SVG 原件下载、代码剪贴与高清透明 PNG 导出，纯矢量无损缩放。`;
      return p.page > 1 ? `${base} 当前为第 ${p.page} 页。` : base;
    },
    keywords: (name: string) => `${name}Logo, ${name}矢量标志, SVG图标, 品牌Logo下载, 矢量素材`,
    collectionName: (name: string) => `${name}矢量标志大全`,
    itemListName: (name: string) => `${name}矢量标志列表`,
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
      const isSchool = p.categoryKey === 'school' || /大学|学院|学校/.test(brandDisplay);
      if (isSchool) {
        return `${brandDisplay} Logo 校徽矢量图下载 (SVG / 透明去背景PNG${p.color ? ` / ${p.color}` : ''})`;
      }
      const hasZhInBrand = /[\u4e00-\u9fff]/.test(brandDisplay);
      const zhTag = !hasZhInBrand
        ? pickCoreSeoTags(p, 2).find((t) => /[\u4e00-\u9fff]/.test(t) && t.length <= 6)
        : undefined;
      const suffix = zhTag ? `${zhTag}矢量图与高清图标下载` : '矢量图与高清图标下载';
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
        coreTags.length > 0 ? `${p.category} · ${coreTags.join(' / ')}` : `${p.category}分类`;
      return `${brandDisplay} 官方矢量 Logo 标志与高清图标（${categoryLabel}），提供无损 SVG 矢量源文件免费下载（${p.size}，viewBox ${p.viewBox}）、SVG 源码一键复制、1024px 高清透明去背景 PNG/WebP 导出与官方品牌色值（${p.color} / ${p.rgb}）参考`;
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
      const isSchool = /大学|学院|学校|校徽/.test(`${p.name} ${p.category}`);
      return Array.from(
        new Set([
          `${p.name} logo`,
          `${p.name} 图标`,
          `${p.name} 矢量图`,
          `${p.name} logo下载`,
          `${p.name} logo去背景`,
          `${p.name} logo去背`,
          ...(isSchool ? [`${p.name} 校徽`, `${p.name} 校徽矢量图`] : []),
          `${p.secondary} svg`,
          ...(p.aliases ?? []).slice(0, 4).flatMap((a) => [`${a} logo`, `${a} 图标`]),
          ...coreTags,
          `${p.name} 透明背景PNG`,
          `${p.name} 品牌色 ${p.color}`,
          p.category,
        ])
      ).join(', ');
    },
    ui: (m: DetailUiContext) => ({
      breadcrumbAria: '面包屑',
      canvasTitle: '标志视效画布',
      bgGrid: '透明网格',
      bgLight: '浅色底',
      bgDark: '深色底',
      zoomOutLabel: '缩小画布',
      zoomInLabel: '放大画布',
      fitLabel: '适应画布 · F',
      actualSizeLabel: '回到 100% · 0',
      fullscreenLabel: '全屏',
      exitFullscreenLabel: '退出全屏',
      canvasAria: '标志画布：滚轮缩放、拖动平移、双击放大，也可用 + − 0 F 与方向键操作',
      resetToast: '画布已复位居中',
      bottomHint: '滚轮缩放 · 拖动平移 · 双击放大',
      darkVariantNotice: '该标志提供独立暗色模式版本',
      variantDefault: '标准版',
      variantDark: '暗色专用版',
      paletteTitle: '色彩提取',
      paletteClickHint: '点击直接复制色值',
      primaryColorLabel: '主色调 / Primary',
      accentColorPrefix: '辅助色 / Accent',
      monochromeTitle: '单色纯正规范',
      monochromeDesc: '该标志采用单一品牌官方基色，建议在排版中保持纯正',
      colorCopiedPrefix: '品牌色彩 ',
      colorCopiedSuffix: ' 已复制',
      legalCardTitle: '法律合规与合理使用声明',
      legalCardDesc:
        '本页收录之标志依据《中华人民共和国著作权法》第二十四条，仅供个人学习、设计参考与研究评估之用。所有权及商标专有权归原权利人所有，严禁任何未经授权的商业牟利及侵权使用。',
      downloadSvgBtn: '下载 SVG 矢量文件',
      downloadWordmarkBtn: '下载带字标版本',
      specFormatLabel: '矢量格式',
      specResLabel: '导出分辨率',
      specViewBoxLabel: '画布视口',
      specSizeLabel: '源码体积',
      specNodesUnit: '个路径节点',
      specSourceLabel: '官方来源',
      codeCardTitle: '矢量代码片段',
      copyCodeBtn: '复制代码',
      codeOmittedNotice: '...[数据已省略，点击复制或下载获取完整源码]...',
      guidelinesTitle: '设计应用建议',
      guideline1: `保持原生 ${m.aspectRatioLabel} 宽高比（viewBox "${m.viewBox}"）等比例缩放，切勿拉伸变形`,
      guideline2: '标志外围应预留不少于标志高度 20% 的空白安全保护区',
      guideline3: m.hasGradient
        ? '内含矢量渐变节点，请勿强制使用 CSS fill: currentColor 扁平覆盖'
        : '在深色背景下建议优先选用反白、浅色衬底或官方暗色专版',
      specSectionTitle: '品牌视觉规范与工程参数档案',
      specSectionSub: '面向设计系统与工程引用的官方色彩、视口几何与对比度实测参数',
      specEntityLabel: '品牌实体 / 展示名称',
      specCategoryLabel: '行业分类归属',
      specColorModelLabel: '官方基色 (HEX / RGB / HSL)',
      specContrastLabel: 'WCAG 亮暗底对比度与矢量体积',
      specContrastVal: `白底 ${m.contrastOnWhite}:1 · 暗底 ${m.contrastOnDark}:1 · ${m.formattedSize}`,
      tagsTitle: '标签',
      relatedTitle: '同类推荐标志',
      relatedMore: '查看更多同类',
      downloadTitle: '下载',
      dockDownload: '下载',
      studioTitle: '编辑与导出',
      studioDesc: '修改颜色、添加背景或留白后导出常用格式，全程在浏览器本地完成',
      studioReset: '重置',
      studioEdited: '已编辑',
      studioColors: '颜色',
      studioMono: '单色',
      studioBackground: '背景',
      bgTransparent: '透明',
      bgWhite: '白色',
      bgBlack: '黑色',
      bgCustom: '自定义',
      studioPadding: '留白',
      studioRadius: '圆角',
      studioFormat: '格式',
      studioSize: '尺寸',
      studioDownload: '下载',
      studioZip: '一键打包 ZIP',
      studioZipHint: '含 SVG、PNG 16–2048px、JPG、WebP、ICO 与网站图标套装',
      canvasBgLabel: '画布背景',
      variantLabel: '版本',
      labels: {
        colorAria: '替换颜色',
        noColors: '未识别到可替换的颜色',
        edited: '已编辑',
        resetDone: '已恢复原始样式',
        downloading: '正在生成…',
        packing: '正在打包',
        packed: '压缩包已开始下载',
        failed: '导出失败，请重试',
        unsupported: '当前浏览器不支持导出该格式',
        darkSuffix: '暗色',
        wordmarkSuffix: '字标',
      },
    }),
  },

  copyright: {
    metaTitle: '版权政策与法律声明 - LogoHub 矢量资源库',
    metaDesc:
      'LogoHub 知识产权声明与合规说明，严格遵守《中华人民共和国著作权法》第二十四条合理使用原则，明晰商标权利归属，并提供权利人侵权快速下架绿色通道',
    breadcrumbCurrent: '版权政策与法律声明',
    badge: '知识产权合规声明',
    h1: '版权声明与法律合规指引',
    lead: 'LogoHub 尊重并致力于保护知识产权。本平台为开源公共学习与技术研究展示项目，不从事任何商业运营与盈利性服务。',
    lawTitle: '中国法律适用与合理使用依据',
    lawSub: '《中华人民共和国著作权法》第二十四条',
    lawIntro:
      '根据《中华人民共和国著作权法》（2020年修正版）第二十四条第一款之规定，在下列情形中，可以不经著作权人许可，不向其支付报酬，但应当指明作者姓名或者名称、作品名称，并且不得影响该作品的正常使用，也不得不合理地损害著作权人的合法权益：',
    clause1: '（一）为个人学习、研究或者欣赏，使用他人已经发表的作品',
    clause2: '（二）为介绍、评论某一作品或者说明某一问题，在作品中适当引用他人已经发表的作品',
    clause3: '（六）为学校课堂教学或者科学研究，翻译、改编写作或者少量复制已经发表的作品，供教学或者科研人员使用，但不得出版发行',
    lawOutro:
      '本站收录展示的图形徽标，属于公开技术与设计交流范畴，目的在于方便设计人员比对规范、学生及开发者学术研究与个人学习，完全属于合理使用的法定范畴。',
    ownerTitle: '商标与图形所有权声明',
    ownerDesc:
      '本站所收录、展示的各品牌商标、徽标（Logo）及相关视觉资产，其全部知识产权、商标专有权和商誉均无条件归原著作权人或所属企业/组织所有。本站不因收录而享有任何独占权或所有权。',
    nonCommTitle: '严禁用于商业牟利',
    nonCommDesc:
      '任何访问本站的用户、机构及第三方均应严格遵守相关法律法规。禁止将从本站获取的矢量素材用于任何形式的商业产品包装、广告营销、冒充官方或侵害权利人合法权益的行为。',
    dmcaTitle: '权利人快速申诉与 24 小时下线通道',
    dmcaSub: '侵权核实与协同处理指引',
    dmcaIntro:
      '若您是某一商标或图形标识的合法权利人，且认为本站收录的内容不当或不适宜继续展示，请通过以下方式提交权属证明与下线请求：',
    dmcaEmail: '维权受理联系渠道：{email}',
    dmcaListIntro: '申诉邮件请附带：',
    dmcaItem1: '权利人主体资格证明或授权代表身份证明',
    dmcaItem2: '涉嫌争议的具体页面 URL 或标识名称',
    dmcaItem3: '权属登记证书或商标注册证明扫描件',
    dmcaFooter:
      '我们在接收到完整权属凭证并核验后的 24 小时内，将立即从代码库与静态资源中下架并删除对应资产。',
    licensesCardTitle: '上游开源仓库与数据许可证声明',
    licensesCardDesc:
      '本站收录的矢量标志除本地精选外，还聚合了 29 个 GitHub 开源矢量项目的去重数据，并遵循各仓库的开源许可条款单独声明署名与来源。',
    licensesCardBtn: '查看全部 29 个开源数据源与许可证',
  },

  licenses: {
    metaTitle: '开源数据源与许可证声明 (GitHub 矢量仓库名录) - LogoHub',
    metaDesc:
      'LogoHub 上游开源矢量标志仓库与许可证公示页，完整列出 29 个 GitHub 数据源、维护者署名、开源协议（MIT / Apache-2.0 / CC-BY-4.0 / CC-BY-SA-4.0 / CC0-1.0 / AGPL-3.0）及去重收录统计。',
    breadcrumbCurrent: '开源数据源与许可证',
    badge: '开源数据致谢与协议公示',
    h1: '上游开源矢量仓库与许可证声明',
    lead: 'LogoHub 的标志数据库由本地整理资产与 29 个 GitHub 开源矢量仓库经过标准化归一化去重构建而成。我们严格遵守各上游项目的开源许可协议，在此集中公示全部上游代码仓库、维护者署名、许可证原文及实际收录数量。',
    statReposLabel: 'GitHub 开源数据源',
    statLogosLabel: '去重后矢量标志总数',
    statLocalLabel: '本地精选与原创整理',
    statLicensesLabel: '开源协议类型',
    dualLayerTitle: '双重权利与许可说明',
    dualLayerSub: '区分“仓库汇编开源许可”与“品牌商标原始专有权”',
    curationTitle: '开源仓库与元数据许可（MIT / Apache / CC / AGPL）',
    curationDesc:
      '下方列出的各 GitHub 仓库就其项目代码、目录组织、色彩元数据及矢量重绘/规范化整理成果，分别采用 MIT、Apache-2.0、CC-BY-4.0、CC-BY-SA-4.0、CC-BY-NC-4.0、CC0-1.0 或 AGPL-3.0 协议发布。本站依据各协议要求保留完整署名、版权声明与许可证链接。',
    trademarkTitle: '品牌商标权与著作权归属（合理使用）',
    trademarkDesc:
      '各仓库所包含的具体企业、产品或机构徽标，其商标权与图形著作权仍归对应品牌权利人所有。本站仅在非商业学术研究、技术识别与设计参考范围内展示；如需了解权利人下架申诉流程，请查阅版权政策页面。',
    repoListTitle: 'GitHub 上游开源仓库完整名录',
    repoListSub: '按实际去重后采纳收录的标志数量排序，点击可直达源仓库与许可证文件',
    colRepo: 'GitHub 仓库',
    colAuthor: '维护者 / 组织',
    colLicense: '开源许可证',
    colAccepted: '去重采纳数',
    acceptedUnit: '个标志',
    viewRepoBtn: '访问仓库',
    viewLicenseBtn: '许可证原文',
    attributionBadge: '署名许可',
    publicDomainBadge: '公共领域 / 免署名',
    copyrightPageLink: '查看版权政策与权利人 DMCA 下架通道',
  },

  search: {
    dialogLabel: '标志搜索对话框',
    inputPlaceholder: '搜索品牌名称、英文名或拼音 (例如 DeepSeek, Google, 支付宝, zfb)...',
    closeLabel: '关闭搜索对话框',
    featuredTitle: '大厂官方标志推荐',
    featuredBadge: '精选推荐',
    enterHint: '按回车直接访问',
    noMatchTitle: '未找到匹配的品牌标志',
    noMatchDesc: '请尝试输入其他关键词或英文缩写',
    errorTitle: '搜索服务暂时不可用',
    errorDesc: '请稍后重试，或直接浏览上方推荐标志',
    navHintNavigate: '切换',
    navHintOpen: '打开',
    navHintExit: '退出',
    matchPrefix: '找到 ',
    matchSuffix: ' 个相关标志',
  },

  /** /search 检索页：入口态与结果态的专用文案，结果列表与分页复用 explorer 段 */
  searchPage: {
    keywords: '搜索, 品牌Logo搜索, 矢量Logo检索, SVG图标搜索, 品牌标志查询',
    breadcrumbCurrent: '搜索',
    title: (p: { q: string; page: number; categoryName: string }) => {
      const base = p.q
        ? p.categoryName
          ? `在${p.categoryName}中搜索“${p.q}”`
          : `搜索“${p.q}”的矢量标志`
        : p.categoryName
          ? `${p.categoryName}矢量标志检索`
          : '搜索矢量标志';
      return `LogoHub - ${p.page > 1 ? `${base} (第 ${p.page} 页)` : base} | 高清SVG与PNG下载`;
    },
    description: (p: { q: string; page: number; total: number; totalAll: number }) => {
      const base = p.q
        ? `在 LogoHub 中检索“${p.q}”相关的矢量标志，返回 ${p.total} 个结果，支持 SVG 矢量原件下载与源码复制。`
        : `在 LogoHub 收录的 ${p.totalAll} 个品牌矢量标志中，按名称、拼音或分类查找，支持 SVG 下载、源码复制与高清透明 PNG 导出。`;
      return p.page > 1 ? `${base} 当前为第 ${p.page} 页。` : base;
    },
    landingTitle: '搜索矢量标志',
    landingDesc: '输入品牌名称、英文名、拼音或常用俗称，即可找到官方矢量标志，支持 SVG 下载、源码复制与透明 PNG 导出。',
    tipsTitle: '检索技巧',
    tips: [
      { label: '拼音与首字母', example: 'zfb' },
      { label: '英文名与缩写', example: 'GitHub' },
      { label: '常用俗称', example: 'B站' },
    ],
    categoriesTitle: '按分类浏览',
    categoriesDesc: '选择一个分类，查看其中收录的全部标志。',
  },

  explorer: {
    sortDefault: '默认推荐',
    sortLatest: '最近更新',
    sortName: '名称',
    orderNewest: '最新在前',
    orderOldest: '最早在前',
    switchToAscending: '切换为升序',
    switchToDescending: '切换为降序',
    ascending: '升序',
    descending: '降序',
    sortMenu: '排序',
    stagePaper: '浅色底',
    stageInk: '深色底',
    stageChecker: '透明网格',
    stagePicker: '预览底色',
    heroBadgeAll: (total: string) => `已收录 ${total} 个品牌矢量标志`,
    heroBadgeQuery: (name: string, total: string) => `${name}分类匹配 ${total} 个标志`,
    heroBadgeCategory: (name: string, total: string) => `${name}分类共收录 ${total} 个标志`,
    heroTitleQuery: (q: string) => `搜索“${q}”的矢量标志`,
    heroTitleAll: '品牌矢量标志资源库',
    heroTitleCategory: (name: string) => `${name}官方矢量标志`,
    heroDescQuery: (q: string, total: number) =>
      `检索“${q}”相关的矢量标志，共 ${total} 个结果，支持 SVG 原件下载与源码复制。`,
    heroDescAll:
      '覆盖 AI 产品、金融支付、大学校徽、气象预警、企业组织等官方矢量标志，无损缩放，支持免费下载与源码一键复制。',
    heroDescCategory: (name: string, total: number) =>
      `收录 ${total} 个${name}官方矢量标志，支持免费 SVG 原件下载、源码复制与高清透明 PNG 导出。`,
    searchPlaceholderAll: '搜索品牌名称、英文名或拼音，例如 DeepSeek、支付宝、zfb',
    searchPlaceholderCategory: (name: string) => `在「${name}」中搜索`,
    searchButton: '搜索',
    clearSearch: '清空搜索',
    categoriesLabel: '分类',
    popularLabel: '热门',
    popularQueries: ['DeepSeek', '微信', '支付宝', 'GitHub', 'Vue', '清华大学'],
    resultTitleQueryAll: (q: string) => `“${q}”的检索结果`,
    resultTitleQueryCategory: (name: string, q: string) => `${name} · “${q}”`,
    resultTitleAll: '全部矢量标志',
    resultMeta: (total: string, page: number, totalPages: number) =>
      `共 ${total} 个${totalPages > 1 ? ` · 第 ${page} / ${totalPages} 页` : ''}`,
    noResultsTitle: '没有找到匹配的标志',
    noResultsDesc: '换个关键词或拼音缩写试试，也可以切换到其他分类。',
    resetFilter: '清除搜索条件',
    viewAllMatches: (count: string) => `在全部收录中查看 ${count} 个结果`,
    featurePaletteTitle: '官方色彩提取',
    featurePaletteDesc: '提取品牌官方主色与调色板，辅助视觉设计与前端落地。',
    featureStudioTitle: '在线编辑与打包导出',
    featureStudioDesc: '改色、加背景或留白后导出 SVG、PNG、JPG、WebP、ICO，或一键打包 ZIP，全程在浏览器本地完成。',
    featureLegalTitle: '合法合规保障',
    featureLegalDesc: '依据《中华人民共和国著作权法》第二十四条，限定于非商用学习与设计参考，并提供快速下架申请渠道。',
  },

  pagination: {
    navLabel: '分页导航',
    prev: '上一页',
    next: '下一页',
    pageLabel: (item: number, totalPages: number) =>
      item === 1 ? '第 1 页（首页）' : item === totalPages ? `第 ${totalPages} 页（尾页）` : `第 ${item} 页`,
  },

  card: {
    copySvg: '复制 SVG 源码',
    downloadSvg: '下载 SVG',
  },

  dock: {
    placeholder: '搜索 DeepSeek、微信、Vue、支付宝…',
    openLabel: '打开搜索面板',
    backToTop: '回到顶部',
    dockLabel: '快捷操作',
    home: '首页',
    search: '搜索',
    categories: '分类',
    categoryMenuTitle: '按分类浏览',
    prompts: ['搜索 DeepSeek', '搜索 微信 / WeChat', '搜索 Vue / React', '搜索 支付宝 / zfb', '搜索 Docker / K8s', '搜索 清华大学校徽'],
  },

  aiDocPage: {
    endpointSpec: '端点协议',
    openMarkdown: '在新窗口打开 Markdown 文件',
    usageScope: '使用范围',
    dmcaLink: '侵权下架申请',
  },

  /** /ai/*.md 与「复制 Markdown」输出的结构小标题 */
  aiMarkdown: {
    endpoint: '端点协议',
    protocol: '协议',
    url: '端点',
    item: '项',
    desc: '说明',
    usage: '使用范围',
  },

  copyMarkdown: {
    label: '复制 Markdown',
    copied: '已复制 Markdown',
    copiedToast: 'Markdown 已复制，可直接发送给 AI',
    failedToast: '复制失败，请打开 Markdown 地址手动复制',
  },

  seo: {
    copyrightNotice: (name: string) => `${name} 版权所有`,
    creditText: (name: string) => `${name} 版权所有；LogoHub 依《中华人民共和国著作权法》第二十四条合理使用非商用收录`,
  },

  notFound: {
    metaTitle: '页面未找到 (404) - LogoHub 矢量资源库',
    metaDesc: '很抱歉，您访问的品牌矢量标志或页面不存在。LogoHub 收录主流科技企业与开源项目高清 SVG 资源，请尝试检索或返回首页。',
    h1: '未检索到对应资源',
    desc: '该页面或品牌徽标可能已被调整、下线，或访问的检索链接有误。请尝试使用搜索功能或浏览下方推荐分类。',
    home: '返回首页',
    exploreAi: '探索 AI 标志',
    popular: '热门品类导航',
  },
};

export type Messages = typeof zhCN;

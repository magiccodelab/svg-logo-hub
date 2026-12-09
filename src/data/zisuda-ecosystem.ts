// 资速达（zisuda.com）强相关免费工具、Skill 与公开指南挂载配置。
// 遵循白帽 SEO 与用户体验原则：
// 1. 仅在默认简体中文页面启用，避免污染外语 hreflang 镜像；
// 2. 按「精准品牌 slug → 行业分类 → 场景默认」做上下文强相关映射，覆盖工具页、分平台工具页、Skill 详情页与公开指南文章；
// 3. 首页、分类页、AI 开放文档页与高流量精准匹配品牌页输出正常 rel="noopener"；
//    长尾详情页与非首页页脚统一附加 nofollow，兼顾全站真实引流并规避模板化 sitewide 外链风险。
import type { Locale } from '../i18n/config';
import type { AiDocSlug } from './ai/docs';

export const ZISUDA_ORIGIN = 'https://www.zisuda.com';

export type ZisudaResourceKind = 'tool' | 'skill' | 'post' | 'hub';

export type ZisudaResourceId =
  // 品牌视觉与 SVG 工程工具（免费免登录）
  | 'svg-optimizer'
  | 'app-icon-suite'
  | 'brand-qr'
  | 'mockup-studio'
  | 'image-batch'
  // 自媒体与电商实用工具（免费免登录）
  | 'cover-safe-zone'
  | 'md-social'
  | 'title-length'
  | 'banned-words'
  | 'screenshot-stitch'
  | 'product-title'
  | 'seller-fee'
  // AI 与办公文档工具（免费免登录）
  | 'ai-prompt'
  | 'ai-md-word'
  | 'mermaid-studio'
  | 'local-pdf'
  | 'pan-checker'
  | 'pan-checker-baidu'
  | 'pan-checker-quark'
  | 'pan-checker-feishu'
  // 原创 Agent Skills（独立技能详情页）
  | 'skills-hub'
  | 'skill-auditor'
  | 'skill-code-review'
  | 'skill-prompt'
  | 'skill-seo-writer'
  | 'skill-xhs-teardown'
  | 'skill-wechat-headline'
  | 'skill-short-video'
  | 'skill-product-copy'
  | 'skill-cross-border'
  | 'skill-private-domain'
  | 'skill-meeting-minutes'
  | 'skill-competitor-radar'
  | 'skill-contract-reviewer'
  // 公开免费垂类指南文章页
  | 'post-xhs-minitool'
  // 汇总目录页
  | 'tools-hub';

export interface ZisudaResource {
  id: ZisudaResourceId;
  kind: ZisudaResourceKind;
  url: string;
  /** 自然场景锚文本，直接说明能解决什么问题 */
  name: string;
  /** 一句话场景说明 */
  desc: string;
  /** 极短场景标签，用于卡片角标 */
  tag: string;
  /** Lucide 图标名（需与 bun icons:map 同步） */
  icon: string;
}

export interface ZisudaResolvedLink extends ZisudaResource {
  /** 是否传递正常链接权重（false 时输出 rel="noopener nofollow"） */
  follow: boolean;
}

export interface ZisudaSectionData {
  eyebrow: string;
  title: string;
  desc: string;
  moreLabel: string;
  moreUrl: string;
  moreFollow: boolean;
  items: ZisudaResolvedLink[];
}

export const ZISUDA_RESOURCES: Record<ZisudaResourceId, ZisudaResource> = {
  'svg-optimizer': {
    id: 'svg-optimizer',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/svg-code-optimizer`,
    name: 'SVG 代码压缩与 React/Vue 组件编译',
    desc: 'SVGO 批量压缩路径体积并清理冗余代码，一键转为 React/Vue 组件、CSS Data URI 或雪碧图',
    tag: 'SVG 工程',
    icon: 'FileCode',
  },
  'app-icon-suite': {
    id: 'app-icon-suite',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/app-icon-manifest-suite`,
    name: '全端 Favicon / PWA / App 图标套件',
    desc: '上传标志源图一键打包 Web Favicon、PWA 清单、iOS/Android 与浏览器插件全套尺寸 ZIP',
    tag: '图标打包',
    icon: 'Layers',
  },
  'brand-qr': {
    id: 'brand-qr',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/brand-qr-generator`,
    name: '带品牌 Logo 的艺术二维码生成器',
    desc: '将品牌标志嵌入圆角渐变静态码与名片/引导边框，永不过期，免费导出矢量 SVG 与高清 PNG',
    tag: '品牌物料',
    icon: 'QrCode',
  },
  'mockup-studio': {
    id: 'mockup-studio',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/screenshot-mockup-studio`,
    name: '产品截图样机与品牌角标美化器',
    desc: '套 macOS/手机样机壳、影棚渐变背景与品牌 Logo 角标，一键适配小红书 3:4、公众号与 OG 画幅',
    tag: '样机美化',
    icon: 'MonitorSmartphone',
  },
  'image-batch': {
    id: 'image-batch',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/image-batch-optimizer`,
    name: '图片批量压缩指定 KB 与去 EXIF',
    desc: '纯本地批量把导出的 PNG/JPG 精准压至 50KB/200KB、转 WebP 并清除位置与设备隐私信息',
    tag: '图片优化',
    icon: 'Image',
  },
  'cover-safe-zone': {
    id: 'cover-safe-zone',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/cover-safe-zone-preview`,
    name: '多平台封面裁剪与安全区预览',
    desc: '制作抖音、小红书、视频号与公众号封面时实时检查按钮遮挡区域，免费导出 1080P 透明标尺',
    tag: '封面规范',
    icon: 'Scan',
  },
  'md-social': {
    id: 'md-social',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/markdown-social-publisher`,
    name: '公众号排版与小红书 3:4 卡片生成',
    desc: '同一篇 Markdown 一键复制公众号内联排版，或按真实高度分页导出 1080px 小红书图文卡片',
    tag: '图文排版',
    icon: 'LayoutGrid',
  },
  'title-length': {
    id: 'title-length',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/title-length-checker`,
    name: '自媒体标题截断与朋友圈防折叠',
    desc: '模拟小红书 20 字截断、抖音与视频号短标题、公众号分享卡及朋友圈 6 行折叠位置',
    tag: '文案预览',
    icon: 'Type',
  },
  'banned-words': {
    id: 'banned-words',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/banned-words-checker`,
    name: '新广告法极限词与平台敏感词自查',
    desc: '品牌海报、商品详情与种草文案发布前本地扫描禁用词与极限词，提供正向合规平替建议',
    tag: '合规自查',
    icon: 'ShieldCheck',
  },
  'screenshot-stitch': {
    id: 'screenshot-stitch',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/screenshot-mosaic-stitch`,
    name: '截图隐私打码与长图九宫格切图',
    desc: '本地框选马赛克/模糊脱敏头像与隐私信息，无缝拼接长图或切分朋友圈/小红书九宫格',
    tag: '拼图脱敏',
    icon: 'Scissors',
  },
  'ai-prompt': {
    id: 'ai-prompt',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/ai-prompt-assembler`,
    name: 'AI 视频分镜与结构化提示词组装器',
    desc: '点选组装即梦、可灵、豆包视频运镜分镜词，内置 DeepSeek 与扣子六段式指令模板',
    tag: 'AI 提示词',
    icon: 'Sparkles',
  },
  'ai-md-word': {
    id: 'ai-md-word',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/ai-md-to-word`,
    name: 'AI 输出 Markdown 无损转原生 Word',
    desc: '将 DeepSeek、ChatGPT、Kimi 含 LaTeX 公式与表格的回答一键导出为可编辑 .docx 文档',
    tag: 'AI 办公',
    icon: 'FileText',
  },
  'mermaid-studio': {
    id: 'mermaid-studio',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/mermaid-diagram-studio`,
    name: 'AI Mermaid 流程图美化与 PPT 矢量导出',
    desc: '自动修复中文括号语法报错，套用出版级配色并导出可导入 PPT 二次编辑的矢量 SVG/PNG',
    tag: '架构画图',
    icon: 'GitBranch',
  },
  'product-title': {
    id: 'product-title',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/product-title-length-checker`,
    name: '电商商品标题字数与重复词诊断',
    desc: '校验淘宝、拼多多、抖店、TikTok Shop 与 Amazon 标题长度上限，高亮堆砌词一键去重',
    tag: '电商标题',
    icon: 'ShoppingBag',
  },
  'seller-fee': {
    id: 'seller-fee',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/seller-fee-calculator`,
    name: '闲鱼与电商卖家服务费到手计算器',
    desc: '同屏测算淘宝、拼多多、抖店与闲鱼 0.6% / 鱼小铺 1.6% 新规交易扣点与实际到手利润',
    tag: '费用核算',
    icon: 'Wallet',
  },
  'local-pdf': {
    id: 'local-pdf',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/local-pdf-workbench`,
    name: '纯本地隐私 PDF 合并拆分与转图台',
    desc: '汇报文档、合同、简历与论文资料在浏览器离线合并拆分、转高清长图并添加防盗水印',
    tag: '文档处理',
    icon: 'FileStack',
  },
  'pan-checker': {
    id: 'pan-checker',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/pan-link-checker`,
    name: '百度/夸克网盘与飞书链接批量检测',
    desc: '批量排查百度网盘、夸克网盘与飞书文档分享有效性，自动识别提取码并预览目录结构',
    tag: '链接巡检',
    icon: 'Link2',
  },
  'pan-checker-baidu': {
    id: 'pan-checker-baidu',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/pan-link-checker/baidu`,
    name: '百度网盘分享链接批量有效性检测',
    desc: '批量导入百度网盘分享链接，自动匹配 4 位提取码、去重清洗并检测存活与公开目录',
    tag: '百度网盘',
    icon: 'Link2',
  },
  'pan-checker-quark': {
    id: 'pan-checker-quark',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/pan-link-checker/quark`,
    name: '夸克网盘分享链接批量有效性检测',
    desc: '批量排查夸克网盘资源链接是否失效或被和谐，自动去重参数并预览公开文件列表',
    tag: '夸克网盘',
    icon: 'Link2',
  },
  'pan-checker-feishu': {
    id: 'pan-checker-feishu',
    kind: 'tool',
    url: `${ZISUDA_ORIGIN}/tools/pan-link-checker/feishu`,
    name: '飞书云文档与多维表格权限批量检测',
    desc: '批量核查飞书文档、知识库与多维表格链接访问状态，快速发现未公开或失效页面',
    tag: '飞书文档',
    icon: 'Link2',
  },
  'skills-hub': {
    id: 'skills-hub',
    kind: 'hub',
    url: `${ZISUDA_ORIGIN}/skills`,
    name: '资速达 Agent Skill 实战技能库',
    desc: '收录覆盖代码评审、提示词工程、SEO 写作与增长运营的开放规范 Skill，兼容主流 AI 编程工具',
    tag: 'Agent Skills',
    icon: 'WandSparkles',
  },
  'skill-auditor': {
    id: 'skill-auditor',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/agent-skill-auditor`,
    name: 'Agent Skill 安全与规范质检官',
    desc: '安装第三方 Skill 前静态只读扫雷供应链投毒、提示注入与 agentskills.io 规范缺陷',
    tag: 'Skill',
    icon: 'ShieldAlert',
  },
  'skill-code-review': {
    id: 'skill-code-review',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/code-review-pro`,
    name: '代码评审官 Skill（四级缺陷深审）',
    desc: '结合完整调用上下文按正确性、安全、并发与性能深审改动，逐条定位并输出修复补丁',
    tag: 'Skill',
    icon: 'Code2',
  },
  'skill-prompt': {
    id: 'skill-prompt',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/prompt-polisher`,
    name: '提示词优化器 Skill（六维诊断重构）',
    desc: '诊断系统提示词歧义、规则冲突与注入风险，产出结构化改写版及三组对照回归测试集',
    tag: 'Skill',
    icon: 'SlidersHorizontal',
  },
  'skill-seo-writer': {
    id: 'skill-seo-writer',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/seo-article-writer`,
    name: 'SEO 长文写作与 TDK 规划 Skill',
    desc: '围绕主词拆解搜索意图与 SERP 缺口，产出结构化长文、TDK 标签与站内内链建议',
    tag: 'Skill',
    icon: 'Search',
  },
  'skill-xhs-teardown': {
    id: 'skill-xhs-teardown',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/xhs-note-teardown`,
    name: '小红书爆款笔记拆解与仿写 Skill',
    desc: '从选题切口、首屏钩子到封面图文五层打分拆解，合规生成三套差异化原创仿写方案',
    tag: 'Skill',
    icon: 'BookOpen',
  },
  'skill-wechat-headline': {
    id: 'skill-wechat-headline',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/wechat-headline-lab`,
    name: '公众号标题实验室与限流排查 Skill',
    desc: '按五种模型批量产出 20 个公众号候选标题，量化评估打开率驱动力并排查违禁词风险',
    tag: 'Skill',
    icon: 'PenLine',
  },
  'skill-short-video': {
    id: 'skill-short-video',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/short-video-storyboard`,
    name: '短视频逐秒分镜脚本与口播 Skill',
    desc: '从一句话选题产出带景别运镜、黄金三秒、口播时长校验与违禁词排查的分镜拍摄表',
    tag: 'Skill',
    icon: 'Film',
  },
  'skill-product-copy': {
    id: 'skill-product-copy',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/product-detail-copy`,
    name: '电商详情页文案与广告法合规 Skill',
    desc: '将商品参数转化为 FABE 买点与促单结构，自动排查极限词与违规功效宣称',
    tag: 'Skill',
    icon: 'ShoppingBag',
  },
  'skill-cross-border': {
    id: 'skill-cross-border',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/cross-border-picker`,
    name: '跨境选品利润与合规评估 Skill',
    desc: '围绕亚马逊 FBA、Temu 与独立站建立完整单位经济模型并核查目的国认证要求',
    tag: 'Skill',
    icon: 'Globe',
  },
  'skill-private-domain': {
    id: 'skill-private-domain',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/private-domain-sop`,
    name: '企微私域成交与社群运营 SOP Skill',
    desc: '核算获客与复购漏斗，落地 72 小时破冰清单、企微标签分层与防封合规自检表',
    tag: 'Skill',
    icon: 'MessagesSquare',
  },
  'skill-meeting-minutes': {
    id: 'skill-meeting-minutes',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/meeting-minutes`,
    name: '会议纪要提炼与权责待办 Skill',
    desc: '把语音转写与群聊记录降噪提纯为一页高管摘要，清晰区分决议、负责人与未决风险',
    tag: 'Skill',
    icon: 'FileText',
  },
  'skill-competitor-radar': {
    id: 'skill-competitor-radar',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/competitor-radar`,
    name: '竞品雷达与行业对比矩阵 Skill',
    desc: '围绕产品定位、定价带宽与用户口碑做证据化拆解，输出横向对比矩阵与差异化机会卡',
    tag: 'Skill',
    icon: 'Compass',
  },
  'skill-contract-reviewer': {
    id: 'skill-contract-reviewer',
    kind: 'skill',
    url: `${ZISUDA_ORIGIN}/skills/contract-risk-reviewer`,
    name: '商务合同风险排雷与红线改写 Skill',
    desc: '扫描软件外包、商务合作与采购协议漏洞，按红黄绿分级输出可替换条款与谈判底线',
    tag: 'Skill',
    icon: 'Scale',
  },
  'post-xhs-minitool': {
    id: 'post-xhs-minitool',
    kind: 'post',
    url: `${ZISUDA_ORIGIN}/post/xiaohongshu-minitool-builder-hub-ai-side-hustle`,
    name: '小红书小工具 AI 开发与上架指南',
    desc: '公开实操指南：零服务器搭配 WorkBuddy / Claude Code / Codex 与官方 Skill 三步上架小红书轻应用',
    tag: '公开指南',
    icon: 'BookOpen',
  },
  'tools-hub': {
    id: 'tools-hub',
    kind: 'hub',
    url: `${ZISUDA_ORIGIN}/tools`,
    name: '资速达在线效率工具箱',
    desc: '23 款纯本地免费在线工具，涵盖品牌视觉、SVG 工程、AI 办公、自媒体创作与电商运营',
    tag: '工具目录',
    icon: 'Wrench',
  },
};

const HOME_TOOL_IDS: ZisudaResourceId[] = [
  'svg-optimizer',
  'app-icon-suite',
  'brand-qr',
  'mockup-studio',
];

const CATEGORY_TOOL_MAP: Record<string, ZisudaResourceId[]> = {
  aigc: ['ai-prompt', 'ai-md-word', 'skills-hub'],
  tools: ['svg-optimizer', 'app-icon-suite', 'mockup-studio'],
  social: ['cover-safe-zone', 'md-social', 'skill-xhs-teardown'],
  consumerBrands: ['brand-qr', 'banned-words', 'product-title'],
  cosmetic: ['banned-words', 'cover-safe-zone', 'brand-qr'],
  goldJewelry: ['banned-words', 'brand-qr', 'image-batch'],
  automotive: ['skill-competitor-radar', 'banned-words', 'mockup-studio'],
  company: ['mermaid-studio', 'local-pdf', 'brand-qr'],
  pay: ['brand-qr', 'local-pdf', 'svg-optimizer'],
  school: ['ai-md-word', 'mermaid-studio', 'local-pdf'],
  airline: ['local-pdf', 'image-batch', 'brand-qr'],
  weather: ['svg-optimizer', 'image-batch', 'app-icon-suite'],
  flags: ['svg-optimizer', 'image-batch', 'app-icon-suite'],
  other: ['svg-optimizer', 'app-icon-suite', 'brand-qr'],
};

/**
 * 精准品牌 slug 映射：覆盖线上真实自然搜索 Top 高流量页与强工作流承接品牌。
 * 命中的详情页与目标工具/Skill/公开文章存在直接业务承接，输出正常 rel="noopener"；
 * 未命中的长尾品牌页回退至分类映射并加 nofollow，避免全站模板化外链泛滥。
 */
const SLUG_TOOL_MAP: Record<string, ZisudaResourceId[]> = {
  // 国产大模型与 AI 创作
  deepseek: ['ai-md-word', 'ai-prompt'],
  'deepseek-wordmark': ['ai-md-word', 'ai-prompt'],
  jimeng: ['ai-prompt', 'mockup-studio'],
  kling: ['ai-prompt', 'mockup-studio'],
  doubao: ['ai-prompt', 'ai-md-word'],
  coze: ['ai-prompt', 'skills-hub'],
  kimiai: ['ai-md-word', 'mermaid-studio'],
  kimi: ['ai-md-word', 'mermaid-studio'],
  qwen: ['ai-md-word', 'ai-prompt'],
  midjourney: ['ai-prompt', 'image-batch'],

  // 海外 AI 与 Agent 编程生态
  claude: ['skills-hub', 'mermaid-studio'],
  'claude-ai-icon': ['skills-hub', 'mermaid-studio'],
  'claude-code': ['skills-hub', 'skill-auditor'],
  anthropic: ['skills-hub', 'skill-prompt'],
  gemini: ['skills-hub', 'ai-md-word'],
  'gemini-cli': ['skills-hub', 'skill-auditor'],
  'gemini-google': ['skills-hub', 'ai-md-word'],
  'google-gemini': ['skills-hub', 'ai-md-word'],
  openai: ['ai-md-word', 'skill-prompt'],
  'openai-chatgpt': ['ai-md-word', 'skill-prompt'],
  chatgpt: ['ai-md-word', 'skill-prompt'],
  'codex-light': ['skills-hub', 'skill-code-review'],
  'codex-openai': ['skills-hub', 'skill-code-review'],
  devin: ['skills-hub', 'skill-code-review'],
  cursor: ['skills-hub', 'skill-code-review'],
  'cursor-dark': ['skills-hub', 'skill-code-review'],
  'cursor-light': ['skills-hub', 'skill-code-review'],
  github: ['mockup-studio', 'skill-code-review'],
  githubcopilot: ['skills-hub', 'skill-code-review'],
  workbuddy: ['post-xhs-minitool', 'skills-hub'],

  // 自媒体与社媒平台（工具 + Skill + 公开指南）
  xiaohongshu: ['cover-safe-zone', 'post-xhs-minitool'],
  douyin: ['cover-safe-zone', 'skill-short-video'],
  shipinghao: ['cover-safe-zone', 'skill-short-video'],
  kuaishou: ['cover-safe-zone', 'skill-short-video'],
  bilibili: ['cover-safe-zone', 'mockup-studio'],
  weixin: ['md-social', 'title-length'],
  wechat: ['md-social', 'title-length'],
  gongzhonghao: ['md-social', 'skill-wechat-headline'],
  qiyeweixin: ['brand-qr', 'skill-private-domain'],
  zhihu: ['md-social', 'mermaid-studio'],
  weibo: ['title-length', 'screenshot-stitch'],
  tiktok: ['cover-safe-zone', 'product-title'],

  // 电商与消费品牌（工具 + 电商/竞品 Skill）
  taobao: ['product-title', 'skill-product-copy'],
  jd: ['product-title', 'banned-words'],
  'tiktok-shop': ['product-title', 'skill-cross-border'],
  shopee: ['skill-cross-border', 'seller-fee'],
  amazon: ['product-title', 'skill-cross-border'],
  mixue: ['brand-qr', 'skill-competitor-radar'],
  dji: ['mockup-studio', 'skill-competitor-radar'],
  byd: ['skill-competitor-radar', 'banned-words'],
  xpeng: ['skill-competitor-radar', 'mockup-studio'],

  // 支付与金融银行（线上高流量：投标/汇报/合同/引导物料场景）
  alipay: ['brand-qr', 'svg-optimizer'],
  weixinpay: ['brand-qr', 'svg-optimizer'],
  'wechat-pay': ['brand-qr', 'svg-optimizer'],
  cmb: ['local-pdf', 'skill-contract-reviewer'],
  icbc: ['local-pdf', 'mermaid-studio'],
  ccb: ['local-pdf', 'mermaid-studio'],
  comm: ['local-pdf', 'brand-qr'],
  spdb: ['local-pdf', 'brand-qr'],
  abc: ['local-pdf', 'brand-qr'],
  citic: ['local-pdf', 'skill-contract-reviewer'],
  chinalife: ['local-pdf', 'brand-qr'],

  // 通信、能源与央国企（线上 Top 流量：PPT 汇报/方案架构图/PDF 资料）
  chinamobile: ['mermaid-studio', 'local-pdf'],
  chinatelecom: ['mermaid-studio', 'local-pdf'],
  chinaunicom: ['mermaid-studio', 'local-pdf'],
  stategrid: ['mermaid-studio', 'local-pdf'],
  csg: ['mermaid-studio', 'local-pdf'],
  chinarailway: ['mermaid-studio', 'local-pdf'],
  sinopec: ['mermaid-studio', 'local-pdf'],

  // 热门高校校徽（论文公式转 Word / 答辩架构图 / 简历 PDF）
  thu: ['ai-md-word', 'mermaid-studio'],
  sdu: ['ai-md-word', 'local-pdf'],
  xmu: ['ai-md-word', 'mermaid-studio'],
  hust: ['ai-md-word', 'mermaid-studio'],
  gxu: ['ai-md-word', 'local-pdf'],

  // 网盘、文档协作与搜索（精确命中分平台检测页）
  baidupan: ['pan-checker-baidu', 'local-pdf'],
  quarkpan: ['pan-checker-quark', 'local-pdf'],
  feishu: ['pan-checker-feishu', 'skill-meeting-minutes'],
  'lark-badge': ['pan-checker-feishu', 'skill-meeting-minutes'],
  baidu: ['skill-seo-writer', 'mermaid-studio'],

  // 前端框架、设计与全端打包
  'react-light': ['svg-optimizer', 'app-icon-suite'],
  vue: ['svg-optimizer', 'app-icon-suite'],
  vuedotjs: ['svg-optimizer', 'app-icon-suite'],
  'nextjs-icon-dark': ['svg-optimizer', 'app-icon-suite'],
  tailwindcss: ['svg-optimizer', 'mockup-studio'],
  tailwind: ['svg-optimizer', 'mockup-studio'],
  typescript: ['svg-optimizer', 'skill-code-review'],
  figma: ['svg-optimizer', 'mockup-studio'],
  iconfont: ['svg-optimizer', 'app-icon-suite'],
  chrome: ['app-icon-suite', 'mockup-studio'],
  'google-chrome': ['app-icon-suite', 'mockup-studio'],
  'chrome-web-store': ['app-icon-suite', 'mockup-studio'],
  edge: ['app-icon-suite', 'mockup-studio'],
  safari: ['app-icon-suite', 'mockup-studio'],
  apple: ['app-icon-suite', 'mockup-studio'],
  ios: ['app-icon-suite', 'mockup-studio'],
  android: ['app-icon-suite', 'mockup-studio'],
};

const AI_DOC_TOOL_MAP: Record<AiDocSlug, ZisudaResourceId[]> = {
  skills: ['skills-hub', 'skill-auditor', 'skill-prompt'],
  mcp: ['skills-hub', 'skill-code-review', 'svg-optimizer'],
  api: ['svg-optimizer', 'app-icon-suite', 'mermaid-studio'],
};

/** 仅默认简体中文站点展示资速达生态挂载，保持外语页面语种纯净 */
export function isZisudaLocaleEnabled(locale: Locale): boolean {
  return locale === 'zh-CN';
}

function resolveItems(ids: ZisudaResourceId[], follow: boolean): ZisudaResolvedLink[] {
  return ids.map((id) => ({ ...ZISUDA_RESOURCES[id], follow }));
}

export function getExplorerEcosystemSection(
  locale: Locale,
  activeCategory: string,
  activeCategoryName: string
): ZisudaSectionData | null {
  if (!isZisudaLocaleEnabled(locale)) return null;

  if (activeCategory === 'all') {
    return {
      eyebrow: '配套免费工具 · 资速达',
      title: '下载标志后的常用视觉与工程工具',
      desc: '均在浏览器本地运行、免登录即可使用，直接衔接 SVG 压缩、全端图标打包、品牌二维码与截图样机美化。',
      moreLabel: '查看全部 23 款工具',
      moreUrl: `${ZISUDA_ORIGIN}/tools`,
      moreFollow: true,
      items: resolveItems(HOME_TOOL_IDS, true),
    };
  }

  const ids = CATEGORY_TOOL_MAP[activeCategory] ?? CATEGORY_TOOL_MAP.other;
  const moreUrl =
    activeCategory === 'aigc' ? `${ZISUDA_ORIGIN}/skills` : `${ZISUDA_ORIGIN}/tools`;
  const moreLabel =
    activeCategory === 'aigc' ? '浏览全部 Agent Skills' : '查看全部免费工具';

  return {
    eyebrow: '配套工具与技能 · 资速达',
    title: `${activeCategoryName}标志常用的下游配套工具`,
    desc: '围绕该分类常见的设计排版、内容发布与研发落地场景精选，开箱即用。',
    moreLabel,
    moreUrl,
    moreFollow: true,
    items: resolveItems(ids, true),
  };
}

export interface DetailEcosystemData {
  eyebrow: string;
  title: string;
  desc: string;
  moreLabel: string;
  moreUrl: string;
  moreFollow: boolean;
  isExactMatch: boolean;
  items: ZisudaResolvedLink[];
  postDownloadHeading: string;
}

export function getDetailEcosystemSection(
  locale: Locale,
  slug: string,
  category: string,
  brandName: string
): DetailEcosystemData | null {
  if (!isZisudaLocaleEnabled(locale)) return null;

  const exactIds = SLUG_TOOL_MAP[slug.toLowerCase()];
  const isExactMatch = Boolean(exactIds && exactIds.length > 0);
  const categoryIds = CATEGORY_TOOL_MAP[category] ?? CATEGORY_TOOL_MAP.other;
  const pickedIds = isExactMatch ? exactIds : categoryIds.slice(0, 2);

  // 仅精准匹配的重点品牌详情页输出正常外链；长尾详情页保留体验与引流，链接加 nofollow
  const follow = isExactMatch;
  const usesSkillsMore = pickedIds.some((id) => ZISUDA_RESOURCES[id].kind === 'skill' || id === 'skills-hub');

  return {
    eyebrow: '配套工具与技能 · 资速达',
    title: `使用 ${brandName} 标志后的下一步工具`,
    desc: '直接衔接该品牌常见的下游制作场景：本地浏览器工具免登录可用，实战 Skill 兼容主流 AI 编程助手。',
    moreLabel: usesSkillsMore ? '浏览资速达 Skill 库' : '查看全部 23 款免费工具',
    moreUrl: usesSkillsMore ? `${ZISUDA_ORIGIN}/skills` : `${ZISUDA_ORIGIN}/tools`,
    moreFollow: follow,
    isExactMatch,
    items: resolveItems(pickedIds, follow),
    postDownloadHeading: `已获取 ${brandName} 标志，顺手用这些配套工具：`,
  };
}

export function getAiDocEcosystemSection(locale: Locale, docSlug: AiDocSlug): ZisudaSectionData | null {
  if (!isZisudaLocaleEnabled(locale)) return null;

  const ids = AI_DOC_TOOL_MAP[docSlug] ?? AI_DOC_TOOL_MAP.skills;
  const isSkillFocused = docSlug === 'skills' || docSlug === 'mcp';

  return {
    eyebrow: '配套生态 · 资速达',
    title: isSkillFocused ? '更多开箱即用的实战 Skill' : '配套 SVG 与图标工程工具',
    desc: isSkillFocused
      ? '面向 Claude Code、Gemini、Codex 与 Devin 的中文实战技能包，与 LogoHub 开放协议互补。'
      : '调用 API 获取矢量标志后，可配合本地工具批量压缩 SVG、生成全端图标套件或导出架构图。',
    moreLabel: isSkillFocused ? '访问资速达 Skill 库' : '查看全部免费工具',
    moreUrl: isSkillFocused ? `${ZISUDA_ORIGIN}/skills` : `${ZISUDA_ORIGIN}/tools`,
    moreFollow: true,
    items: resolveItems(ids, true),
  };
}

export interface FooterEcosystemLink {
  href: string;
  label: string;
  follow: boolean;
}

/**
 * 页脚关联生态入口：仅在中文版展示，且只在首页保留正常链接权重，
 * 所有非首页的页脚统一附加 nofollow，避免上万页面重复 sitewide 传权。
 */
export function getFooterEcosystemLinks(
  locale: Locale,
  currentBarePath: string
): { title: string; links: FooterEcosystemLink[] } | null {
  if (!isZisudaLocaleEnabled(locale)) return null;
  const isHome = currentBarePath === '/';
  return {
    title: '关联工具',
    links: [
      { href: `${ZISUDA_ORIGIN}/tools`, label: '资速达免费工具箱', follow: isHome },
      { href: `${ZISUDA_ORIGIN}/skills`, label: 'Agent Skill 技能库', follow: isHome },
      { href: `${ZISUDA_ORIGIN}/yuan-ma`, label: '开源源码专区', follow: isHome },
      { href: `${ZISUDA_ORIGIN}/`, label: '资速达官网', follow: isHome },
    ],
  };
}

export function externalRel(follow: boolean): string {
  return follow ? 'noopener' : 'noopener nofollow';
}

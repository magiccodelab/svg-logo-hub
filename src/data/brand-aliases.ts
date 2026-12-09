// 品牌多维度搜索别名（Aliases）与 AI 置信度过滤（“宁缺毋滥，拒绝硬翻”）数据层。
// 统一管理：
// 1. 内置精选高频品牌词典（CURATED_BRAND_ENRICHMENTS）：覆盖国内外耳熟能详的品牌俗称、简称、黑话及高频小众开源工具；
// 2. AI 批量增强产物（src/data/ai-brands.json）：由 scripts/ai/enrich-brands.ts 批量生成并持久化。
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { z } from 'zod';

export const AI_BRANDS_FILE = resolve(process.cwd(), 'src/data/ai-brands.json');

export const brandEnrichmentItemSchema = z.object({
  original_name: z.string().trim().optional(),
  has_common_zh: z.boolean(),
  zh_name: z.string().trim().min(1).nullable(),
  ja_name: z.string().trim().min(1).nullable().optional(),
  aliases: z.array(z.string().trim().min(1)).default([]),
  category_tags: z.array(z.string().trim().min(1)).default([]),
});

export type BrandEnrichmentItem = z.infer<typeof brandEnrichmentItemSchema>;

export const brandEnrichmentFileSchema = z.object({
  version: z.number().int().default(1),
  updatedAt: z.string().optional(),
  count: z.number().int().optional(),
  items: z.record(z.string().min(1), brandEnrichmentItemSchema),
});

/**
 * 精选高频品牌与开源项目知识库：
 * - 知名品牌（has_common_zh: true）：提供国内公认中文名/俗称（zh_name）与多维搜索别名（aliases）；
 * - 小众/纯英文开源项目（has_common_zh: false）：zh_name 严格为 null，拒绝生硬机翻，靠中文分类标签（category_tags）实现功能词关联检索。
 */
export const CURATED_BRAND_ENRICHMENTS: Record<string, BrandEnrichmentItem> = {
  // === 游戏与娱乐平台 ===
  'rockstar-games': {
    original_name: 'Rockstar Games',
    has_common_zh: true,
    zh_name: 'R星',
    ja_name: 'ロックスター・ゲームス',
    aliases: ['R星', '阿星', '摇滚之星', 'GTA公司', 'Rockstar', 'Rockstar Games'],
    category_tags: ['游戏公司', '电子游戏', '主机游戏'],
  },
  rockstar: {
    original_name: 'Rockstar Games',
    has_common_zh: true,
    zh_name: 'R星',
    ja_name: 'ロックスター・ゲームス',
    aliases: ['R星', '阿星', '摇滚之星', 'GTA公司', 'Rockstar Games'],
    category_tags: ['游戏公司', '电子游戏', '主机游戏'],
  },
  steam: {
    original_name: 'Steam',
    has_common_zh: true,
    zh_name: '蒸汽平台',
    ja_name: 'スチーム',
    aliases: ['蒸汽平台', 'G胖', 'Steam游戏平台', 'V社平台'],
    category_tags: ['游戏平台', '数字发行', '电子游戏'],
  },
  valve: {
    original_name: 'Valve',
    has_common_zh: true,
    zh_name: 'V社',
    ja_name: 'バルブ',
    aliases: ['V社', '维尔福', 'G胖公司', 'Valve Corporation'],
    category_tags: ['游戏公司', '电子游戏', 'Steam'],
  },
  blizzard: {
    original_name: 'Blizzard',
    has_common_zh: true,
    zh_name: '暴雪',
    ja_name: 'ブリザード',
    aliases: ['暴雪', '暴雪娱乐', '暴雪游戏', 'Blizzard Entertainment'],
    category_tags: ['游戏公司', '电子游戏', '网络游戏'],
  },
  ubisoft: {
    original_name: 'Ubisoft',
    has_common_zh: true,
    zh_name: '育碧',
    ja_name: 'ユービーアイソフト',
    aliases: ['育碧', '阿育', '土豆服务器', 'Ubisoft Entertainment'],
    category_tags: ['游戏公司', '电子游戏', '主机游戏'],
  },
  ea: {
    original_name: 'EA',
    has_common_zh: true,
    zh_name: '美国艺电',
    ja_name: 'エレクトロニック・アーツ',
    aliases: ['美国艺电', '艺电', 'EA游戏', 'Electronic Arts'],
    category_tags: ['游戏公司', '电子游戏', '体育游戏'],
  },
  'electronic-arts': {
    original_name: 'Electronic Arts',
    has_common_zh: true,
    zh_name: '美国艺电',
    ja_name: 'エレクトロニック・アーツ',
    aliases: ['美国艺电', '艺电', 'EA', 'EA游戏'],
    category_tags: ['游戏公司', '电子游戏', '体育游戏'],
  },
  nintendo: {
    original_name: 'Nintendo',
    has_common_zh: true,
    zh_name: '任天堂',
    ja_name: '任天堂',
    aliases: ['任天堂', '老任', '红白机', 'Switch'],
    category_tags: ['游戏公司', '游戏主机', '电子游戏'],
  },
  playstation: {
    original_name: 'PlayStation',
    has_common_zh: true,
    zh_name: '索尼互动娱乐',
    ja_name: 'プレイステーション',
    aliases: ['PS', 'PS5', 'PS4', '索尼PlayStation', '索系'],
    category_tags: ['游戏主机', '电子游戏', '索尼'],
  },
  xbox: {
    original_name: 'Xbox',
    has_common_zh: true,
    zh_name: '微软Xbox',
    ja_name: 'エックスボックス',
    aliases: ['XGP', '微软游戏机', 'Xbox Series'],
    category_tags: ['游戏主机', '电子游戏', '微软'],
  },
  'riot-games': {
    original_name: 'Riot Games',
    has_common_zh: true,
    zh_name: '拳头游戏',
    ja_name: 'ライアットゲームズ',
    aliases: ['拳头游戏', '拳头公司', 'Riot', '英雄联盟公司'],
    category_tags: ['游戏公司', '电子竞技', '网络游戏'],
  },
  'epicgames-icon-light': {
    original_name: 'Epic Games',
    has_common_zh: true,
    zh_name: 'Epic游戏商城',
    ja_name: 'エピックゲームズ',
    aliases: ['E宝', 'Epic商城', '虚幻引擎公司', 'Epic Games'],
    category_tags: ['游戏平台', '游戏引擎', '电子游戏'],
  },

  // === 社交媒体与内容社区 ===
  bilibili: {
    original_name: 'Bilibili',
    has_common_zh: true,
    zh_name: '哔哩哔哩',
    ja_name: 'ビリビリ',
    aliases: ['B站', '小破站', '哔哩哔哩弹幕网', 'Bilibili'],
    category_tags: ['视频网站', '弹幕视频', '二次元社区'],
  },
  youtube: {
    original_name: 'YouTube',
    has_common_zh: true,
    zh_name: '油管',
    ja_name: 'ユーチューブ',
    aliases: ['油管', 'YouTube视频', 'YT'],
    category_tags: ['视频平台', '流媒体', '视频分享'],
  },
  twitter: {
    original_name: 'Twitter',
    has_common_zh: true,
    zh_name: '推特',
    ja_name: 'ツイッター',
    aliases: ['推特', '小蓝鸟', 'X'],
    category_tags: ['社交媒体', '微博客', '社交网络'],
  },
  x: {
    original_name: 'X',
    has_common_zh: true,
    zh_name: '推特',
    ja_name: 'エックス（旧Twitter）',
    aliases: ['推特', 'Twitter', 'X平台', '小蓝鸟'],
    category_tags: ['社交媒体', '微博客', '社交网络'],
  },
  telegram: {
    original_name: 'Telegram',
    has_common_zh: true,
    zh_name: '电报',
    ja_name: 'テレグラム',
    aliases: ['电报', 'TG', '纸飞机'],
    category_tags: ['即时通讯', '加密聊天', '社交软件'],
  },
  github: {
    original_name: 'GitHub',
    has_common_zh: true,
    zh_name: 'GitHub',
    ja_name: 'ギットハブ',
    aliases: ['吉特哈布', '同性交友网站', '代码托管', 'GH'],
    category_tags: ['代码托管', '开源社区', 'Git仓库'],
  },
  reddit: {
    original_name: 'Reddit',
    has_common_zh: true,
    zh_name: '红迪',
    ja_name: 'レディット',
    aliases: ['红迪', '红迪网', '美国贴吧'],
    category_tags: ['社区论坛', '社交新闻', '内容社区'],
  },
  twitch: {
    original_name: 'Twitch',
    has_common_zh: true,
    zh_name: '老鼠台',
    ja_name: 'ツイッチ',
    aliases: ['老鼠台', 'Twitch直播'],
    category_tags: ['游戏直播', '直播平台', '流媒体'],
  },
  spotify: {
    original_name: 'Spotify',
    has_common_zh: true,
    zh_name: '声破天',
    ja_name: 'スポティファイ',
    aliases: ['声破天', 'Spotify音乐'],
    category_tags: ['音乐流媒体', '在线音乐', '播客'],
  },
  'netflix-icon': {
    original_name: 'Netflix',
    has_common_zh: true,
    zh_name: '奈飞',
    ja_name: 'ネットフリックス',
    aliases: ['奈飞', '网飞', 'Netflix流媒体'],
    category_tags: ['流媒体', '影视平台', '在线视频'],
  },
  'instagram-icon': {
    original_name: 'Instagram',
    has_common_zh: true,
    zh_name: 'INS',
    ja_name: 'インスタグラム',
    aliases: ['INS', 'IG', '照片墙'],
    category_tags: ['图片社交', '社交媒体', '短视频'],
  },
  'facebook-icon': {
    original_name: 'Facebook',
    has_common_zh: true,
    zh_name: '脸书',
    ja_name: 'フェイスブック',
    aliases: ['脸书', 'FB', '面书'],
    category_tags: ['社交网络', '社交媒体', 'Meta'],
  },
  'whatsapp-icon': {
    original_name: 'WhatsApp',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ワッツアップ',
    aliases: ['WA', 'WhatsApp聊天'],
    category_tags: ['即时通讯', '跨国聊天', '社交软件'],
  },
  discord: {
    original_name: 'Discord',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ディスコード',
    aliases: ['DC', 'DC群', 'Discord语音'],
    category_tags: ['语音社区', '游戏开黑', '即时通讯'],
  },
  wikipedia: {
    original_name: 'Wikipedia',
    has_common_zh: true,
    zh_name: '维基百科',
    ja_name: 'ウィキペディア',
    aliases: ['维基', 'Wiki', '百科全书'],
    category_tags: ['在线百科', '知识库', '维基'],
  },

  // === 科技巨头与硬件芯片 ===
  'nvidia-icon-light': {
    original_name: 'NVIDIA',
    has_common_zh: true,
    zh_name: '英伟达',
    ja_name: 'エヌビディア',
    aliases: ['英伟达', '老黄', 'N卡', '绿厂', 'NVIDIA'],
    category_tags: ['GPU芯片', '人工智能硬件', '显卡半导体'],
  },
  amd: {
    original_name: 'AMD',
    has_common_zh: true,
    zh_name: '超威半导体',
    ja_name: 'エーエムディー',
    aliases: ['超威半导体', '超威', '苏妈', 'A卡', '红厂'],
    category_tags: ['CPU处理器', 'GPU显卡', '半导体芯片'],
  },
  intel: {
    original_name: 'Intel',
    has_common_zh: true,
    zh_name: '英特尔',
    ja_name: 'インテル',
    aliases: ['英特尔', '牙膏厂', '蓝厂', '酷睿'],
    category_tags: ['CPU处理器', '半导体芯片', '硬件制造'],
  },
  qualcomm: {
    original_name: 'Qualcomm',
    has_common_zh: true,
    zh_name: '高通',
    ja_name: 'クアルコム',
    aliases: ['高通', '骁龙', 'Snapdragon'],
    category_tags: ['移动芯片', '通信半导体', '处理器'],
  },
  tsmc: {
    original_name: 'TSMC',
    has_common_zh: true,
    zh_name: '台积电',
    ja_name: 'ティーエスエムシー',
    aliases: ['台积电', '积体电路制造'],
    category_tags: ['晶圆代工', '半导体制造', '芯片代工'],
  },
  apple: {
    original_name: 'Apple',
    has_common_zh: true,
    zh_name: '苹果',
    ja_name: 'アップル',
    aliases: ['苹果', '苹果公司', 'iPhone', 'Mac'],
    category_tags: ['消费电子', '智能手机', '操作系统'],
  },
  microsoft: {
    original_name: 'Microsoft',
    has_common_zh: true,
    zh_name: '微软',
    ja_name: 'マイクロソフト',
    aliases: ['微软', '巨硬', 'MS', 'Windows'],
    category_tags: ['操作系统', '云计算', '办公软件'],
  },
  google: {
    original_name: 'Google',
    has_common_zh: true,
    zh_name: '谷歌',
    ja_name: 'グーグル',
    aliases: ['谷歌', 'Google搜索', 'Alphabet'],
    category_tags: ['搜索引擎', '互联网巨头', '云计算'],
  },
  amazon: {
    original_name: 'Amazon',
    has_common_zh: true,
    zh_name: '亚马逊',
    ja_name: 'アマゾン',
    aliases: ['亚马逊', 'Amazon电商'],
    category_tags: ['跨境电商', '云计算', '零售科技'],
  },
  aws: {
    original_name: 'AWS',
    has_common_zh: true,
    zh_name: '亚马逊云科技',
    ja_name: 'アマゾン ウェブ サービス',
    aliases: ['亚马逊云', '亚马逊云科技', 'Amazon Web Services'],
    category_tags: ['云计算', '云服务商', '基础设施'],
  },

  // === AI 与大模型生态 ===
  openai: {
    original_name: 'OpenAI',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'オープンエーアイ',
    aliases: ['ChatGPT公司', 'GPT', 'OpenAI大模型'],
    category_tags: ['人工智能', '大语言模型', '生成式AI'],
  },
  chatgpt: {
    original_name: 'ChatGPT',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'チャットジーピーティー',
    aliases: ['GPT', 'OpenAI ChatGPT', 'GPT-4'],
    category_tags: ['AI对话助手', '大语言模型', '人工智能'],
  },
  claude: {
    original_name: 'Claude',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'クロード',
    aliases: ['Anthropic Claude', 'Claude大模型', 'Claude Code'],
    category_tags: ['AI对话助手', '大语言模型', '编程AI'],
  },
  deepseek: {
    original_name: 'DeepSeek',
    has_common_zh: true,
    zh_name: '深度求索',
    ja_name: 'ディープシーク',
    aliases: ['深度求索', 'DS大模型', 'DeepSeek-R1'],
    category_tags: ['开源大模型', '人工智能', '推理模型'],
  },
  midjourney: {
    original_name: 'Midjourney',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ミッドジャーニー',
    aliases: ['MJ', 'MJ绘画'],
    category_tags: ['AI绘画', '图像生成', 'AIGC工具'],
  },
  huggingface: {
    original_name: 'Hugging Face',
    has_common_zh: true,
    zh_name: '抱抱脸',
    ja_name: 'ハギングフェイス',
    aliases: ['抱抱脸', 'HF', 'Hugging Face'],
    category_tags: ['AI开源社区', '模型托管', '机器学习'],
  },

  // === 云原生、数据库与高频开发工具（含小众/纯英文开源项目示范） ===
  kubernetes: {
    original_name: 'Kubernetes',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'クーベネティス',
    aliases: ['K8s', 'Kube'],
    category_tags: ['容器编排', '云原生', '集群管理'],
  },
  docker: {
    original_name: 'Docker',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ドッカー',
    aliases: ['Moby'],
    category_tags: ['容器引擎', '容器技术', '云原生', '运维部署'],
  },
  postgresql: {
    original_name: 'PostgreSQL',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ポストグレスキューエル',
    aliases: ['PG', 'Postgres'],
    category_tags: ['关系型数据库', '开源数据库', 'SQL', '象牙数据库'],
  },
  postgres: {
    original_name: 'PostgreSQL',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ポストグレスキューエル',
    aliases: ['PG', 'PostgreSQL'],
    category_tags: ['关系型数据库', '开源数据库', 'SQL'],
  },
  homebrew: {
    original_name: 'Homebrew',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ホームブリュー',
    aliases: ['brew'],
    category_tags: ['包管理器', '命令行工具', 'macOS开发工具'],
  },
  tailwindcss: {
    original_name: 'Tailwind CSS',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'テイルウィンドシーエスエス',
    aliases: ['Tailwind', 'TWCSS'],
    category_tags: ['CSS框架', '原子化CSS', '前端开发'],
  },
  tailwind: {
    original_name: 'Tailwind CSS',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'テイルウィンドシーエスエス',
    aliases: ['Tailwind CSS', 'TWCSS'],
    category_tags: ['CSS框架', '原子化CSS', '前端开发'],
  },
  supabase: {
    original_name: 'Supabase',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'スパベース',
    aliases: [],
    category_tags: ['后端即服务', 'BaaS', '开源Firebase', 'PostgreSQL云服务'],
  },
  vercel: {
    original_name: 'Vercel',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ヴァーセル',
    aliases: ['ZEIT'],
    category_tags: ['前端部署平台', '边缘托管', 'Serverless'],
  },
  raycast: {
    original_name: 'Raycast',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'レイキャスト',
    aliases: [],
    category_tags: ['效率工具', '快捷启动器', 'Mac启动器', 'macOS工具'],
  },
  warp: {
    original_name: 'Warp',
    has_common_zh: false,
    zh_name: null,
    ja_name: 'ワープ',
    aliases: [],
    category_tags: ['终端', '命令行终端', 'Rust开发工具'],
  },

  // === 国内主流互联网品牌补充俗称 ===
  alipay: {
    original_name: 'Alipay',
    has_common_zh: true,
    zh_name: '支付宝',
    ja_name: 'アリペイ',
    aliases: ['蓝绿支付', '蚂蚁支付宝'],
    category_tags: ['移动支付', '数字金融', '电子钱包'],
  },
  weixin: {
    original_name: 'WeChat',
    has_common_zh: true,
    zh_name: '微信',
    ja_name: 'ウィーチャット',
    aliases: ['WeChat', '绿泡泡', '腾讯微信'],
    category_tags: ['即时通讯', '社交平台', '小程序生态'],
  },
  jd: {
    original_name: 'JD.com',
    has_common_zh: true,
    zh_name: '京东',
    ja_name: 'ジンドン',
    aliases: ['JD.com', '狗东', '京东商城'],
    category_tags: ['电子商务', '自营电商', '物流零售'],
  },
  taobao: {
    original_name: 'Taobao',
    has_common_zh: true,
    zh_name: '淘宝',
    ja_name: 'タオバオ',
    aliases: ['淘宝网', '万能的淘宝'],
    category_tags: ['电子商务', '网购平台', '消费零售'],
  },
};

function normalizeLookupKey(value: string): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[\s\-_.·•・()（）【】\[\]|/\\]+/g, '');
}

function stripVariantSlugSuffix(slug: string): string {
  return slug
    .toLowerCase()
    .replace(/[-_](icon|logo|light|dark|badge|wordmark|color|mono)+$/gi, '')
    .replace(/[-_](icon|logo|light|dark|badge|wordmark|color|mono)+$/gi, '');
}

/**
 * 读取 AI 批量生成的品牌增强文件（src/data/ai-brands.json）；缺失或损坏时静默返回空映射。
 */
export function loadAiBrandEnrichments(filePath = AI_BRANDS_FILE): Record<string, BrandEnrichmentItem> {
  if (!existsSync(filePath)) return {};
  try {
    const raw = JSON.parse(readFileSync(filePath, 'utf8'));
    const parsed = brandEnrichmentFileSchema.safeParse(raw);
    if (!parsed.success) return {};
    return parsed.data.items;
  } catch {
    return {};
  }
}

/**
 * 写入 AI 批量生成的品牌增强文件（按 slug 字典序稳定输出）。
 */
export function saveAiBrandEnrichments(
  items: Record<string, BrandEnrichmentItem>,
  filePath = AI_BRANDS_FILE
): void {
  const keys = Object.keys(items).sort();
  const payload = {
    version: 1,
    updatedAt: new Date().toISOString(),
    count: keys.length,
    items: Object.fromEntries(keys.map((k) => [k, items[k]])),
  };
  const tmpPath = `${filePath}.${process.pid}.tmp`;
  writeFileSync(tmpPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  renameSync(tmpPath, filePath);
}

/**
 * 合并 AI 批量产物与内置精选词典（内置精选词典优先级更高，保证核心大牌俗称零偏差）。
 */
export function loadAllBrandEnrichments(filePath = AI_BRANDS_FILE): Record<string, BrandEnrichmentItem> {
  const aiItems = loadAiBrandEnrichments(filePath);
  const merged: Record<string, BrandEnrichmentItem> = { ...aiItems };
  for (const [slug, curated] of Object.entries(CURATED_BRAND_ENRICHMENTS)) {
    const existing = merged[slug];
    if (!existing) {
      merged[slug] = curated;
    } else {
      merged[slug] = {
        ...existing,
        ...curated,
        aliases: Array.from(new Set([...curated.aliases, ...existing.aliases])),
        category_tags: Array.from(new Set([...curated.category_tags, ...existing.category_tags])),
      };
    }
  }
  return merged;
}

/**
 * 按品牌条目查找增强元数据：
 * 1. 优先精确匹配 slug；
 * 2. 若 slug 含 -icon / -light / -logo 等变体后缀，且去除后缀后的主键与品牌展示名一致，则回退匹配主品牌。
 */
export function resolveBrandEnrichment(
  entry: { slug: string; name: string; enName: string },
  enrichments: Record<string, BrandEnrichmentItem>
): BrandEnrichmentItem | undefined {
  if (enrichments[entry.slug]) return enrichments[entry.slug];

  const strippedSlug = stripVariantSlugSuffix(entry.slug);
  if (strippedSlug && strippedSlug !== entry.slug && enrichments[strippedSlug]) {
    const normName = normalizeLookupKey(entry.name);
    const normStripped = normalizeLookupKey(strippedSlug);
    if (normName === normStripped) {
      return enrichments[strippedSlug];
    }
  }
  return undefined;
}

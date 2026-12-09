import type { Locale } from '../i18n/config';

export type UpstreamLicenseType =
  | 'MIT'
  | 'Apache-2.0'
  | 'CC-BY-4.0'
  | 'CC-BY-SA-4.0'
  | 'MIT / CC-BY-NC-4.0'
  | 'CC0-1.0'
  | 'AGPL-3.0'
  | 'Public Domain / CC-BY-SA-4.0'
  | 'Public Attribution';

export interface UpstreamSourceRepo {
  /** 对应 library.generated.json 中的 source 字段 */
  id: string;
  /** GitHub 仓库全名 owner/repo */
  repo: string;
  /** GitHub 仓库主页地址 */
  url: string;
  /** 开源许可证标识（SPDX 或组合声明） */
  license: UpstreamLicenseType;
  /** 许可证原文链接 */
  licenseUrl: string;
  /** 维护者或组织 */
  author: string;
  /** 是否要求显式署名展示 */
  requiresAttribution: boolean;
  /** 覆盖的主要行业或领域（多语言） */
  domain: Record<Locale, string>;
  /** 仓库简介与收录范围说明（多语言） */
  description: Record<Locale, string>;
}

/**
 * 全站引用的 29 个 GitHub 上游开源矢量标志仓库注册表。
 * 统一在 /licenses 页面公开声明仓库来源、维护者署名与开源许可证链接。
 */
export const UPSTREAM_SOURCE_REPOS: UpstreamSourceRepo[] = [
  {
    id: 'thesvg',
    repo: 'glincker/thesvg',
    url: 'https://github.com/glincker/thesvg',
    license: 'MIT',
    licenseUrl: 'https://github.com/glincker/thesvg/blob/main/LICENSE',
    author: 'thesvg.org (glincker)',
    requiresAttribution: true,
    domain: {
      'zh-CN': '全球科技品牌与云服务架构',
      'zh-TW': '全球科技品牌與雲服務架構',
      ja: 'グローバルテック＆クラウドサービス',
      en: 'Global Tech Brands & Cloud Icons',
    },
    description: {
      'zh-CN': '收录数千个科技品牌、云服务组件（AWS / Azure / GCP / Kubernetes）及开发者工具的官方彩色与暗色矢量标志。',
      'zh-TW': '收錄數千個科技品牌、雲服務組件（AWS / Azure / GCP / Kubernetes）及開發者工具的官方彩色與暗色向量標誌。',
      ja: '数千のテクノロジーブランド、クラウドサービス（AWS / Azure / GCP / Kubernetes）、開発ツールの公式SVGロゴコレクション。',
      en: 'Open SVG brand library covering tech brands, developer tools, and cloud architecture icons (AWS, Azure, GCP, Kubernetes).',
    },
  },
  {
    id: 'dashboard-icons',
    repo: 'homarr-labs/dashboard-icons',
    url: 'https://github.com/homarr-labs/dashboard-icons',
    license: 'Apache-2.0',
    licenseUrl: 'https://github.com/homarr-labs/dashboard-icons/blob/main/LICENSE',
    author: 'Homarr Labs',
    requiresAttribution: true,
    domain: {
      'zh-CN': '仪表盘应用与自托管服务',
      'zh-TW': '儀表盤應用與自託管服務',
      ja: 'ダッシュボード＆セルフホストアプリ',
      en: 'Dashboard Apps & Self-Hosted Services',
    },
    description: {
      'zh-CN': '面向服务器面板与智能体的精选软件应用图标库，提供高对比度亮暗双色矢量版本与分类元数据。',
      'zh-TW': '面向伺服器面板與智能體的精選軟體應用圖示庫，提供高對比度亮暗雙色向量版本與分類元資料。',
      ja: 'ダッシュボードおよびAIエージェント向けに厳選されたアプリケーションロゴとダークモード対応SVGアセット。',
      en: 'Curated vector icons and logos for dashboards, homelab services, and AI agents with light and dark variants.',
    },
  },
  {
    id: 'cncf-landscape',
    repo: 'cncf/landscape',
    url: 'https://github.com/cncf/landscape',
    license: 'Apache-2.0',
    licenseUrl: 'https://github.com/cncf/landscape/blob/master/LICENSE',
    author: 'Cloud Native Computing Foundation (CNCF)',
    requiresAttribution: true,
    domain: {
      'zh-CN': '云原生基金会项目与成员企业',
      'zh-TW': '雲原生基金會專案與成員企業',
      ja: 'クラウドネイティブ（CNCF）プロジェクト＆企業',
      en: 'Cloud Native & AI Landscape Projects',
    },
    description: {
      'zh-CN': '云原生计算基金会（CNCF）全景图官方收录的开源基础设施、AI 原生框架、数据库及全球科技成员企业矢量标志。',
      'zh-TW': '雲原生計算基金會（CNCF）全景圖官方收錄的開源基礎設施、AI 原生框架、資料庫及全球科技成員企業向量標誌。',
      ja: 'Cloud Native Computing Foundation（CNCF）ランドスケープに収録されたOSS基盤、AIネイティブ技術、加盟企業の公式SVGロゴ。',
      en: 'Official vector logos of cloud-native projects, AI infrastructure tools, and member organizations from the CNCF Interactive Landscape.',
    },
  },
  {
    id: 'selfhst-icons',
    repo: 'selfhst/icons',
    url: 'https://github.com/selfhst/icons',
    license: 'CC-BY-4.0',
    licenseUrl: 'https://github.com/selfhst/icons/blob/main/LICENSE',
    author: 'selfh.st',
    requiresAttribution: true,
    domain: {
      'zh-CN': '开源软件与私有云生态',
      'zh-TW': '開源軟體與私有雲生態',
      ja: 'オープンソース＆セルフホストソフトウェア',
      en: 'Self-Hosted & Open-Source Software',
    },
    description: {
      'zh-CN': '由 selfh.st 社区维护的开源自托管软件、家庭实验室（Homelab）及云端生产力工具的高精度 SVG 标志集（含暗色适配版）。',
      'zh-TW': '由 selfh.st 社群維護的開源自託管軟體、家庭實驗室（Homelab）及雲端生產力工具的高精度 SVG 標誌集（含暗色適配版）。',
      ja: 'selfh.stが維持管理するセルフホスト型ソフトウェア、Homelab、クラウドツールの高品質SVGロゴコレクション。',
      en: 'Collection of vector icons and logos for self-hosted applications and cloud software maintained by selfh.st under CC BY 4.0.',
    },
  },
  {
    id: 'svglogo',
    repo: 'HeyHuazi/SVGLOGO',
    url: 'https://github.com/HeyHuazi/SVGLOGO',
    license: 'MIT',
    licenseUrl: 'https://github.com/HeyHuazi/SVGLOGO/blob/main/LICENSE',
    author: 'HeyHuazi',
    requiresAttribution: true,
    domain: {
      'zh-CN': '中国互联网、高校、金融与消费品牌',
      'zh-TW': '中國互聯網、高校、金融與消費品牌',
      ja: '中国テック・大学・金融・消費財ブランド',
      en: 'Chinese Brands, Universities & Weather Icons',
    },
    description: {
      'zh-CN': '涵盖国内主流互联网企业、AI 大模型、商业银行、双一流高校校徽、航空公司、消费美妆及国家气象预警标准矢量图标。',
      'zh-TW': '涵蓋國內主流互聯網企業、AI 大模型、商業銀行、雙一流高校校徽、航空公司、消費美妝及國家氣象預警標準向量圖示。',
      ja: '主要テック企業、AI製品、銀行、中国の大学校章、航空会社、コスメ、気象警報シンボルを網羅したSVGライブラリ。',
      en: 'Comprehensive SVG logo library covering Chinese enterprises, AI models, universities, airlines, consumer brands, and weather warning symbols.',
    },
  },
  {
    id: 'vectorlogozone',
    repo: 'VectorLogoZone/vectorlogozone',
    url: 'https://github.com/VectorLogoZone/vectorlogozone',
    license: 'AGPL-3.0',
    licenseUrl: 'https://github.com/VectorLogoZone/vectorlogozone/blob/main/LICENSE.txt',
    author: 'VectorLogoZone',
    requiresAttribution: true,
    domain: {
      'zh-CN': '跨国科技企业与开发者生态',
      'zh-TW': '跨國科技企業與開發者生態',
      ja: 'グローバルIT企業＆SaaSプラットフォーム',
      en: 'Enterprise Tech & SaaS Brands',
    },
    description: {
      'zh-CN': '提供标准化方形图标（Icon）与横版字标（Wordmark）成套矢量文件的企业与开源技术标志库，附带官网与分类标签。',
      'zh-TW': '提供標準化方形圖示（Icon）與橫版字標（Wordmark）成套向量檔案的企業與開源技術標誌庫，附帶官網與分類標籤。',
      ja: '正方形アイコンと横長ワードマークのペアで構成された、IT企業およびオープンソースプロジェクトのSVGロゴ集。',
      en: 'Curated collection of standardized SVG brand icons and horizontal wordmarks with official website references.',
    },
  },
  {
    id: 'svgl',
    repo: 'pheralb/svgl',
    url: 'https://github.com/pheralb/svgl',
    license: 'MIT',
    licenseUrl: 'https://github.com/pheralb/svgl/blob/main/LICENSE',
    author: 'Pablo Hernández (pheralb)',
    requiresAttribution: true,
    domain: {
      'zh-CN': '现代 Web 框架与设计工具',
      'zh-TW': '現代 Web 框架與設計工具',
      ja: 'モダンWebフレームワーク＆デザインツール',
      en: 'Modern Web Frameworks & SaaS Tools',
    },
    description: {
      'zh-CN': '前端与全栈开发者广泛使用的精选品牌 SVG 仓库，包含亮暗主题双版本与带字标横版标志。',
      'zh-TW': '前端與全端開發者廣泛使用的精選品牌 SVG 倉庫，包含亮暗主題雙版本與帶字標橫版標誌。',
      ja: 'Web開発者向けに整理された高品質ブランドSVGライブラリ（ライト/ダークモードおよびワードマーク対応）。',
      en: 'Curated library of brand SVG logos with light/dark theme variants and wordmark assets.',
    },
  },
  {
    id: 'gilbarbara',
    repo: 'gilbarbara/logos',
    url: 'https://github.com/gilbarbara/logos',
    license: 'CC0-1.0',
    licenseUrl: 'https://github.com/gilbarbara/logos/blob/main/LICENSE.txt',
    author: 'Gil Barbara',
    requiresAttribution: false,
    domain: {
      'zh-CN': '经典技术栈与互联网服务',
      'zh-TW': '經典技術棧與互聯網服務',
      ja: '定番技術スタック＆Webサービス',
      en: ' classic Tech Stack & Web Services',
    },
    description: {
      'zh-CN': '采用 CC0 1.0 公共领域贡献声明的经典技术产品、编程语言与互联网平台全彩矢量标志合集。',
      'zh-TW': '採用 CC0 1.0 公共領域貢獻聲明的經典技術產品、程式語言與互聯網平台全彩向量標誌合集。',
      ja: 'CC0 1.0で公開されているプログラミング言語、フレームワーク、WebサービスのフルカラーSVGロゴコレクション。',
      en: ' extensive collection of full-color SVG logos for developer tools, frameworks, and web platforms released under CC0 1.0.',
    },
  },
  {
    id: 'idn-finlogos',
    repo: 'hafidznoor/idn-finlogos',
    url: 'https://github.com/hafidznoor/idn-finlogos',
    license: 'MIT / CC-BY-NC-4.0',
    licenseUrl: 'https://github.com/hafidznoor/idn-finlogos/blob/main/LICENSE-ASSETS',
    author: 'Hafidz Noor Fauzi',
    requiresAttribution: true,
    domain: {
      'zh-CN': '亚太金融科技、银行与电子钱包',
      'zh-TW': '亞太金融科技、銀行與電子錢包',
      ja: 'アジア太平洋の銀行・電子ウォレット・決済機関',
      en: 'APAC Banks, E-Wallets & Payment Gateways',
    },
    description: {
      'zh-CN': '收录东南亚及国际商业银行、数字银行、电子钱包、支付网关、清算网络与电信运营商的标准化 SVG 标志（非商业署名许可）。',
      'zh-TW': '收錄東南亞及國際商業銀行、數位銀行、電子錢包、支付閘道、清算網路與電信營運商的標準化 SVG 標誌（非商業署名許可）。',
      ja: '銀行、デジタルバンク、電子マネー、決済ゲートウェイ、通信事業者の標準化SVGロゴライブラリ（CC BY-NC 4.0）。',
      en: 'Standardized SVG logos of banks, digital wallets, payment gateways, and financial institutions (Code MIT / Assets CC BY-NC 4.0).',
    },
  },
  {
    id: 'cryptocurrency-icons',
    repo: 'spothq/cryptocurrency-icons',
    url: 'https://github.com/spothq/cryptocurrency-icons',
    license: 'CC0-1.0',
    licenseUrl: 'https://github.com/spothq/cryptocurrency-icons/blob/master/LICENSE.md',
    author: 'SPOT (spothq)',
    requiresAttribution: false,
    domain: {
      'zh-CN': '加密资产与区块链代币',
      'zh-TW': '加密資產與區塊鏈代幣',
      ja: '暗号資産＆ブロックチェーンプロジェクト',
      en: 'Cryptocurrencies & Blockchain Tokens',
    },
    description: {
      'zh-CN': '400 余种主流加密货币与区块链协议的统一规格全彩 SVG 标志及官方主色清单。',
      'zh-TW': '400 餘種主流加密貨幣與區塊鏈協議的統一規格全彩 SVG 標誌及官方主色清單。',
      ja: '400種類以上の主要暗号資産・ブロックチェーン通貨のフルカラーSVGアイコンと公式ブランドカラー定義。',
      en: 'Full-color vector icons and official hex color manifest for over 400 cryptocurrencies and blockchain protocols.',
    },
  },
  {
    id: 'flag-icons',
    repo: 'lipis/flag-icons',
    url: 'https://github.com/lipis/flag-icons',
    license: 'MIT',
    licenseUrl: 'https://github.com/lipis/flag-icons/blob/main/LICENSE',
    author: 'Panayiotis Lipiridis',
    requiresAttribution: true,
    domain: {
      'zh-CN': '全球国家、地区与国际组织旗帜',
      'zh-TW': '全球國家、地區與國際組織旗幟',
      ja: '世界の国旗・地域旗・国際機関旗',
      en: 'Country, Region & Organization Flags',
    },
    description: {
      'zh-CN': '基于 ISO 3166-1 标准的全球主权国家、特别行政区及联合国、欧盟、东盟等国际组织的标准比例矢量旗帜。',
      'zh-TW': '基於 ISO 3166-1 標準的全球主權國家、特別行政區及聯合國、歐盟、東盟等國際組織的標準比例向量旗幟。',
      ja: 'ISO 3166-1準拠の各国国旗・特別行政区旗・国際機関旗のSVGベクターコレクション。',
      en: 'Curated collection of country, region, and international organization flags in SVG format with ISO 3166-1 metadata.',
    },
  },
  {
    id: 'web3icons',
    repo: '0xa3k5/web3icons',
    url: 'https://github.com/0xa3k5/web3icons',
    license: 'MIT',
    licenseUrl: 'https://github.com/0xa3k5/web3icons',
    author: '0xa3k5',
    requiresAttribution: true,
    domain: {
      'zh-CN': 'Web3 钱包、交易所与公链网络',
      'zh-TW': 'Web3 錢包、交易所與公鏈網路',
      ja: 'Web3ウォレット・取引所・パブリックチェーン',
      en: 'Web3 Wallets, Exchanges & Networks',
    },
    description: {
      'zh-CN': '覆盖主流去中心化钱包、数字资产交易所及 Layer1 / Layer2 区块链网络的官方品牌色 SVG 图标。',
      'zh-TW': '覆蓋主流去中心化錢包、數位資產交易所及 Layer1 / Layer2 區塊鏈網路的官方品牌色 SVG 圖示。',
      ja: 'Web3ウォレット、暗号資産取引所、Layer1/Layer2ブロックチェーンネットワークの公式カラーSVGアイコン。',
      en: 'Branded SVG icons for Web3 wallets, cryptocurrency exchanges, and blockchain networks.',
    },
  },
  {
    id: 'nigerialogos',
    repo: 'PaystackHQ/nigerialogos',
    url: 'https://github.com/PaystackHQ/nigerialogos',
    license: 'MIT',
    licenseUrl: 'https://github.com/PaystackHQ/nigerialogos/blob/master/LICENSE',
    author: 'Paystack',
    requiresAttribution: true,
    domain: {
      'zh-CN': '非洲金融、电信与商业机构',
      'zh-TW': '非洲金融、電信與商業機構',
      ja: 'アフリカの金融・通信・エンタープライズ企業',
      en: 'African Fintech, Banking & Corporate Brands',
    },
    description: {
      'zh-CN': '由支付巨头 Paystack 维护的高质量商业银行、金融科技、电信运营商及消费企业矢量标志库。',
      'zh-TW': '由支付巨頭 Paystack 維護的高品質商業銀行、金融科技、電信營運商及消費企業向量標誌庫。',
      ja: 'Paystackが維持管理する商業銀行、フィンテック、通信、一般企業のオープンソースSVGロゴコレクション。',
      en: 'High-quality vector logos for banking, fintech, telecommunications, and corporate organizations curated by Paystack.',
    },
  },
  {
    id: 'bank-logos',
    repo: 'icongo/bank-logos',
    url: 'https://github.com/icongo/bank-logos',
    license: 'MIT',
    licenseUrl: 'https://github.com/icongo/bank-logos/blob/master/LICENSE',
    author: 'IconGo',
    requiresAttribution: true,
    domain: {
      'zh-CN': '国内外商业银行与金融机构',
      'zh-TW': '國內外商業銀行與金融機構',
      ja: '中国および世界の商業銀行・金融機関',
      en: 'Commercial Banks & Financial Institutions',
    },
    description: {
      'zh-CN': '收录国有商业银行、股份制银行、城商行、农商行及国际知名银行的独立徽标与横版字标 SVG。',
      'zh-TW': '收錄國有商業銀行、股份制銀行、城商行、農商行及國際知名銀行的獨立徽標與橫版字標 SVG。',
      ja: '主要商業銀行、地方銀行、国際金融機関のシンボルマークおよびワードマークSVGコレクション。',
      en: 'Vector logos and wordmarks of Chinese and international commercial banks and financial institutions.',
    },
  },
  {
    id: 'developer-icons',
    repo: 'xandemon/developer-icons',
    url: 'https://github.com/xandemon/developer-icons',
    license: 'MIT',
    licenseUrl: 'https://github.com/xandemon/developer-icons/blob/main/LICENSE',
    author: 'Sandesh Katwal (xandemon)',
    requiresAttribution: true,
    domain: {
      'zh-CN': '开发者工具链与软件工程',
      'zh-TW': '開發者工具鏈與軟體工程',
      ja: '開発者ツールチェーン＆ソフトウェア工学',
      en: 'Developer Toolchain & Engineering',
    },
    description: {
      'zh-CN': '专为开发者与设计师优化的技术品牌 SVG 集合，提供清晰的视口规范与暗色背景适配版本。',
      'zh-TW': '專為開發者與設計師最佳化的技術品牌 SVG 集合，提供清晰的視口規範與暗色背景適配版本。',
      ja: '開発者・デザイナー向けに最適化されたテクノロジーロゴのSVGコレクション（ダークモード対応）。',
      en: 'Well-optimized SVG tech logos for developers and designers with dark-mode variants and category tags.',
    },
  },
  {
    id: 'soaring-symbols',
    repo: 'soaring-symbols/soaring-symbols',
    url: 'https://github.com/soaring-symbols/soaring-symbols',
    license: 'MIT',
    licenseUrl: 'https://github.com/soaring-symbols/soaring-symbols/blob/main/LICENSE',
    author: 'Soaring Symbols',
    requiresAttribution: true,
    domain: {
      'zh-CN': '全球民航航司与航空联盟',
      'zh-TW': '全球民航航司與航空聯盟',
      ja: '世界の航空会社＆アライアンス',
      en: 'Global Airlines & Aviation Alliances',
    },
    description: {
      'zh-CN': '收录全球主流航空公司徽标、尾翼图形与标准字标 SVG，包含 IATA / ICAO 代码、所属航空联盟及官方主色数据。',
      'zh-TW': '收錄全球主流航空公司徽標、尾翼圖形與標準字標 SVG，包含 IATA / ICAO 代碼、所屬航空聯盟及官方主色資料。',
      ja: '世界の主要航空会社のシンボルアイコン・フルロゴSVG、IATA/ICAOコード、アライアンス、公式ブランドカラーデータ。',
      en: 'Curated airline logos, icons, and wordmarks in SVG with IATA/ICAO codes, alliances, and official brand colors.',
    },
  },
  {
    id: 'supertinyicons',
    repo: 'edent/SuperTinyIcons',
    url: 'https://github.com/edent/SuperTinyIcons',
    license: 'MIT',
    licenseUrl: 'https://github.com/edent/SuperTinyIcons/blob/master/LICENSE',
    author: 'Terence Eden',
    requiresAttribution: true,
    domain: {
      'zh-CN': '极简超轻量互联网应用图标',
      'zh-TW': '極簡超輕量互聯網應用圖示',
      ja: '超軽量Webサービス＆アプリアイコン',
      en: 'Ultra-Compact Website & App Logos',
    },
    description: {
      'zh-CN': '单文件体积低于 1KB 的主流互联网网站、社交平台与开源软件全彩纯净 SVG 标志库。',
      'zh-TW': '單檔案體積低於 1KB 的主流互聯網網站、社交平台與開源軟體全彩純淨 SVG 標誌庫。',
      ja: '1ファイル1KB未満に最適化された人気Webサイト・アプリのフルカラーSVGロゴコレクション。',
      en: 'Miniscule (<1KB) full-color SVG versions of popular website, social media, and application logos.',
    },
  },
  {
    id: 'vehiclespecs',
    repo: 'vehiclespecs/brand-logos',
    url: 'https://github.com/vehiclespecs/brand-logos',
    license: 'MIT',
    licenseUrl: 'https://github.com/vehiclespecs/brand-logos/blob/main/LICENSE',
    author: 'vehiclespecs.io',
    requiresAttribution: true,
    domain: {
      'zh-CN': '全球汽车制造商与出行品牌',
      'zh-TW': '全球汽車製造商與出行品牌',
      ja: '世界の自動車メーカー＆モビリティブランド',
      en: 'Global Automotive Manufacturers',
    },
    description: {
      'zh-CN': '全球乘用车、跑车及新能源车企的标准化矢量车标数据集。',
      'zh-TW': '全球乘用車、跑車及新能源車企的標準化向量車標資料集。',
      ja: '世界の自動車メーカーおよびEVブランドの標準化SVGエンブレムデータセット。',
      en: 'Standardized SVG emblems and logos of global automotive manufacturers and mobility brands.',
    },
  },
  {
    id: 'lobe-icons',
    repo: 'lobehub/lobe-icons',
    url: 'https://github.com/lobehub/lobe-icons',
    license: 'MIT',
    licenseUrl: 'https://github.com/lobehub/lobe-icons/blob/master/LICENSE',
    author: 'LobeHub',
    requiresAttribution: true,
    domain: {
      'zh-CN': '生成式 AI 与大语言模型（LLM）',
      'zh-TW': '生成式 AI 與大語言模型（LLM）',
      ja: '生成AI＆大規模言語モデル（LLM）',
      en: 'Generative AI & LLM Brands',
    },
    description: {
      'zh-CN': '专注于国内外人工智能实验室、大语言模型、AI 推理服务商与智能体框架的官方彩色标志与字标集合。',
      'zh-TW': '專注於國內外人工智慧實驗室、大語言模型、AI 推理服務商與智能體框架的官方彩色標誌與字標集合。',
      ja: 'AI研究所、大規模言語モデル（LLM）、推論プロバイダー、AIエージェントフレームワークの公式カラーSVGコレクション。',
      en: 'Specialized SVG icon and wordmark library for AI labs, large language models (LLMs), and inference providers.',
    },
  },
  {
    id: 'payment-logos',
    repo: 'datatrans/payment-logos',
    url: 'https://github.com/datatrans/payment-logos',
    license: 'CC-BY-SA-4.0',
    licenseUrl: 'https://github.com/datatrans/payment-logos/blob/master/LICENSE',
    author: 'Datatrans',
    requiresAttribution: true,
    domain: {
      'zh-CN': '国际支付渠道、卡组织与电子钱包',
      'zh-TW': '國際支付渠道、卡組織與電子錢包',
      ja: '国際決済手段・クレジットカード・電子ウォレット',
      en: 'International Payment Methods & Card Schemes',
    },
    description: {
      'zh-CN': '由瑞士支付服务商 Datatrans 整理的全球银行卡组织、移动钱包与本地替代支付方式（APM）官方矢量标志。',
      'zh-TW': '由瑞士支付服務商 Datatrans 整理的全球銀行卡組織、行動錢包與本地替代支付方式（APM）官方向量標誌。',
      ja: 'スイスの決済プロバイダーDatatransが整備した国際カードブランド、モバイルウォレット、APM決済手段のSVGロゴ集。',
      en: 'Curated vector logos for international credit card schemes, digital wallets, and alternative payment methods (APMs).',
    },
  },
  {
    id: 'turkish-bank-logos',
    repo: 'murattahtaci/turkish-bank-logos-svg',
    url: 'https://github.com/murattahtaci/turkish-bank-logos-svg',
    license: 'Public Domain / CC-BY-SA-4.0',
    licenseUrl: 'https://github.com/murattahtaci/turkish-bank-logos-svg/blob/main/README.md',
    author: 'Murat Tahtacı',
    requiresAttribution: true,
    domain: {
      'zh-CN': '欧亚商业银行与电子货币机构',
      'zh-TW': '歐亞商業銀行與電子貨幣機構',
      ja: 'ユーラシア地域の銀行＆電子マネー機関',
      en: 'Eurasian Banks & E-Money Institutions',
    },
    description: {
      'zh-CN': '收录商业银行与电子支付机构的原始矢量标志及专门针对深色背景手工留白优化的反白版本。',
      'zh-TW': '收錄商業銀行與電子支付機構的原始向量標誌及專門針對深色背景手工留白最佳化的反白版本。',
      ja: '銀行および電子決済機関のオリジナルSVGロゴとダーク背景専用に最適化されたホワイトバージョン。',
      en: 'Normalized SVG logos of commercial banks and e-money payment institutions with dedicated dark-background variants.',
    },
  },
  {
    id: 'devicon',
    repo: 'devicons/devicon',
    url: 'https://github.com/devicons/devicon',
    license: 'MIT',
    licenseUrl: 'https://github.com/devicons/devicon/blob/master/LICENSE',
    author: 'Devicon Contributors',
    requiresAttribution: true,
    domain: {
      'zh-CN': '编程语言、操作系统与开发工具',
      'zh-TW': '程式語言、作業系統與開發工具',
      ja: 'プログラミング言語・OS・開発ツール',
      en: 'Programming Languages & Dev Tools',
    },
    description: {
      'zh-CN': '历史悠久的编程语言、编译器、数据库与软件设计工具矢量图标项目，包含原色图形与字标版本。',
      'zh-TW': '歷史悠久的程式語言、編譯器、資料庫與軟體設計工具向量圖示專案，包含原色圖形與字標版本。',
      ja: 'プログラミング言語、データベース、設計・開発ツールを代表する定番SVGアイコン＆ワードマークセット。',
      en: 'Iconic collection of vector logos representing programming languages, databases, and software development tools.',
    },
  },
  {
    id: 'simple-icons',
    repo: 'simple-icons/simple-icons',
    url: 'https://github.com/simple-icons/simple-icons',
    license: 'CC0-1.0',
    licenseUrl: 'https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md',
    author: 'Simple Icons Contributors',
    requiresAttribution: false,
    domain: {
      'zh-CN': '全球知名互联网品牌与官方色值',
      'zh-TW': '全球知名互聯網品牌與官方色值',
      ja: '世界の人気ブランド＆公式ブランドカラー',
      en: 'Global Brand Icons & Official Hex Colors',
    },
    description: {
      'zh-CN': '提供全球流行品牌的标准 24×24 视口矢量路径、官方品牌主色（HEX）及品牌视觉规范参考链接。',
      'zh-TW': '提供全球流行品牌的標準 24×24 視口向量路徑、官方品牌主色（HEX）及品牌視覺規範參考連結。',
      ja: '世界の人気ブランドのSVGパス、公式HEXカラーコード、ブランドガイドラインURLを収録したCC0プロジェクト。',
      en: 'CC0-licensed SVG brand icons paired with authoritative official brand hex colors and style guideline links.',
    },
  },
  {
    id: 'browser-logos',
    repo: 'alrra/browser-logos',
    url: 'https://github.com/alrra/browser-logos',
    license: 'MIT',
    licenseUrl: 'https://github.com/alrra/browser-logos/blob/main/LICENSE.txt',
    author: 'Cătălin Mariș',
    requiresAttribution: true,
    domain: {
      'zh-CN': '桌面与移动端浏览器及排版引擎',
      'zh-TW': '桌面與行動端瀏覽器及排版引擎',
      ja: 'Webブラウザ＆レンダリングエンジン',
      en: 'Web Browsers & Rendering Engines',
    },
    description: {
      'zh-CN': '高精度现代浏览器、开发者预览版浏览器及 Web 渲染内核的矢量图标档案馆。',
      'zh-TW': '高精度現代瀏覽器、開發者預覽版瀏覽器及 Web 渲染核心的向量圖示檔案館。',
      ja: '主要Webブラウザ、開発者向けビルド、レンダリングエンジンの高精細SVGロゴアーカイブ。',
      en: 'High-resolution vector logos of desktop and mobile web browsers and rendering engines.',
    },
  },
  {
    id: 'china-uni',
    repo: 'soulteary/china-university-icon',
    url: 'https://github.com/soulteary/china-university-icon',
    license: 'CC0-1.0',
    licenseUrl: 'https://github.com/soulteary/china-university-icon/blob/main/LICENSE',
    author: 'soulteary',
    requiresAttribution: false,
    domain: {
      'zh-CN': '中国高等院校校徽',
      'zh-TW': '中國高等院校校徽',
      ja: '中国の大学・高等教育機関の校章',
      en: 'Chinese University Emblems',
    },
    description: {
      'zh-CN': '整理并矢量化的中国知名高等院校官方校徽资源，补充高校中英文简称与检索标签。',
      'zh-TW': '整理並向量化的中國知名高等院校官方校徽資源，補充高校中英文簡稱與檢索標籤。',
      ja: '中国の主要大学の公式校章SVGコレクション（中英略称および検索タグ付き）。',
      en: 'Vectorized official emblems of Chinese universities with Chinese and English abbreviations.',
    },
  },
  {
    id: 'museum',
    repo: '85Ryan/chinese_museum_logo',
    url: 'https://github.com/85Ryan/chinese_museum_logo',
    license: 'Public Attribution',
    licenseUrl: 'https://github.com/85Ryan/chinese_museum_logo',
    author: '85Ryan',
    requiresAttribution: true,
    domain: {
      'zh-CN': '中国国家一级博物馆与文博机构',
      'zh-TW': '中國國家一級博物館與文博機構',
      ja: '中国国家一級博物館＆文化機関',
      en: 'Chinese National First-Class Museums',
    },
    description: {
      'zh-CN': '按省市整理的国内博物馆与文化场馆矢量馆徽，供学术研究与文化导览视觉参考。',
      'zh-TW': '按省市整理的國內博物館與文化場館向量館徽，供學術研究與文化導覽視覺參考。',
      ja: '地域別に整理された中国の博物館・文化施設のベクターロゴコレクション。',
      en: 'Vector emblems of national museums and cultural institutions in China organized by province.',
    },
  },
  {
    id: 'logoforge',
    repo: 'terravidhal/logoforge',
    url: 'https://github.com/terravidhal/logoforge',
    license: 'MIT',
    licenseUrl: 'https://github.com/terravidhal/logoforge/blob/main/LICENSE',
    author: 'Vidhal Elame',
    requiresAttribution: true,
    domain: {
      'zh-CN': '现代科技产品与开发平台',
      'zh-TW': '現代科技產品與開發平台',
      ja: 'モダンテック製品＆開発プラットフォーム',
      en: 'Modern Tech Products & Platforms',
    },
    description: {
      'zh-CN': '提供独立图形标（Icon）、带字标（Wordmark）及品牌色值的现代科技公司矢量标志集。',
      'zh-TW': '提供獨立圖形標（Icon）、帶字標（Wordmark）及品牌色值的現代科技公司向量標誌集。',
      ja: 'アイコン、ワードマーク、ブランドカラーを備えたモダンテクノロジー企業のSVGロゴ集。',
      en: 'Curated tech brand logos featuring standalone icons, wordmarks, and brand hex colors.',
    },
  },
  {
    id: 'payment-card-icons',
    repo: 'aaronfagan/svg-credit-card-payment-icons',
    url: 'https://github.com/aaronfagan/svg-credit-card-payment-icons',
    license: 'Apache-2.0',
    licenseUrl: 'https://github.com/aaronfagan/svg-credit-card-payment-icons/blob/main/LICENSE',
    author: 'Aaron Fagan',
    requiresAttribution: true,
    domain: {
      'zh-CN': '信用卡组织与收银台支付图标',
      'zh-TW': '信用卡組織與收銀台支付圖示',
      ja: 'クレジットカード＆チェックアウト決済アイコン',
      en: 'Credit Card & Checkout Payment Icons',
    },
    description: {
      'zh-CN': '电商收银台与金融表单常用的国际信用卡组织与数字支付服务商标准矢量标志。',
      'zh-TW': '電商收銀台與金融表單常用的國際信用卡組織與數位支付服務商標準向量標誌。',
      ja: 'ECチェックアウトや決済フォーム向けの国際クレジットカード＆デジタル決済ブランドSVGアイコン。',
      en: 'Standardized SVG icons for credit card networks and checkout payment providers.',
    },
  },
  {
    id: 'car-logos',
    repo: 'diegojasso/car-logos-SVG',
    url: 'https://github.com/diegojasso/car-logos-SVG',
    license: 'MIT',
    licenseUrl: 'https://github.com/diegojasso/car-logos-SVG/blob/main/LICENSE',
    author: 'Diego Jasso',
    requiresAttribution: true,
    domain: {
      'zh-CN': '国际汽车品牌与所属集团',
      'zh-TW': '國際汽車品牌與所屬集團',
      ja: '国際自動車ブランド＆親会社データ',
      en: 'Automotive Brands & Parent Groups',
    },
    description: {
      'zh-CN': '包含车企所属国家与母公司集团元数据的汽车品牌 SVG 标志补充数据源。',
      'zh-TW': '包含車企所屬國家與母公司集團元資料的汽車品牌 SVG 標誌補充資料源。',
      ja: '設立国および親会社グループのメタデータを備えた自動車ブランドSVGデータセット。',
      en: 'Supplementary SVG car logos dataset with country of origin and parent company metadata.',
    },
  },
];

const REPO_BY_ID = new Map(UPSTREAM_SOURCE_REPOS.map((r) => [r.id, r]));

export function getUpstreamSourceRepo(sourceId: string): UpstreamSourceRepo | undefined {
  return REPO_BY_ID.get(sourceId);
}

// 日本語 UI 辞書。キーは zh-CN と完全一致させる（`satisfies Messages` で検査）。
import type { Messages } from './zh-CN';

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
      if (a && a.length <= 16 && !seen.has(a.toLowerCase())) {
        seen.add(a.toLowerCase());
        extras.push(a);
      }
    }
  }
  if (extras.length === 0) return n;
  return `${n}（${extras.join(' / ')}）`;
}

export const ja = {
  siteName: 'LogoHub ブランドベクターロゴライブラリ',
  siteSubtitle: 'ベクターロゴライブラリ',
  defaultTitle: 'LogoHub - ブランドベクターロゴライブラリ | SVG・PNG 無料ダウンロード',
  defaultDescription:
    'LogoHub は AI、テック企業、決済サービス、大学、開発ツールなどのブランドベクターロゴを集めた公開ライブラリです。SVG ソースのコピー、オリジナル SVG と 1024px PNG のダウンロードに対応しています。',
  defaultKeywords:
    'ロゴ ダウンロード, ベクターロゴ, SVG ロゴ, ブランドロゴ, AI ロゴ, DeepSeek ロゴ, Vue ロゴ, React ロゴ, 透過 PNG ロゴ, ブランドカラー',
  orgDescription:
    'LogoHub は開発者、UI デザイナー、研究者のためのブランドベクターロゴ検索・デザイン参照プラットフォームです。',
  skipToContent: '本文へスキップ',
  primaryNavLabel: 'メインナビゲーション',
  navAll: 'すべてのロゴ',
  navAi: 'AI プロダクト',
  navPay: '金融・決済',
  navSchool: '大学',
  navMcp: 'AI MCP',
  navSkills: 'AI Skills',
  searchTriggerLabel: '検索ダイアログを開く',
  searchTriggerPlaceholder: 'ロゴを検索...',
  themeToggleLabel: 'ライト / ダークを切り替え',
  langSwitcherLabel: '言語を切り替え',
  footerBrandTitle: 'LogoHub ベクターロゴライブラリ',
  footerBrandDesc:
    '開発者、UI デザイナー、研究者のために、高品質なブランドベクターロゴを提供しています。データはすべて公開され、サーバー側でリアルタイムに表示されます。',
  footerLegalTitle: '知的財産権とフェアユースの根拠',
  footerLegalDesc:
    '中華人民共和国著作権法第24条の合理的使用に関する規定に基づき、本サイトに掲載するブランドロゴおよび商標の権利はすべて各権利者に帰属します。個人の学習、学術研究、技術交流、デザインの参考に限って掲載しており、商用利用や権利侵害となる利用は禁止します。',
  footerNavTitle: 'ナビゲーション',
  footerNavAll: 'すべてのベクターロゴ',
  footerNavAi: 'AI プロダクト',
  footerNavCompany: '企業・団体',
  footerNavTools: 'ツール',
  footerNavPay: '金融・決済',
  footerNavSchool: '大学の校章',
  footerNavCopyright: '著作権ポリシーと削除依頼',
  footerNavLicenses: 'オープンソースデータとライセンス',
  footerOpenTitle: 'オープンインデックスと仕様',
  footerOpenApi: 'オープン API',
  footerOpenMcp: 'AI MCP',
  footerOpenSkills: 'AI Skills',
  footerOpenLlms: 'LLMs インデックス (llms.txt)',
  footerOpenLlmsFull: '完全版ナレッジベース (llms-full.txt)',
  footerOpenSitemap: 'サイトマップ (sitemap.xml)',
  footerOpenRobots: 'クローラーポリシー (robots.txt)',
  footerLangTitle: '言語',
  footerCopyrightNotice: '学術交流と個人研究のための非商用インデックスです',
  footerDisclaimer: '免責事項',
  footerLicenses: 'オープンライセンス',
  footerDmca: '権利侵害の削除依頼',
  footerSitemapShort: 'サイトマップ',
  toastDefault: '完了しました',
  breadcrumbHome: 'ホーム',
  backToSearch: '一覧に戻る',
  copyAction: 'コピー',
  copiedSvgToast: 'SVG コードをコピーしました',
  copyFailedToast: 'コピーできませんでした',
  vectorLogoSuffix: 'ベクターロゴ',

  categories: {
    all: 'すべてのロゴ',
    aigc: 'AI プロダクト',
    airline: '航空会社',
    automotive: '自動車',
    company: '企業・団体',
    consumerBrands: '消費財ブランド',
    cosmetic: 'コスメ',
    goldJewelry: 'ジュエリー',
    pay: '金融・決済',
    school: '大学',
    social: 'ソーシャルメディア',
    tools: 'ツール',
    weather: '気象警報',
    flags: '国と地域',
    other: 'その他',
  },

  brand: {
    description: (p: { name: string; secondary: string; category: string }) =>
      `${formatBrandDisplay(p.name, p.secondary)}の公式ベクターロゴ。${p.category}カテゴリ。SVG と 1024px の透過 PNG でダウンロードできます。`,
    tagTranslations: {
      矢量Logo: 'ベクターロゴ',
      矢量标志: 'ベクターロゴ',
      SVG下载: 'SVG ダウンロード',
      高清图标: '高解像度アイコン',
    } as Record<string, string>,
    extraTags: ['SVG', 'PNG ダウンロード'],
  },

  home: {
    title: ({ q, page }: { q: string; page: number }) => {
      const base = q ? `「${q}」のベクターロゴ検索` : 'ブランドベクターロゴライブラリ';
      return `LogoHub - ${page > 1 ? `${base}（${page} ページ目）` : base} | SVG・PNG 無料ダウンロード`;
    },
    description: (p: { q: string; page: number; total: number; totalAll: number }) => {
      const base = p.q
        ? `LogoHub で「${p.q}」に関連するベクターロゴを ${p.total} 件見つけました。SVG のダウンロードとソースコードのコピーに対応しています。`
        : `AI、決済、大学、気象など ${p.totalAll} 件のブランド公式ベクターロゴを収録。SVG のダウンロード、ソースコードのコピー、透過 PNG の書き出しに対応しています。`;
      return p.page > 1 ? `${base}（${p.page} ページ目）` : base;
    },
    itemListName: (q: string) => (q ? `「${q}」のブランドベクターロゴ検索結果` : 'ブランドベクターロゴ一覧'),
  },

  category: {
    title: ({ q, page, name }: { q: string; page: number; name: string }) => {
      const base = q ? `${name}の「${q}」ベクターロゴ検索` : `${name}のベクターロゴ一覧`;
      return `LogoHub - ${page > 1 ? `${base}（${page} ページ目）` : base} | SVG・PNG 無料ダウンロード`;
    },
    description: (p: { q: string; page: number; name: string; total: number; count: number }) => {
      const base = p.q
        ? `LogoHub の${p.name}カテゴリで「${p.q}」に関連するベクターロゴを ${p.total} 件見つけました。SVG のダウンロードとソースコードのコピーに対応しています。`
        : `${p.name}のブランド公式ベクターロゴを ${p.count} 件収録。SVG のダウンロード、コードのコピー、透過 PNG の書き出しに対応し、拡大しても劣化しません。`;
      return p.page > 1 ? `${base}（${p.page} ページ目）` : base;
    },
    keywords: (name: string) => `${name} ロゴ, ${name} ベクターロゴ, SVG アイコン, ブランドロゴ ダウンロード, 透過 PNG`,
    collectionName: (name: string) => `${name}のベクターロゴ一覧`,
    itemListName: (name: string) => `${name}のベクターロゴリスト`,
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
      `${formatBrandDisplay(p.name, p.secondary, p.aliases)}のロゴ・ベクターアイコン ダウンロード (SVG・透過PNG${p.color ? `・${p.color}` : ''})`,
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
      `${formatBrandDisplay(p.name, p.secondary, p.aliases)}の公式ベクターロゴ・アイコン（${p.category}）。SVG（${p.size}、viewBox ${p.viewBox}）のダウンロード、SVG ソースのコピー、1024×1024 の透過 PNG / WebP 書き出し、公式ブランドカラー ${p.color}（${p.rgb}）の確認ができます。`,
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
          `${p.name} ロゴ`,
          `${p.name} アイコン`,
          `${p.name} svg`,
          `${p.name} 透過png`,
          `${p.secondary} ロゴ`,
          ...(p.aliases ?? []).slice(0, 4).map((a) => `${a} ロゴ`),
          ...(p.tags ?? []).slice(0, 3),
          `${p.name} ベクター`,
          `${p.name} ブランドカラー ${p.color}`,
          p.category,
        ])
      ).join(', '),
    ui: (m: Parameters<Messages['detail']['ui']>[0]) => ({
      breadcrumbAria: 'パンくずリスト',
      canvasTitle: 'ロゴプレビューキャンバス',
      bgGrid: '透過グリッド',
      bgLight: 'ライト',
      bgDark: 'ダーク',
      zoomOutLabel: '縮小',
      zoomInLabel: '拡大',
      fitLabel: '全体を表示 · F',
      actualSizeLabel: '100% に戻す · 0',
      fullscreenLabel: '全画面表示',
      exitFullscreenLabel: '全画面を終了',
      canvasAria: 'ロゴキャンバス。ホイールで拡大縮小、ドラッグで移動、ダブルクリックで拡大できます。+ − 0 F と矢印キーでも操作できます。',
      resetToast: '表示をリセットしました',
      bottomHint: 'ホイールで拡大縮小 · ドラッグで移動 · ダブルクリックで拡大',
      darkVariantNotice: 'ダークモード用の公式バージョンがあります',
      variantDefault: '標準',
      variantDark: 'ダーク版',
      paletteTitle: 'ブランドカラー',
      paletteClickHint: 'クリックでカラーコードをコピー',
      primaryColorLabel: 'メインカラー / Primary',
      accentColorPrefix: 'サブカラー / Accent',
      monochromeTitle: '単色ロゴ',
      monochromeDesc: 'このロゴは公式の単色で構成されています。レイアウトでは色味とコントラストを保ってください。',
      colorCopiedPrefix: 'ブランドカラー ',
      colorCopiedSuffix: ' をコピーしました',
      legalCardTitle: '法令遵守とフェアユースについて',
      legalCardDesc:
        'このページのロゴは中華人民共和国著作権法第24条に基づき、個人の学習、デザインの参考、研究評価のためにのみ掲載しています。著作権と商標権は各権利者に帰属し、許可のない商用利用や権利侵害となる利用は禁止します。',
      downloadSvgBtn: 'SVG ファイルをダウンロード',
      downloadWordmarkBtn: 'ロゴタイプ付き版をダウンロード',
      specFormatLabel: 'ベクター形式',
      specResLabel: '書き出し解像度',
      specViewBoxLabel: 'viewBox',
      specSizeLabel: 'ファイルサイズ',
      specNodesUnit: 'パス',
      specSourceLabel: '公式サイト',
      codeCardTitle: 'SVG コード',
      copyCodeBtn: 'コードをコピー',
      codeOmittedNotice: '...[データ省略・完全なコードはコピーまたはダウンロードで取得]...',
      guidelinesTitle: '使用上の注意',
      guideline1: `元の ${m.aspectRatioLabel} の縦横比（viewBox "${m.viewBox}"）を保って拡大縮小し、変形させないでください。`,
      guideline2: 'ロゴの周囲には、ロゴの高さの 20% 以上の余白を確保してください。',
      guideline3: m.hasGradient
        ? 'グラデーションを含むため、CSS の fill: currentColor で一色に上書きしないでください。'
        : '暗い背景では、白抜き版、明るい下地、または公式のダーク版を優先して使ってください。',
      specSectionTitle: 'ブランド仕様と SVG パラメーター',
      specSectionSub: 'デザインシステムや実装で参照できる公式カラー、viewBox、コントラストの実測値',
      specEntityLabel: 'ブランド / 表示名',
      specCategoryLabel: 'カテゴリ',
      specColorModelLabel: '公式カラー (HEX / RGB / HSL)',
      specContrastLabel: 'WCAG コントラストとファイルサイズ',
      specContrastVal: `白背景 ${m.contrastOnWhite}:1 · 黒背景 ${m.contrastOnDark}:1 · ${m.formattedSize}`,
      tagsTitle: 'タグ',
      relatedTitle: '同じカテゴリのロゴ',
      relatedMore: 'カテゴリをすべて見る',
      downloadTitle: 'ダウンロード',
      dockDownload: 'ダウンロード',
      studioTitle: '編集と書き出し',
      studioDesc: '色の変更、背景や余白の追加をしてから書き出せます。処理はすべてブラウザ内で行われます。',
      studioReset: 'リセット',
      studioEdited: '編集済み',
      studioColors: 'カラー',
      studioMono: '単色',
      studioBackground: '背景',
      bgTransparent: '透過',
      bgWhite: '白',
      bgBlack: '黒',
      bgCustom: 'カスタム',
      studioPadding: '余白',
      studioRadius: '角丸',
      studioFormat: '形式',
      studioSize: 'サイズ',
      studioDownload: 'ダウンロード',
      studioZip: 'ZIP でまとめてダウンロード',
      studioZipHint: 'SVG、PNG 16–2048px、JPG、WebP、ICO、ファビコンセットを含みます',
      canvasBgLabel: 'キャンバスの背景',
      variantLabel: 'バージョン',
      labels: {
        colorAria: '色を置き換え',
        noColors: '置き換えられる色が見つかりません',
        edited: '編集済み',
        resetDone: '元のスタイルに戻しました',
        downloading: '生成しています…',
        packing: 'まとめています',
        packed: 'ZIP のダウンロードを開始しました',
        failed: '書き出しに失敗しました。もう一度お試しください',
        unsupported: 'このブラウザはこの形式の書き出しに対応していません',
        darkSuffix: 'dark',
        wordmarkSuffix: 'wordmark',
      },
    }),
  },

  copyright: {
    metaTitle: '著作権ポリシーと法的告知 - LogoHub ベクターロゴライブラリ',
    metaDesc:
      'LogoHub の知的財産権と法令遵守に関する告知です。中華人民共和国著作権法第24条の合理的使用の原則に従い、商標権の帰属を明示し、権利者向けの迅速な削除窓口を設けています。',
    breadcrumbCurrent: '著作権ポリシーと法的告知',
    badge: '知的財産権と法令遵守',
    h1: '著作権に関する告知と法令遵守のガイドライン',
    lead: 'LogoHub は知的財産権を尊重し、その保護に努めています。本サイトは学習と技術研究のための公開プロジェクトであり、商業的な運営や営利サービスは行っていません。',
    lawTitle: '適用法令と合理的使用の根拠',
    lawSub: '中華人民共和国著作権法 第24条',
    lawIntro:
      '中華人民共和国著作権法（2020年改正）第24条第1項は、次の場合には著作権者の許諾を得ず、報酬を支払わずに著作物を使用できると定めています。ただし、著作者の氏名または名称と著作物の題号を明示し、著作物の通常の利用を妨げず、著作権者の正当な利益を不当に害してはなりません。',
    clause1: '（一）個人の学習、研究または鑑賞のために、他人の公表された著作物を使用する場合',
    clause2: '（二）ある著作物の紹介や評論、またはある問題の説明のために、他人の公表された著作物を適切に引用する場合',
    clause3: '（六）学校の授業または科学研究のために、公表された著作物を翻訳、翻案または少量複製し、教育者または研究者が使用する場合。ただし出版や頒布はしないこと',
    lawOutro:
      '本サイトに掲載するロゴは、技術とデザインの公開された交流の範囲にあり、デザイナーの仕様比較、学生や開発者の研究と個人学習の便宜を目的としています。これは合理的使用の法定範囲に属します。',
    ownerTitle: '商標とロゴの権利について',
    ownerDesc:
      '本サイトに掲載する各ブランドの商標、ロゴおよび関連するビジュアル資産の知的財産権、商標権、のれんは、すべて元の権利者または所属する企業・団体に帰属します。本サイトは掲載によっていかなる独占権や所有権も取得しません。',
    nonCommTitle: '商用利用の禁止',
    nonCommDesc:
      '本サイトを利用するすべての個人、団体、第三者は関連法令を遵守してください。本サイトから取得した素材を、商品パッケージ、広告宣伝、公式の偽装、その他権利者の正当な利益を害する目的に使用することを禁止します。',
    dmcaTitle: '権利者向け窓口と 24 時間以内の削除対応',
    dmcaSub: '権利侵害の確認と対応手順',
    dmcaIntro:
      '掲載中の商標やロゴの正当な権利者で、掲載の継続が不適切とお考えの場合は、次の方法で権利を証明する資料と削除依頼をお送りください。',
    dmcaEmail: '連絡先：{email}',
    dmcaListIntro: 'メールには次の内容を添えてください。',
    dmcaItem1: '権利者であること、または正式な代理人であることを示す書類',
    dmcaItem2: '対象ページの URL またはロゴの名称',
    dmcaItem3: '商標登録証または著作権の帰属を示す資料',
    dmcaFooter:
      '有効な資料を受け取り確認してから 24 時間以内に、該当する掲載と素材を削除します。',
    licensesCardTitle: '上流オープンソースリポジトリとデータライセンスの帰属表示',
    licensesCardDesc:
      '本サイトは独自整理アセットに加え、29 の GitHub オープンソース SVG リポジトリから重複排除したロゴデータを統合し、各プロジェクトのライセンス条件に基づき著作者名と出典を明記しています。',
    licensesCardBtn: '全 29 件のオープンソースデータ元とライセンスを見る',
  },

  licenses: {
    metaTitle: 'オープンソースデータ元とライセンス帰属表示 (GitHub リポジトリ一覧) - LogoHub',
    metaDesc:
      'LogoHub が参照する 29 の上流 GitHub ベクターロゴリポジトリ、メンテナーのクレジット、オープンソースライセンス（MIT / Apache-2.0 / CC-BY-4.0 / CC-BY-SA-4.0 / CC0-1.0 / AGPL-3.0）、および重複排除後の収録数を公開しています。',
    breadcrumbCurrent: 'オープンソースとライセンス',
    badge: 'オープンソースクレジット＆ライセンス公示',
    h1: '上流 GitHub ベクターリポジトリとライセンス声明',
    lead: 'LogoHub のベクターデータベースは、独自整理アセットと 29 の GitHub オープンソース SVG リポジトリを多段階の正規化・重複排除パイプラインで統合して構築されています。各プロジェクトのライセンス条件に従い、リポジトリの出典、メンテナー名、ライセンス原文リンク、および実際の採択件数をここに明記します。',
    statReposLabel: 'GitHub オープンデータ元',
    statLogosLabel: '重複排除後の総ロゴ数',
    statLocalLabel: '独自キュレーション',
    statLicensesLabel: '対応オープンライセンス',
    dualLayerTitle: '二層構造の権利とライセンスについて',
    dualLayerSub: '「リポジトリ編集物のオープンライセンス」と「各ブランドの商標権」の区別',
    curationTitle: 'リポジトリ構成・メタデータのライセンス（MIT / Apache / CC / AGPL）',
    curationDesc:
      '以下に示す各 GitHub リポジトリは、そのコード、ディレクトリ構成、カラーメタデータ、およびベクター正規化の成果物を MIT、Apache-2.0、CC-BY-4.0、CC-BY-SA-4.0、CC-BY-NC-4.0、CC0-1.0、または AGPL-3.0 ライセンスの下で公開しています。本サイトは各ライセンスの要件に従い、著作権表示とライセンス原文へのリンクを保持しています。',
    trademarkTitle: 'ブランドの商標権および著作権の帰属（公正な利用）',
    trademarkDesc:
      '収録されている個別企業・製品・機関のロゴマークに関する商標権および著作権は、すべて各ブランドの正当な権利者に帰属します。本サイトは非商用の学術研究、技術識別、およびデザイン参照の範囲内でのみ掲載しています。',
    repoListTitle: 'GitHub 上流オープンソースリポジトリ一覧',
    repoListSub: '重複排除後の採択ロゴ件数順に表示しています。リポジトリおよびライセンス原文へ直接アクセスできます',
    colRepo: 'GitHub リポジトリ',
    colAuthor: 'メンテナー / 組織',
    colLicense: 'ライセンス',
    colAccepted: '重複排除後の採択数',
    acceptedUnit: '件',
    viewRepoBtn: 'リポジトリ',
    viewLicenseBtn: 'ライセンス原文',
    attributionBadge: 'クレジット表記',
    publicDomainBadge: 'パブリックドメイン / CC0',
    copyrightPageLink: '著作権ポリシーおよび権利者向け 24 時間削除窓口を見る',
  },

  search: {
    dialogLabel: 'ロゴ検索ダイアログ',
    inputPlaceholder: 'ブランド名、英語名、ピンインで検索（例：DeepSeek、Google、Alipay、zfb）...',
    closeLabel: '検索ダイアログを閉じる',
    featuredTitle: '注目の公式ブランドロゴ',
    featuredBadge: 'おすすめ',
    enterHint: 'Enter で開く',
    noMatchTitle: '一致するブランドロゴが見つかりません',
    noMatchDesc: '別のキーワードか英語の略称でお試しください',
    errorTitle: '検索サービスを一時的に利用できません',
    errorDesc: 'しばらくしてから再度お試しいただくか、上のおすすめロゴをご覧ください',
    navHintNavigate: '移動',
    navHintOpen: '開く',
    navHintExit: '閉じる',
    matchPrefix: '',
    matchSuffix: ' 件のロゴが見つかりました',
  },

  searchPage: {
    keywords: '検索, ブランドロゴ検索, ベクターロゴ検索, SVGアイコン検索, ブランドマーク検索',
    breadcrumbCurrent: '検索',
    title: (p: { q: string; page: number; categoryName: string }) => {
      const base = p.q
        ? p.categoryName
          ? `${p.categoryName}で「${p.q}」を検索`
          : `「${p.q}」のベクターロゴ検索結果`
        : p.categoryName
          ? `${p.categoryName}のベクターロゴ検索`
          : 'ベクターロゴを検索';
      return `LogoHub - ${p.page > 1 ? `${base}（${p.page} ページ目）` : base} | SVG・PNG 無料ダウンロード`;
    },
    description: (p: { q: string; page: number; total: number; totalAll: number }) => {
      const base = p.q
        ? `LogoHub で「${p.q}」に関連するベクターロゴを ${p.total} 件見つけました。SVG のダウンロードとソースコードのコピーに対応しています。`
        : `LogoHub の ${p.totalAll} 件のブランドベクターロゴから、名称・ピンイン・カテゴリで探せます。SVG のダウンロード、ソースコードのコピー、透過 PNG の書き出しに対応しています。`;
      return p.page > 1 ? `${base}（${p.page} ページ目）` : base;
    },
    landingTitle: 'ベクターロゴを検索',
    landingDesc:
      'ブランド名・英語名・ピンイン・よく使われる通称を入力すると、公式のベクターロゴが見つかります。SVG のダウンロード、ソースコードのコピー、透過 PNG の書き出しに対応しています。',
    tipsTitle: '検索のコツ',
    tips: [
      { label: 'ピンインと頭文字', example: 'zfb' },
      { label: '英語名と略称', example: 'GitHub' },
      { label: 'よく使われる通称', example: 'B站' },
    ],
    categoriesTitle: 'カテゴリから探す',
    categoriesDesc: 'カテゴリを選ぶと、そこに収録されたすべてのロゴを表示します。',
  },

  explorer: {
    sortDefault: 'おすすめ順',
    sortLatest: '更新日',
    sortName: '名前',
    orderNewest: '新しい順',
    orderOldest: '古い順',
    switchToAscending: '昇順に切り替え',
    switchToDescending: '降順に切り替え',
    ascending: '昇順',
    descending: '降順',
    sortMenu: '並べ替え',
    stagePaper: 'ライト背景',
    stageInk: 'ダーク背景',
    stageChecker: '透過グリッド',
    stagePicker: 'プレビュー背景',
    heroBadgeAll: (total: string) => `${total} 件のブランドベクターロゴを収録`,
    heroBadgeQuery: (name: string, total: string) => `${name}で ${total} 件一致`,
    heroBadgeCategory: (name: string, total: string) => `${name}に ${total} 件収録`,
    heroTitleQuery: (q: string) => `「${q}」のベクターロゴ`,
    heroTitleAll: 'ブランドベクターロゴライブラリ',
    heroTitleCategory: (name: string) => `${name}の公式ベクターロゴ`,
    heroDescQuery: (q: string, total: number) =>
      `「${q}」に関連するベクターロゴが ${total} 件あります。SVG のダウンロードとソースコードのコピーに対応しています。`,
    heroDescAll:
      'AI プロダクト、金融・決済、大学の校章、気象警報、企業・団体などの公式ベクターロゴを収録。拡大しても劣化せず、無料ダウンロードとソースのコピーができます。',
    heroDescCategory: (name: string, total: number) =>
      `${name}の公式ベクターロゴを ${total} 件収録。SVG の無料ダウンロード、ソースのコピー、透過 PNG の書き出しに対応しています。`,
    searchPlaceholderAll: 'ブランド名、英語名、ピンインで検索（例：DeepSeek、Alipay、zfb）',
    searchPlaceholderCategory: (name: string) => `「${name}」内を検索`,
    searchButton: '検索',
    clearSearch: '検索をクリア',
    categoriesLabel: 'カテゴリ',
    popularLabel: '人気',
    popularQueries: ['DeepSeek', 'WeChat', 'Alipay', 'GitHub', 'Vue', 'Tsinghua'],
    resultTitleQueryAll: (q: string) => `「${q}」の検索結果`,
    resultTitleQueryCategory: (name: string, q: string) => `${name} · 「${q}」`,
    resultTitleAll: 'すべてのベクターロゴ',
    resultMeta: (total: string, page: number, totalPages: number) =>
      `${total} 件${totalPages > 1 ? ` · ${page} / ${totalPages} ページ` : ''}`,
    noResultsTitle: '一致するロゴが見つかりません',
    noResultsDesc: '別のキーワードやピンインの略称で試すか、別のカテゴリをご覧ください。',
    resetFilter: '検索条件をクリア',
    viewAllMatches: (count: string) => `すべてのロゴで ${count} 件の結果を見る`,
    featurePaletteTitle: '公式ブランドカラー',
    featurePaletteDesc: 'ブランドの公式メインカラーとカラーパレットを抽出し、デザインと実装に役立てられます。',
    featureStudioTitle: 'ブラウザで編集・書き出し',
    featureStudioDesc: '色の変更、背景や余白の追加をして、SVG、PNG、JPG、WebP、ICO、または ZIP でまとめて書き出せます。処理はすべてブラウザ内で完結します。',
    featureLegalTitle: '法令に基づく掲載',
    featureLegalDesc: '中華人民共和国著作権法第24条に基づき、非商用の学習とデザインの参考に限定し、迅速な削除依頼の窓口を設けています。',
  },

  pagination: {
    navLabel: 'ページ送り',
    prev: '前へ',
    next: '次へ',
    pageLabel: (item: number, totalPages: number) =>
      item === 1 ? '1 ページ目（最初）' : item === totalPages ? `${totalPages} ページ目（最後）` : `${item} ページ目`,
  },

  card: {
    copySvg: 'SVG コードをコピー',
    downloadSvg: 'SVG をダウンロード',
  },

  dock: {
    placeholder: 'DeepSeek、WeChat、Vue、Alipay を検索…',
    openLabel: '検索パネルを開く',
    backToTop: 'ページの先頭へ',
    dockLabel: 'クイック操作',
    home: 'ホーム',
    search: '検索',
    categories: 'カテゴリ',
    categoryMenuTitle: 'カテゴリから探す',
    prompts: ['DeepSeek を検索', 'WeChat / 微信 を検索', 'Vue / React を検索', 'Alipay を検索', 'Docker / K8s を検索', 'Tsinghua University を検索'],
  },

  aiDocPage: {
    endpointSpec: 'エンドポイント',
    openMarkdown: 'Markdown ファイルを新しいタブで開く',
    usageScope: '利用範囲',
    dmcaLink: '権利侵害の削除依頼',
  },

  aiMarkdown: {
    endpoint: 'エンドポイント',
    protocol: 'プロトコル',
    url: 'URL',
    item: '項目',
    desc: '説明',
    usage: '利用範囲',
  },

  copyMarkdown: {
    label: 'Markdown をコピー',
    copied: 'Markdown をコピーしました',
    copiedToast: 'Markdown をコピーしました。そのまま AI に渡せます',
    failedToast: 'コピーできませんでした。Markdown の URL を開いて手動でコピーしてください',
  },

  seo: {
    copyrightNotice: (name: string) => `© ${name}`,
    creditText: (name: string) =>
      `${name} の商標です。LogoHub は中華人民共和国著作権法第24条に基づき、非商用のデザイン参考として掲載しています。`,
  },

  notFound: {
    metaTitle: 'ページが見つかりません (404) - LogoHub ベクターロゴライブラリ',
    metaDesc: 'お探しのブランドロゴまたはページは存在しません。LogoHub で検索するか、ホームからベクターロゴをご覧ください。',
    h1: 'ページが見つかりません',
    desc: 'このページまたはロゴは移動・削除されたか、リンクが正しくない可能性があります。検索するか、下のカテゴリをご覧ください。',
    home: 'ホームに戻る',
    exploreAi: 'AI ロゴを見る',
    popular: '人気のカテゴリ',
  },
} satisfies Messages;

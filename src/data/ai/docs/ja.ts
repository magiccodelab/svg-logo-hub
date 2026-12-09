// 日本語 AI 連携ドキュメント（/ja/ai/api、/ja/ai/mcp、/ja/ai/skills）。
import type { AiDocContext, AiDocSet } from './types';

export function buildJaDocs(ctx: AiDocContext): AiDocSet {
  const { siteUrl, localeList } = ctx;
  const usage =
    'すべてのブランドロゴと商標の知的財産権は各権利者に帰属します。中華人民共和国著作権法第24条に基づき、個人の学習、学術交流、技術研究、デザインの参考に限って掲載しており、許可のない商用利用は禁止します。';
  const skillUrl = `${siteUrl}${ctx.path('/ai/skills/SKILL.md')}`;
  const cursorConfig = `{\n  "mcpServers": {\n    "logohub": {\n      "url": "${siteUrl}/mcp"\n    }\n  }\n}`;
  const claudeConfig = `{\n  "mcpServers": {\n    "logohub": {\n      "type": "http",\n      "url": "${siteUrl}/mcp"\n    }\n  }\n}`;
  const codexConfig = `[mcp_servers.logohub]\nurl = "${siteUrl}/mcp"`;

  return {
    api: {
      slug: 'api',
      eyebrow: 'オープンインターフェース',
      title: 'オープン API',
      lead: 'ブランドのメタデータ、SVG ソース、ラスター画像をそのまま取得できます。すべて読み取り専用の公開 API で、登録や API キーは不要です。',
      endpoint: {
        protocol: 'HTTPS · GET',
        url: `${siteUrl}/api`,
        note: 'application/json; charset=utf-8 を返します。送信元 IP ごとに毎秒 20 リクエストまで',
      },
      sections: [
        {
          heading: 'エンドポイント一覧',
          rows: [
            { code: `GET ${siteUrl}/api/search?q=&category=&sort=&order=&limit=&offset=&lang=`, desc: 'キーワード検索。中国語名（簡体字・繁体字）、英語名、ピンイン、ピンインの頭文字に対応。q は必須、1 回最大 20 件。sort は latest / name、order は asc / desc（既定は更新日が新しい順、名前が A→Z）' },
            { code: `GET ${siteUrl}/api/logos/:slug?lang=`, desc: '1 件のブランドのメタデータ。SVG ソース、アセット URL、同じカテゴリのロゴを含みます' },
            { code: `GET ${siteUrl}/api/logos?q=&category=&sort=&order=&limit=&offset=&lang=`, desc: '一覧と絞り込み。既定では SVG ソースを含みません。limit の上限は 20' },
            { code: `GET ${siteUrl}/api/stats`, desc: '収録総数、カテゴリ別件数、最終登録日時' },
            { code: `GET ${siteUrl}/api/health`, desc: 'サービスとデータベースの状態。データベースの準備ができていない場合は 503' },
          ],
        },
        {
          heading: '多言語',
          intro: `検索、一覧、詳細の各 API は任意パラメーター lang を受け付けます。値は ${localeList}（大文字小文字を区別しません）、既定は zh-CN です。`,
          rows: [
            { code: 'locale', desc: 'レスポンスの最上位と各項目に含まれ、返された内容の言語版を示します' },
            { code: 'name, enName', desc: 'その言語での主名と副名。nameZhCN には常に簡体字の元の名前が入ります' },
            { code: 'categoryName, description, tags', desc: 'その言語のカテゴリ名、説明、タグ。タグは機械翻訳しません' },
            { code: 'urls.page', desc: 'その言語の詳細ページのパス（例：/ja/logo/{slug}）' },
            { code: 'alternates', desc: 'すべての言語版の詳細ページの完全な URL。キーは言語コード' },
          ],
          note: '対応していない lang を指定すると 400 を返し、本文は { "error": "invalid_locale", "supported": [...] } です。',
        },
        {
          heading: 'アセット URL',
          intro: '各ロゴの JSON には urls フィールドがあり、次のアドレスをそのまま使えます。',
          rows: [
            { code: 'page', desc: `${siteUrl}/logo/{slug}　詳細ページ（lang 指定時はその言語のアドレス）` },
            { code: 'svg', desc: `${siteUrl}/logos/{svgFile}　オリジナルの SVG ファイル` },
            { code: 'png', desc: `${siteUrl}/logos/{slug}.png　1024×1024 の透過 PNG` },
            { code: 'jpg', desc: `${siteUrl}/logos/{slug}.jpg　1024×1024 の白背景 JPEG` },
            { code: 'webp', desc: `${siteUrl}/logos/{slug}.webp　1024×1024 の透過 WebP` },
          ],
          note: 'ラスター画像は slug ごとにその場で生成し、縦横比を保って 1024×1024 に収めます。PNG と WebP は透過、JPEG は白背景で、Cache-Control: public, max-age=31536000 を付けて返すため長期キャッシュできます。',
        },
        {
          heading: 'レート制限',
          bullets: [
            `${siteUrl}/api/*、${siteUrl}/mcp、ラスター画像は送信元 IP ごとに毎秒 20 リクエストまでです。`,
            '上限を超えると 429 と Retry-After を返し、X-RateLimit-Limit と X-RateLimit-Remaining ヘッダーを付けます。',
            'HTML ページと静的な SVG ファイルには制限はありません。',
          ],
        },
        {
          heading: '例',
          examples: [
            { label: 'ピンインで検索', code: `curl "${siteUrl}/api/search?q=zhifubao&limit=5&lang=ja"` },
            { label: 'ブランド詳細（日本語版）', code: `curl "${siteUrl}/api/logos/alipay?lang=ja"` },
            { label: 'カテゴリで絞り込み', code: `curl "${siteUrl}/api/logos?category=school&limit=5&lang=ja"` },
            { label: '1024px PNG をダウンロード', code: `curl -o alipay.png "${siteUrl}/logos/alipay.png"` },
          ],
        },
      ],
      usage,
      meta: {
        title: 'オープン API',
        description: 'LogoHub の読み取り専用 JSON API。ブランドロゴの検索、詳細、カテゴリ一覧、統計を 4 言語で返し、1024px の PNG / JPEG / WebP 画像も直接取得できます。',
        keywords: 'ロゴ API, ベクターロゴ API, SVG API, PNG ダウンロード API, ブランドロゴ API',
      },
      copyPath: ctx.path('/ai/api.md'),
      copyLabel: 'Markdown をコピー',
    },

    mcp: {
      slug: 'mcp',
      eyebrow: 'Model Context Protocol',
      title: 'AI MCP',
      lead: 'LogoHub は MCP サーバーを公開しています。AI クライアントからブランドロゴの検索、SVG ソースの読み取り、ラスター画像の URL 取得を直接行えます。読み取り専用で認証不要、個別のデプロイも不要です。',
      endpoint: {
        protocol: 'Streamable HTTP',
        url: `${siteUrl}/mcp`,
        note: 'JSON-RPC メッセージを POST で送信します。セッションを持たないため、GET / DELETE は 405 を返します',
      },
      sections: [
        {
          heading: 'ツール',
          rows: [
            { code: 'search_logos', desc: 'キーワード、ピンイン、カテゴリで検索。limit と offset でページ送りでき、メタデータとアセット URL を返します（SVG ソースは含みません）' },
            { code: 'get_logo', desc: 'slug または id で 1 件取得。SVG ソース、アセット URL、同じカテゴリのロゴを含みます' },
            { code: 'get_logos', desc: 'slug で最大 20 件をまとめて取得。見つからない slug は missing に入ります' },
          ],
          note: '検索とまとめて取得するツールは 1 回最大 20 件です。ライブラリ全体の SVG を一度に取得することはできません。ラスター画像の URL は結果の urls にあります。',
        },
        {
          heading: '多言語',
          intro: `3 つのツールはすべて任意引数 locale を受け付けます。値は ${localeList}、既定は zh-CN です。対応していない値はスキーマ検証で拒否されます。`,
          rows: [
            { code: 'locale', desc: '結果の最上位と各項目に含まれ、内容の言語版を示します' },
            { code: 'name, categoryName, description, tags', desc: 'locale に応じた値。nameZhCN には簡体字の元の名前が入ります' },
            { code: 'urls.page', desc: 'その言語の詳細ページのパス' },
            { code: 'alternates', desc: 'すべての言語版の詳細ページの完全な URL。読者の言語に合わせて出典を示せます' },
          ],
        },
        {
          heading: 'クライアント設定',
          examples: [
            { label: 'Cursor（~/.cursor/mcp.json またはプロジェクトの .cursor/mcp.json）', code: cursorConfig },
            { label: 'Claude Desktop / Claude Code（claude_desktop_config.json）', code: claudeConfig },
            { label: 'Codex（~/.codex/config.toml）', code: codexConfig },
          ],
        },
        {
          heading: '呼び出しの約束事',
          bullets: [
            'すべてのツールは読み取り専用で、書き込みや状態の保存は行いません。',
            '引数は JSON Schema で検証され、件数の上限超過や不正な locale はプロトコル層で拒否されます。',
            '検索は同じ重み付けルールを使います。完全一致が前方一致より優先され、中国語（簡体字・繁体字）、英語、ピンインのいずれでもヒットします。',
            `${siteUrl}/mcp は送信元 IP ごとに毎秒 20 リクエストまでで、HTTP API と上限を共有します。`,
          ],
        },
      ],
      usage,
      meta: {
        title: 'AI MCP',
        description: 'LogoHub MCP サーバー。Cursor、Claude、Codex などの AI クライアントからブランドベクターロゴを検索し、SVG ソースと 1024px 画像の URL を 4 言語で取得できます。',
        keywords: 'MCP, Model Context Protocol, ロゴ MCP, AI クライアント, Cursor MCP, Claude MCP, Codex MCP',
      },
      copyPath: ctx.path('/ai/mcp.md'),
      copyLabel: 'Markdown をコピー',
    },

    skills: {
      slug: 'skills',
      eyebrow: 'エージェントスキル',
      title: 'AI Skills',
      lead: 'MCP または HTTP を呼び出せるエージェント向けに、そのまま導入できる SKILL.md を用意しています。検索ルール、アセット URL、件数の上限、言語版、利用範囲をまとめています。',
      endpoint: {
        protocol: 'Markdown',
        url: skillUrl,
        note: 'text/markdown; charset=utf-8 を返します。サイトのドメインは実行環境に応じて埋め込まれます',
        href: skillUrl,
      },
      sections: [
        {
          heading: 'スキルの内容',
          rows: [
            { code: '検索とまとめて取得', desc: '中国語名、英語名、ピンイン、ピンインの頭文字で同じ重み付けルールを使い、1 回最大 20 件' },
            { code: 'アセット URL', desc: '詳細ページ、オリジナル SVG、1024px の PNG / JPEG / WebP の完全な URL を返します' },
            { code: '言語版', desc: `HTTP API は lang、MCP は locale で言語を指定（${localeList}）。結果には locale と alternates が付きます` },
            { code: '使い分け', desc: `ツールを組み合わせるなら MCP（${siteUrl}/mcp）、一度だけの取得やスクリプトなら HTTP API` },
            { code: 'レート制限とキャッシュ', desc: '送信元 IP ごとに毎秒 20 リクエスト。ラスター画像は 1 年間の Cache-Control 付きで CDN に任せられます' },
          ],
        },
        {
          heading: 'インストール',
          intro: 'ファイルをクライアントのスキルディレクトリに置くだけです。パスはクライアントの規約に従ってください。以下は Claude 形式のディレクトリの例です。',
          examples: [
            {
              label: 'プロジェクトのスキルディレクトリに導入',
              code: `mkdir -p .claude/skills/logohub\ncurl -o .claude/skills/logohub/SKILL.md ${skillUrl}`,
            },
          ],
        },
        {
          heading: '関連ページ',
          bullets: [
            `MCP サーバー：${ctx.page('/ai/mcp')}。Cursor、Claude、Codex から検索と取得のツールを直接呼び出せます。`,
            `オープン API：${ctx.page('/ai/api')}。読み取り専用の JSON API と 1024px 画像への直接リンク。認証は不要です。`,
          ],
        },
      ],
      usage,
      meta: {
        title: 'AI Skills',
        description: 'LogoHub のスキルファイル（SKILL.md）。ブランドベクターロゴの検索と取得、SVG ソースと 1024px 画像の取得方法、MCP と HTTP API の使い分けを説明します。',
        keywords: 'AI Skill, SKILL.md, ロゴ スキル, エージェントスキル, Claude Skill, Codex Skill',
      },
      copyPath: ctx.path('/ai/skills/SKILL.md'),
      copyLabel: 'Markdown をコピー（スキルファイル）',
    },
  };
}

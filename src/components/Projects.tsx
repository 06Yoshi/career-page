const projects = [
  {
    category: "Webアプリ",
    items: [
      {
        name: "全社統合売上ダッシュボード",
        description:
          "店舗POS・卸・ECの全チャネル売上をリアルタイムで統合表示。日次/週次/月次KPI、時間帯ヒートマップ、AI分析コメント機能を搭載。",
        tech: ["Next.js", "TypeScript", "Supabase", "Recharts", "Gemini API"],
        status: "本番運用中",
      },
      {
        name: "契約書レビュー・承認システム",
        description:
          "契約書の申請から多段階承認（マネージャー→最終承認者）までをWebアプリで完結。GAS版から移行し、UX・管理性を大幅に向上。",
        tech: ["Next.js", "TypeScript", "Supabase", "Google OAuth"],
        status: "本番運用中",
      },
      {
        name: "請求書自動処理パイプライン",
        description:
          "メール受信→PDF OCR読取→勘定科目自動分類→freee下書き作成→Slack承認通知を一気通貫で自動化。",
        tech: ["Python", "Claude Vision OCR", "freee API", "Slack Bot", "Supabase"],
        status: "開発中",
      },
      {
        name: "スマレジ売上ダッシュボード",
        description:
          "POS売上データを日次自動取得し、商品ランキング・カテゴリ分析・トレンドを可視化。",
        tech: ["Next.js", "TypeScript", "Supabase", "スマレジAPI"],
        status: "本番運用中",
      },
      {
        name: "卸売上ダッシュボード",
        description:
          "ネクストエンジン・b-cartの受注データを統合し、取引先別・商品別の売上動向を可視化。",
        tech: ["Next.js", "TypeScript", "Supabase", "NE API"],
        status: "本番運用中",
      },
      {
        name: "銀座店舗ダッシュボード",
        description:
          "店舗売上の前年比較、KPIカード、曜日×時間帯ヒートマップをStreamlitで構築。",
        tech: ["Python", "Streamlit", "Plotly", "Supabase"],
        status: "本番運用中",
      },
      {
        name: "P/L（損益計算書）ビューア",
        description:
          "月次P/Lの予実対比、コメント機能付き。freee APIからデータを自動取得。",
        tech: ["Python", "pandas", "freee API", "Supabase"],
        status: "本番運用中",
      },
    ],
  },
  {
    category: "GAS（Google Apps Script）",
    items: [
      {
        name: "GAS統合リポジトリ（6モジュール）",
        description:
          "data-sync / finance / hr / drive / rpa / workflow の6領域をclasp管理で統合運用。",
        tech: ["GAS", "clasp", "Google Sheets"],
        status: "運用中",
      },
      {
        name: "シフト管理アプリ",
        description:
          "スタッフ情報取得、シフトスケジューリング、管理者UIをHTML Serviceで構築。",
        tech: ["GAS", "HTML Service", "Google Sheets"],
        status: "運用中",
      },
      {
        name: "店舗P/L月次自動化",
        description: "freee APIから取得→フォーマット整形→スプレッドシート出力を全自動。",
        tech: ["GAS", "freee API"],
        status: "運用中",
      },
      {
        name: "NE→freee請求書自動作成",
        description:
          "ネクストエンジンの卸売注文データからfreeeの請求書を自動生成。手動転記をゼロ化。",
        tech: ["GAS", "NE API", "freee API"],
        status: "運用中",
      },
    ],
  },
  {
    category: "Python自動化ツール",
    items: [
      {
        name: "勤怠アラートチェッカー",
        description:
          "jinjer勤怠CSVを読み込み、残業超過・打刻漏れなどの異常値を自動検出→通知。",
        tech: ["Python", "pandas", "Slack"],
        status: "運用中",
      },
      {
        name: "勘定科目自動判定エンジン",
        description:
          "350+キーワードに基づくJ-GAAP準拠の勘定科目自動分類。15カテゴリ、消費税区分も対応。",
        tech: ["Python", "openpyxl"],
        status: "運用中",
      },
      {
        name: "予実対比レポート自動生成",
        description:
          "freee APIからデータ取得→予算マスタと突合→Excel出力。6回以上の反復改善を経て精度向上。",
        tech: ["Python", "pandas", "freee API", "openpyxl"],
        status: "運用中",
      },
      {
        name: "特別加給・通勤費の自動計算",
        description: "深夜・休日・時間外の割増賃金を自動算出。計算ルールの属人化を解消。",
        tech: ["Python", "pandas"],
        status: "運用中",
      },
    ],
  },
];

const statusColor: Record<string, string> = {
  "本番運用中": "bg-green-100 text-green-700",
  "運用中": "bg-green-100 text-green-700",
  "開発中": "bg-amber-100 text-amber-700",
};

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
        Projects
      </h2>
      <h3 className="mb-10 text-3xl font-bold">開発実績</h3>

      <div className="space-y-12">
        {projects.map((group) => (
          <div key={group.category}>
            <h4 className="mb-5 border-b border-border pb-2 text-lg font-semibold">
              {group.category}
            </h4>
            <div className="grid gap-5 sm:grid-cols-2">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col rounded-xl border border-border bg-card p-5 transition hover:shadow-md"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h5 className="text-sm font-semibold">{item.name}</h5>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusColor[item.status] ?? "bg-gray-100 text-gray-600"}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mb-3 flex-1 text-[13px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

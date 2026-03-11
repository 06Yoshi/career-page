const projects = [
  {
    category: "Web Application",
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
          "契約書の申請から多段階承認までをWebアプリで完結。GAS版から移行し、UX・管理性を大幅に向上。",
        tech: ["Next.js", "TypeScript", "Supabase", "Google OAuth"],
        status: "本番運用中",
      },
      {
        name: "請求書自動処理パイプライン",
        description:
          "メール受信→PDF OCR読取→勘定科目自動分類→freee下書き作成→Slack承認通知を一気通貫で自動化。",
        tech: ["Python", "Claude Vision OCR", "freee API", "Slack Bot"],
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
    ],
  },
  {
    category: "Google Apps Script",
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
        tech: ["GAS", "HTML Service"],
        status: "運用中",
      },
      {
        name: "店舗P/L月次自動化",
        description:
          "freee APIから取得→フォーマット整形→スプレッドシート出力を全自動。",
        tech: ["GAS", "freee API"],
        status: "運用中",
      },
      {
        name: "NE→freee請求書自動作成",
        description:
          "ネクストエンジンの卸売注文データからfreeeの請求書を自動生成。",
        tech: ["GAS", "NE API", "freee API"],
        status: "運用中",
      },
    ],
  },
  {
    category: "Python Automation",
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
          "350+キーワードに基づくJ-GAAP準拠の勘定科目自動分類。15カテゴリ対応。",
        tech: ["Python", "openpyxl"],
        status: "運用中",
      },
      {
        name: "予実対比レポート自動生成",
        description:
          "freee APIからデータ取得→予算マスタと突合→Excel出力。6回以上の反復改善。",
        tech: ["Python", "pandas", "freee API"],
        status: "運用中",
      },
      {
        name: "特別加給・通勤費の自動計算",
        description:
          "深夜・休日・時間外の割増賃金を自動算出。計算ルールの属人化を解消。",
        tech: ["Python", "pandas"],
        status: "運用中",
      },
    ],
  },
];

const statusStyle: Record<string, string> = {
  "本番運用中": "border-accent/30 text-accent",
  "運用中": "border-accent/30 text-accent",
  "開発中": "border-muted/30 text-muted",
};

export function Projects() {
  return (
    <section id="projects" className="bg-section-bg py-28">
      <div className="mx-auto max-w-5xl px-8">
        <p className="mb-3 text-[12px] tracking-[0.3em] text-muted">
          PROJECTS
        </p>
        <h2 className="mb-16 text-3xl font-bold tracking-tight md:text-4xl">
          開発実績
        </h2>

        <div className="space-y-16">
          {projects.map((group) => (
            <div key={group.category}>
              <h3 className="mb-8 text-[12px] font-semibold tracking-[0.2em] text-accent">
                {group.category.toUpperCase()}
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col rounded-lg border border-border bg-white p-6 transition hover:shadow-md"
                  >
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <h4 className="text-[15px] font-bold leading-snug">
                        {item.name}
                      </h4>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] ${statusStyle[item.status] ?? "border-gray-200 text-gray-500"}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mb-4 flex-1 text-[13px] leading-[1.8] text-muted">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-section-bg px-2.5 py-0.5 font-mono text-[11px] text-muted"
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
      </div>
    </section>
  );
}

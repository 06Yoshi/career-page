const strengths = [
  {
    number: "01",
    title: "管理会計・FP&A",
    subtitle: "数字で経営を支える",
    description:
      "月次/四半期/年次の決算業務、予算策定から差異分析、店舗P/Lの予実管理まで一貫して担当。freee会計のAPI連携による予実レポートの自動生成や、勘定科目の自動判定エンジン（350+キーワード）を自ら構築し、決算速報を20営業日→5営業日に短縮。",
    keywords: ["予実管理・差異分析", "店舗P/L・FL比率管理", "J-GAAP（中小企業会計）", "月次/四半期/年次決算"],
  },
  {
    number: "02",
    title: "現場オペレーション改善",
    subtitle: "計数に基づく改善を、現場レベルで実行する",
    description:
      "東急ハンズで販売・会計・チームリーダーを経験し、現在はTWOで複数店舗の計数管理を担当。売上・客数・原価率・FL比率を日次で追い、数値の根拠に基づいた改善施策を立案・実行。廃棄率20%改善（年2,400万円）、資材コスト80%削減、売上伸び率150%など、大小問わず結果を出してきました。",
    keywords: ["店舗計数管理（売上・客数・FL比率）", "コスト改善・廃棄率削減", "業務フロー標準化・マニュアル整備", "チームマネジメント"],
  },
  {
    number: "03",
    title: "業務設計 × AI活用",
    subtitle: "非エンジニアだからこそ、現場目線でワークフローを再設計する",
    description:
      "プログラミングの専門教育はゼロ。しかしClaude CodeをAIパートナーとして活用し、業務フローの棚卸し→自動化設計→ツール構築→運用定着までを一人で推進。7つのWebアプリと40以上の自動化ツールを本番運用中。BIツール/RPAの全社導入では、構築・浸透・改善のすべてのフェーズを担当し、平均残業時間を2時間圧縮。",
    keywords: ["AIを活用した業務自動化設計", "BIツール・RPA導入推進", "ダッシュボード構築・データ可視化", "全社DXプロジェクト推進"],
  },
];

const tools = [
  "Python", "Google Apps Script", "Next.js", "Supabase",
  "Claude Code", "freee API", "Vercel", "Slack連携",
];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-8 py-28">
      <p className="mb-3 text-[12px] tracking-[0.3em] text-muted">
        STRENGTHS
      </p>
      <h2 className="mb-16 text-3xl font-bold tracking-tight md:text-4xl">
        3つの強み
      </h2>

      <div className="space-y-12">
        {strengths.map((s) => (
          <div
            key={s.number}
            className="grid gap-8 rounded-lg border border-border bg-white p-8 md:grid-cols-[80px_1fr]"
          >
            <div>
              <span className="text-[40px] font-bold leading-none text-accent/15">
                {s.number}
              </span>
            </div>

            <div>
              <h3 className="mb-1 text-[18px] font-bold">{s.title}</h3>
              <p className="mb-4 text-[13px] text-muted">{s.subtitle}</p>
              <p className="mb-5 text-[14px] leading-[2] text-muted">
                {s.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full border border-border px-3 py-1 text-[12px] text-muted"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tools - 小さく添えるだけ */}
      <div className="mt-16 border-t border-border pt-10">
        <p className="mb-4 text-[12px] tracking-[0.2em] text-muted/50">
          TOOLS I USE
        </p>
        <div className="flex flex-wrap gap-3">
          {tools.map((t) => (
            <span
              key={t}
              className="rounded-full bg-section-bg px-3 py-1 font-mono text-[12px] text-muted/60"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const strengths = [
  {
    number: "01",
    title: "管理会計・FP&A",
    subtitle: "数字で経営を支える",
    highlight: "20営業日→5営業日",
    highlightLabel: "決算速報の短縮",
    description:
      "月次/四半期/年次の決算業務、予算策定から差異分析、店舗P/Lの予実管理まで一貫して担当。予実レポートの自動生成や、勘定科目の自動判定エンジン（350+キーワード）を自ら構築。",
    keywords: ["予実管理・差異分析", "店舗P/L・FL比率管理", "J-GAAP（中小企業会計）", "月次/四半期/年次決算"],
  },
  {
    number: "02",
    title: "現場オペレーション改善",
    subtitle: "計数に基づく改善を、現場レベルで実行する",
    highlight: "年間2,400万円",
    highlightLabel: "廃棄率20%改善の効果",
    description:
      "東急ハンズで販売・会計・チームリーダーを経験し、現在は複数店舗の計数管理を担当。売上・客数・原価率・FL比率を日次で追い、数値の根拠に基づいた改善施策を立案・実行。",
    keywords: ["店舗計数管理（売上・客数・FL比率）", "コスト改善・廃棄率削減", "業務フロー標準化", "チームマネジメント"],
  },
  {
    number: "03",
    title: "業務設計 × AI活用",
    subtitle: "非エンジニアだからこそ、現場目線でワークフローを再設計する",
    highlight: "40+本",
    highlightLabel: "本番運用中の自動化ツール",
    description:
      "プログラミングの専門教育はゼロ。AIをパートナーとして業務フローの棚卸し→自動化設計→構築→運用定着までを一人で推進。BIツール/RPAの全社導入では構築から浸透まで全フェーズを担当。",
    keywords: ["AI活用の業務自動化設計", "BIツール・RPA導入推進", "ダッシュボード構築", "全社DXプロジェクト推進"],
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

      <div className="space-y-10">
        {strengths.map((s) => (
          <div
            key={s.number}
            className="overflow-hidden rounded-lg border border-border bg-white"
          >
            <div className="grid md:grid-cols-[280px_1fr]">
              {/* Left: number + highlight stat */}
              <div className="flex flex-col justify-center border-b border-border bg-section-bg p-8 md:border-b-0 md:border-r">
                <span className="mb-4 text-[11px] tracking-[0.3em] text-muted/40">
                  {s.number}
                </span>
                <p className="text-[36px] font-bold leading-none text-accent-pop">
                  {s.highlight}
                </p>
                <p className="mt-2 text-[12px] text-muted">
                  {s.highlightLabel}
                </p>
              </div>

              {/* Right: content */}
              <div className="p-8">
                <h3 className="mb-1 text-[18px] font-bold">{s.title}</h3>
                <p className="mb-5 text-[13px] text-muted">{s.subtitle}</p>
                <p className="mb-6 text-[14px] leading-[2] text-muted">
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
          </div>
        ))}
      </div>

      {/* Tools */}
      <div className="mt-16 border-t border-border pt-10">
        <p className="mb-4 text-[12px] tracking-[0.2em] text-muted/40">
          TOOLS I USE
        </p>
        <div className="flex flex-wrap gap-3">
          {tools.map((t) => (
            <span
              key={t}
              className="rounded-full bg-section-bg px-3 py-1 font-mono text-[12px] text-muted/50"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

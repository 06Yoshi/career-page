const skillCategories = [
  {
    title: "フロントエンド",
    skills: ["Next.js / React", "TypeScript", "Tailwind CSS", "Streamlit", "Recharts / Plotly"],
  },
  {
    title: "バックエンド / データ",
    skills: ["Python (pandas, openpyxl)", "Node.js", "Google Apps Script", "Supabase (PostgreSQL)", "SQL"],
  },
  {
    title: "API連携",
    skills: ["freee会計", "jinjer勤怠", "スマレジPOS", "ネクストエンジン", "Slack / Gmail / LINE"],
  },
  {
    title: "AI / デプロイ",
    skills: ["Claude Code / Claude API", "Claude Vision (OCR)", "Google Gemini", "Vercel", "Git / GitHub"],
  },
  {
    title: "業務知識（FP&A関連）",
    skills: [
      "月次/四半期/年次決算",
      "予実管理・差異分析",
      "店舗P/L・FL比率管理",
      "J-GAAP（中小企業会計）",
      "勤怠管理・36協定",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
        Skills
      </h2>
      <h3 className="mb-10 text-3xl font-bold">スキルセット</h3>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => (
          <div
            key={cat.title}
            className="rounded-xl border border-border bg-card p-6"
          >
            <h4 className="mb-4 text-sm font-semibold text-accent">
              {cat.title}
            </h4>
            <ul className="space-y-2">
              {cat.skills.map((skill) => (
                <li key={skill} className="flex items-start gap-2 text-sm text-muted">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const skillCategories = [
  {
    title: "FRONTEND",
    skills: ["Next.js / React", "TypeScript", "Tailwind CSS", "Streamlit", "Recharts / Plotly"],
  },
  {
    title: "BACKEND / DATA",
    skills: ["Python (pandas, openpyxl)", "Node.js", "Google Apps Script", "Supabase (PostgreSQL)", "SQL"],
  },
  {
    title: "API INTEGRATION",
    skills: ["freee会計", "jinjer勤怠", "スマレジPOS", "ネクストエンジン", "Slack / Gmail / LINE"],
  },
  {
    title: "AI / DEPLOY",
    skills: ["Claude Code / Claude API", "Claude Vision (OCR)", "Google Gemini", "Vercel", "Git / GitHub"],
  },
  {
    title: "FP&A / BUSINESS",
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
    <section id="skills" className="mx-auto max-w-5xl px-8 py-28">
      <p className="mb-3 text-[12px] tracking-[0.3em] text-muted">SKILLS</p>
      <h2 className="mb-16 text-3xl font-bold tracking-tight md:text-4xl">
        スキルセット
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="group">
            <h3 className="mb-5 text-[12px] font-semibold tracking-[0.2em] text-accent">
              {cat.title}
            </h3>
            <ul className="space-y-3">
              {cat.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-3 text-[14px] text-muted"
                >
                  <span className="h-px w-4 bg-border" />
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

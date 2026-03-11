const careers = [
  {
    period: "2023.9 - 現在",
    company: "株式会社TWO",
    role: "事業管理チーム アシスタントマネージャー",
    industry: "植物性由来の食品・サービスの開発・販売",
    scale: "売上高 1.4億円 / 従業員 50名",
    description:
      "メンバーマネジメントの他、全社的な収益改善提案、BIツール導入による業務改善やFC事業の初期立ち上げを担当。Claude Codeを活用した社内DX推進を主導。",
    achievements: [
      "BI / RPA / AIツールの導入および各部署への利用を推進",
      "決算業務の効率化にフォーカスし、速報値まで20営業日→5営業日に短縮",
      "Claude Code活用でWebアプリ7本・自動化ツール40+本を構築し本番運用",
      "バックオフィス・営業の業務を一部自動化。平均残業時間を2時間圧縮",
    ],
    highlight: true,
  },
  {
    period: "2021.12 - 2023.8",
    company: "株式会社TWO",
    role: "ファイナンスチーム メンバー",
    industry: "",
    scale: "",
    description:
      "キャリア採用で入社。主に直営店事業の収益改善や効率的な運営基盤の構築を担当。",
    achievements: [
      "コスト改善において廃棄率を20%改善（年間約2,400万円のインパクト）",
      "売上改善において平均伸び率150%を達成",
    ],
    highlight: false,
  },
  {
    period: "2020.4 - 2021.11",
    company: "株式会社東急ハンズ（現 株式会社ハンズ）",
    role: "博多店 チームリーダー",
    industry: "住まい・手づくり関連の総合専門小売業",
    scale: "売上高 605億円 / 従業員 1,947名",
    description:
      "チームリーダーへ昇格と同時に博多店へ異動。チームマネジメント・バイヤー業務・販促の企画立案・実行を担当。",
    achievements: [
      "担当カテゴリにおいて博多店初の年間売上全店2位を記録",
      "周年イベントを担当。取引先との協業イベントで売上予算対比150%達成",
    ],
    highlight: false,
  },
  {
    period: "2018.4 - 2020.3",
    company: "株式会社東急ハンズ",
    role: "新宿店 庶務会計課",
    industry: "",
    scale: "",
    description:
      "POSシステムの保守管理・バックオフィスのコスト削減・伝票処理などの初期的な会計業務を担当。",
    achievements: [
      "全店に先駆けたPOSシステム導入に尽力。想定2年のトライアルを1年に短縮",
      "他店舗への展開に伴う研修・マニュアル作成を担当",
      "資材関係のコストを年間80%まで削減",
    ],
    highlight: false,
  },
  {
    period: "2016.2 - 2018.3",
    company: "株式会社東急ハンズ",
    role: "販売スタッフ（中途入社）",
    industry: "",
    scale: "",
    description: "中途採用として入社。店舗での接客・販売を担当。",
    achievements: [
      "担当カテゴリにおいて全店1位を記録",
      "優秀販売者として表彰",
    ],
    highlight: false,
  },
  {
    period: "2015.4 - 2016.1",
    company: "株式会社千修",
    role: "営業部",
    industry: "印刷・デジタルメディア・広告企画・出版関連",
    scale: "売上高 45億円 / 従業員 150名",
    description:
      "新卒採用として入社。金融業界に対して、紙媒体のPR誌や制作物の企画提案を担当。",
    achievements: [
      "既存営業においてIR紙のコンペ参加権を獲得し、受注（約1,000万円規模）",
    ],
    highlight: false,
  },
];

export function Career() {
  return (
    <section id="career" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
        Career
      </h2>
      <h3 className="mb-10 text-3xl font-bold">職務経歴</h3>

      <div className="relative space-y-0">
        {/* Timeline line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[119px]" />

        {careers.map((job, i) => (
          <div key={i} className="relative flex gap-6 pb-10 md:gap-8">
            {/* Period - desktop */}
            <div className="hidden w-24 shrink-0 pt-1 text-right md:block">
              <span className="text-xs text-muted">{job.period}</span>
            </div>

            {/* Dot */}
            <div className="relative shrink-0">
              <div
                className={`mt-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                  job.highlight
                    ? "border-accent bg-accent"
                    : "border-border bg-card"
                }`}
              />
            </div>

            {/* Content */}
            <div
              className={`flex-1 rounded-xl border p-5 transition ${
                job.highlight
                  ? "border-accent/30 bg-accent-light/30 shadow-sm"
                  : "border-border bg-card hover:shadow-sm"
              }`}
            >
              {/* Period - mobile */}
              <p className="mb-1 text-xs text-muted md:hidden">{job.period}</p>

              <div className="mb-1 flex flex-wrap items-baseline gap-2">
                <h4 className="text-sm font-semibold">{job.company}</h4>
                <span className="text-xs text-muted">{job.role}</span>
              </div>

              {job.industry && (
                <p className="mb-1 text-[11px] text-muted">
                  {job.industry}
                  {job.scale && ` / ${job.scale}`}
                </p>
              )}

              <p className="mb-3 text-[13px] leading-relaxed text-muted">
                {job.description}
              </p>

              <ul className="space-y-1.5">
                {job.achievements.map((a, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-[13px] text-foreground"
                  >
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        job.highlight ? "bg-accent" : "bg-muted/50"
                      }`}
                    />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

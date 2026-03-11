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
    <section id="career" className="bg-section-bg py-28">
      <div className="mx-auto max-w-5xl px-8">
        <p className="mb-3 text-[12px] tracking-[0.3em] text-muted">CAREER</p>
        <h2 className="mb-16 text-3xl font-bold tracking-tight md:text-4xl">
          職務経歴
        </h2>

        <div className="relative space-y-0">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[135px]" />

          {careers.map((job, i) => (
            <div key={i} className="relative flex gap-6 pb-10 md:gap-10">
              <div className="hidden w-[120px] shrink-0 pt-1.5 text-right md:block">
                <span className="text-[13px] tracking-wide text-muted">
                  {job.period}
                </span>
              </div>

              <div className="relative shrink-0">
                <div
                  className={`mt-2 h-3 w-3 rounded-full ${
                    job.highlight ? "bg-accent" : "border-2 border-border bg-white"
                  }`}
                />
              </div>

              <div
                className={`flex-1 rounded-lg border bg-white p-6 transition ${
                  job.highlight
                    ? "border-accent/20 shadow-sm"
                    : "border-border hover:shadow-sm"
                }`}
              >
                <p className="mb-1 text-[12px] text-muted md:hidden">
                  {job.period}
                </p>

                <h3 className="text-[15px] font-bold">{job.company}</h3>
                <p className="mb-1 text-[13px] text-muted">{job.role}</p>

                {job.industry && (
                  <p className="mb-2 text-[12px] text-muted/60">
                    {job.industry}
                    {job.scale && ` / ${job.scale}`}
                  </p>
                )}

                <p className="mb-4 text-[14px] leading-[1.8] text-muted">
                  {job.description}
                </p>

                <ul className="space-y-2">
                  {job.achievements.map((a, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-[13px] leading-[1.6] text-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

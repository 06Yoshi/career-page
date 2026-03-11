const improvements = [
  {
    area: "経理",
    title: "請求書処理の自動化",
    before: "メール添付PDFを手動で開き、金額・取引先を目視転記→freeeに手入力",
    after: "メール受信→OCR自動読取→勘定科目自動分類→freee下書き作成→Slack承認通知",
  },
  {
    area: "経理",
    title: "予実対比レポートの自動生成",
    before: "freeeからCSVを出力→Excelで手加工。毎月2〜3時間の定型作業",
    after: "freee APIで自動取得→予算マスタと突合→Excel出力。6回の反復改善で精度向上",
  },
  {
    area: "経理",
    title: "NE→freee請求書の自動連携",
    before: "ネクストエンジンの卸売データを手動でfreeeに転記",
    after: "受注データ取得→請求書自動生成→freee APIアップロード。手動転記ゼロ化",
  },
  {
    area: "労務",
    title: "勤怠アラートの自動検出",
    before: "CSVを目視確認。残業超過・打刻漏れの見落としリスク",
    after: "CSV自動読込→異常値検出→Slack/Excel出力で即時アラート",
  },
  {
    area: "労務",
    title: "特別加給・通勤費の自動計算",
    before: "Excelで個別に計算。計算ルールが複雑で属人化",
    after: "深夜・休日・時間外の割増を自動算出。属人化を解消",
  },
  {
    area: "店舗管理",
    title: "全社統合売上ダッシュボード",
    before: "店舗POS・卸・ECの売上をそれぞれ個別に確認→手動集計",
    after: "全チャネルを統合したリアルタイムダッシュボード。経営判断を加速",
  },
  {
    area: "店舗管理",
    title: "店舗P/L・KPIの自動可視化",
    before: "売上・客数・FL比率をExcelで手集計",
    after: "ダッシュボードで日次自動更新。前年比較・ヒートマップ付き",
  },
  {
    area: "契約管理",
    title: "契約書レビューのワークフロー化",
    before: "Word/PDFをメールで回付→承認状況をExcelで管理",
    after: "Webアプリで申請→多段階承認→ステータス自動管理",
  },
];

const areaStyle: Record<string, string> = {
  "経理": "border-l-accent-pop",
  "労務": "border-l-purple-500",
  "店舗管理": "border-l-emerald-500",
  "契約管理": "border-l-orange-500",
};

export function Improvements() {
  return (
    <section id="improvements" className="py-28">
      <div className="mx-auto max-w-5xl px-8">
        <p className="mb-3 text-[12px] tracking-[0.3em] text-muted">IMPACT</p>
        <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
          業務改善の実績
        </h2>
        <p className="mb-16 text-[15px] text-muted">
          Before → After で見る、改善のインパクト
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          {improvements.map((item) => (
            <div
              key={item.title}
              className={`rounded-lg border border-border border-l-4 bg-white p-6 transition hover:shadow-md ${areaStyle[item.area] ?? "border-l-gray-300"}`}
            >
              <div className="mb-4">
                <span className="text-[11px] font-semibold tracking-[0.15em] text-muted/50">
                  {item.area}
                </span>
                <h4 className="mt-0.5 text-[15px] font-bold">{item.title}</h4>
              </div>

              <div className="mb-3 rounded bg-section-bg px-4 py-3">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-muted/40">
                  BEFORE
                </p>
                <p className="mt-1 text-[13px] leading-[1.7] text-muted line-through decoration-muted/20">
                  {item.before}
                </p>
              </div>

              <div className="px-4">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-accent-pop">
                  AFTER
                </p>
                <p className="mt-1 text-[13px] font-medium leading-[1.7] text-foreground">
                  {item.after}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

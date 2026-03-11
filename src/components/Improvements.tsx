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
    after: "Python + freee APIで自動取得→予算マスタと突合→Excel出力。6回の反復改善",
  },
  {
    area: "経理",
    title: "NE→freee請求書の自動連携",
    before: "ネクストエンジンの卸売データを手動でfreeeに転記",
    after: "GASで受注データ取得→請求書自動生成→freee APIアップロード。手動転記ゼロ化",
  },
  {
    area: "労務",
    title: "勤怠アラートの自動検出",
    before: "jinjerのCSVを目視確認。残業超過・打刻漏れの見落としリスク",
    after: "CSV自動読込→異常値検出→Slack/Excel出力で即時アラート",
  },
  {
    area: "労務",
    title: "特別加給・通勤費の自動計算",
    before: "Excelで個別に計算。計算ルールが複雑で属人化",
    after: "深夜・休日・時間外の割増を自動算出するPythonスクリプトで標準化",
  },
  {
    area: "店舗管理",
    title: "全社統合売上ダッシュボード",
    before: "店舗POS・卸・ECの売上をそれぞれ個別に確認→手動集計",
    after: "スマレジ・NE・Shopify等を統合したリアルタイムダッシュボード。経営判断を加速",
  },
  {
    area: "店舗管理",
    title: "店舗P/L・KPIの自動可視化",
    before: "売上・客数・FL比率をExcelで手集計",
    after: "Streamlit / Next.jsダッシュボードで日次自動更新。前年比較・ヒートマップ付き",
  },
  {
    area: "契約管理",
    title: "契約書レビューのワークフロー化",
    before: "Word/PDFをメールで回付→承認状況をExcelで管理",
    after: "Webアプリで申請→多段階承認→ステータス自動管理。GAS版→Web版に進化",
  },
];

export function Improvements() {
  return (
    <section id="improvements" className="py-28">
      <div className="mx-auto max-w-5xl px-8">
        <p className="mb-3 text-[12px] tracking-[0.3em] text-muted">IMPACT</p>
        <h2 className="mb-16 text-3xl font-bold tracking-tight md:text-4xl">
          業務改善の実績
        </h2>

        <div className="space-y-5">
          {improvements.map((item) => (
            <div
              key={item.title}
              className="grid items-start gap-6 rounded-lg border border-border bg-white p-6 transition hover:shadow-sm sm:grid-cols-[100px_1fr_1fr]"
            >
              <div>
                <span className="text-[12px] font-semibold tracking-[0.1em] text-accent">
                  {item.area}
                </span>
                <p className="mt-1 text-[14px] font-bold leading-snug">
                  {item.title}
                </p>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-semibold tracking-[0.15em] text-muted/40">
                  BEFORE
                </p>
                <p className="text-[13px] leading-[1.8] text-muted">
                  {item.before}
                </p>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-semibold tracking-[0.15em] text-accent">
                  AFTER
                </p>
                <p className="text-[13px] leading-[1.8] text-foreground">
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

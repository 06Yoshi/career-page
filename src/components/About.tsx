export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-8 py-28">
      <p className="mb-3 text-[12px] tracking-[0.3em] text-muted">ABOUT</p>
      <h2 className="mb-16 text-3xl font-bold tracking-tight md:text-4xl">
        Message
      </h2>

      <div className="grid gap-16 md:grid-cols-5">
        <div className="space-y-6 text-[15px] leading-[2] text-muted md:col-span-3">
          <p>
            印刷業界での法人営業からキャリアをスタートし、東急ハンズで販売・会計・チームマネジメントを経験。店舗での売上全店1位・2位の実績、POSシステムの全社導入推進、資材コスト80%削減など、現場レベルでの改善を数字で実現してきました。
          </p>
          <p>
            現在は食品メーカーの事業管理チームで、経理・財務、人事・労務、複数店舗の計数管理を担当。廃棄率20%改善（年間2,400万円）、売上伸び率150%、決算速報の20→5営業日短縮など、管理会計と現場改善の両面から成果を出しています。
          </p>
          <p>
            加えて、AIをパートナーとしたワークフロー自動化を独学で推進。BIツール・RPAの導入から、ダッシュボードやAI-OCRによる請求書処理の自動化まで、テクノロジーを業務改善の手段として活用しています。
          </p>
        </div>

        <div className="space-y-6 md:col-span-2">
          <div>
            <h3 className="mb-3 text-[12px] font-semibold tracking-[0.2em] text-accent">
              EDUCATION
            </h3>
            <p className="text-[14px] leading-[1.8] text-muted">
              玉川大学 教育学部教育学科 卒業
              <br />
              <span className="text-[13px] text-muted/60">2015年3月</span>
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-[12px] font-semibold tracking-[0.2em] text-accent">
              CERTIFICATION
            </h3>
            <ul className="space-y-1 text-[14px] text-muted">
              <li>販売士 2級</li>
              <li>小学校教諭一種免許状</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[12px] font-semibold tracking-[0.2em] text-accent">
              CORE VALUE
            </h3>
            <p className="text-[14px] leading-[1.8] text-muted">
              大小問わず、数字の根拠に基づいて改善を実行すること。
              現場の課題を拾い上げ、計数で裏付け、仕組みに落とし込む。
              テクノロジーはあくまで手段であり、目的は常に業務と経営の改善です。
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-[12px] font-semibold tracking-[0.2em] text-accent">
              WORK STYLE
            </h3>
            <ul className="space-y-2 text-[14px] leading-[1.8] text-muted">
              <li>「まずやってみる」が基本。小さく試して、素早く改善する</li>
              <li>現場に出向いて課題を拾う。机上だけで考えない</li>
              <li>大きな改善も、地味な改善も、同じ熱量で取り組む</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[12px] font-semibold tracking-[0.2em] text-accent">
              NEXT CAREER
            </h3>
            <ul className="space-y-1.5 text-[14px] text-muted">
              <li>FP&A 機能の立ち上げ・管理会計体制の構築</li>
              <li>AI を活用した社内インフラ・業務基盤の設計</li>
              <li>経営判断を支えるデータ基盤・ダッシュボードの構築</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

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
            印刷業界での法人営業からキャリアをスタートし、大手小売（東急ハンズ）で販売・会計・チームマネジメントを経験。現在は食品メーカーで事業管理チームのアシスタントマネージャーとして、経理・財務、人事・労務、複数店舗の計数管理とDX推進を担当しています。
          </p>
          <p>
            プログラミングの専門教育や開発職の経験はありません。しかし「繰り返す手作業は自動化すべき」という信念のもと、Claude
            Code をパートナーとして独学で開発を始め、現在は 40
            以上の自動化ツールと 7 つの Web
            アプリを本番運用しています。
          </p>
          <p>
            次のキャリアでは、FP&A 機能の立ち上げと、AI
            を活用した社内インフラ・業務基盤の構築に取り組みたいと考えています。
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
              DOMAIN
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "経理・財務",
                "予実管理・FP&A",
                "人事・労務",
                "店舗計数管理",
                "業務フロー改善",
                "全社DX推進",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-3 py-1 text-[12px] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-[12px] font-semibold tracking-[0.2em] text-accent">
              NEXT CAREER
            </h3>
            <ul className="space-y-1.5 text-[14px] text-muted">
              <li>FP&A 機能の立ち上げ・管理会計体制の構築</li>
              <li>AI / 自動化による社内インフラの設計</li>
              <li>経営判断を支えるデータ基盤の構築</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

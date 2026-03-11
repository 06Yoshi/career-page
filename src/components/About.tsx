export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-24">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
        About
      </h2>
      <h3 className="mb-8 text-3xl font-bold">プロフィール</h3>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-[15px] leading-relaxed text-muted">
          <p>
            印刷業界での法人営業からキャリアをスタートし、
            大手小売（東急ハンズ）で販売・会計・チームマネジメントを経験。
            現在は食品メーカーで事業管理チームのアシスタントマネージャーとして、
            経理・財務、人事・労務、複数店舗の計数管理とDX推進を担当しています。
          </p>
          <p>
            プログラミングの専門教育や開発職の経験はありません。
            しかし「繰り返す手作業は自動化すべき」という信念のもと、
            Claude Code をパートナーとして独学で開発を始め、
            現在は 40 以上の自動化ツールと 7 つの Web アプリを本番運用しています。
          </p>
          <p>
            次のキャリアでは、FP&A 機能の立ち上げと、
            AI を活用した社内インフラ・業務基盤の構築に取り組みたいと考えています。
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <h4 className="mb-3 text-sm font-semibold">学歴・資格</h4>
            <ul className="space-y-1.5 text-sm text-muted">
              <li>玉川大学 教育学部教育学科 卒業（2015年3月）</li>
              <li>販売士 2級</li>
              <li>小学校教諭一種免許状</li>
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h4 className="mb-3 text-sm font-semibold">業務領域</h4>
            <div className="flex flex-wrap gap-2">
              {[
                "経理・財務（月次/四半期/年次決算）",
                "予実管理・FP&A",
                "人事・労務",
                "店舗計数管理（FL比率・原価率）",
                "業務フロー改善・マニュアル整備",
                "全社DX推進",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-accent-light px-3 py-1 text-xs text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h4 className="mb-3 text-sm font-semibold">目指すポジション</h4>
            <ul className="space-y-1.5 text-sm text-muted">
              <li>FP&A 機能の立ち上げ・管理会計体制の構築</li>
              <li>AI / 自動化による社内インフラ・業務基盤の設計</li>
              <li>経営判断を支えるデータ基盤・ダッシュボードの構築</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-16 text-center">
      <p className="mb-4 inline-block rounded-full bg-accent-light px-4 py-1.5 text-sm font-medium text-accent">
        FP&A × AI Automation
      </p>
      <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
        経理・財務の現場から、
        <br />
        <span className="text-accent">AI で業務を再設計する</span>
      </h1>
      <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted">
        非エンジニアでありながら、Claude Code / Python / GAS を駆使して
        <br className="hidden sm:block" />
        Webアプリ 7本・自動化ツール 40本以上を開発・本番運用。
        <br className="hidden sm:block" />
        FP&A の立ち上げと、AI を活用した社内インフラ構築を目指しています。
      </p>
      <div className="flex gap-4">
        <a
          href="#projects"
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          実績を見る
        </a>
        <a
          href="#about"
          className="rounded-full border border-border px-6 py-3 text-sm font-medium transition hover:bg-accent-light"
        >
          プロフィール
        </a>
      </div>
    </section>
  );
}

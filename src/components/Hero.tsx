export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-hero-bg px-6 text-center text-white">
      {/* Background typography decoration */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]">
        <span className="whitespace-nowrap text-[20vw] font-bold leading-none tracking-tighter">
          FP&A
        </span>
      </div>

      <p className="mb-6 text-[13px] tracking-[0.3em] text-white/50">
        FINANCE × AI AUTOMATION
      </p>

      <h1 className="mb-8 max-w-3xl text-4xl font-bold leading-[1.3] tracking-tight sm:text-5xl md:text-[56px]">
        経理・財務の現場から、
        <br />
        AIで業務を再設計する
      </h1>

      <p className="mb-12 max-w-xl text-[15px] leading-[1.9] text-white/60">
        小売の現場から会計・事業管理へ。10年のキャリアで培った現場感覚と、
        Claude Code / Python / GAS で独学構築した 40+ の自動化ツール。
      </p>

      <div className="flex gap-4">
        <a
          href="#about"
          className="rounded-full bg-white px-7 py-3 text-[13px] font-medium text-accent transition hover:opacity-90"
        >
          プロフィール
        </a>
        <a
          href="#projects"
          className="rounded-full border border-white/30 px-7 py-3 text-[13px] font-medium text-white transition hover:bg-white/10"
        >
          実績を見る
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.3em] text-white/30">
          SCROLL DOWN
        </span>
        <div className="h-8 w-px bg-white/20" />
      </div>
    </section>
  );
}

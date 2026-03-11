export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-hero-bg px-6 text-center text-white">
      {/* Background typography decoration */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]">
        <span className="whitespace-nowrap text-[20vw] font-bold leading-none tracking-tighter">
          KAIZEN
        </span>
      </div>

      <p className="mb-8 text-[13px] tracking-[0.3em] text-white/40">
        FP&A × OPERATIONS × AI
      </p>

      <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-[1.2] tracking-tight sm:text-5xl md:text-[64px]">
        計数管理から現場改善まで、
      </h1>
      <h1 className="mb-10 max-w-4xl text-4xl font-bold leading-[1.2] tracking-tight text-accent-pop sm:text-5xl md:text-[64px]">
        数字で課題を解決する
      </h1>

      <p className="mb-14 max-w-lg text-[15px] leading-[2] text-white/50">
        小売の現場から会計・事業管理へ。
        <br />
        10年のキャリアで培った現場感覚 × 管理会計 × AI活用で、
        <br />
        大小問わず改善を実行します。
      </p>

      <div className="flex gap-4">
        <a
          href="#about"
          className="rounded-full bg-white px-8 py-3.5 text-[13px] font-semibold text-accent transition hover:opacity-90"
        >
          プロフィール
        </a>
        <a
          href="#skills"
          className="rounded-full border border-white/25 px-8 py-3.5 text-[13px] font-medium text-white transition hover:bg-white/10"
        >
          3つの強み
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.3em] text-white/25">
          SCROLL DOWN
        </span>
        <div className="h-8 w-px bg-white/15" />
      </div>
    </section>
  );
}

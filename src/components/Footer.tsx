export function Footer() {
  return (
    <footer id="contact" className="bg-hero-bg py-20 text-center text-white">
      <div className="mx-auto max-w-4xl px-8">
        <p className="mb-3 text-[12px] tracking-[0.3em] text-white/40">
          CONTACT
        </p>
        <h2 className="mb-6 text-2xl font-bold md:text-3xl">
          お気軽にご連絡ください
        </h2>
        <p className="mb-10 text-[14px] leading-[1.8] text-white/50">
          FP&A の立ち上げ、AI を活用した業務基盤の構築について
          <br className="hidden sm:block" />
          ぜひお話しさせてください。
        </p>

        <div className="mb-16 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:music.yopn@gmail.com"
            className="rounded-full bg-white px-8 py-3 text-[13px] font-medium text-accent transition hover:opacity-90"
          >
            メールで連絡する
          </a>
          <a
            href="https://www.linkedin.com/in/yoshiaki-ikeda"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/25 px-8 py-3 text-[13px] font-medium text-white transition hover:bg-white/10"
          >
            LinkedIn
          </a>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-[13px] font-semibold tracking-[0.1em]">
            YOSHIAKI IKEDA
          </p>
          <p className="mt-1 text-[12px] text-white/30">
            FP&A × AI Automation
          </p>
          <p className="mt-6 text-[11px] text-white/20">
            &copy; {new Date().getFullYear()} Yoshiaki Ikeda
          </p>
        </div>
      </div>
    </footer>
  );
}

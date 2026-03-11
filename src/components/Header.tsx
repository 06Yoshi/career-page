export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-5">
        <span className="text-sm font-bold tracking-[0.15em] text-accent">
          YOSHIAKI IKEDA
        </span>
        <nav className="hidden items-center gap-8 text-[13px] tracking-wide text-muted md:flex">
          <a href="#about" className="transition hover:text-foreground">
            About
          </a>
          <a href="#career" className="transition hover:text-foreground">
            Career
          </a>
          <a href="#skills" className="transition hover:text-foreground">
            Strengths
          </a>
          <a href="#projects" className="transition hover:text-foreground">
            Projects
          </a>
          <a href="#improvements" className="transition hover:text-foreground">
            Impact
          </a>
          <a
            href="#contact"
            className="rounded-full bg-accent px-5 py-2 text-[12px] font-medium text-white transition hover:opacity-80"
          >
            Contact
          </a>
        </nav>
      </div>
      <div className="h-px bg-border" />
    </header>
  );
}

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <span className="font-mono text-sm font-semibold tracking-tight text-accent">
          Y.Ikeda
        </span>
        <nav className="flex gap-6 text-sm text-muted">
          <a href="#about" className="transition hover:text-foreground">
            About
          </a>
          <a href="#career" className="transition hover:text-foreground">
            Career
          </a>
          <a href="#skills" className="transition hover:text-foreground">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-foreground">
            Projects
          </a>
          <a href="#improvements" className="transition hover:text-foreground">
            Impact
          </a>
        </nav>
      </div>
    </header>
  );
}

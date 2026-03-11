export function Footer() {
  return (
    <footer className="border-t border-border py-12 text-center text-sm text-muted">
      <div className="mx-auto max-w-4xl px-6">
        <p className="mb-2 text-base font-semibold text-foreground">
          Yoshiaki Ikeda
        </p>
        <p className="mb-6">FP&A × AI Automation</p>
        <p className="text-xs text-muted">
          &copy; {new Date().getFullYear()} Yoshiaki Ikeda. Built with Next.js
          &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}

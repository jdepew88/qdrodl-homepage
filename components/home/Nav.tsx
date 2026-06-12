export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="flex items-center justify-between px-6 py-4 md:px-10">
        {/* Left links */}
        <div className="hidden flex-1 items-center gap-6 md:flex">
          <a
            href="#process"
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-ink"
          >
            How It Works
          </a>
          <a
            href="#plans"
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-ink"
          >
            Supported Plans
          </a>
          <a
            href="#pricing"
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-ink"
          >
            Pricing
          </a>
        </div>

        {/* Center wordmark */}
        <a
          href="/"
          className="font-display text-lg font-bold tracking-[0.18em] text-ink"
        >
          QDRO<span className="text-accent">DL</span>
        </a>

        {/* Right actions */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <a
            href="https://qdrodl.app/login"
            className="hidden rounded-full bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-soft backdrop-blur transition hover:bg-white sm:block"
          >
            Login
          </a>
          <a
            href="https://qdrodl.app/get-started"
            className="rounded-full bg-ink px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-ink-soft"
          >
            Start Your QDRO
          </a>
        </div>
      </nav>
    </header>
  );
}

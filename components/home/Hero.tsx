export default function Hero() {
  return (
    <section className="relative flex h-screen flex-col">
      {/* Copy */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center px-6 pt-24 text-center">
        <p className="hero-rise mb-6 rounded-full border border-ink/10 bg-white/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft backdrop-blur">
          Court-ready drafting · California retirement plans
        </p>

        <h1 className="hero-rise font-display text-5xl font-semibold leading-[1.02] tracking-tightest text-ink [animation-delay:120ms] sm:text-6xl md:text-7xl lg:text-8xl">
          The New Standard
          <br />
          in QDROs
        </h1>

        <p className="hero-rise mx-auto mt-7 max-w-xl text-base leading-relaxed text-ink-muted [animation-delay:240ms] md:text-lg">
          Plan-aware speed. Court-ready output.
          <br />
          We move your order from intake to filing—without paying $1,500+ in
          attorney fees.
        </p>

        <div className="hero-rise mt-9 flex items-center gap-3 [animation-delay:360ms]">
          <a
            href="https://qdrodl.app/get-started"
            className="rounded-full bg-accent px-6 py-3 text-[12px] font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-accent/25 transition hover:bg-accent-deep"
          >
            Start Your QDRO
          </a>
          <a
            href="#plans"
            className="rounded-full bg-white/70 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.08em] text-ink-soft backdrop-blur transition hover:bg-white"
          >
            See Supported Plans
          </a>
        </div>

        <p className="hero-rise mt-6 text-xs font-medium text-ink-faint [animation-delay:480ms]">
          Designed for CalPERS, CalSTRS, LACERA, and more
        </p>
      </div>

      {/* Scroll hint */}
      <div className="relative z-10 flex justify-center pb-8">
        <a
          href="#process"
          className="group flex flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft"
        >
          <span className="border-b border-ink/30 pb-1 transition-colors group-hover:border-ink">
            Scroll to follow your order
          </span>
          <span className="scroll-bounce text-ink-faint">↓</span>
        </a>
      </div>
    </section>
  );
}

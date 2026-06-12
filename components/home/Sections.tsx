import Reveal from "./Reveal";
import FAQ from "./FAQ";

function IsoIcon({ tint = "#84cc16" }: { tint?: string }) {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden>
      <polygon points="24,6 42,15 24,24 6,15" fill="#e7edf5" />
      <polygon points="6,15 24,24 24,42 6,33" fill="#c5d2e2" />
      <polygon points="42,15 24,24 24,42 42,33" fill={tint} opacity={0.85} />
    </svg>
  );
}

const FEATURES = [
  {
    title: "Plan-specific templates",
    desc: "Structured drafts tailored to your retirement plan—not generic forms. Language aligned with common court and plan expectations.",
    tint: "#84cc16",
  },
  {
    title: "No hourly billing",
    desc: "One transparent prep fee. The platform produces your drafts in moments—no fake speed tiers, no hidden costs, no surprises.",
    tint: "#c5d2e2",
  },
  {
    title: "Built for California plans",
    desc: "CalPERS, CalSTRS, LACERA, and more. A narrower, specialized scope means deeper plan knowledge and smoother approvals.",
    tint: "#84cc16",
  },
  {
    title: "Fewer rejection cycles",
    desc: "Designed to reduce revisions and back-and-forth. If the plan administrator rejects the order, we revise at no additional cost.",
    tint: "#c5d2e2",
  },
];

export default function Sections() {
  return (
    <div className="relative z-10">
      {/* statement */}
      <section className="bg-white px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-ink md:text-6xl">
              Designed for real court filings,
              <br />
              <span className="text-ink-faint">
                beyond generic QDRO forms.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              Your judgment sets the broad terms of how retirement benefits are
              divided. The hard part isn&apos;t one form—it&apos;s that every
              plan has different rules. We build for the plans we know well, so
              your order divides the benefit exactly as your judgment
              requires—not left to guesswork.
            </p>
          </Reveal>
        </div>
      </section>

      {/* features */}
      <section className="border-t border-ink/5 bg-white px-6 pb-28 md:px-12 md:pb-40">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="border-l border-ink/10 pl-6">
                <IsoIcon tint={f.tint} />
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* supported plans */}
      <section id="plans" className="bg-ice-200 px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
              Supported retirement plans
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tightest text-ink md:text-5xl">
              Specialized scope. Deeper plan knowledge.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-sm">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  California public plans
                </h3>
                <ul className="mt-5 space-y-3">
                  {["CalPERS", "CalSTRS", "LACERA"].map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span className="h-2 w-2 rotate-45 bg-accent" />
                      <span className="font-display text-xl font-semibold text-ink">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-sm">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  Other plans
                </h3>
                <ul className="mt-5 space-y-3">
                  {[
                    "Los Angeles Deferred Compensation (457)",
                    "Motion Picture Industry Plans",
                  ].map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span className="h-2 w-2 rotate-45 bg-ice-400" />
                      <span className="font-display text-xl font-semibold text-ink">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://qdrodl.app/plans"
                  className="mt-6 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Not sure which plan applies? We&apos;ll help you choose →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* pricing */}
      <section id="pricing" className="bg-white px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                  Transparent pricing
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-tightest text-ink md:text-5xl">
                  One prep fee.
                  <br />
                  No hourly billing.
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted">
                  Traditional attorney-drafted QDROs run{" "}
                  <span className="font-semibold text-ink line-through decoration-accent/60 decoration-2">
                    $1,500–$3,000+
                  </span>
                  . We don&apos;t sell fake speed tiers—plan administrators and
                  courts set their own timelines, and no fee changes how fast
                  they review or file.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-ink p-10 text-white shadow-2xl shadow-ink/20">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                  QDRO preparation
                </p>
                <p className="mt-3 font-display text-6xl font-semibold tracking-tightest">
                  $595
                </p>
                <p className="mt-2 text-sm text-white/60">
                  $495 each additional plan order in the same matter ($100 off)
                </p>
                <ul className="mt-8 space-y-3 text-sm text-white/85">
                  {[
                    "Guided intake and plan-specific draft output",
                    "No hourly billing—this is the prep fee",
                    "Free revisions if the plan administrator rejects",
                    "Filing fees, service, and plan-side processing are separate",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-accent-bright" />
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://qdrodl.app/get-started"
                  className="mt-10 block rounded-full bg-accent px-6 py-3.5 text-center text-[12px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-accent-deep"
                >
                  Start Your QDRO
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-ice-100 px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
              FAQ
            </p>
            <h2 className="mt-4 text-center font-display text-3xl font-semibold tracking-tightest text-ink md:text-5xl">
              Questions about QDRO prep,
              <br className="hidden md:block" /> answered.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-14">
            <FAQ />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 py-32 md:px-12 md:py-44">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-ink md:text-7xl">
              Get your QDRO done—
              <br />
              <span className="text-ink-faint">without the delays.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
              Guided questions, plan-aware drafts, and downloads you can file
              on your schedule.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://qdrodl.app/get-started"
                className="rounded-full bg-accent px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-accent/25 transition hover:bg-accent-deep"
              >
                Start Your QDRO
              </a>
              <a
                href="#plans"
                className="rounded-full bg-ice-100 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.08em] text-ink-soft transition hover:bg-ice-200"
              >
                See Supported Plans
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-ink/5 bg-white px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <a
            href="/"
            className="font-display text-lg font-bold tracking-[0.18em] text-ink"
          >
            QDRO<span className="text-accent">DL</span>
          </a>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
            <a href="#plans" className="hover:text-ink">
              Supported Plans
            </a>
            <a href="#pricing" className="hover:text-ink">
              Pricing
            </a>
            <a href="#faq" className="hover:text-ink">
              FAQ
            </a>
            <a href="https://qdrodl.app/contact" className="hover:text-ink">
              Contact
            </a>
            <a href="https://qdrodl.app/privacy" className="hover:text-ink">
              Privacy
            </a>
            <a href="https://qdrodl.app/terms" className="hover:text-ink">
              Terms
            </a>
          </nav>
          <p className="text-xs text-ink-faint">
            © {new Date().getFullYear()} QDROdl.app
          </p>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const MAPS_URL = "https://maps.app.goo.gl/NhnHAUDkScoszfSQ8";

const services = [
  {
    num: "01",
    title: "Website Design",
    copy: "Clean, conversion-focused sites that look sharp and turn visitors into leads — built for local brands and US-facing businesses.",
  },
  {
    num: "02",
    title: "Paid Ads",
    copy: "Meta and Google campaigns with clear targeting, strong creative, and measurable spend — so every birr or dollar works harder.",
  },
  {
    num: "03",
    title: "Social Media Marketing",
    copy: "Content, calendars, and community management that keep your brand consistent and visible where your customers already are.",
  },
];

const portfolio = [
  {
    name: "Plus Ashara SACCO",
    niche: "Finance · Ethiopia",
    url: "https://www.asharasaccos.com/",
  },
  {
    name: "Aspira Living AFH",
    niche: "Adult Family Home · USA",
    url: "https://aspiralivingafh.com/",
  },
  {
    name: "The Sterling Residence",
    niche: "Adult Family Home · USA",
    url: "https://thesterlingresidenceatedmondsafh.com/",
  },
  {
    name: "ScaleOnBudget",
    niche: "SaaS · Marketing Tools",
    url: "https://www.scaleonbudget.com/",
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/5 bg-ink/80 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white sm:text-xl"
          >
            Blueprint<span className="text-cyan"> Addis</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-mist/90 md:flex">
            <a href="#services" className="transition hover:text-cyan">
              Services
            </a>
            <a href="#work" className="transition hover:text-cyan">
              Work
            </a>
            <a href="#markets" className="transition hover:text-cyan">
              Markets
            </a>
            <a
              href="#contact"
              className="rounded-sm bg-cyan px-4 py-2 font-semibold text-ink transition hover:bg-white"
            >
              Start a project
            </a>
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className={`h-0.5 w-5 bg-white transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/5 bg-ink/95 px-5 py-6 md:hidden">
            <div className="flex flex-col gap-4 text-base">
              <a href="#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>
              <a href="#work" onClick={() => setMenuOpen(false)}>
                Work
              </a>
              <a href="#markets" onClick={() => setMenuOpen(false)}>
                Markets
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex w-fit rounded-sm bg-cyan px-4 py-2 font-semibold text-ink"
              >
                Start a project
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-20">
          <div
            className="pointer-events-none absolute inset-0 scale-105 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80)",
            }}
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/55" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
          <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" />
          <div className="blueprint-grid animate-grid pointer-events-none absolute inset-0 opacity-80" />

          <div className="pointer-events-none absolute inset-6 border border-cyan/10 sm:inset-10" />
          <div className="pointer-events-none absolute left-6 top-6 h-4 w-4 border-l border-t border-cyan/40 sm:left-10 sm:top-10" />
          <div className="pointer-events-none absolute right-6 top-6 h-4 w-4 border-r border-t border-cyan/40 sm:right-10 sm:top-10" />
          <div className="pointer-events-none absolute bottom-6 left-6 h-4 w-4 border-b border-l border-cyan/40 sm:bottom-10 sm:left-10" />
          <div className="pointer-events-none absolute bottom-6 right-6 h-4 w-4 border-b border-r border-cyan/40 sm:bottom-10 sm:right-10" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
            <h1 className="animate-rise font-[family-name:var(--font-display)] text-[clamp(2.75rem,9vw,6.25rem)] leading-[0.92] font-extrabold tracking-tight text-white">
              Blueprint
              <br />
              <span className="text-cyan">Addis</span>
            </h1>

            <p className="animate-rise-delay-1 mt-5 max-w-lg font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-white/90 sm:mt-7 sm:text-2xl">
              Digital growth, drawn to scale.
            </p>

            <div className="animate-draw mt-5 h-px w-20 bg-gradient-to-r from-cyan to-transparent sm:mt-6" />

            <p className="animate-rise-delay-2 mt-5 max-w-md text-base leading-relaxed text-mist/80 sm:mt-6">
              Website design, paid ads, and social media for local clients and
              USA brands.
            </p>

            <div className="animate-rise-delay-3 mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex items-center rounded-sm bg-cyan px-6 py-3.5 text-sm font-bold tracking-wide text-ink transition hover:bg-white"
              >
                Start a project
              </a>
              <a
                href="#work"
                className="inline-flex items-center rounded-sm border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan/50 hover:text-cyan"
              >
                See our work
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="relative border-t border-white/5 bg-navy">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal mb-14 max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-cyan uppercase">
                What we do
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Three levers. One growth plan.
              </h2>
              <p className="mt-4 text-mist/75">
                We design the site, run the ads, and keep your social presence
                sharp — so your brand shows up consistently where it counts.
              </p>
            </div>

            <div className="flex flex-col">
              {services.map((s, i) => (
                <article
                  key={s.num}
                  className={`service-line reveal border-t border-white/10 px-1 py-8 sm:grid sm:grid-cols-[5rem_1fr_1.2fr] sm:items-baseline sm:gap-8 sm:py-10 ${
                    i === services.length - 1 ? "border-b" : ""
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-cyan">
                    {s.num}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:mt-0">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-mist/75 sm:mt-0">{s.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="relative bg-ink">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-cyan uppercase">
                  Selected work
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Sites we&apos;ve shipped.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-mist/65">
                From Ethiopian cooperatives to US adult family homes — built to
                convert and ready for growth.
              </p>
            </div>

            <ul className="reveal">
              {portfolio.map((p) => (
                <li key={p.url} className="border-t border-white/10 last:border-b">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-row group flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-7"
                  >
                    <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-white transition group-hover:text-cyan sm:text-2xl">
                      {p.name}
                    </span>
                    <span className="flex items-center gap-4 text-sm text-mist/60">
                      <span>{p.niche}</span>
                      <span
                        aria-hidden
                        className="text-cyan transition group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* MARKETS */}
        <section
          id="markets"
          className="relative overflow-hidden border-y border-white/5 bg-paper text-ink"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(6,16,28,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(6,16,28,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal mb-12 max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-slate uppercase">
                Who we serve
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
                Local roots. Global reach.
              </h2>
              <p className="mt-4 text-slate/80">
                Based in Addis Ababa — working with businesses next door and
                clients across the United States.
              </p>
            </div>

            <div className="reveal grid gap-10 sm:grid-cols-2 sm:gap-16">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
                  Ethiopia &amp; local
                </h3>
                <p className="mt-3 leading-relaxed text-slate/75">
                  Websites and campaigns tuned for Ethiopian audiences —
                  language, culture, and channels that actually convert here.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
                  United States
                </h3>
                <p className="mt-3 leading-relaxed text-slate/75">
                  Clean US-facing sites and funnels for service businesses —
                  from adult family homes to contractor tools.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative bg-ink">
          <div className="hero-glow pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-cyan uppercase">
                Let&apos;s build
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Ready for a clearer digital blueprint?
              </h2>
              <p className="mt-5 text-lg text-mist/75">
                Tell us about your business. We&apos;ll map the website, ads, and
                social plan that fits — whether you&apos;re in Addis or the States.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-sm bg-cyan px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-white"
                >
                  Visit us on Google Maps
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center rounded-sm border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan/50"
                >
                  Review services
                </a>
              </div>

              <p className="mt-8 text-sm text-mist/50">
                Blueprint Addis Marketing · Addis Ababa, Ethiopia
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-mist/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Blueprint Addis Marketing</p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-cyan"
          >
            Find us on the map →
          </a>
        </div>
      </footer>
    </div>
  );
}

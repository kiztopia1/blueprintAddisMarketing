"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  IconArrowUpRight,
  IconChart,
  IconLayout,
  IconMegaphone,
  IconShare,
  IconSpark,
} from "@/components/icons";

const MAPS_URL = "https://maps.app.goo.gl/NhnHAUDkScoszfSQ8";

const services = [
  {
    title: "Website Design",
    icon: IconLayout,
    summary:
      "High-converting websites that look premium and turn traffic into leads and customers.",
    items: [
      "Custom UI/UX & brand-aligned design",
      "Mobile-first, fast-loading builds",
      "Landing pages & multi-page sites",
      "SEO foundations & analytics setup",
      "Copy that sells your offer clearly",
    ],
  },
  {
    title: "Paid Ads",
    icon: IconMegaphone,
    summary:
      "Meta & Google campaigns engineered for measurable growth — not vanity metrics.",
    items: [
      "Facebook & Instagram ad campaigns",
      "Google Search & Performance Max",
      "Audience research & retargeting",
      "Creative testing & A/B iteration",
      "Weekly reporting & budget control",
    ],
  },
  {
    title: "Social Media Marketing",
    icon: IconShare,
    summary:
      "Consistent presence that builds trust and keeps your brand top of mind.",
    items: [
      "Content strategy & monthly calendars",
      "Feed, Stories & Reels creative",
      "Caption writing & brand voice",
      "Community engagement & DMs",
      "Growth tracking & insights",
    ],
  },
];

const portfolio = [
  {
    name: "Plus Ashara SACCO",
    niche: "Finance · Ethiopia",
    url: "https://www.asharasaccos.com/",
    image: "/portfolio/ashara.webp",
  },
  {
    name: "Holy Living AFH",
    niche: "Adult Family Home · USA",
    url: "https://www.holylivingafh.com/",
    image: "/portfolio/holyliving.webp",
  },
  {
    name: "The Sterling Residence",
    niche: "Adult Family Home · USA",
    url: "https://thesterlingresidenceatedmondsafh.com/",
    image: "/portfolio/sterling.webp",
  },
  {
    name: "ScaleOnBudget",
    niche: "SaaS · Marketing Tools",
    url: "https://www.scaleonbudget.com/",
    image: "/portfolio/scaleonbudget.webp",
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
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
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/5 bg-ink/85 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8">
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight"
          >
            Blueprint<span className="text-signal"> Addis</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#services" className="transition hover:text-signal">
              Services
            </a>
            <a href="#work" className="transition hover:text-signal">
              Work
            </a>
            <a href="#markets" className="transition hover:text-signal">
              Markets
            </a>
            <a
              href="#contact"
              className="rounded-md bg-signal px-5 py-2.5 font-semibold text-ink transition hover:bg-white"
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
                className="mt-1 inline-flex w-fit rounded-md bg-signal px-5 py-2.5 font-semibold text-ink"
              >
                Start a project
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-24">
          <div className="absolute inset-0 bg-ink" />
          <div className="hero-mesh pointer-events-none absolute inset-0" />
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(rgba(61,255,154,0.09) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse 80% 70% at 70% 40%, black, transparent)",
            }}
          />
          {/* Soft preview strip of real work — atmospheric, not readable client UI */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] lg:block">
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src="/portfolio/scaleonbudget.webp"
                alt=""
                fill
                priority
                sizes="50vw"
                className="scale-110 object-cover object-top opacity-35 blur-[2px]"
                aria-hidden
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-ink/40 to-ink" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
            <p className="animate-rise mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-signal uppercase">
              <IconSpark className="h-3.5 w-3.5" />
              Digital marketing studio
            </p>

            <h1 className="animate-rise-1 font-[family-name:var(--font-display)] text-[clamp(2.8rem,9vw,5.75rem)] leading-[0.92] font-extrabold tracking-tight">
              Blueprint
              <br />
              <span className="text-signal">Addis</span>
            </h1>

            <p className="animate-rise-2 mt-5 max-w-lg font-[family-name:var(--font-display)] text-xl font-semibold text-white/90 sm:mt-6 sm:text-2xl">
              Websites, ads & social that grow your business.
            </p>

            <p className="animate-rise-2 mt-4 max-w-md text-base leading-relaxed text-white/65">
              We help local clients in Ethiopia and brands across the USA get
              found, trusted, and chosen online.
            </p>

            <div className="animate-rise-3 mt-8 flex flex-wrap gap-3 sm:mt-9">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-signal px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-white"
              >
                Start a project
                <IconArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center rounded-md border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-signal/50 hover:text-signal"
              >
                See our work
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="border-t border-white/5 bg-ink-soft">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal mb-14 max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-signal uppercase">
                What we do
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to grow online.
              </h2>
              <p className="mt-4 text-muted">
                Three core services — designed to work together as one growth
                system for your brand.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {services.map((s, i) => {
                const Icon = s.icon;
                return (
                  <article
                    key={s.title}
                    className="reveal border-t border-white/10 pt-8 first:border-t-0 first:pt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
                    style={{ transitionDelay: `${i * 90}ms` }}
                  >
                    <div className="service-icon mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {s.summary}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {s.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-white/80"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="bg-ink">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal mb-12 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-signal uppercase">
                  Selected work
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
                  Sites we&apos;ve shipped.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-muted">
                Real projects for Ethiopian businesses and US service brands —
                designed to convert.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {portfolio.map((p, i) => (
                <a
                  key={p.url}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal shot-frame group block overflow-hidden rounded-xl border border-white/10 bg-surface"
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={`${p.name} website screenshot`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="flex items-center justify-between gap-4 p-5">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold transition group-hover:text-signal">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{p.niche}</p>
                    </div>
                    <IconArrowUpRight className="h-5 w-5 shrink-0 text-signal opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* MARKETS */}
        <section id="markets" className="border-y border-black/5 bg-paper text-ink">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal mb-12 max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-ink/50 uppercase">
                Who we serve
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
                Local roots. USA reach.
              </h2>
              <p className="mt-4 text-ink/65">
                Based in Addis Ababa — partnering with businesses next door and
                clients across the United States.
              </p>
            </div>

            <div className="reveal grid gap-10 sm:grid-cols-2 sm:gap-16">
              <div>
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-signal">
                  <IconSpark className="h-5 w-5" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
                  Ethiopia &amp; local
                </h3>
                <p className="mt-3 leading-relaxed text-ink/65">
                  Sites and campaigns tuned for Ethiopian audiences — language,
                  culture, and channels that convert here.
                </p>
              </div>
              <div>
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-signal">
                  <IconChart className="h-5 w-5" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
                  United States
                </h3>
                <p className="mt-3 leading-relaxed text-ink/65">
                  Clean US-facing funnels for service businesses — adult family
                  homes, contractors, and growth tools.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative bg-ink">
          <div className="hero-mesh pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-signal uppercase">
                Let&apos;s grow
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl">
                Ready to fill your pipeline?
              </h2>
              <p className="mt-5 text-lg text-muted">
                Tell us about your business. We&apos;ll map the website, ads, and
                social plan that fits — whether you&apos;re in Addis or the States.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-signal px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-white"
                >
                  Visit us on Google Maps
                  <IconArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center rounded-md border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-signal/40"
                >
                  Review services
                </a>
              </div>

              <p className="mt-8 text-sm text-muted/70">
                Blueprint Addis Marketing · Addis Ababa, Ethiopia
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Blueprint Addis Marketing</p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-signal"
          >
            Find us on the map →
          </a>
        </div>
      </footer>
    </div>
  );
}

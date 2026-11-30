import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { APPROACH, DIVISIONS, INDUSTRIES, STRENGTHS } from "../../data/content";
import { SERVICES } from "../../data/services";
import { cx } from "../../utils/format";
import Button from "../common/Button";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import HeroVisual from "./HeroVisual";
import PostCard from "./PostCard";

/* ----------------------------------------------------------------- Hero */
/* HomeSections.jsx — replace Hero() with this.
   Uses only what the file already imports: motion, useReducedMotion, Link, Button, ArrowRight, ArrowUpRight, HeroVisual. */
import SolarSystem from "./SolarSystem";
import { assets } from "../../assets/assets";

const STRIP = [
  "AI SOLUTIONS",
  "SOFTWARE ENGINEERING",
  "ERP SYSTEMS",
  "AUTOMATION",
  "CLOUD INTEGRATION",
];

const EASE = [0.22, 1, 0.36, 1];
const DISPLAY = "font-['Space_Grotesk',ui-sans-serif,system-ui,sans-serif]";

export function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(null);

  // masked line reveal for the headline
  const rise = (delay) => ({
    initial: reduce ? false : { y: "110%" },
    animate: { y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  const fade = (delay, y = 14) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#050A14] text-white"
    >
      {/* atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${assets.bg})`,
          }}
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-[#050A14]/70" />

        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050A14] to-transparent" />
      </div>

      {/* main composition */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pb-10 pt-28 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:pt-32">
        {/* copy */}
        <div className="min-w-0">
          <h1 id="hero-heading" className={DISPLAY}>
            <span className="block overflow-hidden py-[0.12em]">
              <motion.span
                {...rise(0.1)}
                className="block text-[clamp(0.8rem,3.3vw,1.45rem)] font-medium uppercase tracking-[0.16em] text-slate-300"
              >
                We turn complexity into
              </motion.span>
            </span>
            <span className="mt-1 block overflow-hidden py-[0.06em] lg:mt-2">
              <motion.span
                {...rise(0.22)}
                className="block bg-[linear-gradient(100deg,#E0F2FE_0%,#67E8F9_34%,#38BDF8_62%,#3B82F6_100%)] bg-clip-text text-[clamp(2.3rem,9.6vw,4.4rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-transparent lg:text-[clamp(2.8rem,5.1vw,4.25rem)]"
              >
                Intelligent
              </motion.span>
            </span>
            <span className="block overflow-hidden py-[0.06em]">
              <motion.span
                {...rise(0.32)}
                className="block bg-[linear-gradient(100deg,#67E8F9_0%,#38BDF8_40%,#3B82F6_100%)] bg-clip-text text-[clamp(2.3rem,9.6vw,4.4rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-transparent lg:text-[clamp(2.8rem,5.1vw,4.25rem)]"
              >
                Possibilities.
              </motion.span>
            </span>
          </h1>

          <motion.p
            {...fade(0.55)}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A9B8CF] sm:text-lg"
          >
            We engineer intelligent software, AI-powered solutions and connected
            business systems that help organizations work smarter and grow
            faster.
            <Link
              to="/contact"
              className="ml-1 sm:hidden inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-cyan-300 transition-colors hover:text-white sm:ml-2"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.p>

          <motion.div
            {...fade(0.7)}
            className="mt-8 hidden sm:flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-300 to-blue-500 px-6 py-3.5 text-sm font-semibold text-[#04101F] shadow-[0_10px_34px_-10px_rgba(34,211,238,0.6)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-8px_rgba(56,189,248,0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              Explore What We Build
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-cyan-300/50 hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              Let&apos;s Talk
            </Link>
          </motion.div>
        </div>

        {/* signature visual */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
          className=" mx-auto w-full max-w-[25rem] lg:ml-auto lg:mr-0 lg:max-w-[36rem]"
        >
          <SolarSystem onActiveChange={setActive} />
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full border-t border-white/10 bg-black/30 backdrop-blur-md z-20">
        <div className="flex whitespace-nowrap py-3 animate-marquee">
          {[...STRIP, ...STRIP, ...STRIP].map((item, i) => (
            <span
              key={i}
              className="mx-4 flex items-center gap-4 text-[11px] tracking-[0.25em] uppercase text-gray-400"
            >
              {item}
              <span className="w-1 h-1 rounded-full bg-emerald-400/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
/* ----------------------------------------------------------------- What we do (intro + divisions + services) */
function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];
  const panelRef = useRef(null);

  const handleSelect = (i) => {
    setActive(i);
    // On mobile, scroll the content panel into view when a tab is selected
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <div className="mt-16 grid gap-6 lg:grid-cols-[360px_1fr] lg:gap-8">
      {/* Tabs — horizontal scroll on mobile, vertical list on desktop */}
      <div
        role="tablist"
        aria-label="Our services"
        aria-orientation="vertical"
        className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:mx-0 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0"
      >
        {SERVICES.map((s, i) => (
          <button
            key={s.slug}
            role="tab"
            id={`svc-tab-${s.slug}`}
            aria-selected={active === i}
            aria-controls="svc-panel"
            type="button"
            onClick={() => handleSelect(i)}
            onMouseEnter={() => setActive(i)}
            aria-label={s.title}
            className={cx(
              "group flex shrink-0 items-center gap-2 text-left transition duration-200 lg:w-full lg:gap-4 lg:rounded-2xl lg:border lg:p-5",
              active === i
                ? "lg:border-navy-900 lg:bg-navy-900 lg:text-white lg:shadow-card-hover"
                : "lg:border-slate-200 lg:bg-white lg:hover:border-slate-300",
            )}
          >
            <span
              className={cx(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition lg:h-11 lg:w-11 lg:rounded-xl",
                active === i
                  ? "bg-navy-700 text-white"
                  : "bg-brand-50 text-navy-900",
              )}
            >
              <s.icon className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
            </span>

            {/* Mobile: first word only, beside the symbol */}
            <span
              className={cx(
                "whitespace-nowrap text-xs font-semibold transition lg:hidden",
                active === i ? "text-navy-900" : "text-slate-500",
              )}
            >
              {s.title.split(" ")[0]}
            </span>

            {/* Desktop: full title + capabilities */}
            <span className="hidden flex-1 lg:block">
              <span className="block font-display font-bold">{s.title}</span>
              <span
                className={cx(
                  "mt-0.5 block text-sm",
                  active === i ? "text-slate-400" : "text-ink-muted",
                )}
              >
                {s.capabilities.length} capabilities
              </span>
            </span>

            <ArrowRight
              className={cx(
                "hidden h-4 w-4 transition lg:block",
                active === i
                  ? "translate-x-0 text-cyan-300"
                  : "-translate-x-1 text-slate-300",
              )}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      <div
        ref={panelRef}
        id="svc-panel"
        role="tabpanel"
        aria-labelledby={`svc-tab-${service.slug}`}
        className="card relative scroll-mt-24 overflow-hidden p-7 sm:p-10"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-50"
          aria-hidden="true"
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={service.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="relative"
          >
            <p className="eyebrow">{service.shortTitle}</p>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              {service.title}
            </h3>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">
              {service.summary}
            </p>
            <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {service.capabilities.map((c) => (
                <li
                  key={c.title}
                  className="flex gap-2.5 text-[15px] text-slate-700"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  {c.title}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to={`/services/${service.slug}`}>
                Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to={`/contact?service=${service.slug}`}
                variant="secondary"
              >
                Discuss a project
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function WhatWeDo() {
  return (
    <section className="section bg-white" id="services">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="What we do"
            title="Technology Designed for Business Growth."
            className="max-w-xl"
          />
          <Reveal>
            <p className="text-lg leading-relaxed text-ink-muted">
              At Matumm Tech, we combine artificial intelligence, software
              engineering and business expertise to develop solutions that
              simplify operations, solve complex challenges and create new
              opportunities.
            </p>
          </Reveal>
        </div>

        <ServiceExplorer />
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Why choose */
export function WhyChoose() {
  return (
    <section className="section bg-surface">
      <div className="container grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow">Why Matumm Tech</p>
            <h2 className="mt-3 text-4xl font-bold leading-[1.1] sm:text-5xl">
              Technology With Purpose.{" "}
              <span className="text-brand">Solutions With Impact.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              We are engineers who care about business results. Every system we
              build has to earn its place by saving time, reducing cost or
              creating new opportunities.
            </p>
            <Button to="/about" variant="secondary" className="mt-8">
              About Matumm Tech{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
        <ol className="divide-y divide-slate-200 border-y border-slate-200">
          {STRENGTHS.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 0.04}
              className="group grid grid-cols-[56px_1fr] gap-4 py-7 sm:grid-cols-[72px_1fr]"
            >
              <span className="font-display text-3xl font-bold text-slate-300 transition group-hover:text-brand sm:text-4xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="flex items-center gap-2.5 text-xl font-bold">
                  <s.icon className="h-5 w-5 text-brand" aria-hidden="true" />{" "}
                  {s.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Approach (interactive stepper) */
/* ----------------------------------------------------------------- Approach */
export function Approach() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const step = APPROACH[active];
  const progress = ((active + 1) / APPROACH.length) * 100;

  return (
    <section
      id="approach"
      className="section relative overflow-hidden bg-navy-900"
    >
      {/* Ambient glows */}
      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-brand/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-20 h-[320px] w-[320px] rounded-full bg-cyan/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container relative">
        <SectionHeading
          dark
          eyebrow="Our approach"
          title="A clear path from idea to impact"
          align="left"
          description="A structured, collaborative process that keeps every project focused on business value."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-20">
          {/* ═══ LEFT: numbered rail with progress ═══════════════════ */}
          <div className="hidden md:block">
            {/* Progress label */}
            <div className="mb-8 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Progress
              </span>
              <span className="font-display text-sm font-bold tabular-nums text-cyan-300">
                {String(active + 1).padStart(2, "0")}
                <span className="text-slate-600">
                  {" "}
                  / {String(APPROACH.length).padStart(2, "0")}
                </span>
              </span>
            </div>

            <ol
              role="tablist"
              aria-label="Delivery stages"
              aria-orientation="vertical"
              className="relative flex flex-col"
            >
              {APPROACH.map((s, i) => {
                const isActive = i === active;
                const isComplete = i < active;
                const isLast = i === APPROACH.length - 1;

                return (
                  <li key={s.title} className="relative">
                    {/* Vertical connector */}
                    {!isLast && (
                      <span
                        className={cx(
                          "absolute left-[27px] top-14 h-[calc(100%-1.5rem)] w-px transition-colors duration-500",
                          isComplete ? "bg-cyan/50" : "bg-white/10",
                        )}
                        aria-hidden="true"
                      />
                    )}

                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="approach-panel"
                      onClick={() => setActive(i)}
                      className="group relative flex w-full items-start gap-5 py-4 text-left"
                    >
                      {/* Step circle */}
                      <span
                        className={cx(
                          "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums transition-all duration-300",
                          isActive
                            ? "scale-105 bg-gradient-to-br from-brand to-cyan text-white shadow-[0_0_28px_-4px_rgba(34,211,238,0.7)]"
                            : isComplete
                              ? "bg-brand/90 text-white"
                              : "bg-navy-800 text-slate-500 ring-1 ring-white/15 group-hover:ring-white/30 group-hover:text-slate-300",
                        )}
                      >
                        {/* Pulsing ring on active */}
                        {isActive && !reduce && (
                          <motion.span
                            className="absolute inset-0 rounded-full ring-2 ring-cyan/40"
                            animate={{ scale: [1, 1.4], opacity: [0.7, 0] }}
                            transition={{
                              duration: 1.8,
                              repeat: Infinity,
                              ease: "easeOut",
                            }}
                          />
                        )}
                        {isComplete ? (
                          <Check className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          String(i + 1).padStart(2, "0")
                        )}
                      </span>

                      <div className="min-w-0 flex-1 pt-2.5">
                        <span
                          className={cx(
                            "block text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors",
                            isActive
                              ? "text-cyan-300"
                              : isComplete
                                ? "text-brand"
                                : "text-slate-500",
                          )}
                        >
                          {s.step}
                        </span>
                        <span
                          className={cx(
                            "mt-1 block font-display text-lg font-bold leading-tight transition-colors",
                            isActive
                              ? "text-white"
                              : "text-slate-400 group-hover:text-slate-200",
                          )}
                        >
                          {s.title}
                        </span>

                        {/* Subline — only on active */}
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={
                                reduce ? false : { height: 0, opacity: 0 }
                              }
                              animate={{ height: "auto", opacity: 1 }}
                              exit={
                                reduce ? undefined : { height: 0, opacity: 0 }
                              }
                              transition={{
                                duration: 0.3,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden text-[13px] leading-relaxed text-slate-400"
                            >
                              <span className="mt-1.5 block">{step.text}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* ═══ RIGHT: active detail panel ══════════════════════════ */}
          <div
            id="approach-panel"
            role="tabpanel"
            className="relative lg:sticky lg:top-28 lg:self-start"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={step.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Big watermark number */}
                <span
                  className="pointer-events-none absolute -right-2 -top-10 select-none font-display text-[180px] font-black leading-none text-white/[0.035]"
                  aria-hidden="true"
                >
                  {String(active + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  {/* Eyebrow + title */}
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                    {step.step}
                  </p>
                  <h3 className="mt-3 max-w-xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                    {step.title}
                  </h3>

                  {/* Detail */}
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                    {step.detail}
                  </p>

                  {/* Activities */}
                  <div className="mt-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Key activities
                    </p>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {step.activities.map((a) => (
                        <li
                          key={a}
                          className="flex items-start gap-2.5 rounded-lg bg-white/[0.03] px-3.5 py-3 text-sm text-slate-200 ring-1 ring-white/5"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deliverable */}
                  <div className="mt-8 rounded-2xl border border-cyan/20 bg-gradient-to-br from-cyan/[0.08] to-brand/[0.04] p-5">
                    <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-cyan"
                        aria-hidden="true"
                      />
                      What you get
                    </p>
                    <p className="mt-2 text-base font-medium leading-relaxed text-white">
                      {step.deliverable}
                    </p>
                  </div>

                  {/* Navigation */}
                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <button
                      type="button"
                      onClick={() => setActive(Math.max(0, active - 1))}
                      disabled={active === 0}
                      className={cx(
                        "group inline-flex items-center gap-2 text-sm font-semibold transition-colors",
                        active === 0
                          ? "cursor-not-allowed text-slate-600"
                          : "text-slate-400 hover:text-white",
                      )}
                    >
                      <ArrowRight
                        className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                      Previous
                    </button>

                    {active < APPROACH.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setActive(active + 1)}
                        className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-brand to-cyan px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(34,211,238,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-8px_rgba(34,211,238,0.7)]"
                      >
                        Next: {APPROACH[active + 1].title}
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <Link
                        to="/contact"
                        className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-brand to-cyan px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(34,211,238,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-8px_rgba(34,211,238,0.7)]"
                      >
                        Start a conversation
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
/* ----------------------------------------------------------------- Industries (index list) */
export function IndustriesPreview() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Industries"
            title="Industries we aim to serve"
            description="We are building solutions for the operational challenges common across these sectors."
          />
          <Button
            to="/industries"
            variant="secondary"
            className="self-start lg:self-auto"
          >
            All industries <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <ul className="mt-12 grid border-t border-slate-200 md:grid-cols-2 md:gap-x-12">
          {INDUSTRIES.map((ind, i) => (
            <Reveal
              as="li"
              key={ind.slug}
              delay={(i % 2) * 0.05}
              className="border-b border-slate-200"
            >
              <Link
                to={`/industries#${ind.slug}`}
                className="group flex items-center gap-5 py-5"
              >
                <span className="w-7 font-display text-sm font-bold text-slate-300 group-hover:text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-slate-600 transition group-hover:bg-brand group-hover:text-white">
                  <ind.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-bold group-hover:text-brand-700">
                    {ind.name}
                  </span>
                  <span className="block text-sm text-ink-muted">
                    {ind.tagline}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Latest insights (only when articles exist) */
export function LatestInsights() {
  const posts = [
    {
      category: "Artificial Intelligence",
      date: "Technology",
      title: "How Artificial Intelligence Is Transforming Modern Businesses",
      excerpt:
        "Discover how intelligent automation and AI-driven solutions are helping businesses improve efficiency and make smarter decisions.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
      link: "/insights",
    },
    {
      category: "Software Development",
      date: "Innovation",
      title: "Building Scalable Software for Growing Businesses",
      excerpt:
        "Why choosing the right technology architecture matters when building reliable, scalable, and future-ready digital products.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
      link: "/insights",
    },
    {
      category: "Digital Transformation",
      date: "Business",
      title: "Turning Business Challenges into Digital Opportunities",
      excerpt:
        "Explore how the right digital tools and connected systems can simplify operations and unlock new opportunities for growth.",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
      link: "/insights",
    },
  ];

  return (
    <section className="section bg-gray-100">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Insights"
            title="Latest from Matumm Tech"
          />

          <Button to="/insights" variant="secondary">
            View all insights{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
          {posts.map((post, i) => (
            <Link
              key={i}
              to={post.link}
              className="group grid gap-6 py-7 sm:grid-cols-[190px_1fr_auto] sm:items-center lg:grid-cols-[240px_1fr_auto] lg:gap-10"
            >
              <div className="aspect-[16/10] overflow-hidden bg-surface">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div>
                <div className="mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.15em] text-ink-muted">
                  <span>{post.category}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span>{post.date}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 transition-colors group-hover:text-brand-700 sm:text-2xl">
                  {post.title}
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-muted">
                  {post.excerpt}
                </p>
              </div>

              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white sm:flex">
                <ArrowUpRight
                  className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronRight, Layers } from "lucide-react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import Button from "../components/common/Button";
import CTASection from "../components/sections/CTASection";
import { SERVICES, SERVICES_PAGE } from "../data/services";
import { useSeo } from "../hooks/useSeo";
import HeroVisual from "../components/sections/HeroVisual";

/* ------------------------------------------------------------------ */
/*  Shared motion kit + hero — also imported by ServiceDetail.jsx      */
/* ------------------------------------------------------------------ */

export const EASE = [0.22, 1, 0.36, 1];
// Percentage bottom margin (not fixed px) so short elements can always trigger on small screens.
export const VIEW = { once: true, margin: "0px 0px -12% 0px" };
export const DISPLAY =
  "font-['Space_Grotesk',ui-sans-serif,system-ui,sans-serif]";

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setDesktop(mq.matches);
    const onChange = (e) => setDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return desktop;
}

/** Masked word-by-word reveal, one clipped container per line. */
export function RevealLines({
  lines,
  as = "h2",
  className = "",
  lineClasses = [],
  delay = 0,
  stagger = 0.07,
  immediate = false,
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const trigger = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: VIEW };
  const word = reduce
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.5 } },
      }
    : {
        hidden: { y: "112%" },
        show: { y: "0%", transition: { duration: 0.95, ease: EASE } },
      };

  return (
    <Tag
      initial="hidden"
      {...trigger}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={className}
      aria-label={lines.join(" ")}
    >
      {lines.map((line, li) => (
        <span
          key={li}
          aria-hidden="true"
          className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${lineClasses[li] || ""}`}
        >
          {line.split(" ").map((w, wi, arr) => (
            <Fragment key={wi}>
              <motion.span
                variants={word}
                className="inline-block will-change-transform"
              >
                {w}
              </motion.span>
              {wi < arr.length - 1 ? " " : null}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export function Soft({
  children,
  delay = 0,
  x = 0,
  y = 14,
  className = "",
  as = "p",
  immediate = false,
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const trigger = immediate
    ? { animate: { opacity: 1, x: 0, y: 0 } }
    : { whileInView: { opacity: 1, x: 0, y: 0 }, viewport: VIEW };
  return (
    <Tag
      initial={{ opacity: 0, x: reduce ? 0 : x, y: reduce ? 0 : y }}
      {...trigger}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function DrawLine({
  className = "",
  style,
  delay = 0,
  duration = 1.1,
  immediate = false,
}) {
  const trigger = immediate
    ? { animate: { scaleX: 1 } }
    : { whileInView: { scaleX: 1 }, viewport: VIEW };
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      {...trigger}
      transition={{ duration, delay, ease: EASE }}
      style={{ transformOrigin: "left", ...style }}
      className={`block h-px ${className}`}
    />
  );
}

export function Glow({ className = "", duration = 20, delay = 0, drift = 28 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${className}`}
      initial={{ opacity: 0.55, x: 0, y: 0 }}
      animate={
        reduce
          ? undefined
          : {
              opacity: [0.55, 0.85, 0.55],
              x: [0, drift, 0],
              y: [0, -drift * 0.6, 0],
            }
      }
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/**
 * One hero for the overview and every detail page.
 * Props: eyebrow, lines[], description, breadcrumbs[{label,to?}], icons[], CenterIcon, children (CTAs / nav)
 */
export function ServiceHero({
  eyebrow,
  lines,
  description,
  breadcrumbs,
  icons = [],
  CenterIcon,
  children,
}) {
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const ref = useRef(null);
  const parallax = desktop && !reduce;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    parallax ? [0, 160] : [0, 0],
  );
  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    parallax ? [0, -60] : [0, 0],
  );
  const fade = useTransform(
    scrollYProgress,
    [0, 0.75],
    reduce ? [1, 1] : [1, 0],
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#050A14] pb-20 pt-28 sm:pb-28 sm:pt-36"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-[18%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#38BDF8]/15 blur-[110px] md:h-[640px] md:w-[900px] md:blur-[150px]" />
        <div className="absolute -bottom-40 -right-24 hidden h-[480px] w-[600px] rounded-full bg-[#0A1020] blur-[120px] md:block" />
      </motion.div>
      <Glow
        className="left-[8%] top-[28%] hidden h-[360px] w-[360px] bg-[#67E8F9]/15 blur-[120px] md:block"
        duration={24}
        drift={48}
      />
      <Glow
        className="bottom-[10%] right-[10%] hidden h-[280px] w-[280px] bg-[#35D68A]/10 blur-[110px] md:block"
        duration={30}
        delay={3}
        drift={36}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(5,10,20,0)_0%,#050A14_75%)]"
      />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="container relative"
      >
        <div
          className={`grid gap-12 ${icons.length ? "lg:grid-cols-2 lg:items-center lg:gap-14" : ""}`}
        >
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <DrawLine
                immediate
                delay={0.25}
                className="w-10 shrink-0 bg-gradient-to-r from-cyan-300 to-blue-500 sm:w-16"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                {eyebrow}
              </p>
            </motion.div>

            <RevealLines
              as="h1"
              immediate
              delay={0.4}
              stagger={0.08}
              lines={lines}
              className={`${DISPLAY} mt-8 max-w-4xl text-[clamp(2.1rem,7.2vw,3.9rem)] font-bold uppercase leading-[1.03] tracking-[-0.025em] text-white`}
            />

            <Soft
              as="p"
              immediate
              delay={1.15}
              y={18}
              className="mt-8 max-w-xl text-base leading-relaxed text-[#A9B8CF] sm:text-lg"
            >
              {description}
            </Soft>

            {children && (
              <Soft as="div" immediate delay={1.35} y={14} className="mt-9">
                {children}
              </Soft>
            )}
          </div>
          {eyebrow !== "Contact" && <HeroVisual />}
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Service visual panel — reliable clip-path reveal on every size     */
/*  (unclipped wrapper owns the aspect ratio and the viewport trigger) */
/* ------------------------------------------------------------------ */

const CLIP_FULL = "inset(0% 0% 0% 0%)";
const clipFrom = (fromRight) =>
  fromRight ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";

function ServiceVisual({ service, num, fromRight }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.15,
    margin: "0px 0px -8% 0px",
  });
  const Icon = service.icon;
  const state = reduce || inView ? "show" : "hidden";

  return (
    <div
      ref={ref}
      className={`group relative aspect-[4/3] w-full lg:sticky lg:top-28 lg:col-span-5 lg:aspect-[4/5] lg:self-start ${fromRight ? "lg:order-2" : ""}`}
    >
      <motion.div
        initial={reduce ? "show" : "hidden"}
        animate={state}
        variants={{
          hidden: { clipPath: clipFrom(fromRight) },
          show: {
            clipPath: CLIP_FULL,
            transition: { duration: 1.25, ease: EASE },
          },
        }}
        className="absolute inset-0 overflow-hidden bg-[#071426]"
      >
        <motion.div
          variants={{
            hidden: { scale: 1.14 },
            show: { scale: 1, transition: { duration: 1.8, ease: EASE } },
          }}
          className="relative h-full w-full will-change-transform"
        >
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#35D68A]/10 blur-[90px]"
          />
          <span
            aria-hidden="true"
            style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.14)" }}
            className={`${DISPLAY} absolute right-4 top-2 select-none text-[8rem] font-bold leading-none text-transparent sm:text-[10rem]`}
          >
            {num}
          </span>
          <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
            <div className="grid h-12 w-12 place-items-center rounded-full border border-[#35D68A]/40 text-[#35D68A] transition-transform duration-500 [@media(hover:hover)]:group-hover:-translate-y-1 sm:h-14 sm:w-14">
              <Icon
                className="h-5 w-5 sm:h-6 sm:w-6"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <p
              className={`${DISPLAY} mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl`}
            >
              {service.shortTitle}
            </p>
            <ul className="mt-4 hidden space-y-1.5 border-t border-white/10 pt-4 text-sm text-[#A9B8CF] lg:block">
              {service.outcomes.map((o) => (
                <li key={o} className="flex gap-2">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#35D68A]"
                    aria-hidden="true"
                  />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Service section                                                    */
/* ------------------------------------------------------------------ */

function ServiceSection({ service, index }) {
  const reduce = useReducedMotion();
  const fromRight = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");
  const dx = fromRight ? 28 : -28;

  return (
    <section
      id={service.slug}
      className={`scroll-mt-20 py-20 sm:py-28 ${index % 2 ? "bg-surface" : "bg-white"}`}
    >
      <div className="container grid gap-10 lg:grid-cols-12 lg:gap-16">
        <ServiceVisual service={service} num={num} fromRight={fromRight} />

        <div className={`lg:col-span-7 ${fromRight ? "lg:order-1" : ""}`}>
          <div className="flex items-center gap-4">
            <span className={`${DISPLAY} text-sm font-bold text-brand`}>
              {num}
            </span>
            <DrawLine className="w-10 bg-[#35D68A] sm:w-16" delay={0.1} />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Service
            </p>
          </div>

          <RevealLines
            as="h2"
            delay={0.15}
            stagger={0.06}
            lines={[service.title]}
            className={`${DISPLAY} mt-5 text-3xl font-bold leading-[1.02] tracking-[-0.025em] text-[#071426] sm:text-4xl lg:text-5xl`}
          />

          <Soft
            x={dx}
            y={0}
            delay={0.3}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            {service.intro}
          </Soft>

          <div className="mt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Key capabilities
            </p>
            <DrawLine className="mt-3 w-full bg-slate-300" delay={0.2} />
            <ul className="grid sm:grid-cols-2 sm:gap-x-10">
              {service.capabilities.map((c, i) => (
                <motion.li
                  key={c.title}
                  initial={{ opacity: 0, x: reduce ? 0 : dx / 2 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEW}
                  transition={{
                    duration: 0.7,
                    delay: 0.1 + (i % 2) * 0.08 + Math.floor(i / 2) * 0.05,
                    ease: EASE,
                  }}
                  className="flex gap-3 border-b border-slate-200 py-4"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold leading-snug text-[#071426]">
                      {c.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {c.text}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button to={`/services/${service.slug}`}>
              Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to={`/contact?service=${service.slug}`} variant="secondary">
              Discuss a project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Services() {
  useSeo({
    title: "Technology Services That Move Businesses Forward",
    description:
      "Explore Matumm Tech's AI solutions, custom software development, ERP and business systems, workflow automation, and cloud integration services.",
    path: "/services",
  });

  return (
    <main className="w-full min-w-0 overflow-x-clip">
      <ServiceHero
        eyebrow={SERVICES_PAGE.eyebrow}
        lines={SERVICES_PAGE.heroLines}
        description={SERVICES_PAGE.heroDescription}
        icons={SERVICES.map((s) => s.icon)}
        CenterIcon={Layers}
      >
        <nav aria-label="Services" className="flex flex-wrap gap-2">
          {SERVICES.map((s, i) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-[#35D68A]/60 hover:bg-white/5"
            >
              <span className="text-[11px] font-semibold text-[#35D68A]">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.shortTitle}
            </a>
          ))}
        </nav>
      </ServiceHero>

      {SERVICES.map((s, i) => (
        <ServiceSection key={s.slug} service={s} index={i} />
      ))}

      <CTASection
        title="Not sure which service you need?"
        description="Tell us about the problem you want to solve and we'll recommend the right approach."
        cta="Get a recommendation"
      />
    </main>
  );
}

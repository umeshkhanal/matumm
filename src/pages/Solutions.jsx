import { Fragment, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Clock,
  Database,
  FileText,
  Lightbulb,
  LineChart,
  Workflow,
  Zap,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import CTASection from "../components/sections/CTASection";
import { SOLUTIONS } from "../data/content";
import { findService } from "../data/services";
import { useSeo } from "../hooks/useSeo";

/* ------------------------------------------------------------------ */
/*  Motion system — same as About.jsx                                  */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-80px" };
const DISPLAY = "font-['Space_Grotesk',ui-sans-serif,system-ui,sans-serif]";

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

function RevealLines({
  lines,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.07,
  immediate = false,
  accentLast = false,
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
      {lines.map((line, li) => {
        const words = line.split(" ");
        const accent = accentLast && li === lines.length - 1;
        return (
          <span
            key={li}
            aria-hidden="true"
            className="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
          >
            {words.map((w, wi) => (
              <Fragment key={wi}>
                <motion.span
                  variants={word}
                  className={`inline-block will-change-transform ${accent ? "text-cyan-300" : ""}`}
                >
                  {w}
                </motion.span>
                {wi < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

function Soft({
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

function DrawLine({
  className = "",
  delay = 0,
  origin = "left",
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
      transition={{ duration: 1.1, delay, ease: EASE }}
      style={{ transformOrigin: origin }}
      className={`block h-px ${className}`}
    />
  );
}

function Glow({ className = "", duration = 20, delay = 0, drift = 28 }) {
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

/* ------------------------------------------------------------------ */
/*  Section 01 — Hero with signature numbered rail                     */
/* ------------------------------------------------------------------ */

function SolutionsHero() {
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
      className="relative overflow-hidden bg-[#050A14] pt-28 pb-20 sm:pt-36 sm:pb-28"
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(5,10,20,0)_0%,#050A14_75%)]"
      />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="container relative"
      >
        <div className="grid gap-14  lg:items-end lg:gap-20">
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
                className="w-10 bg-gradient-to-r from-cyan-300 to-blue-500 sm:w-16"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Solutions
              </p>
            </motion.div>

            <RevealLines
              as="h1"
              immediate
              delay={0.4}
              stagger={0.08}
              lines={[
                "Business problems,",
                "solved with the",
                "right technology.",
              ]}
              className={`${DISPLAY} mt-8 max-w-5xl text-[clamp(2.2rem,8vw,4.2rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-white`}
            />

            <Soft
              as="p"
              immediate
              delay={1.15}
              y={18}
              className="mt-8 max-w-xl text-base leading-relaxed text-[#A9B8CF] sm:text-lg"
            >
              We start with the challenge, not the tool. Here is how we approach
              some of the most common problems growing organisations face.
            </Soft>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Solution block — editorial, numbered, sticky number column         */
/* ------------------------------------------------------------------ */

function SolutionBlock({ solution, index }) {
  const reduce = useReducedMotion();
  const service = findService(solution.service);
  const d = index * 0.06;
  const isRight = index % 2 === 1;

  return (
    <article className="relative grid gap-8 border-t border-white/10 py-14 sm:py-16 lg:grid-cols-[auto_1fr] lg:gap-16">
      {/* Big number / sticky marker */}
      <motion.div
        initial={{ opacity: 0, x: reduce ? 0 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={VIEW}
        transition={{ duration: 0.9, ease: EASE }}
        className="lg:sticky lg:top-28 lg:self-start"
      >
        <div className="flex items-baseline gap-3 lg:flex-col lg:items-start lg:gap-1">
          <span
            className={`${DISPLAY} font-display text-6xl font-bold leading-none text-white/[0.08] sm:text-7xl lg:text-[7rem]`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-cyan-300 ring-1 ring-inset ring-white/10 lg:mt-4">
            <solution.icon className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </motion.div>

      <div>
        {/* title row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={VIEW}
              transition={{ duration: 0.7, delay: d, ease: EASE }}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300"
            >
              Solution {String(index + 1).padStart(2, "0")}
            </motion.p>
            <RevealLines
              as="h2"
              delay={d + 0.05}
              stagger={0.06}
              lines={[solution.title]}
              className={`${DISPLAY} mt-2 text-2xl font-bold leading-[1.1] tracking-tight text-white sm:text-3xl lg:text-4xl`}
            />
          </div>
          {service && (
            <Link
              to={`/services/${service.slug}`}
              className="group/link mt-1 inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-cyan-300/30 bg-cyan-400/[0.06] px-3.5 py-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/10 hover:text-white"
            >
              {service.shortTitle}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        <DrawLine className="mt-6 bg-white/10" delay={d + 0.1} />

        {/* three narrative blocks — asymmetric widths on desktop */}
        <div
          className={`mt-6 grid gap-8 md:grid-cols-[1fr_1.15fr] md:gap-10 ${isRight ? "md:order-1" : ""}`}
        >
          <div className="space-y-8">
            <Soft delay={d + 0.2} y={12}>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-400">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> The
                problem
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#A9B8CF]">
                {solution.problem}
              </p>
            </Soft>
            <Soft delay={d + 0.3} y={12}>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Our
                approach
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#A9B8CF]">
                {solution.solution}
              </p>
            </Soft>
          </div>

          {/* benefits panel — distinct surface */}
          <Soft
            delay={d + 0.4}
            y={12}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-5 sm:p-6"
          >
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
              <Check className="h-3.5 w-3.5" aria-hidden="true" /> Business
              outcomes
            </p>
            <ul className="mt-4 space-y-3">
              {solution.benefits.map((b, bi) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: reduce ? 0 : 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEW}
                  transition={{
                    duration: 0.6,
                    delay: d + 0.5 + bi * 0.06,
                    ease: EASE,
                  }}
                  className="flex gap-3 text-[15px] leading-snug text-slate-200"
                >
                  <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 ring-1 ring-inset ring-emerald-400/30">
                    <Check
                      className="h-2.5 w-2.5 text-emerald-400"
                      aria-hidden="true"
                    />
                  </span>
                  {b}
                </motion.li>
              ))}
            </ul>
          </Soft>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Solutions() {
  useSeo({
    title: "Intelligent Solutions for Real Business Challenges",
    description:
      "Discover how Matumm Tech uses artificial intelligence, business software and automation to streamline operations, improve decision-making and solve complex business challenges.",
    path: "/solutions",
  });

  return (
    <>
      <SolutionsHero />

      <section className="relative overflow-hidden bg-[#0A1020] py-24 sm:py-32">
        <Glow
          className="-right-40 -top-20 h-[460px] w-[460px] bg-[#38BDF8]/[0.06] blur-[140px]"
          duration={26}
        />
        <Glow
          className="-left-32 bottom-0 hidden h-[380px] w-[380px] bg-[#67E8F9]/[0.05] blur-[140px] md:block"
          duration={30}
          delay={4}
        />
        <div className="container relative">
          <div className="max-w-2xl">
            <RevealLines
              lines={["The challenges we solve."]}
              className={`${DISPLAY} text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl`}
            />
            <Soft
              as="p"
              delay={0.3}
              className="mt-4 text-base leading-relaxed text-[#A9B8CF]"
            >
              Each solution begins with a real operational problem. We map the
              cost, design the system, and measure the result.
            </Soft>
          </div>

          <div className="mt-14 border-b border-white/10">
            {SOLUTIONS.map((s, i) => (
              <SolutionBlock key={s.title} solution={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing: split panel, no empty band */}
      <section className="relative overflow-hidden bg-[#050A14] py-24 sm:py-32">
        <Glow
          className="right-[10%] top-0 h-[420px] w-[420px] bg-[#38BDF8]/10 blur-[150px]"
          duration={26}
          drift={36}
        />
        <div className="container relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={VIEW}
              transition={{ duration: 0.7 }}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300"
            >
              Your challenge
            </motion.p>
            <RevealLines
              lines={["Don\u2019t see your", "challenge here?"]}
              className={`${DISPLAY} mt-4 text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl`}
            />
            <Soft
              as="p"
              delay={0.3}
              className="mt-6 max-w-lg text-lg leading-relaxed text-[#A9B8CF]"
            >
              Most of our work starts with a conversation about a specific
              problem. Tell us what is slowing your business down — we will map
              the cost and sketch an approach.
            </Soft>
            <Soft
              as="div"
              delay={0.5}
              y={14}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-300 to-blue-500 px-6 py-3.5 text-sm font-semibold text-[#04101F] shadow-[0_10px_34px_-10px_rgba(34,211,238,0.6)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-8px_rgba(56,189,248,0.7)]"
              >
                Describe your challenge{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-cyan-300/50 hover:bg-white/[0.07]"
              >
                Browse our services
              </Link>
            </Soft>
          </div>

          {/* right panel: mini "what happens next" list — fills space meaningfully */}
          <Soft
            delay={0.4}
            y={20}
            className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              What happens next
            </p>
            <DrawLine className="mt-3 bg-white/10" />
            <ol className="mt-5 space-y-4">
              {[
                {
                  n: "01",
                  t: "Listen",
                  d: "We talk through the problem, constraints and what has already been tried.",
                },
                {
                  n: "02",
                  t: "Map",
                  d: "We break the workflow into measurable steps and estimate where value is being lost.",
                },
                {
                  n: "03",
                  t: "Sketch",
                  d: "You get a plain-language approach — no commitment until the scope is clear.",
                },
              ].map((step, i) => (
                <motion.li
                  key={step.n}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEW}
                  transition={{
                    duration: 0.7,
                    delay: 0.5 + i * 0.1,
                    ease: EASE,
                  }}
                  className="flex gap-4"
                >
                  <span className="font-display text-xs font-bold tabular-nums text-cyan-300">
                    {step.n}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{step.t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#A9B8CF]">
                      {step.d}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </Soft>
        </div>
      </section>

      <CTASection
        title="Let's solve your business challenge"
        cta="Describe your challenge"
      />
    </>
  );
}

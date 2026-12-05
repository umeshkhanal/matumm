import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import CTASection from "../components/sections/CTASection";
import { INDUSTRIES } from "../data/content";
import { useSeo } from "../hooks/useSeo";

/* ------------------------------------------------------------------ */
/*  Imagery — keys must match INDUSTRIES[].slug                        */
/* ------------------------------------------------------------------ */

const INDUSTRY_IMAGES = {
  "retail-wholesale":
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=85",
  "finance-accounting":
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=85",
  manufacturing:
    "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1200&q=85",
  education:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=85",
  healthcare:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=85",
  "logistics-distribution":
    "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1200&q=85",
  "professional-services":
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85",
  hospitality:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=85",
};

/* Restrained category palette */
const COLUMNS = [
  { key: "challenges", label: "Challenges", color: "#D9604F" },
  { key: "solutions", label: "Solutions", color: "#3B7FC4" },
  { key: "useCases", label: "Use cases", color: "#1FA971" },
];

/* ------------------------------------------------------------------ */
/*  Motion system                                                      */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1];
// No fixed-pixel negative margin: it can make short elements unreachable on small viewports.
const VIEW = { once: true, margin: "0px 0px -12% 0px" };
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
/*  Hero (unchanged)                                                   */
/* ------------------------------------------------------------------ */

function IndustriesHero() {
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(5,10,20,0)_0%,#050A14_75%)]"
      />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="container relative"
      >
        <div className="grid gap-14 lg:items-end lg:gap-20">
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
                Industries
              </p>
            </motion.div>

            <RevealLines
              as="h1"
              immediate
              delay={0.4}
              stagger={0.08}
              lines={["Sectors we build for,", "problems we understand."]}
              className={`${DISPLAY} mt-8 max-w-5xl text-[clamp(2.2rem,8vw,4.2rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-white`}
            />

            <Soft
              as="p"
              immediate
              delay={1.15}
              y={18}
              className="mt-8 max-w-xl text-base leading-relaxed text-[#A9B8CF] sm:text-lg"
            >
              Every sector has its own operational challenges. These are the
              industries we are building solutions for, and the problems we are
              ready to help solve.
            </Soft>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Industry image — one reveal system for every screen size           */
/*                                                                     */
/*  Structure (why it is reliable):                                    */
/*   1. Outer wrapper: NOT clipped, owns the aspect ratio and is the   */
/*      element the viewport observer watches, so the trigger can      */
/*      never be hidden by its own clip-path.                          */
/*   2. Clip layer: clip-path wipe, same unit format (%) at both ends. */
/*   3. Scale layer: image settles from 1.18 to 1 (framer transform).  */
/*   4. <img>: hover zoom via CSS only, on hover-capable devices.      */
/* ------------------------------------------------------------------ */

const CLIP_FULL = "inset(0% 0% 0% 0%)";
const clipFrom = (fromRight) =>
  fromRight ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";

function IndustryImage({ industry, image, num, fromRight }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.15,
    margin: "0px 0px -8% 0px",
  });
  const Icon = industry.icon;
  const state = reduce || inView ? "show" : "hidden";

  return (
    <div
      ref={ref}
      className={`group relative aspect-[4/3] w-full lg:col-span-5 lg:aspect-[4/5] ${fromRight ? "lg:order-2" : ""}`}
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
        className="absolute inset-0 overflow-hidden bg-slate-200"
      >
        <motion.div
          variants={{
            hidden: { scale: 1.18 },
            show: { scale: 1, transition: { duration: 1.8, ease: EASE } },
          }}
          className="h-full w-full will-change-transform"
        >
          {image ? (
            <img
              src={image}
              alt={`${industry.name} — illustrative stock photograph`}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover transition-transform duration-[900ms] ease-out [@media(hover:hover)]:group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
              {Icon ? <Icon className="h-16 w-16" aria-hidden="true" /> : null}
            </div>
          )}
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/70 via-transparent to-transparent"
        />
        <span
          aria-hidden="true"
          className={`${DISPLAY} pointer-events-none absolute bottom-4 left-5 text-6xl font-bold leading-none tracking-tight text-white/90 sm:text-7xl`}
        >
          {num}
        </span>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Industry spread                                                    */
/* ------------------------------------------------------------------ */

function IndustryBand({ industry, index }) {
  const reduce = useReducedMotion();
  const image = INDUSTRY_IMAGES[industry.slug];
  const imageRight = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      id={industry.slug}
      className="scroll-mt-24 border-t border-slate-200"
    >
      <div className="container py-16 sm:py-24 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <IndustryImage
            industry={industry}
            image={image}
            num={num}
            fromRight={imageRight}
          />

          <div className={`lg:col-span-7 ${imageRight ? "lg:order-1" : ""}`}>
            <div className="flex items-center gap-4">
              <DrawLine className="w-10 bg-[#35D68A]" delay={0.1} />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Industry {num}
              </p>
            </div>

            <RevealLines
              as="h2"
              delay={0.15}
              stagger={0.06}
              lines={[industry.name]}
              className={`${DISPLAY} mt-5 text-4xl font-bold leading-[0.98] tracking-[-0.025em] text-[#071426] sm:text-5xl lg:text-6xl`}
            />

            <Soft
              delay={0.3}
              y={12}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600"
            >
              {industry.overview}
            </Soft>

            {/* three categories — open columns, no cards */}
            <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {COLUMNS.map((col, ci) => (
                <div key={col.key}>
                  <DrawLine
                    style={{ backgroundColor: col.color }}
                    delay={0.35 + ci * 0.12}
                    className="opacity-80"
                  />
                  <p
                    className={`${DISPLAY} mt-3 text-sm font-semibold tracking-tight`}
                    style={{ color: col.color }}
                  >
                    {col.label}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {(industry[col.key] || []).map((it, i) => (
                      <motion.li
                        key={it}
                        initial={{ opacity: 0, x: reduce ? 0 : -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={VIEW}
                        transition={{
                          duration: 0.6,
                          delay: 0.5 + ci * 0.12 + i * 0.05,
                          ease: EASE,
                        }}
                        className="flex gap-2.5 text-[13.5px] leading-snug text-slate-600"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.55em] h-px w-2.5 shrink-0"
                          style={{ backgroundColor: col.color }}
                        />
                        {it}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={VIEW}
              transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
              className="mt-10"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#071426]"
              >
                <span className="border-b border-[#071426]/40 pb-0.5 transition-colors duration-300 group-hover:border-[#1FA971] group-hover:text-[#1FA971]">
                  Talk to us about {industry.name.toLowerCase()}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1FA971]"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Industries() {
  useSeo({
    title: "Technology Built for Every Industry",
    description:
      "Explore how Matumm Tech delivers industry-focused AI, software and business technology solutions for retail, finance, manufacturing, education, healthcare, logistics and professional services.",
    path: "/industries",
  });

  return (
    <>
      <IndustriesHero />

      <section className="bg-white">
        <div className="container pb-12 pt-6 sm:pb-16 sm:pt-10">
          <div className="max-w-2xl">
            <RevealLines
              lines={["Where our work fits."]}
              className={`${DISPLAY} text-3xl font-bold leading-[1.05] tracking-tight text-[#071426] sm:text-4xl lg:text-5xl`}
            />
            <Soft
              as="p"
              delay={0.3}
              className="mt-4 text-base leading-relaxed text-slate-600"
            >
              Each sector runs on its own rhythms. Below is how we think about
              the challenges, the solutions and the everyday use cases we can
              support.
            </Soft>
          </div>
        </div>

        <div>
          {INDUSTRIES.map((ind, i) => (
            <IndustryBand key={ind.slug} industry={ind} index={i} />
          ))}
        </div>
      </section>

      <CTASection
        title="Working in a different industry?"
        description="Our approach adapts to the way your sector works. Tell us about your organisation and goals."
      />
    </>
  );
}

import { Fragment, useEffect, useRef, useState } from "react";
import {
  Compass,
  Eye,
  Globe,
  Globe2,
  Linkedin,
  Rocket,
  Target,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import CTASection from "../components/sections/CTASection";
import { CORE_VALUES } from "../data/content";
import { useSeo } from "../hooks/useSeo";
import { assets } from "../assets/assets";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const FOUNDERS = [
  {
    name: "Matrika Dhamala",
    role: "Founder",
    initials: "MD",
    photo: assets.mat,
    linkedin: "https://www.linkedin.com/in/matrika-dhamala-770390200/",
    bio: "Leads Matumm Tech with a focus on building reliable, human-centered software.",
  },
  {
    name: "Umesh Khanal",
    role: "Founder & Software Engineer",
    initials: "UK",
    photo: assets.umm,
    linkedin: "https://www.linkedin.com/in/umesh-khanal/",
    website: null,
  },
];

const TEAM = [
  {
    name: "Matrika Dhamala",
    role: "Senior AI Engineer",
    initials: "MD",
    photo: assets.mat,
    linkedin: "https://www.linkedin.com/in/matrika-dhamala-770390200/",
    website: "https://matrika-data.netlify.app",
  },
  {
    name: "Umesh Khanal",
    role: "Senior Software Engineer",
    initials: "UK",
    photo: assets.umm,
    linkedin: "https://www.linkedin.com/in/umesh-khanal/",
    website: "https://umeshkhanal.vercel.app",
  },
  {
    name: "Anil Timilsena",
    role: "Software Developer",
    initials: "AT",
    photo: assets.anil,
    linkedin: null,
    website: "https://aniltimilsena1.tech",
  },
];

const LINK_BTN =
  "flex items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors duration-300 hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-cyan-300 focus-visible:border-cyan-300 focus-visible:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60";

const FUTURE = [
  {
    icon: Compass,
    title: "Advancing Artificial Intelligence",
    text: "Developing practical AI applications, intelligent agents, and automation systems.",
  },
  {
    icon: Rocket,
    title: "Building Digital Products",
    text: "Turning real business challenges into dependable software products and platforms.",
  },
  {
    icon: Globe2,
    title: "Expanding Our Impact",
    text: "Developing solutions from Nepal with the ambition to serve businesses and communities internationally.",
  },
];

/* ------------------------------------------------------------------ */
/*  Motion system                                                      */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-80px" };
/*
 * Founder cards use a ratio-based trigger instead of a pixel margin. A
 * negative margin shrinks the observed area, which on short phone screens
 * (dynamic browser toolbars, tall stacked cards) can delay or miss the
 * trigger. "amount" fires as soon as a fraction of the card is visible,
 * at any screen size.
 */
const FOUNDER_VIEW = { once: true, amount: 0.15 };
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

/*
 * `inherit` lets an element take its "hidden" / "show" state from a parent
 * motion component, so one observer can orchestrate a whole card.
 */
function RevealLines({
  lines,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.07,
  immediate = false,
  accentLast = false,
  inherit = false,
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const trigger = inherit
    ? {}
    : immediate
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
      initial={inherit ? undefined : "hidden"}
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
  inherit = false,
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  if (inherit) {
    return (
      <Tag
        variants={{
          hidden: { opacity: 0, x: reduce ? 0 : x, y: reduce ? 0 : y },
          show: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: { duration: 0.9, delay, ease: EASE },
          },
        }}
        className={className}
      >
        {children}
      </Tag>
    );
  }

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
  inherit = false,
}) {
  if (inherit) {
    return (
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 1.1, delay, ease: EASE } },
        }}
        style={{ transformOrigin: origin }}
        className={`block h-px ${className}`}
      />
    );
  }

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
/*  Section 01 — Hero                                                  */
/* ------------------------------------------------------------------ */
function Hero() {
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
            About Matumm Tech / Built with purpose
          </p>
        </motion.div>

        <RevealLines
          as="h1"
          immediate
          delay={0.45}
          stagger={0.09}
          lines={["Technology With Purpose.", "Innovation Without Limits."]}
          className={`${DISPLAY} mt-8 max-w-5xl text-[clamp(2.3rem,9.6vw,4.4rem)] text-white font-bold uppercase leading-[1.02] tracking-[-0.025em] lg:text-[clamp(2.8rem,5.1vw,4.25rem)]`}
        />

        <Soft
          as="p"
          immediate
          delay={1.5}
          y={18}
          className="mt-8 max-w-xl text-base leading-relaxed text-[#A9B8CF] sm:text-lg"
        >
          We build intelligent software, AI-powered solutions, and digital
          systems designed to solve real problems and create meaningful
          opportunities.
        </Soft>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 02 — Who we are                                            */
/* ------------------------------------------------------------------ */

function WhoWeAre() {
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const wordX = useTransform(
    scrollYProgress,
    [0, 1],
    desktop && !reduce ? ["6%", "-12%"] : ["0%", "0%"],
  );

  const paragraphs = [
    "Matumm Tech is a technology company focused on building intelligent software, AI-powered applications, and digital solutions that help businesses operate better and move forward.",
    "We combine software engineering, artificial intelligence, and practical business understanding to turn complex challenges into useful technology.",
    "Our journey begins in Nepal, with a broader ambition to contribute to the global technology landscape.",
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#0A1020] py-24 sm:py-36"
    >
      <Glow
        className="-right-40 -top-20 h-[460px] w-[460px] bg-[#38BDF8]/[0.07] blur-[140px]"
        duration={26}
      />

      <motion.div
        aria-hidden="true"
        style={{ x: wordX, WebkitTextStroke: "1px rgba(255,255,255,0.06)" }}
        className="pointer-events-none absolute -bottom-6 left-0 select-none whitespace-nowrap font-display text-[26vw] font-bold leading-none text-transparent md:text-[18vw]"
      >
        MATUMM
      </motion.div>

      <div className="container relative grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        <div>
          <Soft
            as="p"
            x={-20}
            y={0}
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300"
          >
            Who we are
          </Soft>
          <RevealLines
            lines={["Engineering Ideas", "Into Real\u2011World", "Solutions."]}
            delay={0.1}
            className={`${DISPLAY} mt-5 text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl`}
          />
        </div>

        <div className="space-y-6 lg:pt-14">
          {paragraphs.map((text, i) => (
            <Soft
              key={i}
              x={44}
              y={0}
              delay={0.25 + i * 0.16}
              className={`text-lg leading-relaxed ${i === 2 ? "border-l-2 border-cyan-300/70 pl-5 text-white" : "text-[#A9B8CF]"}`}
            >
              {text}
            </Soft>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 03 — Vision & Mission                                      */
/* ------------------------------------------------------------------ */
function VisionMission() {
  const reduce = useReducedMotion();

  const items = [
    {
      icon: Eye,
      id: "01",
      label: "Our Vision",
      from: -1,
      text: "To contribute to a better-connected and technology-driven world by building intelligent solutions that empower people, businesses, and communities.",
      keyword: "THE FUTURE WE ENVISION",
    },
    {
      icon: Target,
      id: "02",
      label: "Our Mission",
      from: 1,
      text: "To make advanced technology practical and accessible through innovative software, artificial intelligence, and digital solutions that solve real-world challenges.",
      keyword: "HOW WE MAKE IT HAPPEN",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F5F6F8] py-24 sm:py-32 lg:py-36">
      {/* Subtle ambient accent */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-400/[0.07] blur-[130px]" />

      <div className="container relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEW}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-600">
            <span className="h-px w-7 bg-cyan-500" />
            Who We Are
            <span className="h-px w-7 bg-cyan-500" />
          </span>

          <h2
            className={`${DISPLAY} mt-6 text-4xl font-bold leading-tight tracking-tight text-[#071A35] sm:text-5xl lg:text-6xl`}
          >
            Driven by Purpose.
            <br />
            <span className="text-cyan-600">Defined by Innovation.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-600">
            Technology is our foundation. Meaningful impact is our direction.
          </p>
        </motion.div>

        {/* Brand Logo */}
        <motion.div
          initial={{
            opacity: 0,
            scale: reduce ? 1 : 0.8,
            y: reduce ? 0 : 25,
          }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={VIEW}
          transition={{ duration: 1, ease: EASE }}
          className="relative my-16 flex justify-center sm:my-20 lg:my-24"
        >
          {/* Circular ambient glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-[75px] sm:h-80 sm:w-80 lg:h-96 lg:w-96" />

          {/* Secondary inner glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/15 blur-[45px] sm:h-56 sm:w-56" />

          {/* Logo */}
          <img
            src={assets.logo}
            alt="Matumm Tech"
            className="relative z-10 h-44 w-44 object-contain sm:h-56 sm:w-56 lg:h-64 lg:w-64"
          />
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid gap-16 md:grid-cols-2 md:gap-0">
          {items.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  x: reduce ? 0 : item.from * 55,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEW}
                transition={{ duration: 0.9, ease: EASE }}
                className={
                  i === 0
                    ? "md:border-r md:border-slate-300/80 md:pr-16 lg:pr-24"
                    : "md:pl-16 lg:pl-24"
                }
              >
                {/* Top details */}
                <div className="flex items-center justify-between">
                  <span className="font-display text-8xl font-bold leading-none tracking-tighter text-[#071A35]/[0.09] sm:text-9xl">
                    {item.id}
                  </span>

                  <Icon
                    className="h-7 w-7 text-cyan-600"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                {/* Accent */}
                <div className="mt-7 h-[3px] w-14 rounded-full bg-cyan-500" />

                {/* Heading */}
                <h3
                  className={`${DISPLAY} mt-8 text-3xl font-bold tracking-tight text-[#071A35] sm:text-4xl`}
                >
                  {item.label}
                </h3>

                {/* Description */}
                <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
                  {item.text}
                </p>

                {/* Brand signature */}
                <div className="mt-10 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-cyan-500" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#071A35]/60">
                    {item.keyword}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 04 — Founders                                              */
/* ------------------------------------------------------------------ */

/*
 * One observer per founder, on a plain (un-clipped, un-transformed) wrapper.
 * Every child (photo, name, rule, role, LinkedIn) takes its state from that
 * wrapper through variants, so the whole card is choreographed from a single
 * trigger that behaves the same on phones, tablets and desktops.
 *
 * Animations are never switched off by screen width. The only responsive
 * difference is the stagger between the two cards: they sit side by side on
 * md+ (so the second follows the first) and stack on phones (so each card
 * animates the moment it scrolls in, with no extra wait).
 */
function FounderPanel({ founder, index }) {
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const d = desktop ? index * 0.28 : 0;

  const photoVariants = reduce
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.5 } },
      }
    : {
        hidden: { clipPath: "inset(100% 0% 0% 0%)" },
        show: {
          clipPath: "inset(0% 0% 0% 0%)",
          transition: { duration: 1.25, delay: d, ease: EASE },
        },
      };

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={FOUNDER_VIEW}
      className="group relative"
    >
      {/* Photograph */}
      <motion.div
        variants={photoVariants}
        className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A1020] to-[#050A14] ring-1 ring-white/10 transition-shadow duration-500 group-hover:ring-cyan-300/40"
      >
        {founder.photo ? (
          <img
            src={founder.photo}
            alt={founder.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <>
            <Glow
              className="-bottom-16 -right-10 h-64 w-64 bg-cyan-400/20 blur-[90px]"
              duration={18 + index * 3}
              drift={16}
            />
            <span
              aria-hidden="true"
              style={{ WebkitTextStroke: "1.5px rgba(103,232,249,0.35)" }}
              className="absolute inset-0 flex select-none items-center justify-center font-display text-[9rem] font-bold leading-none text-transparent transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:text-[11rem]"
            >
              {founder.initials}
            </span>
          </>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050A14]/60 to-transparent"
        />
      </motion.div>

      {/* Identity */}
      <div className="relative mt-7 sm:mt-8">
        <RevealLines
          as="h3"
          inherit
          delay={0.55 + d}
          stagger={0.12}
          lines={founder.name.split(" ")}
          className={`${DISPLAY} text-3xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-4xl lg:text-5xl`}
        />
        <DrawLine
          inherit
          delay={1.0 + d}
          className="mt-6 w-full bg-white/15 transition-colors duration-500 group-hover:bg-cyan-300/50"
        />

        <div className="mt-5 flex items-center justify-between gap-4">
          <Soft
            as="p"
            inherit
            delay={1.15 + d}
            y={10}
            className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300 sm:text-sm"
          >
            {founder.role}
          </Soft>

          <Soft as="div" inherit delay={1.25 + d} y={10} className="shrink-0">
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${founder.name} on LinkedIn (opens in a new tab)`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors duration-300 hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-cyan-300 focus-visible:border-cyan-300 focus-visible:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"
            >
              <Linkedin
                className="h-5 w-5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
          </Soft>
        </div>
      </div>
    </motion.article>
  );
}

function TeamCard({ member, index }) {
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const d = desktop ? index * 0.1 : 0;

  const variants = reduce
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.4 } },
      }
    : {
        hidden: { opacity: 0, y: 12 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, delay: d, ease: EASE },
        },
      };

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={FOUNDER_VIEW}
      variants={variants}
      className="group flex items-center gap-4"
    >
      {/* Circular avatar */}
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#0A1020] to-[#050A14] ring-1 ring-white/10 transition-shadow duration-500 group-hover:ring-cyan-300/50 sm:h-16 sm:w-16">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <>
            <Glow
              className="-bottom-4 -right-3 h-12 w-12 bg-cyan-400/15 blur-[40px]"
              duration={16 + index * 2}
              drift={8}
            />
            <span
              aria-hidden="true"
              style={{ WebkitTextStroke: "1px rgba(103,232,249,0.3)" }}
              className="absolute inset-0 flex select-none items-center justify-center font-display text-base font-bold leading-none text-transparent transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            >
              {member.initials}
            </span>
          </>
        )}
      </div>

      {/* Identity + links */}
      <div>
        <h4 className="text-sm font-semibold leading-snug text-white">
          {member.name}
        </h4>
        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.15em] text-cyan-300">
          {member.role}
        </p>

        {(member.linkedin || member.website) && (
          <div className="mt-1.5 flex items-center gap-1.5">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
                className={`h-6 w-6 ${LINK_BTN}`}
              >
                <Linkedin
                  className="h-3 w-3"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            )}
            {member.website && (
              <a
                href={member.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} website (opens in a new tab)`}
                className={`h-6 w-6 ${LINK_BTN}`}
              >
                <Globe
                  className="h-3 w-3"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
function Founders() {
  return (
    <section className="relative overflow-hidden bg-[#050A14] py-24 sm:py-36">
      <Glow
        className="left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 bg-cyan-400/[0.12] blur-[130px] md:h-[480px] md:w-[900px] md:blur-[150px]"
        duration={26}
        drift={40}
      />
      <Glow
        className="-bottom-24 right-[18%] hidden h-[380px] w-[380px] bg-[#38BDF8]/10 blur-[130px] md:block"
        duration={30}
        delay={4}
      />

      <div className="container relative">
        <div className="max-w-3xl">
          <RevealLines
            lines={["The People", "Behind Matumm Tech."]}
            className={`${DISPLAY} text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl`}
          />
          <Soft
            as="p"
            delay={0.35}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#A9B8CF]"
          >
            Built on engineering, curiosity, and a shared belief in the power of
            technology.
          </Soft>
        </div>

        <div className="mx-auto mt-14 grid max-w-md gap-16 sm:mt-16 md:max-w-none md:grid-cols-2 md:gap-8 lg:gap-14">
          {FOUNDERS.map((f, i) => (
            <FounderPanel key={f.name} founder={f} index={i} />
          ))}
        </div>
        {/* Team */}
        {TEAM.length > 0 && (
          <div className="mt-16 sm:mt-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
              THE PEOPLE WHO MAKE IT HAPPEN
            </p>

            <div className="mt-6 flex flex-wrap items-start gap-x-8 gap-y-6 sm:gap-x-10">
              {TEAM.map((member, i) => (
                <TeamCard key={member.name} member={member} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 05 — Values                                                */
/* ------------------------------------------------------------------ */

function ValueRow({ value, index }) {
  const reduce = useReducedMotion();
  const child = (delay, axis = "y") => ({
    hidden: { opacity: 0, [axis]: reduce ? 0 : axis === "x" ? -24 : 16 },
    show: {
      opacity: 1,
      [axis]: 0,
      transition: { duration: 0.8, delay, ease: EASE },
    },
  });

  return (
    <motion.li
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="group relative"
    >
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 1.1, ease: EASE } },
        }}
        style={{ transformOrigin: "left" }}
        className="absolute left-0 right-0 top-0 block h-px bg-slate-300"
      />
      <div className="flex flex-col gap-4 py-9 transition-colors duration-300 group-hover:bg-slate-50 sm:flex-row sm:items-baseline sm:gap-10 sm:px-4">
        <motion.span
          variants={child(0, "x")}
          className="font-display text-5xl font-bold leading-none text-slate-300 transition-colors duration-300 group-hover:text-cyan-500 sm:w-24 sm:shrink-0 sm:text-6xl"
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
        <motion.h3
          variants={child(0.15)}
          className="font-display text-2xl font-bold tracking-tight text-[#050A14] sm:w-72 sm:shrink-0"
        >
          {value.title}
        </motion.h3>
        <motion.p
          variants={child(0.3)}
          className="max-w-2xl leading-relaxed text-slate-600"
        >
          {value.text}
        </motion.p>
      </div>
    </motion.li>
  );
}

function Values() {
  return (
    <section className="bg-white py-24 sm:py-36">
      <div className="container">
        <RevealLines
          lines={["The Principles", "Behind Our Work."]}
          className={`${DISPLAY} text-4xl font-bold leading-[1.04] tracking-tight text-[#050A14] sm:text-5xl lg:text-6xl`}
        />
        <ul className="mt-16 border-b border-slate-300">
          {CORE_VALUES.map((v, i) => (
            <ValueRow key={v.title} value={v} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 06 — Building for Nepal                                    */
/* ------------------------------------------------------------------ */

function BuildingForNepal() {
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const ref = useRef(null);
  const motionOn = desktop && !reduce;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    motionOn ? [1, 1.2] : [1, 1],
  );
  const ridgeY = useTransform(
    scrollYProgress,
    [0, 1],
    motionOn ? [40, -40] : [0, 0],
  );

  const paragraphs = [
    "We believe Nepal has enormous potential in technology, innovation, and entrepreneurship.",
    "Our ambition is to contribute to that progress by developing useful digital solutions, encouraging technological innovation, and building products that address real challenges.",
    "We want to be part of a generation that does not simply consume technology but builds it.",
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#050A14] py-28 sm:py-44"
    >
      <motion.div
        aria-hidden="true"
        style={{ scale: bgScale }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,rgba(56,189,248,0.16),transparent_55%),radial-gradient(ellipse_at_85%_10%,rgba(10,16,32,0.9),transparent_60%)]"
      />
      <Glow
        className="-left-24 bottom-0 h-[360px] w-[360px] bg-cyan-400/15 blur-[120px] md:h-[520px] md:w-[620px] md:blur-[150px]"
        duration={28}
        drift={50}
      />

      <motion.svg
        aria-hidden="true"
        style={{ y: ridgeY }}
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] w-full opacity-90"
      >
        <defs>
          <linearGradient id="ridgeBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#050A14" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ridgeFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A1020" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#050A14" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0 260 L120 210 L210 240 L340 120 L430 190 L520 150 L640 60 L740 170 L830 130 L950 200 L1060 100 L1170 190 L1280 150 L1440 230 L1440 360 L0 360 Z"
          fill="url(#ridgeBack)"
        />
        <path
          d="M0 310 L160 270 L260 295 L400 230 L520 285 L680 220 L800 280 L940 240 L1080 290 L1220 250 L1340 285 L1440 265 L1440 360 L0 360 Z"
          fill="url(#ridgeFront)"
        />
      </motion.svg>

      <div className="container relative">
        <Soft
          as="p"
          x={-20}
          y={0}
          className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300"
        >
          Building for Nepal
        </Soft>
        <RevealLines
          lines={[
            "Building Technology.",
            "Creating Opportunities.",
            "Moving Nepal Forward.",
          ]}
          accentLast
          delay={0.1}
          stagger={0.22}
          className={`${DISPLAY} mt-6 max-w-5xl text-[2.4rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl`}
        />

        <div className="mt-14 grid gap-6 lg:ml-auto lg:max-w-xl lg:gap-8">
          {paragraphs.map((text, i) => (
            <Soft
              key={i}
              y={20}
              delay={0.2 + i * 0.22}
              className={`text-lg leading-relaxed ${i === 2 ? "text-white" : "text-[#A9B8CF]"}`}
            >
              {text}
            </Soft>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section 07 — Future direction                                      */
/* ------------------------------------------------------------------ */

function FutureDirection() {
  const listRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  return (
    <section className="relative overflow-hidden bg-[#F5F6F8] py-24 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-[140px]"
      />
      <div className="container relative">
        <RevealLines
          lines={["From Services Today", "to Products Tomorrow."]}
          className={`${DISPLAY} text-4xl font-bold leading-[1.04] tracking-tight text-[#050A14] sm:text-5xl lg:text-6xl`}
        />
        <Soft
          as="p"
          delay={0.35}
          className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600"
        >
          Alongside client projects, we are developing our capabilities to
          create intelligent products that solve meaningful business and
          operational challenges.
        </Soft>

        <ol ref={listRef} className="relative mt-20 pl-10 sm:pl-16">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[11px] top-2 w-px bg-slate-300 sm:left-[15px]"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : progress, transformOrigin: "top" }}
            className="absolute bottom-0 left-[11px] top-2 w-[2px] -translate-x-px bg-cyan-400 sm:left-[15px]"
          />

          {FUTURE.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-25% 0px -25% 0px" }}
                className="group relative pb-16 last:pb-0"
              >
                <motion.span
                  aria-hidden="true"
                  variants={{
                    hidden: {
                      scale: 0.6,
                      backgroundColor: "#F5F6F8",
                      borderColor: "#CBD5E1",
                    },
                    show: {
                      scale: 1,
                      backgroundColor: "#38BDF8",
                      borderColor: "#38BDF8",
                      transition: { duration: 0.6, ease: EASE },
                    },
                  }}
                  className="absolute -left-10 top-3 block h-[22px] w-[22px] rounded-full border-2 sm:-left-16 sm:h-[30px] sm:w-[30px]"
                />
                <div className="grid gap-4 md:grid-cols-[auto_1fr] md:gap-12">
                  <motion.span
                    variants={{
                      hidden: { opacity: 0, x: reduce ? 0 : -20 },
                      show: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.8, ease: EASE },
                      },
                    }}
                    className="font-display text-6xl font-bold leading-none text-slate-300 transition-colors duration-300 group-hover:text-cyan-500 sm:text-7xl"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: reduce ? 0 : 20 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.9, delay: 0.15, ease: EASE },
                      },
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className="h-5 w-5 text-cyan-500"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <h3
                        className={`${DISPLAY} text-2xl font-bold uppercase tracking-tight text-[#050A14] sm:text-3xl`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </motion.div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function About() {
  useSeo({
    title: "Who We Are & What We Build",
    description:
      "Get to know Matumm Tech, our vision, expertise and commitment to building intelligent software, AI-powered applications and business technology solutions.",
    path: "/about",
  });

  return (
    <>
      <Hero />
      <WhoWeAre />
      <VisionMission />
      <Founders />
      <Values />
      <BuildingForNepal />
      <FutureDirection />
      <CTASection
        title="Let's Build Something Meaningful."
        description="Have a challenge to solve or an idea worth building? Let's explore what technology can make possible."
        cta="Start a Conversation"
      />
    </>
  );
}

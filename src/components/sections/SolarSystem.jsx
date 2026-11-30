
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Blocks,
  Workflow,
  CloudCog,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * orbit  – radius as a fraction of the half-width of the visual
 * speed  – radians / second (sign = direction)
 * phase  – starting angle in radians
 *
 * Each planet navigates to its corresponding service detail page.
 */
export const PLANETS = [
  {
    id: "ai",
    label: "AI Solutions",
    slug: "artificial-intelligence",
    Icon: BrainCircuit,
    color: "#22D3EE",
    rgb: "34,211,238",
    orbit: 0.33,
    speed: 0.2,
    phase: 0,
  },
  {
    id: "software",
    label: "Software Development",
    slug: "software-development",
    Icon: Code2,
    color: "#38BDF8",
    rgb: "56,189,248",
    orbit: 0.46,
    speed: 0.22,
    phase: 2,
  },
  {
    id: "erp",
    label: "ERP & Business Systems",
    slug: "erp-business-systems",
    Icon: Blocks,
    color: "#60A5FA",
    rgb: "96,165,250",
    orbit: 0.59,
    speed: 0.25,
    phase: 4,
  },
  {
    id: "automation",
    label: "Automation",
    slug: "business-automation",
    Icon: Workflow,
    color: "#3B82F6",
    rgb: "59,130,246",
    orbit: 0.72,
    speed: 0.27,
    phase: 6,
  },
  {
    id: "cloud",
    label: "Cloud & Integration",
    slug: "cloud-integration",
    Icon: CloudCog,
    color: "#67E8F9",
    rgb: "103,232,249",
    orbit: 0.84,
    speed: 0.3,
    phase: 8,
  },
];

const TAU = Math.PI * 2;
const TRAIL_STEPS = 22;

export default function SolarSystem({ onActiveChange }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const nodeRefs = useRef([]);

  const live = useRef({
    paused: false,
    shown: null,
  });

  const loop = useRef({
    start: () => {},
  });

  const [hovered, setHovered] = useState(null);
  const [paused, setPaused] = useState(false);

  const shown = hovered;

  useEffect(() => {
    live.current.shown = shown;
    live.current.paused = paused;

    loop.current.start();
    onActiveChange?.(shown);
  }, [shown, paused, onActiveChange]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;

    if (!root || !canvas) return undefined;

    const ctx = canvas.getContext("2d");

    const s = {
      size: 0,
      mul: 1,
      last: 0,
      raf: 0,
      visible: true,

      angles: PLANETS.map((p) => p.phase),

      particles: Array.from({ length: 46 }, () => ({
        r: 0.2 + Math.random() * 0.72,
        a: Math.random() * TAU,
        sp:
          (Math.random() * 0.04 + 0.01) *
          (Math.random() < 0.5 ? -1 : 1),
        size: Math.random() * 1.1 + 0.4,
        tw: Math.random() * TAU,
      })),
    };

    const frame = (now, still = false) => {
      const dt =
        still || !s.last
          ? 0
          : Math.min(0.05, (now - s.last) / 1000);

      s.last = now;

      const target = reduce || live.current.paused ? 0 : 1;

      s.mul += (target - s.mul) * Math.min(1, dt * 5);

      if (Math.abs(target - s.mul) < 0.002) {
        s.mul = target;
      }

      const size = s.size;
      const half = size / 2;

      ctx.clearRect(0, 0, size, size);

      // Drifting particles
      for (const q of s.particles) {
        q.a += q.sp * dt * s.mul;

        const x = half + Math.cos(q.a) * q.r * half;
        const y = half + Math.sin(q.a) * q.r * half;

        const alpha =
          0.12 +
          0.28 *
            (0.5 + 0.5 * Math.sin(q.tw + now * 0.0012));

        ctx.fillStyle = `rgba(147,220,255,${alpha.toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(x, y, q.size, 0, TAU);
        ctx.fill();
      }

      // Planets and light trails
      ctx.lineCap = "round";

      PLANETS.forEach((p, i) => {
        s.angles[i] += p.speed * dt * s.mul;

        const a = s.angles[i];
        const r = p.orbit * half;
        const dir = Math.sign(p.speed);

        const x = half + Math.cos(a) * r;
        const y = half + Math.sin(a) * r;

        const node = nodeRefs.current[i];

        if (node) {
          node.style.transform =
            `translate3d(${x - half}px,${y - half}px,0) ` +
            "translate(-50%,-50%)";

          node.style.opacity = "1";
        }

        const active = live.current.shown === i;
        const step = Math.max(0.012, 5 / r);

        let px = x;
        let py = y;

        for (let k = 1; k <= TRAIL_STEPS; k += 1) {
          const aa = a - dir * step * k;

          const nx = half + Math.cos(aa) * r;
          const ny = half + Math.sin(aa) * r;

          const t = 1 - k / TRAIL_STEPS;

          ctx.strokeStyle = `rgba(${p.rgb},${(
            t *
            t *
            (active ? 0.85 : 0.45)
          ).toFixed(3)})`;

          ctx.lineWidth =
            0.4 + t * (active ? 2.2 : 1.5);

          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(nx, ny);
          ctx.stroke();

          px = nx;
          py = ny;
        }

        // Active planet expanding ring
        if (active) {
          const prog = (now % 1600) / 1600;

          ctx.strokeStyle = `rgba(${p.rgb},${(
            0.5 * (1 - prog)
          ).toFixed(3)})`;

          ctx.lineWidth = 1;

          ctx.beginPath();
          ctx.arc(x, y, 14 + prog * 18, 0, TAU);
          ctx.stroke();
        }
      });

      const moving =
        !reduce &&
        !(live.current.paused && s.mul === 0);

      s.raf =
        moving && s.visible
          ? requestAnimationFrame(frame)
          : 0;
    };

    const start = () => {
      if (reduce) {
        frame(performance.now(), true);
        return;
      }

      if (!s.raf && s.visible) {
        s.raf = requestAnimationFrame(frame);
      }
    };

    loop.current.start = start;

    // Resize canvas
    const resize = () => {
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      const w = root.clientWidth;

      if (!w) return;

      s.size = w;

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      frame(performance.now(), true);
      start();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(root);

    // Pause animation outside viewport
    const io = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting;

      if (s.visible) {
        s.last = 0;
        start();
      } else {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
    });

    io.observe(root);

    return () => {
      cancelAnimationFrame(s.raf);

      ro.disconnect();
      io.disconnect();

      loop.current.start = () => {};
    };
  }, [reduce]);

  return (
    <div className="w-full">
      <div
        ref={rootRef}
        role="group"
        aria-label="MATUMM TECH capabilities. Select a planet to explore its service."
        className="relative mx-auto aspect-square w-full select-none"
        style={{ containerType: "inline-size" }}
      >
        {/* Atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[4%] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(34,211,238,0.17) 0%, rgba(59,130,246,0.07) 38%, transparent 68%)",
          }}
        />

        {/* Orbital paths */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
        >
          {PLANETS.map((p, i) => (
            <circle
              key={p.id}
              cx="50"
              cy="50"
              r={p.orbit * 50}
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeWidth={shown === i ? 1.25 : 1}
              strokeDasharray={i % 2 ? "2 7" : undefined}
              stroke={
                shown === i
                  ? `rgba(${p.rgb},0.6)`
                  : "rgba(148,197,255,0.14)"
              }
              style={{
                transition: "stroke 0.4s ease",
              }}
            />
          ))}
        </svg>

        {/* Trails and particles */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Company identity */}
        <div
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full"
          style={{
            width: "22cqw",
            height: "22cqw",
            boxShadow:
              "0 0 0 1px rgba(125,211,252,0.24), 0 0 6cqw rgba(34,211,238,0.2), inset 0 0 4cqw rgba(59,130,246,0.16)",
          }}
        >
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-cyan-300/40"
              animate={{
                scale: [1, 1.5],
                opacity: [0.4, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          )}

          <img
            src="/favicon.png"
            alt=""
            draggable="false"
            className="h-14 md:h-24 object-contain"
          />
        </div>

        {/* Interactive planets */}
        {PLANETS.map((p, i) => {
          const on = shown === i;
          const Icon = p.Icon;

          return (
            <button
              key={p.id}
              type="button"
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              aria-label={`Explore ${p.label}`}
              title={`Explore ${p.label}`}
              onClick={() => navigate(`/services/${p.slug}`)}
              onPointerEnter={(e) =>
                e.pointerType === "mouse" &&
                setHovered(i)
              }
              onPointerLeave={() => setHovered(null)}
              onFocus={(e) =>
                e.currentTarget.matches(":focus-visible") &&
                setHovered(i)
              }
              onBlur={() => setHovered(null)}
              className="group absolute left-1/2 top-1/2 opacity-0 outline-none transition-opacity duration-700 will-change-transform before:absolute before:-inset-2 before:content-['']"
              style={{
                width: "clamp(26px,7.4cqw,42px)",
                height: "clamp(26px,7.4cqw,42px)",
              }}
            >
              <span
                className={`flex h-full w-full items-center justify-center rounded-full border transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-white ${
                  on
                    ? "scale-[1.14]"
                    : "group-hover:scale-105"
                }`}
                style={{
                  background:
                    "radial-gradient(circle at 35% 30%, #13243F, #070E1C)",
                  borderColor: on
                    ? p.color
                    : `${p.color}59`,
                  boxShadow: on
                    ? `0 0 0 4px ${p.color}1F, 0 0 26px ${p.color}59`
                    : `0 0 14px ${p.color}1A`,
                }}
              >
                <Icon
                  className="h-[48%] w-[48%]"
                  style={{ color: p.color }}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </span>

              <span
                className={`pointer-events-none absolute left-1/2 top-full mt-2 w-[80px] -translate-x-1/2 text-center text-[8px] font-medium uppercase leading-tight tracking-[0.14em] transition-colors duration-300 md:text-[9.5px] ${
                  on ? "text-white" : "text-slate-400"
                }`}
              >
                {p.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

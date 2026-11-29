import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, FileText, Sparkles, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cx } from '../../utils/format';

/**
 * Hero illustration: a supplier document flows into an AI agent, which extracts
 * and validates the data and posts it to a business ledger. It loops through
 * five stages to show in a few seconds what Matumm Tech builds.
 * Desktop/tablet: diagonal composition with connectors. Mobile: compact vertical flow.
 */
const STAGES = ['Reading document', 'Extracting fields', 'Validating VAT & totals', 'Posting to ledger', 'Completed automatically'];
const FIELDS = [
  { label: 'Supplier', w: '62%' },
  { label: 'Invoice no.', w: '38%' },
  { label: 'VAT (13%)', w: '30%' },
  { label: 'Total', w: '44%' },
];
const STEP_MS = 1500;

function useStage(reduce) {
  const [stage, setStage] = useState(reduce ? 4 : 0);
  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setStage((s) => (s + 1) % 6), STEP_MS); // 6th tick = short pause before restart
    return () => clearInterval(id);
  }, [reduce]);
  return Math.min(stage, 4);
}

const cardClass = 'rounded-2xl border border-white/10 bg-navy-800/95 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] sm:p-4';

function DocCard({ stage, reduce, className }) {
  return (
    <div className={cx(cardClass, className)}>
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 text-slate-200"><FileText className="h-3.5 w-3.5" /></span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-white">Supplier invoice.pdf</p>
          <p className="text-[10px] text-slate-400">Uploaded by email</p>
        </div>
      </div>
      <div className="relative mt-3 space-y-2 overflow-hidden rounded-lg bg-white/[0.03] p-2.5">
        {FIELDS.map((f, i) => {
          const done = stage >= 2 || (stage === 1 && i < 2);
          return (
            <div key={f.label} className="flex items-center gap-2">
              <span className="w-[42%] shrink-0 text-[10px] text-slate-400">{f.label}</span>
              <span className={cx('h-2 rounded transition-colors duration-500', done ? 'bg-cyan/60' : 'bg-white/20')} style={{ width: f.w }} />
              <Check className={cx('ml-auto h-3 w-3 text-cyan-300 transition-opacity duration-300', done ? 'opacity-100' : 'opacity-0')} />
            </div>
          );
        })}
        {stage === 0 && !reduce && (
          <motion.div
            className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-cyan/25 to-transparent"
            initial={{ top: '-30%' }}
            animate={{ top: '100%' }}
            transition={{ duration: 1.3, ease: 'linear' }}
          />
        )}
      </div>
    </div>
  );
}

function CoreNode({ stage, reduce, small = false }) {
  return (
    <div className={cx('relative flex shrink-0 items-center justify-center', small ? 'h-14 w-14' : 'h-[100px] w-[100px]')}>
      <motion.span
        className="absolute inset-0 rounded-full border border-dashed border-cyan/40"
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      />
      <motion.span
        className="absolute inset-1.5 rounded-full bg-brand/20"
        animate={reduce || stage < 1 || stage > 3 ? { scale: 1, opacity: 0.6 } : { scale: [1, 1.18, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
      <span className={cx('relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-700 shadow-glow', small ? 'h-9 w-9 rounded-xl' : 'h-16 w-16')}>
        <Sparkles className={cx('text-white', small ? 'h-4 w-4' : 'h-7 w-7')} />
      </span>
    </div>
  );
}

function StatusPill({ stage }) {
  return (
    <div className="flex w-max items-center gap-1.5 rounded-full border border-white/10 bg-navy-800/95 px-3 py-1.5 shadow-lg">
      <span className={cx('h-1.5 w-1.5 rounded-full', stage === 4 ? 'bg-emerald-400' : 'animate-pulse bg-cyan')} />
      <AnimatePresence mode="wait">
        <motion.span
          key={stage}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="text-[11px] font-medium text-slate-200"
        >
          AI agent · {STAGES[stage]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function LedgerCard({ stage, showChart = true, className }) {
  const posted = stage >= 3;
  return (
    <div className={cx(cardClass, className)}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-white">Purchases ledger</p>
        <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-400"><TrendingUp className="h-3 w-3" /> Live</span>
      </div>
      {showChart && (
        <div className="mt-3 flex items-end gap-1.5" style={{ height: 44 }}>
          {[38, 52, 44, 60, 48, 66].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-brand/40" style={{ height: `${h}%` }} />
          ))}
          <motion.span
            className="flex-1 rounded-sm bg-gradient-to-t from-brand to-cyan"
            initial={false}
            animate={{ height: posted ? '88%' : '20%' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      )}
      <ul className="mt-3 space-y-1.5">
        {/* Slot is always reserved so the card never changes height */}
        <li
          className={cx('flex h-8 items-center gap-2 rounded-lg px-2.5 ring-1 transition-all duration-500',
            posted ? 'bg-cyan/10 ring-cyan/25' : 'bg-white/[0.02] ring-white/5')}
        >
          <span className={cx('h-1.5 w-[30%] rounded transition-colors duration-500', posted ? 'bg-white/60' : 'bg-white/10')} />
          <span
            className={cx('whitespace-nowrap rounded-full bg-cyan/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-cyan-300 transition-opacity duration-500',
              posted ? 'opacity-100' : 'opacity-0')}
          >
            Auto-posted
          </span>
          <span className={cx('ml-auto h-1.5 w-10 rounded transition-colors duration-500', posted ? 'bg-cyan/60' : 'bg-white/10')} />
        </li>
        {[0.5, 0.42].map((w, i) => (
          <li key={i} className="flex h-8 items-center gap-2 rounded-lg bg-white/[0.03] px-2.5">
            <span className="h-1.5 rounded bg-white/25" style={{ width: `${w * 100}%` }} />
            <span className="ml-auto h-1.5 w-10 rounded bg-white/15" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function FlowPath({ d, active, id }) {
  return (
    <g>
      <path d={d} fill="none" stroke="#3B82F6" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 6" />
      <motion.path
        d={d}
        fill="none"
        stroke="url(#flow-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
      />
      <path id={id} d={d} fill="none" stroke="none" />
      {active && (
        <circle r="4" fill="#22D3EE">
          <animateMotion dur="0.9s" repeatCount="1" fill="freeze">
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      )}
    </g>
  );
}

export default function HeroVisual() {
  const reduce = useReducedMotion();
  const stage = useStage(reduce);

  return (
    <div aria-hidden="true" className="select-none">
      {/* Mobile: vertical flow */}
      <div className="relative sm:hidden">
        <DocCard stage={stage} reduce={reduce} />
        <div className="relative flex items-center gap-3 py-3 pl-6">
          <span className="absolute bottom-0 left-[51px] top-0 w-px bg-gradient-to-b from-brand/10 via-cyan/60 to-brand/10" />
          <CoreNode stage={stage} reduce={reduce} small />
          <StatusPill stage={stage} />
        </div>
        <LedgerCard stage={stage} showChart={false} />
      </div>

      {/* Tablet & desktop: diagonal composition (viewBox units match the container: 560 x 580) */}
      <div className="relative mx-auto hidden aspect-[56/58] w-full max-w-[560px] sm:block">
        <svg viewBox="0 0 560 580" className="absolute inset-0 h-full w-full">
          <defs>
            <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="flow-grad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <circle cx="300" cy="262" r="175" fill="url(#core-glow)" />
          <FlowPath id="flow-in" d="M140 188 C 150 245, 195 264, 250 262" active={stage >= 1} />
          <FlowPath id="flow-out" d="M350 262 C 410 260, 440 320, 440 362" active={stage >= 3} />
        </svg>

        <DocCard stage={stage} reduce={reduce} className="absolute left-0 top-0 w-[48%]" />
        <div className="absolute left-[53.6%] top-[45.2%] -translate-x-1/2 -translate-y-1/2">
          <CoreNode stage={stage} reduce={reduce} />
          <div className="absolute left-1/2 top-full mt-3 -translate-x-1/2"><StatusPill stage={stage} /></div>
        </div>
        <LedgerCard stage={stage} className="absolute bottom-0 right-0 w-[64%]" />
      </div>
    </div>
  );
}

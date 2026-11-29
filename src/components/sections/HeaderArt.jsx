import { motion, useReducedMotion } from 'framer-motion';
import { cx } from '../../utils/format';

/**
 * Decorative icon mosaic for the right side of inner page headers.
 * Each page passes its own icons and highlights, so headers feel specific
 * to the page without needing image assets. Hidden on small screens.
 */
export default function HeaderArt({ icons, highlight = [4] }) {
  const reduce = useReducedMotion();
  const cols = [icons.slice(0, 3), icons.slice(3, 6), icons.slice(6, 9)];

  return (
    <div className="relative hidden lg:block" aria-hidden="true">
      <div className="absolute inset-0 -m-10 rounded-full bg-brand/15 blur-3xl" />
      <div className="relative flex gap-4">
        {cols.map((col, c) => (
          <div key={c} className={cx('flex flex-col gap-4', c === 1 && 'mt-10')}>
            {col.map((Icon, r) => {
              const idx = c * 3 + r;
              const on = highlight.includes(idx);
              return (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={reduce ? {} : { opacity: 1, y: [0, on ? -6 : -3, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.1 + idx * 0.05 },
                    y: { duration: 5 + (idx % 3), repeat: Infinity, ease: 'easeInOut', delay: idx * 0.3 },
                  }}
                  className={cx(
                    'flex h-[76px] w-[76px] items-center justify-center rounded-2xl',
                    on
                      ? 'bg-gradient-to-br from-brand to-brand-700 text-white shadow-glow'
                      : 'bg-white/[0.04] text-slate-400 ring-1 ring-white/10',
                  )}
                >
                  {Icon && <Icon className="h-7 w-7" strokeWidth={1.6} />}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

import { cx } from '../../utils/format';
import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, description, align = 'center', dark = false, className }) {
  return (
    <Reveal className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className={cx('eyebrow', dark && 'eyebrow-dark')}>{eyebrow}</p>}
      <h2 className={cx('mt-3 text-3xl font-bold leading-[1.18] sm:text-4xl lg:text-[2.75rem]', dark && 'text-white')}>{title}</h2>
      {description && (
        <p className={cx('mt-4 text-lg leading-relaxed', dark ? 'text-slate-300' : 'text-ink-muted')}>{description}</p>
      )}
    </Reveal>
  );
}

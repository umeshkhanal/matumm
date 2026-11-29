import { Link } from 'react-router-dom';
import { cx } from '../../utils/format';

const VARIANTS = {
  primary: 'bg-brand text-white hover:bg-brand-600 shadow-[0_8px_20px_-8px_rgba(59,130,246,0.7)]',
  secondary: 'bg-white text-ink border border-slate-300 hover:border-slate-400 hover:bg-slate-50',
  ghostDark: 'border border-white/20 text-white hover:bg-white/10 hover:border-white/30',
  dark: 'bg-navy-900 text-white hover:bg-navy-800',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  link: 'text-brand-600 hover:text-brand-700 px-0 py-0',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-[15px]',
  lg: 'px-6 py-3.5 text-base',
};

export default function Button({ to, href, variant = 'primary', size = 'md', className, children, ...props }) {
  const classes = cx(
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    variant !== 'link' && SIZES[size],
    className,
  );
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>;
  if (href) return <a href={href} className={classes} {...props}>{children}</a>;
  return <button className={classes} {...props}>{children}</button>;
}

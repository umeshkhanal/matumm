import { Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { cx } from '../../utils/format';

export function Spinner({ className = 'h-5 w-5' }) {
  return <Loader2 className={cx('animate-spin', className)} aria-hidden="true" />;
}

export function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-brand" role="status" aria-label="Loading">
      <Spinner className="h-7 w-7" />
    </div>
  );
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function Alert({ type = 'error', children, className }) {
  const styles = {
    error: 'border-red-200 bg-red-50 text-red-800',
    success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    info: 'border-brand-100 bg-brand-50 text-brand-700',
  };
  return (
    <div role={type === 'error' ? 'alert' : 'status'} className={cx('rounded-xl border px-4 py-3 text-sm', styles[type], className)}>
      {children}
    </div>
  );
}

export function IconBadge({ icon: Icon, dark = false, className }) {
  return (
    <span
      className={cx(
        'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
        dark ? 'bg-white/5 text-cyan-300 ring-1 ring-white/10' : 'bg-brand-50 text-brand-600 ring-1 ring-brand-100',
        className,
      )}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

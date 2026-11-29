import { cx } from '../../utils/format';

/** Label + control + error message, wired for accessibility. */
export default function FormField({ id, label, error, optional, hint, as = 'input', className, children, ...props }) {
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  const shared = {
    id,
    name: id,
    'aria-invalid': Boolean(error),
    'aria-describedby': describedBy,
    className: cx('input', error && 'input-error'),
    ...props,
  };
  let control;
  if (as === 'textarea') control = <textarea rows={6} {...shared} />;
  else if (as === 'select') control = <select {...shared}>{children}</select>;
  else control = <input {...shared} />;

  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label} {optional && <span className="font-normal text-slate-400">(optional)</span>}
      </label>
      {control}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}

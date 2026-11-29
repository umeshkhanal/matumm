import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';
import HeaderArt from './HeaderArt';

/** Dark page intro used by every inner page. `art` = { icons, highlight } adds a page-specific visual. */
export default function PageHeader({ eyebrow, title, description, breadcrumbs = [], art, children }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-14 pt-28 sm:pb-20 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand/20 blur-[120px]" aria-hidden="true" />
      <div className="container relative grid items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div>
          {breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                {breadcrumbs.map((b) => (
                  <li key={b.label} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    {b.to ? <Link to={b.to} className="hover:text-white">{b.label}</Link> : <span className="text-slate-200" aria-current="page">{b.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <Reveal className="max-w-3xl">
            {eyebrow && <p className="eyebrow eyebrow-dark">{eyebrow}</p>}
            <h1 className="mt-3 text-[2.4rem] font-bold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>}
            {children}
          </Reveal>
        </div>
        {art && <HeaderArt {...art} />}
      </div>
    </section>
  );
}

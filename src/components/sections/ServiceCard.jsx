import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IconBadge } from '../common/Misc';
import Reveal from '../common/Reveal';

export default function ServiceCard({ service, delay = 0, showItems = true }) {
  return (
    <Reveal delay={delay} className="card card-hover group flex h-full flex-col p-7">
      <IconBadge icon={service.icon} />
      <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
      <p className="mt-2.5 leading-relaxed text-ink-muted">{service.summary}</p>
      {showItems && (
        <ul className="mt-5 grid gap-2 text-[14.5px] text-slate-700 sm:grid-cols-2">
          {service.capabilities.slice(0, 6).map((c) => (
            <li key={c.title} className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span>{c.title}</span>
            </li>
          ))}
        </ul>
      )}
      <Link
        to={`/services/${service.slug}`}
        className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-600 transition group-hover:gap-2.5"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Reveal>
  );
}

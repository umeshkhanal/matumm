import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import Button from '../components/common/Button';
import { IconBadge } from '../components/common/Misc';
import CTASection from '../components/sections/CTASection';
import { APPROACH, SOLUTIONS } from '../data/content';
import { findService, SERVICES } from '../data/services';
import { useSeo } from '../hooks/useSeo';
import NotFound from './NotFound';
import { DISPLAY, DrawLine, EASE, Glow, RevealLines, ServiceHero, Soft, VIEW } from './Services';

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Overview({ service }) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <div className="flex items-center gap-4">
            <DrawLine className="w-10 bg-[#35D68A] sm:w-16" delay={0.1} />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Overview</p>
          </div>
          <RevealLines
            lines={['What this service', 'does for you.']}
            delay={0.1}
            className={`${DISPLAY} mt-5 text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-[#071426] sm:text-4xl lg:text-5xl`}
          />
        </div>
        <div>
          <Soft x={32} y={0} delay={0.2} className="text-lg leading-relaxed text-slate-600 sm:text-xl">
            {service.intro}
          </Soft>
          <Soft x={32} y={0} delay={0.35} className="mt-8 border-l-2 border-[#35D68A] pl-5 text-base leading-relaxed text-[#071426]">
            {service.summary}
          </Soft>
        </div>
      </div>
    </section>
  );
}

function Capabilities({ service }) {
  const reduce = useReducedMotion();
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-4">
            <DrawLine className="w-10 bg-[#35D68A] sm:w-16" delay={0.1} />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Capabilities</p>
          </div>
          <RevealLines
            lines={['What we', 'deliver.']}
            delay={0.1}
            className={`${DISPLAY} mt-5 text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-[#071426] sm:text-4xl lg:text-5xl`}
          />
          <Soft delay={0.3} className="mt-5 max-w-sm text-slate-600">
            {service.capabilities.length} areas of capability within {service.shortTitle.toLowerCase()}.
          </Soft>
        </div>

        <ul>
          {service.capabilities.map((c, i) => (
            <motion.li
              key={c.title}
              initial="hidden"
              whileInView="show"
              viewport={VIEW}
              className="group relative"
            >
              <DrawLine className="w-full bg-slate-300" delay={0.05} />
              <div className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr_1.2fr] sm:gap-6">
                <motion.span
                  variants={{
                    hidden: { opacity: 0, x: reduce ? 0 : -14 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
                  }}
                  className={`${DISPLAY} text-sm font-bold text-slate-400 transition-colors duration-300 group-hover:text-brand`}
                >
                  {String(i + 1).padStart(2, '0')}
                </motion.span>
                <motion.h3
                  variants={{
                    hidden: { opacity: 0, x: reduce ? 0 : 18 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.1, ease: EASE } },
                  }}
                  className={`${DISPLAY} text-lg font-bold leading-snug tracking-tight text-[#071426]`}
                >
                  {c.title}
                </motion.h3>
                <motion.p
                  variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { duration: 0.8, delay: 0.25, ease: EASE } },
                  }}
                  className="text-[15px] leading-relaxed text-slate-600"
                >
                  {c.text}
                </motion.p>
              </div>
            </motion.li>
          ))}
          <li aria-hidden="true"><DrawLine className="w-full bg-slate-300" /></li>
        </ul>
      </div>
    </section>
  );
}

function BusinessImpact({ service }) {
  return (
    <section className="relative overflow-hidden bg-[#071426] py-20 sm:py-28">
      <Glow className="-left-24 top-0 h-[360px] w-[360px] bg-[#38BDF8]/10 blur-[120px] md:h-[480px] md:w-[560px]" duration={28} />
      <Glow className="-bottom-20 right-[10%] hidden h-[300px] w-[300px] bg-[#35D68A]/10 blur-[110px] md:block" duration={32} delay={4} />
      <div className="container relative">
        <div className="flex items-center gap-4">
          <DrawLine className="w-10 bg-[#35D68A] sm:w-16" delay={0.1} />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">Business impact</p>
        </div>
        <RevealLines
          lines={['What changes', 'for your business.']}
          delay={0.1}
          className={`${DISPLAY} mt-5 text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl`}
        />
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {service.outcomes.map((o, i) => (
            <div key={o}>
              <DrawLine className="w-full bg-[#35D68A]/60" delay={0.15 + i * 0.15} duration={1.3} />
              <p className={`${DISPLAY} mt-5 text-sm font-bold text-[#35D68A]`}>{String(i + 1).padStart(2, '0')}</p>
              <RevealLines
                as="h3"
                lines={[o]}
                delay={0.3 + i * 0.15}
                stagger={0.05}
                className={`${DISPLAY} mt-3 text-2xl font-bold leading-snug tracking-tight text-white sm:text-[1.7rem]`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RelatedSolutions({ items }) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container">
        <div className="flex items-center gap-4">
          <DrawLine className="w-10 bg-[#35D68A] sm:w-16" delay={0.1} />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Business problems we solve</p>
        </div>
        <RevealLines
          lines={['Where this service', 'makes a difference.']}
          delay={0.1}
          className={`${DISPLAY} mt-5 text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-[#071426] sm:text-4xl lg:text-5xl`}
        />
        <div className="mt-14 grid md:grid-cols-2 md:gap-x-16">
          {items.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: i % 2 ? 28 : -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEW}
              transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: EASE }}
              className="group relative pb-12"
            >
              <DrawLine className="mb-8 w-full bg-slate-300" delay={(i % 2) * 0.1} />
              <IconBadge icon={s.icon} />
              <h3 className={`${DISPLAY} mt-5 text-xl font-bold tracking-tight text-[#071426]`}>{s.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{s.solution}</p>
              <Link to="/solutions" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                See the full solution
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeliveryApproach() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="container">
        <div className="flex items-center gap-4">
          <DrawLine className="w-10 bg-[#35D68A] sm:w-16" delay={0.1} />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">How we work</p>
        </div>
        <RevealLines
          lines={['Our delivery', 'approach.']}
          delay={0.1}
          className={`${DISPLAY} mt-5 text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-[#071426] sm:text-4xl lg:text-5xl`}
        />
        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {APPROACH.map((a, i) => (
            <li key={a.title} className="relative">
              <div className="relative">
                <DrawLine className="w-full bg-slate-300" delay={i * 0.18} duration={1.2} />
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={VIEW}
                  transition={{ duration: 0.5, delay: i * 0.18, ease: EASE }}
                  className="absolute -top-[5px] left-0 block h-[11px] w-[11px] rounded-full bg-[#35D68A]"
                />
              </div>
              <Soft as="div" y={16} delay={0.15 + i * 0.18} className="pt-6">
                <span className={`${DISPLAY} text-sm font-bold text-brand`}>{a.step}</span>
                <h3 className={`${DISPLAY} mt-2 text-lg font-bold tracking-tight text-[#071426]`}>{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{a.text}</p>
              </Soft>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function OtherServices({ others }) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container">
        <RevealLines
          lines={['Explore other services.']}
          className={`${DISPLAY} text-2xl font-bold tracking-tight text-[#071426] sm:text-3xl`}
        />
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {others.map((o, i) => (
            <div key={o.slug}>
              <DrawLine className="w-full bg-slate-300" delay={i * 0.12} />
              <Soft as="div" y={12} delay={0.1 + i * 0.12}>
                <Link to={`/services/${o.slug}`} className="group mt-6 block">
                  <IconBadge icon={o.icon} />
                  <p className={`${DISPLAY} mt-4 flex items-center justify-between gap-3 text-xl font-bold tracking-tight text-[#071426]`}>
                    {o.shortTitle}
                    <ArrowRight className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{o.summary}</p>
                </Link>
              </Soft>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page — one layout for every /services/:slug                        */
/* ------------------------------------------------------------------ */

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = findService(slug);
  useSeo({
    title: service?.title || 'Service not found',
    description: service?.summary,
    path: `/services/${slug}`,
    noindex: !service,
  });
  if (!service) return <NotFound />;

  const related = SOLUTIONS.filter((s) => s.service === service.slug);
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <ServiceHero
        eyebrow={`Our Services / ${service.heroLabel}`}
        lines={service.heroLines}
        description={service.heroDescription}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.shortTitle }]}
        icons={service.visual.icons}
        CenterIcon={service.icon}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button to={`/contact?service=${service.slug}`} size="lg">
            Discuss Your Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
          >
            Explore Services
          </Link>
        </div>
      </ServiceHero>

      <Overview service={service} />
      <Capabilities service={service} />
      <BusinessImpact service={service} />
      {related.length > 0 && <RelatedSolutions items={related} />}
      <DeliveryApproach />
      <OtherServices others={others} />

      <CTASection
        title={`Ready to explore ${service.shortTitle.toLowerCase()}?`}
        description="Share your goals and we'll suggest a practical first step."
        cta="Discuss your project"
        to={`/contact?service=${service.slug}`}
      />
    </>
  );
}
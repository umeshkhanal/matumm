import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import Reveal from '../common/Reveal';

export default function CTASection({
  title = "Let's Build Something Intelligent Together.",
  description = "Have an idea, a business challenge or a software requirement? Let's discuss how Matumm Tech can help.",
  cta = 'Start a Conversation',
  to = '/contact',
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-14 sm:py-16">
      <div className="container">
        <Reveal className="relative px-6 text-center">
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg text-slate-300">{description}</p>
            <Button to={to} size="lg" className="mt-8">
              {cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-[680px] -translate-x-1/2 translate-y-1/2 rounded-full bg-brand/40 blur-[110px]"
        aria-hidden="true"
      />
    </section>
  );
}
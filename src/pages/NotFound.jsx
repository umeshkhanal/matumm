import { ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';
import { useSeo } from '../hooks/useSeo';

export default function NotFound() {
  useSeo({ title: 'Page not found', noindex: true });
  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-navy-900 pt-[72px]">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="container relative text-center">
        <p className="font-display text-7xl font-extrabold text-brand sm:text-8xl">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white">This page doesn&apos;t exist</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-300">The page you are looking for may have moved or is no longer available.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home</Button>
          <Button to="/contact" variant="ghostDark">Contact us</Button>
        </div>
      </div>
    </section>
  );
}

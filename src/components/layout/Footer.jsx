import { ArrowUpRight, Clock, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE } from '../../config/site';
import { visibleProducts } from '../../config/products';
import { SERVICES } from '../../data/services';
import Logo from '../common/Logo';
import { MAIN_NAV } from './navigation';

function FooterHeading({ children }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
      {children}
    </h2>
  );
}

export default function Footer() {
  const products = visibleProducts();
  const year = new Date().getFullYear();

  const socials = [
    { label: 'Facebook', href: 'https://facebook.com/matummtech' },
  ];

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      text: 'info@matumm.com',
      href: 'mailto:info@matumm.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      text: '+971 55 353 1996',
      href: 'tel:+971553531996',
    },
    {
      icon: Clock,
      label: 'Hours',
      text: 'Monday – Friday, 9:00 AM – 5:00 PM',
    },
  ];

  return (
    <footer className="bg-[#faf6ef] text-slate-700">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Logo variant="dark" />

          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-slate-600">
            {SITE.shortDescription}
          </p>

          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-slate-400 hover:bg-slate-100 hover:text-slate-900"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Company */}
        <nav className="lg:col-span-2" aria-label="Company">
          <FooterHeading>Company</FooterHeading>

          <ul className="mt-5 space-y-3 text-[15px]">
            {MAIN_NAV.filter((n) => n.to !== '/').map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-slate-600 transition hover:text-slate-900">
                  {n.label}
                </Link>
              </li>
            ))}

            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/products/${p.slug}`}
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <nav className="lg:col-span-3" aria-label="Services">
          <FooterHeading>Services</FooterHeading>

          <ul className="mt-5 space-y-3 text-[15px]">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="text-slate-600 transition hover:text-slate-900"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="lg:col-span-3">
          <FooterHeading>Get in touch</FooterHeading>

          <ul className="mt-5 space-y-4">
            {contactItems.map(({ icon: Icon, label, text, href }) => (
              <li key={label} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-500">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>

                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                    {label}
                  </span>

                  {href ? (
                    <a
                      href={href}
                      className="block break-words text-[15px] text-slate-700 transition hover:text-slate-900"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="block text-[15px] text-slate-700">
                      {text}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Contact us
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-300">
        <div className="container flex flex-col gap-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Matumm Tech. All rights reserved.</p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacy-policy" className="transition hover:text-slate-900">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="transition hover:text-slate-900">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
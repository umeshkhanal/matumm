import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { visibleProducts } from "../../config/products";
import { SERVICES } from "../../data/services";
import { cx } from "../../utils/format";
import Button from "../common/Button";
import Logo from "../common/Logo";
import { MAIN_NAV } from "./navigation";

/* Nav tokens for the TRANSPARENT state (over blue hero) */
const NAV_ON_HERO = "text-white/80 hover:text-white";
const NAV_ACTIVE_ON_HERO = "text-white font-semibold";

/* Nav tokens for the SCROLLED state (white header, dark text) */
const NAV_ON_WHITE = "text-slate-600 hover:text-red-600";
const NAV_ACTIVE_ON_WHITE = "text-red-600 font-semibold";

function Dropdown({ label, to, items, footer, onWhite }) {
  const [open, setOpen] = useState(false);
  const timer = useRef();
  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <li
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <NavLink
        to={to}
        end
        className={({ isActive }) =>
          cx(
            "relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
            isActive
              ? onWhite
                ? NAV_ACTIVE_ON_WHITE
                : NAV_ACTIVE_ON_HERO
              : onWhite
                ? NAV_ON_WHITE
                : NAV_ON_HERO,
          )
        }
        aria-haspopup="true"
        aria-expanded={open}
      >
        {label}
        <ChevronDown
          className={cx(
            "h-3.5 w-3.5 transition-transform duration-300",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </NavLink>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 top-full z-50 w-[360px] -translate-x-1/2 pt-3"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/15">
              {items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cx(
                      "flex gap-3 rounded-xl p-3 transition",
                      isActive ? "bg-red-50" : "hover:bg-slate-50",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.icon && (
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                          <item.icon
                            className="h-[18px] w-[18px]"
                            aria-hidden="true"
                          />
                        </span>
                      )}
                      <span>
                        <span
                          className={cx(
                            "block text-sm font-semibold",
                            isActive ? "text-red-600" : "text-slate-900",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">
                          {item.description}
                        </span>
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
              {footer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const products = visibleProducts();

  /* Single shared condition: header is in its white state when scrolled OR
     when the mobile menu is open at the top of the page. */
  const headerScrolled = scrolled || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const serviceItems = SERVICES.map((s) => ({
    to: `/services/${s.slug}`,
    label: s.title,
    description: s.summary.split(",")[0],
    icon: s.icon,
  }));

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        headerScrolled
          ? "bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900"
      >
        Skip to content
      </a>

      <nav
        className="container flex h-16 items-center justify-between"
        aria-label="Main"
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {MAIN_NAV.map((item) =>
            item.hasMenu ? (
              <Dropdown
                key={item.to}
                label={item.label}
                to={item.to}
                items={serviceItems}
                onWhite={headerScrolled}
                footer={
                  <Link
                    to="/services"
                    className="mt-1 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-slate-100 hover:text-[#003893]"
                  >
                    View all services{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                }
              />
            ) : (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cx(
                      "relative rounded-lg px-3 py-2 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                      isActive
                        ? headerScrolled
                          ? NAV_ACTIVE_ON_WHITE
                          : NAV_ACTIVE_ON_HERO
                        : headerScrolled
                          ? NAV_ON_WHITE
                          : NAV_ON_HERO,
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ),
          )}
          {products.length > 0 && (
            <Dropdown
              label="Products"
              to={`/products/${products[0].slug}`}
              items={products.map((p) => ({
                to: `/products/${p.slug}`,
                label: p.name,
                description: p.summary,
              }))}
              onWhite={headerScrolled}
            />
          )}
        </ul>

        <div className="hidden lg:block">
          <Button
            to="/contact"
            size="sm"
            className="gap-2 rounded-full bg-red-600 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-red-600/25 transition-all duration-300 hover:bg-[#003893] hover:shadow-[#003893]/30"
          >
            Let&apos;s Talk{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          className={cx(
            "inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-300 lg:hidden",
            headerScrolled
              ? "text-slate-900 hover:bg-slate-100"
              : "text-white hover:bg-white/10",
          )}
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" stroke="currentColor" />
          ) : (
            <Menu className="h-5 w-5" stroke="currentColor" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="container max-h-[calc(100vh-64px)] overflow-y-auto py-4">
              <ul className="space-y-1">
                {MAIN_NAV.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === "/" || item.hasMenu}
                      className={({ isActive }) =>
                        cx(
                          "block rounded-lg px-3 py-3 text-sm uppercase tracking-[0.18em] transition-colors",
                          isActive
                            ? "bg-red-50 font-semibold text-red-600"
                            : "text-slate-700 hover:bg-slate-50 hover:text-red-600",
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                    {item.hasMenu && (
                      <ul className="mb-2 ml-3 border-l border-slate-200 pl-3">
                        {SERVICES.map((s) => (
                          <li key={s.slug}>
                            <NavLink
                              to={`/services/${s.slug}`}
                              end
                              className={({ isActive }) =>
                                cx(
                                  "block py-2 text-sm transition-colors",
                                  isActive
                                    ? "font-semibold text-red-600"
                                    : "text-slate-500 hover:text-red-600",
                                )
                              }
                            >
                              {s.title}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={`/products/${p.slug}`}
                      className="block rounded-lg px-3 py-3 text-sm uppercase tracking-[0.18em] text-slate-700 hover:bg-slate-50 hover:text-red-600"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Button
                to="/contact"
                className="mt-4 w-full gap-2 rounded-full bg-red-600 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#003893]"
              >
                Let&apos;s Talk{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
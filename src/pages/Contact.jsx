import { ArrowUpRight, Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ContactForm from "../components/forms/ContactForm";
import { useSeo } from "../hooks/useSeo";
import {
  DISPLAY,
  DrawLine,
  EASE,
  RevealLines,
  ServiceHero,
  Soft,
  VIEW,
} from "./Services";

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: "Email",
    value: "info@matumm.com",
    href: "mailto:info@matumm.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+971 55 353 1996",
    href: "tel:+971553531996",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Monday – Friday, 9 AM – 5 PM",
  },
];

export default function Contact() {
  const reduce = useReducedMotion();

  useSeo({
    title: "Let's Build Something Intelligent Together",
    description:
      "Have a project in mind? Connect with Matumm Tech to discuss AI solutions, custom software, ERP systems, business automation and digital transformation.",
    path: "/contact",
  });

  return (
    <>
      {/* Hero */}
      <ServiceHero
        eyebrow="Contact"
        lines={["Let's Build Something", "Meaningful."]}
        description="Have a project in mind, a business challenge to solve, or an idea worth exploring? We'd like to hear about it."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      >
        <div className="flex flex-wrap gap-3">
          {CONTACT_ITEMS.filter((item) => item.href).map(
            ({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm text-slate-200 transition-all duration-300 hover:border-[#35D68A]/50 hover:bg-white/[0.07]"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#35D68A]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="truncate">{value}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-[#35D68A]" />
              </a>
            ),
          )}
        </div>
      </ServiceHero>

      {/* Main content */}
      <section className="relative overflow-hidden bg-surface py-16 sm:py-24">
        <div className="container">
          <div className="grid items-start gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            {/* Contact form */}
            <div className="min-w-0">
              <div className="flex items-center gap-4">
                <DrawLine className="w-10 bg-[#35D68A] sm:w-14" delay={0.1} />

                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Start a conversation
                </p>
              </div>

              <RevealLines
                lines={["Tell us about", "your project."]}
                delay={0.1}
                className={`${DISPLAY} mt-6 text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-[#071426] sm:text-4xl lg:text-5xl`}
              />

              <Soft
                delay={0.25}
                className="mt-5 max-w-lg text-[15px] leading-7 text-slate-600"
              >
                Tell us what you're working on, what you need, or what you would
                like to improve. We'll take it from there.
              </Soft>

              <DrawLine className="mt-9 w-full bg-slate-300" delay={0.3} />

              <motion.div
                initial={{
                  opacity: 0,
                  y: reduce ? 0 : 14,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={VIEW}
                transition={{
                  duration: 0.7,
                  delay: reduce ? 0 : 0.15,
                  ease: EASE,
                }}
                className="mt-9 [&_input]:transition-colors [&_select]:transition-colors [&_textarea]:transition-colors [&_input:focus]:border-[#35D68A] [&_select:focus]:border-[#35D68A] [&_textarea:focus]:border-[#35D68A]"
              >
                <ContactForm />
              </motion.div>
            </div>

            {/* Contact information */}
            <aside className="relative min-w-0 lg:pt-2">
              <div className="flex items-center gap-4">
                <DrawLine className="w-10 bg-[#35D68A]" delay={0.15} />

                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Contact information
                </p>
              </div>

              <RevealLines
                lines={["Let's connect."]}
                delay={0.2}
                className={`${DISPLAY} mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#071426] sm:text-4xl`}
              />

              <Soft
                delay={0.3}
                className="mt-4 max-w-sm text-sm leading-7 text-slate-600"
              >
                Prefer to speak directly? Reach out through any of the channels
                below.
              </Soft>

              {/* Contact details */}
              <div className="mt-9 divide-y divide-slate-200 border-y border-slate-200">
                {CONTACT_ITEMS.map(
                  ({ icon: Icon, label, value, href }, index) => (
                    <motion.div
                      key={label}
                      initial={{
                        opacity: 0,
                        x: reduce ? 0 : 16,
                      }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                      }}
                      viewport={VIEW}
                      transition={{
                        duration: 0.65,
                        delay: reduce ? 0 : index * 0.1,
                        ease: EASE,
                      }}
                      className="group flex items-center gap-4 py-6"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-emerald-700 transition-all duration-300 group-hover:border-[#35D68A]/50 group-hover:bg-emerald-50">
                        <Icon
                          className="h-[19px] w-[19px]"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>

                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          {label}
                        </p>

                        {href ? (
                          <a
                            href={href}
                            className="mt-1.5 block break-words text-sm font-semibold text-[#071426] transition-colors duration-300 hover:text-emerald-700"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="mt-1.5 text-sm font-semibold text-[#071426]">
                            {value}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ),
                )}
              </div>

              {/* WhatsApp */}
              <motion.a
                href="https://wa.me/971553531996"
                target="_blank"
                rel="noopener noreferrer"
                initial={{
                  opacity: 0,
                  y: reduce ? 0 : 12,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={VIEW}
                transition={{
                  duration: 0.65,
                  delay: reduce ? 0 : 0.35,
                  ease: EASE,
                }}
                className="group mt-8 flex items-center justify-between gap-4 rounded-xl bg-[#071426] p-5 text-white transition-colors duration-300 hover:bg-[#10243b]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-6 w-6 shrink-0 text-[#35D68A]" />

                  <div>
                    <p className="text-sm font-semibold">
                      Chat with us on WhatsApp
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      +971 55 353 1996
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#35D68A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </motion.a>

              {/* Facebook */}
              <motion.a
                href="https://facebook.com/matummtech"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={VIEW}
                transition={{
                  duration: 0.6,
                  delay: reduce ? 0 : 0.45,
                }}
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-emerald-700"
              >
                Follow Matumm Tech on Facebook
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

import { ChevronDown, Send, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  validateContact,
} from "../../utils/validation";
import Button from "../common/Button";
import FormField from "./FormField";

const WHATSAPP_NUMBER = "971553531996";

const SERVICE_FROM_SLUG = {
  "artificial-intelligence": "AI Solutions",
  "business-software": "Business and Financial Software",
  "web-development": "Web Development",
  "digital-transformation": "Digital Transformation",
};

const EMPTY = {
  full_name: "",
  email: "",
  company_name: "",
  phone: "",
  service: "",
  budget: "",
  subject: "",
  message: "",
  consent: false,
  website: "",
};

export default function ContactForm() {
  const [params] = useSearchParams();

  const initial = useMemo(
    () => ({
      ...EMPTY,
      service: SERVICE_FROM_SLUG[params.get("service")] || "",
    }),
    [params],
  );

  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [showMore, setShowMore] = useState(false);

  const update = (e) => {
    const { name, value, type, checked } = e.target;

    setValues((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: undefined,
      }));
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const found = validateContact(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      if (
        ["company_name", "phone", "budget", "subject"].some((key) => found[key])
      ) {
        setShowMore(true);
      }

      setTimeout(() => {
        document.getElementById(Object.keys(found)[0])?.focus();
      }, 0);

      return;
    }

    const subject = values.subject.trim() || `${values.service} enquiry`;

    const message = `
Hello Matumm Tech,

I would like to enquire about your services.

PERSONAL DETAILS
Name: ${values.full_name}
Email: ${values.email}
Company: ${values.company_name || "Not provided"}
Phone: ${values.phone || "Not provided"}

PROJECT DETAILS
Service: ${values.service}
Budget: ${values.budget || "Not specified"}
Subject: ${subject}

MESSAGE
${values.message}

Sent through the Matumm Tech website.
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_45px_rgba(15,23,42,0.035)] sm:p-8"
    >
      {/* Form introduction */}
      <div className="mb-7 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-[#071426]">
            Project enquiry
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Fields marked with * are required.
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
          Get started
        </span>
      </div>

      {/* Main fields */}
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <FormField
          id="full_name"
          label="Full name"
          autoComplete="name"
          value={values.full_name}
          onChange={update}
          error={errors.full_name}
          required
        />

        <FormField
          id="email"
          type="email"
          label="Email address"
          autoComplete="email"
          value={values.email}
          onChange={update}
          error={errors.email}
          required
        />

        <FormField
          id="service"
          as="select"
          label="What can we help with?"
          className="sm:col-span-2"
          value={values.service}
          onChange={update}
          error={errors.service}
          required
        >
          <option value="">Select a service</option>
          {SERVICE_OPTIONS.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </FormField>

        <FormField
          id="message"
          as="textarea"
          rows={5}
          label="Tell us about your project"
          className="sm:col-span-2"
          value={values.message}
          onChange={update}
          error={errors.message}
          required
          maxLength={5000}
          hint="Your goals, current challenges and any timelines."
        />
      </div>

      {/* Optional details */}
      <div className="mt-7 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={() => setShowMore((current) => !current)}
          aria-expanded={showMore}
          aria-controls="more-details"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[#071426] transition-colors hover:text-emerald-700"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors group-hover:border-emerald-300 group-hover:text-emerald-600">
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                showMore ? "rotate-180" : ""
              }`}
            />
          </span>

          {showMore ? "Hide additional details" : "Add additional details"}

          <span className="text-xs font-normal text-slate-400">(Optional)</span>
        </button>

        <div
          id="more-details"
          aria-hidden={!showMore}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
            showMore
              ? "mt-5 grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="grid gap-x-5 gap-y-5 rounded-xl border border-slate-100 bg-slate-50/80 p-4 sm:grid-cols-2 sm:p-5">
              <FormField
                id="company_name"
                label="Company name"
                optional
                autoComplete="organization"
                value={values.company_name}
                onChange={update}
                error={errors.company_name}
              />

              <FormField
                id="phone"
                type="tel"
                label="Phone number"
                optional
                autoComplete="tel"
                value={values.phone}
                onChange={update}
                error={errors.phone}
              />

              <FormField
                id="budget"
                as="select"
                label="Project budget"
                optional
                value={values.budget}
                onChange={update}
                error={errors.budget}
              >
                <option value="">Prefer not to say</option>
                {BUDGET_OPTIONS.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </FormField>

              <FormField
                id="subject"
                label="Subject"
                optional
                value={values.subject}
                onChange={update}
                error={errors.subject}
                maxLength={200}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Privacy consent */}
      <div className="mt-7 border-t border-slate-100 pt-6">
        <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-6 text-slate-600">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={update}
            className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-emerald-600 accent-emerald-600 focus:ring-emerald-500"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />

          <span>
            I agree that Matumm Tech may use these details to respond to my
            enquiry, as described in the{" "}
            <Link
              to="/privacy-policy"
              className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-800"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        {errors.consent && (
          <p
            id="consent-error"
            className="mt-2 text-xs font-medium text-red-600"
          >
            {errors.consent}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="mt-7 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-slate-500">
          Your enquiry will open directly in WhatsApp.
        </p>

        <Button
          type="submit"
          size="lg"
          className="w-full justify-center sm:w-auto"
        >
          Send via WhatsApp
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}

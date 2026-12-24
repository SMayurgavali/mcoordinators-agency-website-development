import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CONTACT, SERVICES, emailHrefWith, whatsappHref } from "../data/site";
import { cn } from "@/utils/cn";

const ORG_TYPES = ["School", "Doctor", "Hospital", "Medical", "Other"] as const;

type FormState = {
  name: string;
  org: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  consent: boolean;
};

const EMPTY: FormState = {
  name: "",
  org: "",
  phone: "",
  email: "",
  service: "",
  message: "",
  consent: false,
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!form.org) errors.org = "Please select an organisation type.";
  const digits = form.phone.replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 13)
    errors.phone = "Please enter a valid 10-digit phone number.";
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (form.message.trim().length < 10)
    errors.message = "Please add a short message (at least 10 characters).";
  if (!form.consent) errors.consent = "Please confirm that we may contact you about this inquiry.";
  return errors;
}

export function ContactForm({ className }: { className?: string }) {
  const [params] = useSearchParams();

  const initial = useMemo<FormState>(
    () => ({
      name: "",
      org: params.get("org") ?? "",
      phone: "",
      email: "",
      service: params.get("service") ?? "",
      message: params.get("msg") ?? "",
      consent: false,
    }),
    [params],
  );

  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    setForm(initial);
  }, [initial]);

  const update = (key: keyof FormState, value: string | boolean) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const buildMessage = () => {
    const serviceName =
      SERVICES.find((s) => s.id === form.service)?.name ??
      (form.service ? form.service : "General enquiry");
    return [
      "*New Website Inquiry — Mcoordinators*",
      `Name: ${form.name.trim()}`,
      `Organisation Type: ${form.org}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Interested In: ${serviceName}`,
      "",
      "Message:",
      form.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStatus("submitting");

    try {
      window.open(whatsappHref(buildMessage()), "_blank", "noopener,noreferrer");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    const text = buildMessage();
    return (
      <div
        className={cn(
          "flex flex-col items-center rounded-3xl border border-teal-100 bg-teal-50/60 p-8 text-center animate-pop sm:p-12",
          className,
        )}
      >
        <span className="grid h-20 w-20 place-items-center rounded-full bg-teal-600 text-white shadow-xl shadow-teal-600/30">
          <CheckCircle2 className="h-10 w-10" />
        </span>
        <h3 className="mt-6 text-2xl font-bold text-navy-900">WhatsApp message ready</h3>
        <p className="mt-3 max-w-md text-navy-600">
          WhatsApp opened with your details pre-filled. Press <strong>Send</strong> in WhatsApp and
          our team will get back to you within 24 working hours. If it did not open, use the direct
          link below:
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={CONTACT.phoneHref} className="btn-teal">
            <Phone className="h-4 w-4" /> Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={emailHrefWith("New Inquiry — Mcoordinators", text)}
            className="btn-outline"
          >
            <Mail className="h-4 w-4" /> Send via Email
          </a>
          <a
            href={whatsappHref(text)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Send className="h-4 w-4" /> Send via WhatsApp
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setErrors({});
            setStatus("idle");
          }}
          className="mt-6 text-sm font-bold text-orange-600 underline-offset-4 transition hover:text-orange-700 hover:underline"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("rounded-3xl border border-navy-100 bg-white p-6 shadow-[0_30px_70px_-34px_rgba(13,44,77,0.35)] sm:p-8", className)}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="label">
            Full Name <span className="text-orange-600">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Rohit Sharma"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
            className={cn("input", errors.name && "border-red-400 focus:border-red-500 focus:ring-red-500/10")}
          />
          {errors.name && <p id="cf-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="cf-org" className="label">
            Organisation Type <span className="text-orange-600">*</span>
          </label>
          <div className="relative">
            <select
              id="cf-org"
              value={form.org}
              onChange={(e) => update("org", e.target.value)}
              aria-invalid={Boolean(errors.org)}
              aria-describedby={errors.org ? "cf-org-error" : undefined}
              className={cn(
                "input appearance-none pr-10",
                !form.org && "text-navy-400/80",
                errors.org && "border-red-400 focus:border-red-500 focus:ring-red-500/10",
              )}
            >
              <option value="" disabled>
                Select organisation type
              </option>
              {ORG_TYPES.map((type) => (
                <option key={type} value={type} className="text-navy-900">
                  {type}
                  {type === "Medical" ? " (Store / Pharmacy)" : ""}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-400" />
          </div>
          {errors.org && <p id="cf-org-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.org}</p>}
        </div>

        <div>
          <label htmlFor="cf-phone" className="label">
            Phone Number <span className="text-orange-600">*</span>
          </label>
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 XXXXX XXXXX"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "cf-phone-error" : undefined}
            className={cn("input", errors.phone && "border-red-400 focus:border-red-500 focus:ring-red-500/10")}
          />
          {errors.phone && <p id="cf-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="cf-email" className="label">
            Email <span className="font-normal text-navy-400">(optional)</span>
          </label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            placeholder="you@organisation.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
            className={cn("input", errors.email && "border-red-400 focus:border-red-500 focus:ring-red-500/10")}
          />
          {errors.email && <p id="cf-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cf-service" className="label">
            Service Interested In <span className="font-normal text-navy-400">(optional)</span>
          </label>
          <div className="relative">
            <select
              id="cf-service"
              value={form.service}
              onChange={(e) => update("service", e.target.value)}
              className="input appearance-none pr-10"
            >
              <option value="">Not sure yet — let's discuss</option>
              {SERVICES.map((service) => (
                <option key={service.id} value={service.id} className="text-navy-900">
                  {service.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-navy-400" />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="label">
            Message <span className="text-orange-600">*</span>
          </label>
          <textarea
            id="cf-message"
            rows={5}
            placeholder="Tell us about your organisation and what you'd like to achieve…"
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "cf-message-error" : undefined}
            className={cn("input resize-y", errors.message && "border-red-400 focus:border-red-500 focus:ring-red-500/10")}
          />
          {errors.message && <p id="cf-message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>}
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-navy-600">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => update("consent", e.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "cf-consent-error" : undefined}
          className="mt-1 h-4 w-4 rounded border-navy-300 text-teal-600 focus:ring-teal-600"
        />
        <span>I consent to Mcoordinators contacting me about this inquiry.</span>
      </label>
      {errors.consent && (
        <p id="cf-consent-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {errors.consent}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary mt-7 w-full py-4 text-base"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Preparing your inquiry…
          </>
        ) : (
          <>
            <Send className="h-5 w-5" /> Send via WhatsApp
          </>
        )}
      </button>
      {status === "error" && (
        <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          We could not send your inquiry. Please call us, email us, or use the WhatsApp link below.
          <div className="mt-3 flex flex-wrap gap-3">
            <a href={CONTACT.phoneHref} className="font-bold underline">
              Call {CONTACT.phoneDisplay}
            </a>
            <a href={CONTACT.emailHref} className="font-bold underline">
              Email us
            </a>
            <a
              href={whatsappHref(buildMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
      <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs font-medium text-navy-400">
        <ShieldCheck className="h-4 w-4 text-teal-600" />
        Submitting opens WhatsApp with your details pre-filled.
      </p>
    </form>
  );
}

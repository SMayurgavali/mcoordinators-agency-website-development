import type { ComponentType } from "react";
import { ArrowUpRight, Clock, Mail, Phone } from "lucide-react";
import { CONTACT, whatsappHref } from "../data/site";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";

type InfoItem = {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  iconClass: string;
};

const ITEMS: InfoItem[] = [
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: CONTACT.phoneDisplay,
    href: CONTACT.phoneHref,
    iconClass: "bg-orange-50 text-orange-600 ring-orange-500/15",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: CONTACT.email,
    href: CONTACT.emailHref,
    iconClass: "bg-teal-50 text-teal-700 ring-teal-600/15",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: CONTACT.hours,
    iconClass: "bg-navy-50 text-navy-700 ring-navy-600/15",
  },
];

export function ContactInfoCards() {
  return (
    <ul className="space-y-4">
      {ITEMS.map((item, index) => {
        const Icon = item.icon;
        const inner = (
          <>
            <span
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ring-1 ${item.iconClass}`}
            >
              <Icon className="h-5.5 w-5.5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-navy-400">
                {item.label}
              </span>
              <span className="mt-0.5 block truncate text-[15.5px] font-bold text-navy-900">
                {item.value}
              </span>
            </span>
            {item.href && (
              <ArrowUpRight className="h-5 w-5 shrink-0 text-navy-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500" />
            )}
          </>
        );

        return (
          <Reveal as="li" key={item.label} delay={index * 90}>
            {item.href ? (
              <a
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-[0_10px_30px_-20px_rgba(13,44,77,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-[0_20px_44px_-22px_rgba(30,132,127,0.45)]"
              >
                {inner}
              </a>
            ) : (
              <div className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-[0_10px_30px_-20px_rgba(13,44,77,0.35)]">
                {inner}
              </div>
            )}
          </Reveal>
        );
      })}
    </ul>
  );
}

export function WhatsAppPanel() {
  return (
    <Reveal delay={220}>
      <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#25D366] via-[#1da851] to-[#128C7E] p-7 text-white shadow-[0_30px_60px_-24px_rgba(18,140,126,0.7)]">
        <div
          aria-hidden
          className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl"
        />
        <div className="relative flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
            <WhatsAppIcon className="h-8 w-8" />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold">Prefer a quick chat?</h3>
            <p className="mt-0.5 text-sm font-medium text-white/85">
              Message {CONTACT.phoneDisplay} on WhatsApp — the fastest way to reach our team.
            </p>
          </div>
        </div>
        <a
          href={whatsappHref("Hello Mcoordinators! I'd like to discuss my requirement.")}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-[#128C7E] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgba(0,0,0,0.45)]"
        >
          Start WhatsApp Chat
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </Reveal>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { CONTACT, INDUSTRIES, NAV_ITEMS, SERVICES, whatsappHref } from "../data/site";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000,transparent)]"
      />
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-teal-700/20 blur-3xl"
      />

      <div className="container-x relative">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <p className="max-w-sm text-[15px] leading-relaxed text-navy-100/75">
              A digital solutions &amp; brand management agency coordinating tailored websites,
              high-converting pages and social media care — exclusively for healthcare and education
              leaders.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappHref("Hello Mcoordinators!")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/40 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1fb457]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={CONTACT.emailHref}
                aria-label="Email Mcoordinators"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-600"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href={CONTACT.phoneHref}
                aria-label="Call Mcoordinators"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav className="lg:col-span-2" aria-label="Footer quick links">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-[15px] text-navy-100/75 transition-colors hover:text-orange-300"
                  >
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-orange-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav className="lg:col-span-3" aria-label="Footer services">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Our Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="group inline-flex items-start gap-2 text-[15px] leading-snug text-navy-100/75 transition-colors hover:text-orange-300"
                  >
                    <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 -translate-x-1 text-teal-300 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-white">Who We Serve</h3>
            <ul className="mt-4 space-y-2.5">
              {INDUSTRIES.map((industry) => (
                <li key={industry.id}>
                  <Link
                    to={`/industries#${industry.id}`}
                    className="text-[14.5px] text-navy-100/70 transition-colors hover:text-teal-300"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white">Get In Touch</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li>
                <a href={CONTACT.phoneHref} className="group flex items-start gap-3 text-navy-100/80 transition-colors hover:text-orange-300">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-500/15 text-orange-400 ring-1 ring-orange-400/20">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-navy-100/50">
                      Phone / WhatsApp
                    </span>
                    <span className="font-bold">{CONTACT.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="group flex items-start gap-3 text-navy-100/80 transition-colors hover:text-orange-300">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/20">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="break-all">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-navy-100/50">
                      Email
                    </span>
                    <span className="font-bold">{CONTACT.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-navy-100/80">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-navy-100 ring-1 ring-white/15">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-navy-100/50">
                    Service Area
                  </span>
                  <span className="font-semibold">{CONTACT.serviceArea}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-navy-100/65">
            © {year} <span className="font-bold text-white">Mcoordinators</span>. All Rights Reserved.
          </p>
          <p className="text-sm font-medium text-navy-100/55">
            Digital Solutions <span className="mx-1.5 text-orange-400">•</span> Brand Management
            <span className="mx-1.5 text-orange-400">•</span> Made with care in India
          </p>
        </div>
      </div>
    </footer>
  );
}

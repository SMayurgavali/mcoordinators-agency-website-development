import { Link } from "react-router-dom";
import { CalendarCheck, Phone } from "lucide-react";
import { CONTACT, whatsappHref } from "../data/site";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";

export function CtaBand({
  title = "Ready to coordinate your digital growth?",
  subtitle = "Book a free consultation and let's map your website, landing page and social media plan — built specifically for your healthcare or education organisation.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="section-pad !py-16 md:!py-24">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-navy-900 via-navy-800 to-teal-900 px-6 py-14 text-center shadow-[0_44px_90_-32px_rgba(13,44,77,0.65)] sm:px-12 md:py-18">
          <div aria-hidden className="absolute inset-0 bg-grid-dark opacity-70" />
          <div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-teal-500/25 blur-3xl" />
          <div aria-hidden className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-orange-500/25 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="eyebrow-light">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              Let&apos;s work together
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-navy-100/85 sm:text-lg">
              {subtitle}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary w-full px-7 py-4 text-base sm:w-auto">
                <CalendarCheck className="h-5 w-5" />
                Book a Consultation
              </Link>
              <a
                href={whatsappHref("Hello Mcoordinators! I'd like to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full bg-[#25D366] px-7 py-4 text-base text-white shadow-lg shadow-[#25D366]/30 hover:-translate-y-0.5 hover:bg-[#1fb457] sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
              <a href={CONTACT.phoneHref} className="btn-light w-full px-7 py-4 text-base sm:w-auto">
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

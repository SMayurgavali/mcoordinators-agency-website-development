import { CheckCircle2, MessageSquareText, PhoneCall } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { ContactForm } from "../components/ContactForm";
import { ContactInfoCards, WhatsAppPanel } from "../components/ContactInfoCards";

const NEXT_STEPS = [
  {
    icon: MessageSquareText,
    title: "You reach out",
    text: "Send the quick inquiry form, a WhatsApp message, an email or just call — whichever is easiest for you.",
  },
  {
    icon: PhoneCall,
    title: "Free consultation",
    text: "Within 24 working hours we discuss your organisation, audience, goals and current online presence.",
  },
  {
    icon: CheckCircle2,
    title: "Clear plan & proposal",
    text: "You receive a straightforward scope, timeline and transparent pricing — with absolutely no pressure to commit.",
  },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        title={
          <>
            Let&apos;s start your <span className="text-orange-400">growth conversation</span>
          </>
        }
        subtitle="Tell us what your school, clinic, hospital or pharmacy needs — a website, a high-converting page, or social media management — and our coordination team will take it from there."
      />

      <section className="section-pad bg-white">
        <div className="container-x grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="min-w-0 lg:sticky lg:top-28">
            <Reveal>
              <span className="eyebrow">Direct Contact</span>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
                Real people, quick responses —{" "}
                <span className="text-gradient">one coordinator</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-navy-600">
                Prefer to talk directly? Use any channel below. For the fastest response, WhatsApp is
                usually quickest.
              </p>
            </Reveal>
            <div className="mt-8">
              <ContactInfoCards />
            </div>
            <WhatsAppPanel />
          </div>

          <Reveal delay={140} y={38} className="min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20 md:py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">What Happens Next</span>
            <h2 className="mt-5 text-3xl font-bold text-navy-900 sm:text-4xl">
              Three simple steps to your new digital presence
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {NEXT_STEPS.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 120}
                className="relative h-full rounded-3xl border border-navy-100 bg-white p-8 text-center shadow-[0_18px_50px_-32px_rgba(13,44,77,0.45)] transition-all duration-500 hover:-translate-y-1.5 hover:border-teal-200"
              >
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-[1.4rem] bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-xl shadow-teal-600/25">
                  <step.icon className="h-8 w-8" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-navy-600/90">{step.text}</p>
                <span
                  aria-hidden
                  className="absolute right-6 top-5 font-display text-5xl font-extrabold text-navy-50"
                >
                  0{index + 1}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

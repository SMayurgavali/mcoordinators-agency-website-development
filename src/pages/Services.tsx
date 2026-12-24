import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ClipboardList,
  MessagesSquare,
  RefreshCw,
  Rocket,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { FaqAccordion } from "../components/FaqAccordion";
import { CtaBand } from "../components/CtaBand";
import { SERVICE_ICONS, WhatsAppIcon } from "../components/icons";
import { SERVICES, whatsappHref } from "../data/site";
import { cn } from "@/utils/cn";

const ENGAGEMENT = [
  {
    icon: Rocket,
    title: "One-Time Project",
    text: "A complete website or conversion-focused landing page designed, built and launched — ideal for new clinics, admissions seasons and campaigns.",
    points: ["Fixed scope & clear timeline", "Launch + support window", "Full ownership of assets"],
    iconWrap: "bg-teal-600 text-white shadow-teal-600/30",
  },
  {
    icon: RefreshCw,
    title: "Monthly Management",
    text: "Ongoing social media handling, content creation and website care for organisations that want a consistent, active presence.",
    points: ["Content calendar & publishing", "Comments & DM management", "Monthly reports & updates"],
    iconWrap: "bg-orange-500 text-white shadow-orange-500/30",
  },
  {
    icon: TrendingUp,
    title: "Growth Partnership",
    text: "Website, landing pages and social media combined under one coordinator, with continuous optimisation around admissions and appointments.",
    points: ["Complete digital coordination", "Campaign landing pages", "Strategy reviews & scaling"],
    iconWrap: "bg-navy-800 text-white shadow-navy-800/30",
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        crumb="Services"
        title={
          <>
            Digital services built to bring <span className="text-orange-400">enquiries in</span>
          </>
        }
        subtitle="From full-scale websites and high-converting landing pages to end-to-end social media management — choose one service or coordinate all three with a single team."
      />

      {/* Detailed services */}
      <section className="section-pad bg-white">
        <div className="container-x space-y-10 lg:space-y-14">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            const reversed = index % 2 === 1;
            return (
              <Reveal key={service.id} id={service.id} className="scroll-mt-28">
                <article className="group relative overflow-hidden rounded-[2.25rem] border border-navy-100 bg-gradient-to-br from-white to-[#F7FBFC] p-7 shadow-[0_24px_70px_-40px_rgba(13,44,77,0.4)] transition-shadow duration-500 hover:shadow-[0_44px_100px_-44px_rgba(13,44,77,0.5)] sm:p-10 lg:p-12">
                  <div
                    aria-hidden
                    className={cn(
                      "absolute -top-24 h-72 w-72 rounded-full blur-3xl",
                      index === 1 ? "right-0 bg-orange-100/70" : "right-0 bg-teal-100/70",
                    )}
                  />
                  <div
                    className={cn(
                      "relative grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14",
                      reversed && "lg:[&>*:first-child]:order-2",
                    )}
                  >
                    {/* Left identity panel */}
                    <div className="lg:sticky lg:top-28">
                      <div className="flex items-center gap-5">
                        <span
                          className={cn(
                            "grid h-20 w-20 shrink-0 place-items-center rounded-[1.5rem] text-white shadow-xl transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3",
                            index === 1
                              ? "bg-gradient-to-br from-orange-400 to-orange-600 shadow-orange-500/30"
                              : "bg-gradient-to-br from-teal-500 to-teal-700 shadow-teal-600/30",
                          )}
                        >
                          <Icon className="h-10 w-10" />
                        </span>
                        <span className="font-display text-7xl font-extrabold leading-none text-navy-100">
                          0{index + 1}
                        </span>
                      </div>
                      <h2 className="mt-6 text-2xl font-bold leading-tight text-navy-900 sm:text-3xl lg:text-[2.1rem]">
                        {service.name}
                      </h2>
                      <p className="mt-4 text-[15.5px] leading-relaxed text-navy-600">{service.description}</p>
                      <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                        <Link
                          to={`/contact?service=${service.id}`}
                          className="btn-primary px-6 py-3.5 text-sm"
                        >
                          <ClipboardList className="h-4.5 w-4.5" />
                          Discuss this service
                        </Link>
                        <a
                          href={whatsappHref(
                            `Hello Mcoordinators! I'm interested in your ${service.name}. Please share details.`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline px-6 py-3.5 text-sm"
                        >
                          <WhatsAppIcon className="h-4.5 w-4.5 text-[#25D366]" />
                          WhatsApp us
                        </a>
                      </div>
                    </div>

                    {/* Right details */}
                    <div>
                      <h3 className="flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-[0.16em] text-teal-700">
                        <Check className="h-4.5 w-4.5 rounded-full bg-teal-600 p-0.5 text-white" />
                        What&apos;s included
                      </h3>
                      <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                        {service.points.map((point) => (
                          <li key={point} className="flex items-start gap-3 text-[14.5px] font-semibold text-navy-800">
                            <span className="mt-0.5 grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-600/15">
                              <Check className="h-3 w-3 stroke-[3.5]" />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>

                      <h3 className="mt-9 flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-[0.16em] text-orange-600">
                        <MessagesSquare className="h-4.5 w-4.5" />
                        Typical deliverables
                      </h3>
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-2 text-[13px] font-bold text-navy-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-800"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-teal-500 to-orange-500" />
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="mt-9 flex items-center gap-3 rounded-2xl border border-dashed border-teal-300 bg-teal-50/60 p-5">
                        <ArrowRight className="h-5 w-5 shrink-0 text-teal-700" />
                        <p className="text-[14px] font-semibold leading-relaxed text-teal-900">
                          Every project includes WhatsApp &amp; call integration, mobile optimisation and
                          guidance for your team — with no hidden coordination fees.
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Engagement models */}
      <section className="section-pad bg-[#F8FAFC]">
        <div className="container-x">
          <SectionHeading
            eyebrow="Ways To Work With Us"
            title={
              <>
                Flexible engagement models for every{" "}
                <span className="text-gradient">stage of growth</span>
              </>
            }
          />
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {ENGAGEMENT.map((model, index) => (
              <Reveal
                key={model.title}
                delay={index * 120}
                className="group flex h-full flex-col rounded-[2rem] border border-navy-100 bg-white p-9 shadow-[0_18px_50px_-30px_rgba(13,44,77,0.4)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_44px_90px_-38px_rgba(13,44,77,0.55)]"
              >
                <span
                  className={cn(
                    "grid h-15 w-15 place-items-center rounded-2xl p-4 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3",
                    model.iconWrap,
                  )}
                >
                  <model.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-navy-900">{model.title}</h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-navy-600/90">{model.text}</p>
                <ul className="mt-6 space-y-2.5 border-t border-navy-100 pt-6">
                  {model.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-[14px] font-bold text-navy-800">
                      <Check className="h-4.5 w-4.5 shrink-0 text-teal-600" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-orange-600 transition-colors hover:text-orange-700"
                >
                  Get started
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-pad scroll-mt-24 bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={
              <>
                Everything you might want to <span className="text-gradient">know first</span>
              </>
            }
            description="Still have a specific question? Call or WhatsApp us — we are happy to help before you commit."
          />
          <FaqAccordion />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

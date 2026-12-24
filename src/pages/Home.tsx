import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Headphones,
  Phone,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { HeroVisual } from "../components/HeroVisual";
import { ServiceCard } from "../components/ServiceCard";
import { IndustryCard } from "../components/IndustryCard";
import { ContactForm } from "../components/ContactForm";
import { ContactInfoCards, WhatsAppPanel } from "../components/ContactInfoCards";
import { WhatsAppIcon } from "../components/icons";
import {
  CONTACT,
  IMAGES,
  INDUSTRIES,
  MARQUEE_ITEMS,
  SERVICES,
  whatsappHref,
} from "../data/site";
import { scrollToId } from "../utils/scroll";

const WHY_POINTS = [
  {
    icon: Target,
    title: "Healthcare & Education Focus",
    text: "We work only with schools, doctors, hospitals and pharmacies — so we truly understand admissions, appointments and patient trust.",
  },
  {
    icon: Zap,
    title: "Conversion-First Design",
    text: "Every page is engineered for calls, bookings, admission enquiries and WhatsApp conversations — not just looks.",
  },
  {
    icon: Headphones,
    title: "One Dedicated Coordinator",
    text: "A single point of contact manages design, development and social media, with clear updates and zero vendor chasing.",
  },
  {
    icon: TrendingUp,
    title: "Ongoing Growth Care",
    text: "From updates and backups to content and optimisation, we keep improving your digital presence month after month.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  const exploreServices = () => {
    if (location.pathname === "/") scrollToId("services");
    else navigate("/#services");
  };

  return (
    <>
      {/* ===================== HERO ===================== */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-b from-navy-50/90 via-[#F5FAFC] to-white"
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_20%,transparent_75%)]"
        />
        <div aria-hidden className="absolute -right-32 top-24 h-96 w-96 rounded-full bg-teal-200/40 blur-3xl" />
        <div aria-hidden className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="container-x relative grid items-center gap-16 pb-24 pt-12 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:pb-32 lg:pt-20">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-teal-600/20 bg-white/85 py-1.5 pl-1.5 pr-4 text-[12.5px] font-bold text-teal-900 shadow-sm backdrop-blur">
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-teal-600 to-teal-500 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3" />
                  Agency
                </span>
                Digital Solutions &amp; Brand Management
              </span>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-6 text-[2.55rem] font-extrabold leading-[1.07] text-navy-950 sm:text-6xl lg:text-[4.05rem]">
                Coordinating Your{" "}
                <span className="text-teal-700">Digital</span>{" "}
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                  Growth
                </span>{" "}
                &amp; Online Presence.
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-600 sm:text-xl">
                Tailored websites, high-converting webpages, and dedicated social media management
                built exclusively for{" "}
                <strong className="font-bold text-navy-900">healthcare and education leaders</strong>.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <button type="button" onClick={exploreServices} className="btn-primary px-8 py-4 text-base">
                  Explore Services
                  <ArrowRight className="h-5 w-5" />
                </button>
                <a href={CONTACT.phoneHref} className="btn-outline px-8 py-4 text-base">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-teal-600 text-white">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  Call Us Now
                </a>
              </div>
            </Reveal>

            <Reveal delay={350}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal-600 text-white ring-[3px] ring-white">
                  <Sparkles className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-navy-600">
                  Built for healthcare &amp; education organisations
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={220} y={44}>
            <HeroVisual />
          </Reveal>
        </div>

        <button
          type="button"
          onClick={() => scrollToId("marquee")}
          aria-label="Scroll down to discover services"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-navy-400 transition-colors hover:text-teal-600 lg:flex"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.28em]">Scroll</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </button>
      </section>

      {/* ===================== MARQUEE ===================== */}
      <section id="marquee" className="relative overflow-hidden bg-navy-950 py-5">
        <div className="mask-fade-x">
          <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center">
                <span className="whitespace-nowrap px-8 font-display text-[13px] font-bold uppercase tracking-[0.24em] text-white/75 sm:text-sm">
                  {item}
                </span>
                <Sparkles className="h-4 w-4 shrink-0 text-orange-400" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CORE SERVICES ===================== */}
      <section id="services" className="section-pad scroll-mt-24 bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Core Services"
            title={
              <>
                Everything your organisation needs to{" "}
                <span className="text-gradient">grow online</span>
              </>
            }
            description="Three focused offerings — delivered with strategic coordination, thoughtful design and reliable ongoing care."
          />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <button
              type="button"
              onClick={() => navigate("/services")}
              className="btn-outline px-8 py-4 text-base"
            >
              View all service details
              <ArrowRight className="h-5 w-5" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ===================== WHY US / ABOUT TEASER ===================== */}
      <section id="about" className="section-pad relative overflow-hidden bg-[#F8FAFC]">
        <div aria-hidden className="absolute right-0 top-24 h-72 w-72 rounded-full bg-teal-100/60 blur-3xl" />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_90_-36px_rgba(13,44,77,0.55)] ring-1 ring-navy-900/5">
              <img
                src={IMAGES.team}
                alt="The Mcoordinators team coordinating website, design and social media work"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/92 p-4 backdrop-blur">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-600 text-white">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <p className="text-sm font-bold leading-snug text-navy-900">
                  Strategy, design, development &amp; social — coordinated as one.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-2 w-52 rounded-3xl border border-navy-900/5 bg-white p-5 shadow-[0_28px_60px_-24px_rgba(13,44,77,0.5)] sm:-right-8">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/30">
                  <Headphones className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-2xl font-extrabold leading-none text-navy-900">
                    1 Point
                  </p>
                  <p className="mt-1 text-[11.5px] font-bold text-navy-500">of contact, end-to-end</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-2 -top-6 hidden rounded-2xl bg-navy-900 px-5 py-4 text-white shadow-xl sm:block lg:-left-6">
              <p className="font-display text-2xl font-extrabold leading-none text-orange-400">360°</p>
              <p className="mt-1 text-[11.5px] font-bold text-navy-100/80">Digital coordination</p>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Why Mcoordinators"
              title={
                <>
                  A dedicated coordinator for your{" "}
                  <span className="text-gradient">digital presence</span>
                </>
              }
              description="We bring strategy, design, development and social media care under one roof — so you never have to chase multiple vendors again."
            />
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {WHY_POINTS.map((point, index) => (
                <Reveal key={point.title} delay={index * 90}>
                  <div className="group h-full rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_50px_-26px_rgba(30,132,127,0.5)]">
                    <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-teal-50 to-teal-100 text-teal-700 ring-1 ring-teal-600/10 transition-transform duration-300 group-hover:scale-110">
                      <point.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-[16.5px] font-bold text-navy-900">{point.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600/90">{point.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={220} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => navigate("/about")} className="btn-primary px-7 py-3.5">
                About Mcoordinators
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={whatsappHref("Hello Mcoordinators! I'd like to know how you can help my organisation.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-7 py-3.5"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 text-[#25D366]" />
                Talk to us
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================== INDUSTRIES ===================== */}
      <section id="industries" className="section-pad scroll-mt-24 bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Industries We Serve"
            title={
              <>
                Specialised expertise for <span className="text-gradient">care &amp; campuses</span>
              </>
            }
            description="Four industries, one deep understanding of how your audience searches, trusts and takes action."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {INDUSTRIES.map((industry, index) => (
              <IndustryCard key={industry.id} industry={industry} index={index} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <button
              type="button"
              onClick={() => navigate("/industries")}
              className="btn-teal px-8 py-4 text-base"
            >
              Explore industry solutions
              <ArrowRight className="h-5 w-5" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ===================== CONTACT / LEAD FORM ===================== */}
      <section id="contact" className="section-pad scroll-mt-24 bg-white">
        <div className="container-x">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-28">
              <SectionHeading
                align="left"
                eyebrow="Contact & Lead Generation"
                title={
                  <>
                    Let&apos;s build your <span className="text-gradient">digital presence</span>
                  </>
                }
                description="Call, WhatsApp, email or send the quick inquiry form — our coordination team responds within 24 working hours."
              />
              <div className="mt-9">
                <ContactInfoCards />
              </div>
              <WhatsAppPanel />
            </div>

            <Reveal delay={140} y={38} className="min-w-0">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

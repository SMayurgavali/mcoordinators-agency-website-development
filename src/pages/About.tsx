import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { CtaBand } from "../components/CtaBand";
import { IMAGES } from "../data/site";

const VALUES = [
  {
    icon: Handshake,
    title: "Client-First Coordination",
    text: "We work like your in-house digital team — responsive, transparent and genuinely invested in your outcomes.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Reliability",
    text: "Clean code, thoroughly tested launches, secure practices and dependable support after go-live.",
  },
  {
    icon: Lightbulb,
    title: "Craft & Creativity",
    text: "Premium-looking designs that communicate trust, tailored carefully to healthcare and education audiences.",
  },
  {
    icon: Target,
    title: "Growth Mindset",
    text: "We measure success in enquiries, admissions, appointments and engagement — not just deliverables.",
  },
  {
    icon: HeartHandshake,
    title: "Empathy for Your Audience",
    text: "Patients and parents need clarity and reassurance; every page and post we create puts them first.",
  },
  {
    icon: Users,
    title: "Long-Term Partnership",
    text: "We stay with you for updates, content and continuous optimisation as your organisation grows.",
  },
];

const COORDINATE = [
  "Strategy, structure and messaging",
  "Brand-aligned UI/UX design",
  "Fast, mobile-first development",
  "Admission & appointment flows",
  "Social content and page management",
  "Analytics, reports and optimisation",
];

export default function About() {
  return (
    <>
      <PageHeader
        crumb="About Us"
        title={
          <>
            Coordinating digital growth for those who{" "}
            <span className="text-orange-400">care, teach &amp; heal</span>
          </>
        }
        subtitle="Mcoordinators is a digital solutions and brand management agency built exclusively for healthcare and education leaders — combining creative craft, technical delivery and one accountable coordinator."
      />

      {/* Story */}
      <section className="section-pad bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_44px_90_-36px_rgba(13,44,77,0.55)] ring-1 ring-navy-900/5">
              <img
                src={IMAGES.team}
                alt="The Mcoordinators digital coordination team at work"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-7 left-4 right-4 rounded-3xl bg-navy-900 p-6 text-white shadow-2xl sm:left-8 sm:right-auto sm:w-80">
              <p className="font-display text-lg font-bold leading-snug">
                “One coordinated team for your entire digital presence.”
              </p>
              <p className="mt-2 text-sm font-semibold text-orange-300">— The Mcoordinators philosophy</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title={
                <>
                  We started Mcoordinators to remove the chaos of{" "}
                  <span className="text-gradient">multiple vendors</span>
                </>
              }
              description="Hospitals, clinics, schools and pharmacies are brilliant at what they do — but their websites, landing pages and social media are often handled by disconnected freelancers and agencies. Mcoordinators brings it all together under one coordinated roof."
            />
            <Reveal delay={140}>
              <p className="mt-5 text-[15.5px] leading-relaxed text-navy-600">
                From the first strategy call to launch and monthly social management, we act as your
                digital coordination department — understanding your admissions calendar, OPD schedule,
                patient questions and parent concerns, then translating them into websites and content
                that deliver real enquiries.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {COORDINATE.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14.5px] font-semibold text-navy-800">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={260} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary px-7 py-3.5">
                Work with us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="btn-outline px-7 py-3.5">
                Explore services
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-[#F8FAFC] py-20 md:py-24">
        <div className="container-x grid gap-7 md:grid-cols-2">
          <Reveal className="group relative overflow-hidden rounded-[2rem] border border-navy-100 bg-white p-9 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_80px_-36px_rgba(30,132,127,0.55)] sm:p-11">
            <div aria-hidden className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-teal-50 transition-transform duration-500 group-hover:scale-125" />
            <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-lg shadow-teal-600/30">
              <Target className="h-7 w-7" />
            </span>
            <h2 className="relative mt-6 text-2xl font-bold text-navy-900 sm:text-3xl">Our Mission</h2>
            <p className="relative mt-4 text-[15.5px] leading-relaxed text-navy-600">
              To make every healthcare and education organisation we work with easy to find, easy to
              trust and easy to contact — through coordinated websites, high-converting pages and
              consistent social engagement that turns attention into appointments and admissions.
            </p>
          </Reveal>

          <Reveal delay={130} className="group relative overflow-hidden rounded-[2rem] border border-navy-100 bg-white p-9 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_80px_-36px_rgba(243,112,33,0.5)] sm:p-11">
            <div aria-hidden className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-orange-50 transition-transform duration-500 group-hover:scale-125" />
            <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/30">
              <Lightbulb className="h-7 w-7" />
            </span>
            <h2 className="relative mt-6 text-2xl font-bold text-navy-900 sm:text-3xl">Our Vision</h2>
            <p className="relative mt-4 text-[15.5px] leading-relaxed text-navy-600">
              To become the most trusted digital growth partner for healthcare and education brands
              across India — known for coordination, craft and measurable results, with a team that
              treats every clinic, hospital, school and pharmacy like its own flagship brand.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Stand For"
            title={
              <>
                Values that shape every <span className="text-gradient">pixel, post &amp; project</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {VALUES.map((value, index) => (
              <Reveal
                key={value.title}
                delay={(index % 3) * 110}
                className="group h-full rounded-3xl border border-navy-100 bg-[#F8FAFC] p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-teal-200 hover:bg-white hover:shadow-[0_30px_70px_-34px_rgba(13,44,77,0.45)]"
              >
                <span className="inline-grid h-13 w-13 place-items-center rounded-2xl bg-white p-3.5 text-teal-700 shadow-sm ring-1 ring-navy-100 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white">
                  <value.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{value.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-navy-600/90">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

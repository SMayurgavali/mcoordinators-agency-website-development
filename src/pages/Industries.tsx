import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { CtaBand } from "../components/CtaBand";
import { INDUSTRY_ICONS, WhatsAppIcon } from "../components/icons";
import { INDUSTRIES, whatsappHref } from "../data/site";
import { cn } from "@/utils/cn";

const ORG_QUERY: Record<string, string> = {
  schools: "School",
  doctors: "Doctor",
  hospitals: "Hospital",
  "medical-stores": "Medical",
};

export default function Industries() {
  return (
    <>
      <PageHeader
        crumb="Who We Serve"
        title={
          <>
            Digital expertise tailored to{" "}
            <span className="text-orange-400">healthcare &amp; education</span>
          </>
        }
        subtitle="We don't build generic websites for everyone. We focus deeply on four sectors where trust, clarity and quick contact directly drive admissions, appointments and footfall."
      />

      <section className="section-pad bg-white">
        <div className="container-x space-y-20 lg:space-y-28">
          {INDUSTRIES.map((industry, index) => {
            const Icon = INDUSTRY_ICONS[industry.icon];
            const reversed = index % 2 === 1;
            return (
              <Reveal key={industry.id} id={industry.id} className="scroll-mt-28">
                <article className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                  <div className={cn("relative", reversed && "lg:order-2")}>
                    <div className="overflow-hidden rounded-[2.25rem] shadow-[0_40px_90_-36px_rgba(13,44,77,0.55)] ring-1 ring-navy-900/5">
                      <img
                        src={industry.image}
                        alt={`${industry.name} — Mcoordinators tailored digital solutions`}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-105"
                      />
                    </div>
                    <span className="absolute -left-3 -top-4 grid h-16 w-16 place-items-center rounded-2xl bg-white text-teal-700 shadow-[0_20px_44px_-16px_rgba(13,44,77,0.5)] ring-1 ring-navy-900/5 sm:-left-6">
                      <Icon className="h-8 w-8" />
                    </span>
                    <div className="absolute -bottom-6 right-4 rounded-2xl bg-navy-900 px-5 py-3.5 text-white shadow-2xl sm:right-8">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-teal-300">
                        Specialised for
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold">{industry.name}</p>
                    </div>
                  </div>

                  <div className={cn(reversed && "lg:order-1")}>
                    <span className="eyebrow">
                      <Icon className="h-3.5 w-3.5" />
                      Sector {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
                      {industry.name}
                    </h2>
                    <p className="mt-2.5 text-[13px] font-extrabold uppercase tracking-[0.16em] text-orange-600">
                      {industry.tagline}
                    </p>
                    <p className="mt-5 text-[15.5px] leading-relaxed text-navy-600">
                      {industry.description}
                    </p>

                    <div className="mt-7 space-y-3.5">
                      {industry.highlights.map((highlight) => (
                        <div
                          key={highlight.title}
                          className="flex gap-4 rounded-2xl border border-navy-100 bg-[#F8FAFC] p-5 transition-all duration-300 hover:border-teal-200 hover:bg-teal-50/50"
                        >
                          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-600" />
                          <div>
                            <h3 className="text-[15.5px] font-bold text-navy-900">{highlight.title}</h3>
                            <p className="mt-1 text-[14px] leading-relaxed text-navy-600">{highlight.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Link
                        to={`/contact?org=${ORG_QUERY[industry.id]}`}
                        className="btn-primary px-7 py-3.5"
                      >
                        Build my solution
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={whatsappHref(
                          `Hello Mcoordinators! I represent ${industry.name} and want to strengthen our digital presence.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline px-7 py-3.5"
                      >
                        <WhatsAppIcon className="h-4.5 w-4.5 text-[#25D366]" />
                        WhatsApp us
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="Don't see your exact setup?"
        subtitle="Whether you run a single clinic, a multi-department hospital, a school network or a neighborhood pharmacy — our coordination model adapts to your goals."
      />
    </>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, CircleCheck } from "lucide-react";
import type { Industry } from "../data/site";
import { INDUSTRY_ICONS } from "./icons";
import { Reveal } from "./Reveal";

export function IndustryCard({ industry, index = 0 }: { industry: Industry; index?: number }) {
  const Icon = INDUSTRY_ICONS[industry.icon];

  return (
    <Reveal
      delay={index * 100}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-[0_1px_2px_rgba(13,44,77,0.05),0_18px_44px_-24px_rgba(13,44,77,0.28)] transition-all duration-500 hover:-translate-y-2 hover:border-teal-200 hover:shadow-[0_44px_84px_-36px_rgba(13,44,77,0.5)]"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={industry.image}
          alt={`${industry.name} — Mcoordinators digital solutions`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/25 to-transparent" />
        <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-2xl bg-white/95 text-teal-700 shadow-lg ring-1 ring-navy-900/5 backdrop-blur transition-transform duration-500 group-hover:rotate-3 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </span>
        <div className="absolute inset-x-5 bottom-4">
          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-orange-300">
            {industry.tagline}
          </p>
          <h3 className="mt-1 text-xl font-bold leading-snug text-white">{industry.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-[14.5px] leading-relaxed text-navy-600/90">{industry.description}</p>
        <ul className="mt-5 space-y-2.5">
          {industry.highlights.map((highlight) => (
            <li key={highlight.title} className="flex items-center gap-2.5 text-[13.5px] font-bold text-navy-800">
              <CircleCheck className="h-[18px] w-[18px] shrink-0 text-teal-600" />
              {highlight.title}
            </li>
          ))}
        </ul>
        <Link
          to={`/industries#${industry.id}`}
          className="group/link mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-teal-700 transition-colors hover:text-orange-600"
        >
          See how we help
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1.5" />
        </Link>
      </div>
    </Reveal>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import type { Service } from "../data/site";
import { SERVICE_ICONS } from "./icons";
import { Reveal } from "./Reveal";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <Reveal
      delay={index * 110}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white p-7 shadow-[0_1px_2px_rgba(13,44,77,0.05),0_18px_44px_-24px_rgba(13,44,77,0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-teal-200 hover:shadow-[0_44px_80px_-36px_rgba(30,132,127,0.5)] sm:p-9"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-teal-500 via-teal-400 to-orange-500 transition-transform duration-500 group-hover:scale-x-100"
      />
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-teal-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-teal-50 text-teal-700 ring-1 ring-teal-600/10 transition-all duration-500 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white group-hover:shadow-xl group-hover:shadow-teal-600/30">
            <Icon className="h-8 w-8" />
          </span>
          <span className="font-display text-5xl font-extrabold text-navy-100 transition-colors duration-500 group-hover:text-teal-100">
            0{index + 1}
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold text-navy-900 sm:text-[1.4rem]">{service.name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-navy-600/90">{service.short}</p>

        <ul className="mt-6 space-y-3">
          {service.points.slice(0, 4).map((point) => (
            <li key={point} className="flex items-start gap-3 text-[14.5px] font-medium text-navy-700">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-600/15">
                <Check className="h-3 w-3 stroke-[3.5]" />
              </span>
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <Link
            to={`/services#${service.id}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 transition-colors hover:text-orange-600"
          >
            Explore this service
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

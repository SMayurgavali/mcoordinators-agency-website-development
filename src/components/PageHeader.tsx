import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { Reveal } from "./Reveal";

export function PageHeader({
  title,
  subtitle,
  crumb,
}: {
  title: ReactNode;
  subtitle?: string;
  crumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_75%_85%_at_50%_0%,#000_25%,transparent_78%)]"
      />
      <div aria-hidden className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-teal-600/25 blur-3xl" />
      <div aria-hidden className="absolute -right-20 top-8 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-teal-400/40 to-transparent"
      />

      <div className="container-x relative">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-navy-200/80"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-orange-300"
            >
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-4 w-4 opacity-50" />
            <span className="font-semibold text-orange-300">{crumb}</span>
          </nav>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100/85 sm:text-lg">
              {subtitle}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

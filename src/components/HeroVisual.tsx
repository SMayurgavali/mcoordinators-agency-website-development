import {
  CalendarCheck2,
  GraduationCap,
  Lock,
  Play,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/utils/cn";

const MINI_STATS = [
  { v: "+128%", l: "Reach", c: "text-teal-700" },
  { v: "3.4×", l: "Leads", c: "text-orange-600" },
  { v: "99.9%", l: "Uptime", c: "text-navy-800" },
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-[610px]">
      {/* Ambient glows */}
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-[3.5rem] bg-gradient-to-tr from-teal-300/40 via-transparent to-orange-300/40 blur-2xl"
      />
      <div aria-hidden className="absolute -right-10 -top-10 -z-10 h-44 w-44 rounded-full bg-teal-400/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-12 -left-10 -z-10 h-48 w-48 rounded-full bg-orange-400/20 blur-3xl" />

      {/* Rotating growth badge */}
      <div className="absolute -left-5 -top-9 z-20 hidden h-28 w-28 sm:block lg:-left-12">
        <div className="h-full w-full animate-spin-slow">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
            <defs>
              <path
                id="badgeCircle"
                d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0"
              />
            </defs>
            <text className="fill-navy-800" style={{ fontSize: 8.4, fontWeight: 700, letterSpacing: 2.1 }}>
              <textPath href="#badgeCircle">DIGITAL GROWTH • BRAND CARE • MCOORDINATORS •</textPath>
            </text>
          </svg>
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/40">
            <TrendingUp className="h-5 w-5" />
          </span>
        </div>
      </div>

      {/* Main dashboard mockup */}
      <div className="relative z-10 animate-float-slow overflow-hidden rounded-[1.6rem] bg-white shadow-[0_44px_90_-30px_rgba(13,44,77,0.5)] ring-1 ring-navy-900/10">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-navy-100/80 bg-navy-50/70 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          <div className="ml-3 flex h-7 flex-1 items-center gap-1.5 rounded-full bg-white px-3 text-[11px] font-semibold text-navy-400 ring-1 ring-navy-100">
            <Lock className="h-3 w-3 text-teal-600" />
            mcoordinators.in
          </div>
        </div>

        <div className="p-4 sm:p-5">
          {/* Top row */}
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="h-2.5 w-28 rounded-full bg-navy-800 sm:w-36" />
              <div className="mt-2 h-2 w-20 rounded-full bg-navy-200 sm:w-24" />
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-orange-500 px-3.5 py-2 text-[11px] font-bold text-white shadow-md shadow-orange-500/30">
              <CalendarCheck2 className="h-3.5 w-3.5" />
              Book Now
            </span>
          </div>

          {/* Hero mini layout */}
          <div className="mt-4 grid grid-cols-5 gap-3">
            <div className="col-span-3 overflow-hidden rounded-2xl bg-gradient-to-br from-navy-800 via-navy-800 to-teal-900 p-3.5 sm:p-4">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-teal-200">
                <Sparkles className="h-2.5 w-2.5" />
                Growth
              </span>
              <div className="mt-2.5 h-2 w-4/5 rounded-full bg-white/90" />
              <div className="mt-1.5 h-2 w-3/5 rounded-full bg-white/40" />
              <div className="mt-3 flex gap-1.5">
                <span className="h-5 w-16 rounded-full bg-orange-500" />
                <span className="h-5 w-16 rounded-full bg-white/15" />
              </div>
              <svg viewBox="0 0 220 70" className="mt-3 w-full" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2FB7AA" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#2FB7AA" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 58 C25 54 35 40 55 42 C75 44 82 30 102 28 C122 26 130 38 150 30 C170 22 180 12 200 10 L220 8 L220 70 L0 70 Z"
                  fill="url(#heroArea)"
                />
                <path
                  d="M0 58 C25 54 35 40 55 42 C75 44 82 30 102 28 C122 26 130 38 150 30 C170 22 180 12 200 10 L220 8"
                  stroke="#35C4B8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M150 30 C170 22 180 12 200 10"
                  stroke="#F37021"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="200" cy="10" r="4" fill="#F37021" stroke="#fff" strokeWidth="2" />
              </svg>
            </div>

            <div className="col-span-2 flex flex-col gap-3">
              <div className="flex-1 rounded-2xl bg-teal-50 p-3 ring-1 ring-teal-600/10">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-teal-600 text-white">
                  <Stethoscope className="h-4 w-4" />
                </span>
                <div className="mt-2 h-1.5 w-14 rounded-full bg-teal-300" />
                <div className="mt-1.5 h-1.5 w-9 rounded-full bg-teal-200" />
                <div className="mt-2.5 flex items-center gap-1 text-[10px] font-bold text-teal-700">
                  <TrendingUp className="h-3 w-3" />
                  Conversion-first
                </div>
              </div>
              <div className="flex-1 rounded-2xl bg-orange-50 p-3 ring-1 ring-orange-500/10">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-orange-500 text-white">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div className="mt-2 h-1.5 w-14 rounded-full bg-orange-300" />
                <div className="mt-1.5 h-1.5 w-9 rounded-full bg-orange-200" />
                <div className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-bold text-orange-700">
                  <Play className="h-3 w-3 fill-current" />
                  Admissions open
                </div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {MINI_STATS.map((s) => (
              <div
                key={s.l}
                className="rounded-xl bg-navy-50/80 px-2 py-2.5 text-center ring-1 ring-navy-100/70"
              >
                <div className={cn("font-display text-sm font-extrabold sm:text-base", s.c)}>{s.v}</div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-navy-400">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating appointment card */}
      <div className="absolute -right-3 -top-5 z-20 hidden animate-float items-center gap-2.5 rounded-2xl bg-white/95 p-3 pr-4 shadow-[0_22px_50px_-16px_rgba(13,44,77,0.45)] ring-1 ring-navy-900/5 backdrop-blur sm:flex lg:-right-8">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-100 text-teal-700">
          <CalendarCheck2 className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-[13px] font-bold text-navy-900">Appointment Booked</span>
          <span className="block text-[11px] font-medium text-navy-400">Today · 10:30 AM</span>
        </span>
      </div>

    </div>
  );
}

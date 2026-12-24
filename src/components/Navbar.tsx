import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, CalendarCheck, Clock, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT, NAV_ITEMS } from "../data/site";
import { cn } from "@/utils/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* Top utility bar (scrolls away) */}
      <div className="hidden bg-navy-950 text-navy-100 md:block">
        <div className="container-x flex h-10 items-center justify-between text-[12.5px]">
          <div className="flex items-center gap-6">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 font-medium text-navy-100/85 transition-colors hover:text-orange-300"
            >
              <Phone className="h-3.5 w-3.5 text-orange-400" />
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center gap-2 font-medium text-navy-100/85 transition-colors hover:text-orange-300"
            >
              <span className="normal-case">{CONTACT.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2 text-navy-100/70 lg:inline-flex">
              <Clock className="h-3.5 w-3.5 text-teal-300" />
              {CONTACT.hours}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky main navigation (direct child of the page root so it can stick across the whole page) */}
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-navy-100 bg-white/90 shadow-[0_14px_34px_-20px_rgba(13,44,77,0.45)] backdrop-blur-xl"
            : "border-transparent bg-white/85 backdrop-blur-md",
        )}
      >
        <nav className="container-x flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <Link
            to="/"
            aria-label="Mcoordinators — back to home"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          >
            <Logo />
          </Link>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "relative rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors duration-200",
                      isActive ? "text-orange-600" : "text-navy-800 hover:text-teal-700",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        className={cn(
                          "absolute inset-x-3.5 -bottom-0.5 h-[3px] origin-center rounded-full bg-gradient-to-r from-teal-500 to-orange-500 transition-all duration-300",
                          isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <Link to="/contact" className="btn-primary hidden px-5 py-3 text-[13.5px] sm:inline-flex">
              <CalendarCheck className="h-4 w-4" />
              Book a Consultation
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 bg-white text-navy-900 transition hover:border-teal-500 hover:text-teal-700 xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile / tablet menu */}
        <div
          id="mobile-navigation"
          aria-hidden={!open}
          inert={!open}
          className={cn(
            "overflow-hidden bg-white transition-[max-height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:hidden",
            open
              ? "pointer-events-auto max-h-[82vh] border-t border-navy-100 opacity-100"
              : "pointer-events-none max-h-0 opacity-0",
          )}
        >
          <div className="container-x space-y-1 overflow-y-auto py-4" style={{ maxHeight: "82vh" }}>
            {NAV_ITEMS.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                style={{ transitionDelay: open ? `${70 + i * 45}ms` : "0ms" }}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-all duration-300",
                    open ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0",
                    isActive
                      ? "bg-orange-50 text-orange-700"
                      : "text-navy-800 hover:bg-teal-50 hover:text-teal-800",
                  )
                }
              >
                {item.label}
                <ArrowRight className="h-4 w-4 opacity-40" />
              </NavLink>
            ))}
            <div
              className="pt-3 transition-all duration-300"
              style={{ transitionDelay: open ? "360ms" : "0ms" }}
            >
              <Link to="/contact" className="btn-primary w-full">
                <CalendarCheck className="h-4 w-4" />
                Book a Consultation
              </Link>
            </div>
            <div
              className="flex items-center justify-between gap-3 pb-2 pt-3 transition-all duration-300"
              style={{ transitionDelay: open ? "420ms" : "0ms" }}
            >
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-bold text-navy-800"
              >
                <Phone className="h-4 w-4 text-teal-600" />
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

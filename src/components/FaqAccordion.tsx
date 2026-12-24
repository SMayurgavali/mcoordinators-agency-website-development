import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../data/site";
import { Reveal } from "./Reveal";
import { cn } from "@/utils/cn";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-12 max-w-3xl space-y-3.5">
      {FAQS.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <Reveal key={faq.q} delay={index * 55}>
            <div
              className={cn(
                "overflow-hidden rounded-2xl border transition-colors duration-300",
                isOpen
                  ? "border-teal-200 bg-teal-50/50 shadow-[0_18px_44px_-28px_rgba(30,132,127,0.5)]"
                  : "border-navy-100 bg-white hover:border-teal-200",
              )}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-[15.5px] font-bold text-navy-900 sm:text-base">{faq.q}</span>
                <span
                  className={cn(
                    "grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300",
                    isOpen ? "rotate-180 bg-teal-600 text-white" : "bg-navy-50 text-navy-700",
                  )}
                >
                  <ChevronDown className="h-4.5 w-4.5" />
                </span>
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-[15px] leading-relaxed text-navy-600">{faq.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

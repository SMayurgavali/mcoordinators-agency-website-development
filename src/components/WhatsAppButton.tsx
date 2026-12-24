import { useEffect, useState } from "react";
import { whatsappHref } from "../data/site";
import { WhatsAppIcon } from "./icons";
import { cn } from "@/utils/cn";

export function WhatsAppButton() {
  const [showTip, setShowTip] = useState(false);

  useEffect(() => {
    const show = window.setTimeout(() => setShowTip(true), 2200);
    const hide = window.setTimeout(() => setShowTip(false), 9500);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  return (
    <a
      href={whatsappHref("Hello Mcoordinators! I'd like to know more about your digital services.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mcoordinators on WhatsApp"
      className="group fixed bottom-5 right-5 z-[60] flex items-center gap-3"
    >
      <span
        className={cn(
          "pointer-events-none hidden rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-sm font-bold text-navy-900 shadow-xl ring-1 ring-navy-900/5 transition-all duration-500 sm:block",
          showTip ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0",
        )}
      >
        Chat with us on WhatsApp
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-8px_rgba(37,211,102,0.75)] transition-transform duration-300 group-hover:scale-110 animate-pulse-ring">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  );
}

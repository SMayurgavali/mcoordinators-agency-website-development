import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Restores scroll to top on route change, or smooth-scrolls to an in-route anchor. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 140);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    return undefined;
  }, [pathname, hash]);

  return null;
}

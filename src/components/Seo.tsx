import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Mcoordinators — Websites, Landing Pages & Social Media Management",
    description:
      "Mcoordinators builds tailored websites, high-converting landing pages and social media management for healthcare and education organisations.",
  },
  "/about": {
    title: "About Mcoordinators — Digital Solutions & Brand Management",
    description:
      "Learn how Mcoordinators coordinates strategy, design, development and ongoing digital care for healthcare and education leaders.",
  },
  "/services": {
    title: "Digital Services — Mcoordinators",
    description:
      "Explore website development, conversion-focused landing pages and social media management from Mcoordinators.",
  },
  "/industries": {
    title: "Healthcare & Education Digital Solutions — Mcoordinators",
    description:
      "Specialised digital solutions for schools, doctors, hospitals and medical stores across India.",
  },
  "/contact": {
    title: "Contact Mcoordinators — Book a Free Consultation",
    description:
      "Contact Mcoordinators to discuss your website, landing page or social media requirements.",
  },
};

function setMeta(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  element?.setAttribute("content", content);
}

export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = PAGE_META[pathname] ?? {
      title: "Page Not Found — Mcoordinators",
      description: "The page you requested could not be found.",
    };
    const siteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, "");

    document.title = meta.title;
    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (siteUrl) {
      const url = `${siteUrl}${pathname === "/" ? "/" : pathname}`;
      if (canonical) canonical.href = url;
      else {
        const link = document.createElement("link");
        link.rel = "canonical";
        link.href = url;
        document.head.append(link);
      }
      setMeta('meta[property="og:url"]', url);
    } else {
      canonical?.remove();
    }
  }, [pathname]);

  return null;
}

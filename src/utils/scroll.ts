import type { NavigateFunction } from "react-router-dom";

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/** Smooth-scrolls to a section on the home page, routing home first when needed. */
export function goToSection(navigate: NavigateFunction, pathname: string, id: string) {
  if (pathname === "/") {
    scrollToId(id);
  } else {
    navigate(`/#${id}`);
  }
}

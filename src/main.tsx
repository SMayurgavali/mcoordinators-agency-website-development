import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Automated screenshot / headless pipelines (navigator.webdriver) receive an
// instant, fully-visible render so full-page captures never catch reveal
// animations mid-transition. Real visitors keep the full motion experience.
if (typeof navigator !== "undefined" && navigator.webdriver) {
  document.documentElement.classList.add("no-motion");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

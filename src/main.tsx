import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Self-hosted fonts: no request to Google Fonts, so text is not blocked on a third-party origin.
import "@fontsource-variable/inter/wght.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./index.css";
import App from "./App";

// After a new deploy, a tab that was opened on the previous build still points at the old
// hashed chunk filenames, which no longer exist (404) — navigating to a lazy-loaded page then
// fails with "Failed to fetch dynamically imported module" and the page goes blank. Reload
// once to pick up the new build; the sessionStorage flag prevents a reload loop if the
// failure is something other than a stale deploy.
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  try {
    if (sessionStorage.getItem("chunk-reload") === "1") return;
    sessionStorage.setItem("chunk-reload", "1");
  } catch {
    /* storage unavailable: fall through and reload once anyway */
  }
  window.location.reload();
});
window.addEventListener("load", () => {
  try {
    sessionStorage.removeItem("chunk-reload");
  } catch {
    /* ignore */
  }
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

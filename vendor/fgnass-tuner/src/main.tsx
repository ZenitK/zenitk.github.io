import { render } from "preact";
import { App } from "./app";
import styles from "./index.css?inline";

// In dev, evict any service worker / caches left over from a previous
// `npm run preview` or production build — otherwise they serve a stale bundle
// cache-first and you never see your latest changes.
if (import.meta.env.DEV && "serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const r of regs) r.unregister();
  });
  if ("caches" in window)
    caches.keys().then((keys) => {
      for (const k of keys) caches.delete(k);
    });
}

const hostId = `${import.meta.env.VITE_TUNER_INSTRUMENT ?? "guitar"}-tuner-app`;
const host = document.getElementById(hostId);

if (host) {
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = styles;
  const app = document.createElement("div");
  app.id = "app";
  shadow.append(style, app);
  render(<App />, app);
}

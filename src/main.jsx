import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const SCROLL_KEY = "aanda-scroll";

/* Let this site control the scroll position on reload. */
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

/* Save the scroll position while the visitor scrolls. */
let saveFrame = 0;

const saveScroll = () => {
  try {
    window.sessionStorage.setItem(
      SCROLL_KEY,
      String(Math.round(window.scrollY))
    );
  } catch {
    /* Storage can be blocked. Ignore it. */
  }
};

window.addEventListener(
  "scroll",
  () => {
    if (saveFrame) {
      return;
    }

    saveFrame = window.requestAnimationFrame(() => {
      saveFrame = 0;
      saveScroll();
    });
  },
  { passive: true }
);

/* Save the last position before the page closes or reloads. */
window.addEventListener("pagehide", saveScroll);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
import { lazy, useEffect, useLayoutEffect } from "react";

import SiteNavbar from "./components/SiteNavbar";

import HomeHero from "./components/Home-section";
import QuoteReveal from "./components/QuoteReveal";

import DeferredSection from "./components/DeferredSection";

const WhatWeDo = lazy(() => import("./components/WhatWeDo"));
const Examples = lazy(() => import("./components/Examples"));
const Packages = lazy(() => import("./components/Packages"));
const Process = lazy(() => import("./components/Process"));
const AboutUs = lazy(() => import("./components/AboutUs"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const FAQ = lazy(() => import("./components/FAQ"));
const ContactUs = lazy(() => import("./components/ContactUs"));

import Footer from "./components/Footer";

import CustomCursor from "./components/CustomCursor";
import ScrollFadeTransition from "./components/ScrollFadeTransition";
import BackToTopButton from "./components/BackToTopButton";
import ScrollProgressBar from "./components/ScrollProgressBar";

const QuoteBaldwin = lazy(() => import("./components/QuoteBaldwin"));
const QuoteAtlas = lazy(() => import("./components/QuoteAtlas"));
const QuoteAngelou = lazy(() => import("./components/QuoteAngelou"));

import { scrollToHashSection } from "./utils/scrollToHashSection";

const SCROLL_KEY = "aanda-scroll";

/* Read the scroll position saved before the reload. */
function readSavedScroll() {
  try {
    const value = Number(window.sessionStorage.getItem(SCROLL_KEY));

    if (!Number.isFinite(value) || value <= 0) {
      return 0;
    }

    return value;
  } catch {
    return 0;
  }
}

const savedScroll = readSavedScroll();
const isRestoring = savedScroll > 0;

export default function App() {
  /* =========================================================
     RELOAD SCROLL RESTORE

     Hide the page before the first paint, wait until every
     section has its real height, then jump to the saved spot
     and show the page. The visitor sees no jump.
  ========================================================= */

  useLayoutEffect(() => {
    if (!isRestoring) {
      return undefined;
    }

    const root = document.getElementById("root");

    if (root) {
      root.style.visibility = "hidden";
    }

    return () => {
      if (root) {
        root.style.visibility = "";
      }
    };
  }, []);

  useEffect(() => {
    if (!isRestoring) {
      return undefined;
    }

    let cancelled = false;
    const root = document.getElementById("root");

    const finish = () => {
      if (cancelled) {
        return;
      }

      cancelled = true;

      const html = document.documentElement;
      const previousBehavior = html.style.scrollBehavior;

      /* Jump at once. Do not animate. */
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, savedScroll);
      html.style.scrollBehavior = previousBehavior;

      if (root) {
        root.style.visibility = "";
      }
    };

    /* Never keep the page hidden for more than 5 seconds. */
    const safetyId = window.setTimeout(finish, 5000);

    Promise.all([
      import("./components/WhatWeDo"),
      import("./components/Examples"),
      import("./components/Packages"),
      import("./components/Process"),
      import("./components/AboutUs"),
      import("./components/Testimonials"),
      import("./components/FAQ"),
      import("./components/ContactUs"),
      import("./components/QuoteBaldwin"),
      import("./components/QuoteAtlas"),
      import("./components/QuoteAngelou"),
      document.fonts ? document.fonts.ready : Promise.resolve(),
    ])
      .catch(() => {})
      .then(() => {
        let lastHeight = -1;
        let steadyFrames = 0;

        const check = () => {
          if (cancelled) {
            return;
          }

          const height = document.documentElement.scrollHeight;

          if (height === lastHeight) {
            steadyFrames += 1;
          } else {
            lastHeight = height;
            steadyFrames = 0;
          }

          /* The height stopped changing. The layout is ready. */
          if (steadyFrames >= 4) {
            window.clearTimeout(safetyId);
            finish();
            return;
          }

          window.requestAnimationFrame(check);
        };

        window.requestAnimationFrame(check);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyId);

      if (root) {
        root.style.visibility = "";
      }
    };
  }, []);

  /* =========================================================
     HASH NAVIGATION

     Handles:
     - loading the website directly with a section hash
     - browser back/forward navigation
     - hash changes
  ========================================================= */

  useEffect(() => {
    let animationFrameId;
    let timeoutId;

    const scrollFromHash = () => {
      const { hash } = window.location;

      if (!hash) {
        return;
      }

      animationFrameId = window.requestAnimationFrame(() => {
        timeoutId = window.setTimeout(() => {
          scrollToHashSection(hash, {
            updateHistory: false,
          });
        }, 40);
      });
    };

    /* On reload the saved scroll position wins over the hash. */
    if (!isRestoring) {
      scrollFromHash();
    }

    window.addEventListener("hashchange", scrollFromHash);

    return () => {
      window.removeEventListener("hashchange", scrollFromHash);

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }

      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  /* Load the section code when the visitor starts to scroll. */
  useEffect(() => {
    let started = false;

    const preloadSections = () => {
      if (started) return;
      started = true;

      import("./components/WhatWeDo");
      import("./components/Examples");
      import("./components/Packages");
      import("./components/Process");
      import("./components/AboutUs");
      import("./components/Testimonials");
      import("./components/FAQ");
      import("./components/ContactUs");
      import("./components/QuoteBaldwin");
      import("./components/QuoteAtlas");
      import("./components/QuoteAngelou");

      window.removeEventListener("scroll", preloadSections);
      window.removeEventListener("wheel", preloadSections);
      window.removeEventListener("touchstart", preloadSections);
      window.removeEventListener("keydown", preloadSections);
    };

    window.addEventListener("scroll", preloadSections, { passive: true });
    window.addEventListener("wheel", preloadSections, { passive: true });
    window.addEventListener("touchstart", preloadSections, { passive: true });
    window.addEventListener("keydown", preloadSections);

    return () => {
      window.removeEventListener("scroll", preloadSections);
      window.removeEventListener("wheel", preloadSections);
      window.removeEventListener("touchstart", preloadSections);
      window.removeEventListener("keydown", preloadSections);
    };
  }, []);

  return (
    <>
      <ScrollProgressBar />

      <CustomCursor />

      <SiteNavbar />

      <ScrollFadeTransition
        from="#home"
        to="#quote"
      />

      <main id="main-content">
        <HomeHero />

        <QuoteReveal />

        <DeferredSection id="what-we-do" minHeight={900} immediate={isRestoring}>
          <WhatWeDo />
        </DeferredSection>

        <DeferredSection id="examples" minHeight={1200} immediate={isRestoring}>
          <Examples />
        </DeferredSection>

        <DeferredSection minHeight="100svh" immediate={isRestoring}>
          <QuoteBaldwin />
        </DeferredSection>

        <DeferredSection id="packages" minHeight={900} immediate={isRestoring}>
          <Packages />
        </DeferredSection>

        <DeferredSection id="process" minHeight={900} immediate={isRestoring}>
          <Process />
        </DeferredSection>

        <DeferredSection minHeight="100svh" immediate={isRestoring}>
          <QuoteAtlas />
        </DeferredSection>

        <DeferredSection id="about-us" minHeight={900} immediate={isRestoring}>
          <AboutUs />
        </DeferredSection>

        <DeferredSection id="testimonials" minHeight={700} immediate={isRestoring}>
          <Testimonials />
        </DeferredSection>

        <DeferredSection id="faq" minHeight={800} immediate={isRestoring}>
          <FAQ />
        </DeferredSection>

        <DeferredSection minHeight="100svh" immediate={isRestoring}>
          <QuoteAngelou />
        </DeferredSection>

        <DeferredSection id="contact-us" minHeight={900} immediate={isRestoring}>
          <ContactUs />
        </DeferredSection>
      </main>

      <Footer />

      <BackToTopButton />
    </>
  );
}
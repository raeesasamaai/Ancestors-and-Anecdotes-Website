import { lazy, useEffect } from "react";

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

export default function App() {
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
      const { hash } =
        window.location;

      if (!hash) {
        return;
      }

      /*
       * Give React and the page layout a moment to render
       * before calculating the target section position.
       */

      animationFrameId =
        window.requestAnimationFrame(() => {
          timeoutId =
            window.setTimeout(() => {
              scrollToHashSection(
                hash,
                {
                  updateHistory: false,
                },
              );
            }, 40);
        });
    };

    scrollFromHash();

    window.addEventListener(
      "hashchange",
      scrollFromHash,
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        scrollFromHash,
      );

      if (animationFrameId) {
        window.cancelAnimationFrame(
          animationFrameId,
        );
      }

      if (timeoutId) {
        window.clearTimeout(
          timeoutId,
        );
      }
    };
  }, []);

  return (
    <>
      {/* =====================================================
          GLOBAL UI
      ===================================================== */}

      <ScrollProgressBar />

      <CustomCursor />

      <SiteNavbar />

      {/* =====================================================
          HOME TO QUOTE TRANSITION
      ===================================================== */}

      <ScrollFadeTransition
        from="#home"
        to="#quote"
      />

      {/* =====================================================
          MAIN WEBSITE CONTENT

          SECTION ORDER:

          1. Home
          2. Quote
          3. What We Do
          4. Examples
          5. Packages
          6. Process
          7. About Us
          8. Testimonials
          9. FAQ
          10. Contact Us

          FinalCTA is intentionally NOT used.
      ===================================================== */}
      <main id="main-content">
        <HomeHero />

        <QuoteReveal />

        <DeferredSection id="what-we-do" minHeight={900}>
          <WhatWeDo />
        </DeferredSection>

        <DeferredSection id="examples" minHeight={1200}>
          <Examples />
        </DeferredSection>

        <DeferredSection minHeight="100svh">
          <QuoteBaldwin />
        </DeferredSection>

        <DeferredSection id="packages" minHeight={900}>
          <Packages />
        </DeferredSection>

        <DeferredSection id="process" minHeight={900}>
          <Process />
        </DeferredSection>

        <DeferredSection minHeight="100svh">
          <QuoteAtlas />
        </DeferredSection>

        <DeferredSection id="about-us" minHeight={900}>
          <AboutUs />
        </DeferredSection>

        <DeferredSection id="testimonials" minHeight={700}>
          <Testimonials />
        </DeferredSection>

        <DeferredSection id="faq" minHeight={800}>
          <FAQ />
        </DeferredSection>

        <DeferredSection minHeight="100svh">
          <QuoteAngelou />
        </DeferredSection>

        <DeferredSection id="contact-us" minHeight={900}>
          <ContactUs />
        </DeferredSection>
      </main>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />

      {/* =====================================================
          GLOBAL FLOATING CONTROLS
      ===================================================== */}

      <BackToTopButton />
    </>
  );
}

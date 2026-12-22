import { useEffect } from "react";

export default function ScrollFadeTransition({ from, to }) {
  useEffect(() => {
    const previousSection = document.querySelector(from);
    const nextSection = document.querySelector(to);

    if (!previousSection || !nextSection) {
      return undefined;
    }

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;

    const clear = () => {
      previousSection.style.opacity = "";
      nextSection.style.opacity = "";
    };

    const update = () => {
      frame = 0;

      if (!finePointer.matches || reducedMotion.matches) {
        clear();
        return;
      }

      const rect = nextSection.getBoundingClientRect();
      const start = window.innerHeight;
      const end = window.innerHeight * 0.2;
      const progress = Math.min(
        Math.max((start - rect.top) / (start - end), 0),
        1
      );

      previousSection.style.opacity = String(1 - progress);
      nextSection.style.opacity = String(0.5 + 0.5 * progress);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    finePointer.addEventListener("change", requestUpdate);
    reducedMotion.addEventListener("change", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      finePointer.removeEventListener("change", requestUpdate);
      reducedMotion.removeEventListener("change", requestUpdate);
      clear();
    };
  }, [from, to]);

  return null;
}
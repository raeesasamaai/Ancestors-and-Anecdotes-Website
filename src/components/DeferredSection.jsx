import { Suspense, useEffect, useRef, useState } from "react";

let refreshTimer = 0;

function scheduleRefresh() {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(async () => {
    const { ScrollTrigger } = await import("gsap/ScrollTrigger");
    ScrollTrigger.refresh();
  }, 150);
}

export default function DeferredSection({
  id,
  children,
  minHeight = 800,
}) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show || !ref.current) return undefined;

    if (!("IntersectionObserver" in window)) {
      setShow(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [show]);

  /* Ask GSAP to measure again when this box changes height.
     The first resize event is the first measure, so skip it.
     GSAP loads at this point, not at page open. */
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    let firstCall = true;

    const sizeObserver = new ResizeObserver(() => {
      if (firstCall) {
        firstCall = false;
        return;
      }
      scheduleRefresh();
    });

    sizeObserver.observe(element);
    return () => sizeObserver.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={ref}
      style={show ? undefined : { minHeight }}
    >
      {show ? <Suspense fallback={null}>{children}</Suspense> : null}
    </div>
  );
}
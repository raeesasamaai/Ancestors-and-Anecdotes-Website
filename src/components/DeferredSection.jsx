import { Suspense, useEffect, useRef, useState } from "react";

export default function DeferredSection({
  id,
  children,
  minHeight = 800,
  immediate = false,
}) {
  const ref = useRef(null);
  const [show, setShow] = useState(immediate);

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
      { rootMargin: "900px 0px" }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [show]);

  const placeholder = (
    <div
      aria-hidden="true"
      style={{
        minHeight,
        background: "#F5E6CC",
      }}
    />
  );

  return (
    <div id={id} ref={ref}>
      {show ? (
        <Suspense fallback={placeholder}>{children}</Suspense>
      ) : (
        placeholder
      )}
    </div>
  );
}
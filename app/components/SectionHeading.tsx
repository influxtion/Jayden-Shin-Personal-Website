"use client";

import { useEffect, useRef, useState } from "react";

export default function SectionHeading({ id, children }: { id?: string; children: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (!heading.current || !("IntersectionObserver" in window)) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setDrawn(true);
      observer.disconnect();
    }, { rootMargin: "0px 0px -40px 0px" });

    observer.observe(heading.current);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 id={id} ref={heading}>
      {children}
      <svg aria-hidden="true" className="underline" data-drawn={drawn}
        viewBox="0 0 180 10" preserveAspectRatio="none">
        {/* Trace the center of the original tapered mark, including the backstroke. */}
        <path d="M0 7.7 C37 3 100 1.2 147 2.5 L91 8.5 Q139 5 180 8.3"
          pathLength="1" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    </h2>
  );
}

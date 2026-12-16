"use client";

import { useEffect, useRef } from "react";

export function AboutReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        node.animate([{ opacity: 0.3, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], {
          duration: 420, easing: "ease-out",
        });
      }
      observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}

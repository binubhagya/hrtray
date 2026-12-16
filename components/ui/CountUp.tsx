"use client";

import { useEffect, useRef } from "react";

/** Counts from 0 to `value` over one second the first time it is scrolled into view. */
export function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      let start: number | undefined;
      const tick = (t: number) => {
        start ??= t;
        const p = Math.min((t - start) / 1000, 1);
        el.textContent = `${Math.round(value * p)}${suffix}`;
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix]);

  return <b ref={ref}>0</b>;
}

"use client";

import { useLayoutEffect, useRef } from "react";

const DURATION = 2300;

/**
 * A figure such as "500+" that counts up from 0 the first time it comes into view.
 * The page is built with the final figure, so it reads right without JavaScript,
 * and screen readers always get the final figure.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const match = /^(\D*)([\d,]+)(.*)$/.exec(value);
    if (!el || !match) return;
    const [, before, digits, after] = match;
    const target = Number(digits.replaceAll(",", ""));
    const show = (n: number) => {
      el.textContent = before + n.toLocaleString("en-US") + after;
    };
    show(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / DURATION, 1);
          show(Math.round(target * (1 - (1 - p) ** 3)));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);
  return (
    <b className={className}>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
      <span className="sr">{value}</span>
    </b>
  );
}

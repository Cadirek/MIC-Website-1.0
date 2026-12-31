"use client";

import { useEffect, useRef } from "react";
import { useSlide } from "@/components/banner";
import { FALL, WRITTEN, fireworks } from "@/lib/fireworks";

/**
 * The New Year slide of the home page banner: fireworks that write "Happy New Year 2027" in the night sky.
 * The lettering falls just before the banner moves on. While the banner waits, the lettering stays.
 * For visitors who prefer less motion the figures and the lettering fade in and out, without a flash or falling glitter.
 */
export function NewYear() {
  const ref = useRef<HTMLCanvasElement>(null);
  const show = useRef<ReturnType<typeof fireworks>>(null);
  const clock = useRef(0);
  const { current, moving } = useSlide();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    show.current = fireworks(canvas);
    const watch = new ResizeObserver(() => {
      show.current?.resize();
      show.current?.draw(clock.current);
    });
    watch.observe(canvas);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!current) clock.current = 0;
    if (!moving) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = ref.current?.closest(".bn")?.querySelector(".bn-dots [aria-current] i");
    /** Seconds until the banner moves on. */
    const left = () => {
      const fill = bar?.getAnimations()[0];
      return fill ? (Number(fill.effect?.getTiming().duration) - Number(fill.currentTime)) / 1000 : Infinity;
    };
    let last = performance.now();
    let fallen = 0;
    let frame = requestAnimationFrame(function step(now) {
      // The time of the first frame can lie a little before the start.
      const passed = Math.min(Math.max(now - last, 0) / 1000, 0.1);
      last = now;
      clock.current += passed;
      if (fallen || (clock.current > WRITTEN + 1 && left() < FALL)) fallen += passed;
      if (fallen > FALL + 0.4) {
        clock.current = 0;
        fallen = 0;
      }
      show.current?.draw(clock.current, fallen, calm);
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [current, moving]);

  return (
    <>
      <canvas className="bn-art" ref={ref} aria-hidden="true" />
      <h2 className="sr">Happy New Year 2027</h2>
    </>
  );
}

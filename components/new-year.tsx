"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSlide } from "@/components/banner";
import { FALL, WRITTEN, fireworks } from "@/lib/fireworks";

/** Below this many pictures a second the show is not worth watching, and the still picture takes over. */
const TOO_SLOW = 8;

const still = (src: string, width: number, height: number) =>
  getImageProps({ src, width, height, alt: "", unoptimized: true, fetchPriority: "high", loading: "eager" }).props;

type Show = ReturnType<typeof fireworks>;
/** Paints one moment of the show. False when the browser fails at it. */
function paint(show: Show, ...moment: Parameters<NonNullable<Show>["draw"]>) {
  try {
    show?.draw(...moment);
    return true;
  } catch {
    return false;
  }
}

/**
 * The New Year slide of the home page banner: fireworks that write "Happy New Year 2027" in the night sky.
 * A still picture of the finished lettering comes with the page, so the greeting is there while a phone still loads,
 * and stays if the show cannot run. The show lies over it as soon as the page is ready.
 * The lettering falls just before the banner moves on. While the banner waits, the lettering stays.
 * For visitors who prefer less motion the figures and the lettering fade in and out, without a flash or falling glitter.
 */
export function NewYear() {
  const ref = useRef<HTMLCanvasElement>(null);
  const show = useRef<Show>(null);
  const clock = useRef(0);
  const [stage, setStage] = useState<"waiting" | "playing" | "over">("waiting");
  const { current, moving } = useSlide();
  const over = stage === "over";

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    show.current = fireworks(canvas);
    const watch = new ResizeObserver(() => {
      show.current?.resize();
      paint(show.current, clock.current);
    });
    watch.observe(canvas);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!current) clock.current = 0;
    if (!moving || over || !show.current) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = ref.current?.closest(".bn")?.querySelector(".bn-dots [aria-current] i");
    /** Seconds until the banner moves on. */
    const left = () => {
      const fill = bar?.getAnimations()[0];
      return fill ? (Number(fill.effect?.getTiming().duration) - Number(fill.currentTime)) / 1000 : Infinity;
    };
    let last = performance.now();
    let fallen = 0;
    /** Pictures and seconds since the speed was last looked at. */
    let count = 0;
    let watched = 0;
    let frame = requestAnimationFrame(function step(now) {
      // The time of the first frame can lie a little before the start. After a long gap the page was in the background.
      const gap = Math.max(now - last, 0) / 1000;
      const passed = Math.min(gap, 0.25);
      last = now;
      count++;
      watched += gap;
      if (gap > 1 || watched > 2.5) {
        if (gap <= 1 && count / watched < TOO_SLOW) return setStage("over");
        count = watched = 0;
      }
      clock.current += passed;
      if (fallen || (clock.current > WRITTEN + 1 && left() < FALL)) fallen += passed;
      if (fallen > FALL + 0.4) {
        clock.current = 0;
        fallen = 0;
      }
      if (!paint(show.current, clock.current, fallen, calm)) return setStage("over");
      setStage("playing");
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [current, moving, over]);

  return (
    <>
      <picture className="bn-still">
        <source media="(max-width: 740px)" srcSet={still("/photos/new-year-phone.webp", 716, 860).src} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- the empty alt comes with the props; the heading says it all */}
        <img {...still("/photos/new-year.webp", 1737, 600)} />
      </picture>
      <canvas className={stage === "playing" ? "bn-art bn-play" : "bn-art"} ref={ref} aria-hidden="true" />
      <h2 className="sr">Happy New Year 2027</h2>
    </>
  );
}

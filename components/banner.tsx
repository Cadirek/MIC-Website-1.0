"use client";

import { Children, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useSay } from "@/components/lang";

/** How far a finger has to move sideways to change the slide, in pixels. */
const SWIPE = 45;

/** True once everything the page needs first has loaded. */
const useLoaded = () =>
  useSyncExternalStore(
    (changed) => {
      addEventListener("load", changed);
      return () => removeEventListener("load", changed);
    },
    () => document.readyState === "complete",
    () => false,
  );

/**
 * Banner at the top of the home page. Each child is one slide; `backs` are their blurred backdrops, in the same order.
 * The movement is all in styles/site.css: the bar under the banner fills up, and the next slide comes when it is full.
 * It waits until the page has loaded, while the mouse or keyboard is on the banner, or when the banner is out of view.
 * For visitors who prefer less motion the slides still change, but nothing moves.
 * Only the slides next to the current one ("near") load their photos, once the page itself has loaded.
 */
export function Banner({ label, backs, children }: { label: string; backs: ReactNode[]; children: ReactNode }) {
  const t = useSay();
  const root = useRef<HTMLDivElement>(null);
  const finger = useRef({ x: 0, y: 0 });
  const [{ current, last }, setShown] = useState({ current: 0, last: -1 });
  const [away, setAway] = useState(false);
  const loaded = useLoaded();
  const slides = Children.toArray(children);
  const count = slides.length;

  const show = (index: number) => {
    const next = (index + count) % count;
    if (next !== current) setShown({ current: next, last: current });
  };

  const place = (index: number) => {
    if (index === current) return " on-now";
    if (index === last) return " on-last";
    const gap = Math.abs(index - current);
    return loaded && (gap === 1 || gap === count - 1) ? " near" : "";
  };

  useEffect(() => {
    if (!root.current) return;
    const watch = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting), {
      rootMargin: "-100px 0px 0px",
    });
    watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  return (
    <div
      className={away || !loaded ? "bn bn-away" : "bn"}
      ref={root}
      role="region"
      aria-roledescription={t("แบนเนอร์เลื่อน", "carousel")}
      aria-label={label}
    >
      <div className="bn-back" aria-hidden="true">
        {backs.map((back, i) => (
          <div className={`bn-blur${place(i)}`} key={i}>
            {back}
          </div>
        ))}
      </div>
      <div className="wrap">
        <div
          className="bn-box"
          onTouchStart={({ touches }) => {
            finger.current = { x: touches[0].clientX, y: touches[0].clientY };
          }}
          onTouchEnd={({ changedTouches }) => {
            const x = changedTouches[0].clientX - finger.current.x;
            const y = changedTouches[0].clientY - finger.current.y;
            if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y)) show(current + (x < 0 ? 1 : -1));
          }}
        >
          <div className="bn-row">
            {slides.map((slide, i) => (
              <div
                className={`bn-slide${place(i)}`}
                key={i}
                role="group"
                aria-roledescription={t("ภาพ", "slide")}
                aria-label={t(`ภาพที่ ${i + 1} จาก ${count}`, `${i + 1} of ${count}`)}
              >
                {slide}
              </div>
            ))}
          </div>
          <button
            className="bn-go"
            type="button"
            aria-label={t("ภาพก่อนหน้า", "Previous")}
            onClick={() => show(current - 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 5-7 7 7 7" />
            </svg>
          </button>
          <button className="bn-go" type="button" aria-label={t("ภาพถัดไป", "Next")} onClick={() => show(current + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="bn-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={t(`ไปภาพที่ ${i + 1}`, `Go to slide ${i + 1}`)}
              aria-current={i === current ? "true" : undefined}
              onClick={() => show(i)}
            >
              <span className="bn-bar">
                <i onAnimationEnd={() => show(current + 1)} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

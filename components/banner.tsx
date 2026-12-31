"use client";

import { Children, createContext, use, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useSay } from "@/components/lang";
import { Photo, type PhotoName } from "@/components/media";

/** How far a finger has to move sideways to change the slide, in pixels. */
const SWIPE = 45;

/** What a slide with its own movement needs to know: is it the slide on show, and is the banner in view as well? */
const SlideContext = createContext({ current: false, moving: false });
export const useSlide = () => use(SlideContext);

const never = () => () => {};

/**
 * Banner at the top of the home page. Each child is one slide; `photos` are their blurred backdrops, in the same order.
 * A slide without a photo gets a plain night sky as its backdrop.
 * Only the first slide comes with the page. The others follow when the page is ready, so that their photos do not hold
 * it up on a phone.
 * The movement is all in styles/site.css: the bar under the banner fills up, and the next slide comes when it is full.
 * It waits while the mouse or keyboard is on the banner, or when the banner is out of view.
 * For visitors who prefer less motion the slides still change, but nothing moves.
 */
export function Banner({
  label,
  photos,
  children,
}: {
  label: string;
  photos: (PhotoName | null)[];
  children: ReactNode;
}) {
  const t = useSay();
  const root = useRef<HTMLDivElement>(null);
  const finger = useRef({ x: 0, y: 0 });
  const [{ current, last }, setShown] = useState({ current: 0, last: -1 });
  const [away, setAway] = useState(false);
  const ready = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const slides = Children.toArray(children);
  const count = slides.length;

  const show = (index: number) => {
    const next = (index + count) % count;
    if (next !== current) setShown({ current: next, last: current });
  };

  // The first slide gets its full time from the moment the page is ready. On a slow phone it may be up before that.
  useEffect(() => {
    const bar = root.current?.querySelector(".bn-dots [aria-current] i")?.getAnimations()[0];
    if (bar) bar.currentTime = 0;
  }, []);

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
      className={away ? "bn bn-away" : "bn"}
      ref={root}
      role="region"
      aria-roledescription={t("แบนเนอร์เลื่อน", "carousel")}
      aria-label={label}
    >
      <div className="bn-back" aria-hidden="true">
        {photos.map((name, i) => (
          <div key={name ?? i} className={i === current ? "on-now" : undefined}>
            {name && (ready || i === 0) && <Photo name={name} alt="" sizes="64px" eager />}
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
                className={`bn-slide${i === current ? " on-now" : i === last ? " on-last" : ""}`}
                key={photos[i] ?? i}
                role="group"
                aria-roledescription={t("ภาพ", "slide")}
                aria-label={t(`ภาพที่ ${i + 1} จาก ${count}`, `${i + 1} of ${count}`)}
              >
                <SlideContext value={{ current: i === current, moving: i === current && !away }}>
                  {(ready || i === 0) && slide}
                </SlideContext>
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
          {photos.map((name, i) => (
            <button
              key={name ?? i}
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

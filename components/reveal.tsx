"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

const CARDS =
  ".stats,.tile,.svc article,.steps li,.reel-wrap,.work,.flow li,.case,.quote,.join,.post,.ct,.srow,.posg>div,.shots .pic,.plan li,.paper,.et,.q4>div,.gan,.ops>div,.bf,.sumc,.tri,.pair a,.aim,.way>li,.vows>div,.gist,.tm>div,.reg .fx,.feat,.jlist details,.apw,.rcs a,.map,.cta,.law";

/** Cards fade up once as they enter the screen. Skipped for visitors who prefer less motion. */
export function Reveal() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...document.querySelectorAll<HTMLElement>(`main :is(${CARDS})`)];
    const timers: ReturnType<typeof setTimeout>[] = [];
    const finish = (card: HTMLElement) => {
      card.classList.remove("rv", "in");
      card.style.removeProperty("--d");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.classList.add("in");
          timers.push(setTimeout(() => finish(target as HTMLElement), 1200));
        }
      },
      { threshold: 0.08 },
    );
    for (const card of cards) {
      const place = [...(card.parentElement?.children ?? [])].indexOf(card) % 4;
      card.style.setProperty("--d", `${place * 70}ms`);
      card.classList.add("rv");
      observer.observe(card);
    }
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      cards.forEach(finish);
    };
  }, [pathname]);
  return null;
}

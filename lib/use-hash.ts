"use client";

import { useSyncExternalStore } from "react";

/*
 * Follows the part of the address after "#", for tabs and rows that a link can open, such as /careers#apply.
 * Links between parts of one page do not always tell the browser that "#" changed, so clicks are watched too.
 * "visit" goes up each time, which lets a second click on the same link open its tab again.
 */
let visit = 0;
let clicked: { path: string; hash: string } | null = null;
const listeners = new Set<() => void>();

const notify = () => {
  visit += 1;
  listeners.forEach((listener) => listener());
};
const onAddress = () => {
  clicked = null;
  notify();
};
const onClick = (event: MouseEvent) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.button) return;
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link?.hash || link.origin !== location.origin || link.pathname !== location.pathname) return;
  clicked = { path: link.pathname, hash: link.hash };
  notify();
};

const subscribe = (listener: () => void) => {
  if (!listeners.size) {
    addEventListener("hashchange", onAddress);
    addEventListener("popstate", onAddress);
    document.addEventListener("click", onClick, true);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    removeEventListener("hashchange", onAddress);
    removeEventListener("popstate", onAddress);
    document.removeEventListener("click", onClick, true);
    clicked = null;
  };
};

const snapshot = () => {
  const hash = clicked?.path === location.pathname ? clicked.hash : location.hash;
  return `${visit}${hash || "#"}`;
};

export function useHash() {
  const value = useSyncExternalStore(subscribe, snapshot, () => "0#");
  return { key: value, hash: value.slice(value.indexOf("#") + 1) };
}

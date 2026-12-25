"use client";

import { useSyncExternalStore } from "react";

/* Positions the visitor bookmarked. They stay in this browser only; nothing is sent to MIC. */
const KEY = "mic-saved-jobs";
const listeners = new Set<() => void>();
/** Used when the browser blocks storage: the bookmarks last until the page is reloaded. */
let unsaved = "";

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? unsaved;
  } catch {
    return unsaved;
  }
};

const toggle = (id: string) => {
  const ids = read().split(" ").filter(Boolean);
  const next = (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]).join(" ");
  try {
    localStorage.setItem(KEY, next);
  } catch {
    unsaved = next;
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    removeEventListener("storage", listener);
  };
};

export function useSavedJobs() {
  const value = useSyncExternalStore(subscribe, read, () => "");
  return { saved: value.split(" ").filter(Boolean), toggle };
}

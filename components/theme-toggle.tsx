"use client";

import { useSay } from "@/components/lang";

import { useEffect } from "react";
import { THEME_COLOR, THEME_KEY, type Theme } from "@/lib/theme";
import { Icon } from "./icon";

const root = () => document.documentElement;
const current = (): Theme => (root().dataset.theme === "light" ? "light" : "dark");

const apply = (theme: Theme) => {
  if (theme === "light") root().dataset.theme = "light";
  else delete root().dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
};

const toggle = () => {
  const next = current() === "light" ? "dark" : "light";
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !calm) document.startViewTransition(() => apply(next));
  else apply(next);
};

/** Switches between dark and light mode. The choice is remembered in this browser and followed by other open tabs. */
export function ThemeToggle() {
  const t = useSay();
  useEffect(() => {
    apply(current());
    const follow = (event: StorageEvent) => {
      if (event.key === THEME_KEY) apply(event.newValue === "dark" ? "dark" : "light");
    };
    addEventListener("storage", follow);
    return () => removeEventListener("storage", follow);
  }, []);

  return (
    <button
      type="button"
      className="mode"
      aria-label={t("สลับโหมดสว่างและโหมดมืด", "Switch between light and dark mode")}
      title={t("สลับโหมดสว่าง/มืด", "Light/dark mode")}
      onClick={toggle}
    >
      <Icon name="sun" />
      <Icon name="moon" />
    </button>
  );
}

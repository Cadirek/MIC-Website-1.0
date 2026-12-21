"use client";

import { createContext, use, useState, type KeyboardEvent, type ReactNode } from "react";
import { useHash } from "@/lib/use-hash";

const TabContext = createContext<{ active: string; choose: (id: string) => void } | null>(null);

const useTabs = () => {
  const tabs = use(TabContext);
  if (!tabs) throw new Error("Tab parts must be inside <TabSet>");
  return tabs;
};

/**
 * Wraps the buttons and the panels of one group of tabs.
 * "links" maps the part after # in an address to the tab it opens.
 */
export function TabSet({
  first,
  links = {},
  children,
}: {
  first: string;
  links?: Record<string, string>;
  children: ReactNode;
}) {
  const { key, hash } = useHash();
  const [picked, setPicked] = useState<{ key: string; id: string } | null>(null);
  const active = picked?.key === key ? picked.id : (links[hash] ?? picked?.id ?? first);
  return <TabContext value={{ active, choose: (id) => setPicked({ key, id }) }}>{children}</TabContext>;
}

export function TabList({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const tabs = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")];
    const at = tabs.findIndex((tab) => tab === document.activeElement);
    if (!step || at < 0) return;
    event.preventDefault();
    const next = tabs[(at + step + tabs.length) % tabs.length];
    next.click();
    next.focus();
  };
  return (
    <div className={className} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {children}
    </div>
  );
}

export function Tab({ id, children }: { id: string; children: ReactNode }) {
  const { active, choose } = useTabs();
  const on = active === id;
  return (
    <button
      type="button"
      role="tab"
      id={`tab-${id}`}
      aria-controls={`panel-${id}`}
      aria-selected={on}
      tabIndex={on ? 0 : -1}
      onClick={(event) => {
        choose(id);
        const button = event.currentTarget;
        const list = button.parentElement;
        if (list && list.scrollWidth > list.clientWidth)
          list.scrollTo({ left: button.offsetLeft - 16, behavior: "smooth" });
      }}
    >
      {children}
    </button>
  );
}

export function TabPanel({ id, children }: { id: string; children: ReactNode }) {
  const { active } = useTabs();
  return (
    <div role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={active !== id}>
      {children}
    </div>
  );
}

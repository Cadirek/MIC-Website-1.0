"use client";

import { createContext, use, type ReactNode } from "react";
import { say, type Lang } from "@/lib/lang";

const LangContext = createContext<Lang>("th");

export const LangProvider = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <LangContext value={lang}>{children}</LangContext>
);
export const useLang = () => use(LangContext);
export const useSay = () => say(useLang());

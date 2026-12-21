"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { localPath } from "@/lib/lang";
import { useLang } from "./lang";

/** Use this instead of next/link. Write the Thai address; English pages add /en by themselves. */
export function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const lang = useLang();
  const address =
    typeof href === "string" ? localPath(lang, href) : { ...href, pathname: localPath(lang, href.pathname ?? "") };
  return <NextLink href={address} {...rest} />;
}

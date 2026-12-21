import { notFound } from "next/navigation";

export const instant = false;

/* Any address without a page of its own shows not-found.tsx in the right language. */
export default function Page() {
  notFound();
}

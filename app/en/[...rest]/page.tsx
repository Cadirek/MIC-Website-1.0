import { notFound } from "next/navigation";
import { NotFoundPage } from "@/views/not-found";

/* Written out as 404.html, the file Cloudflare shows for an address that does not exist. */
export const generateStaticParams = () => [{ rest: ["404"] }];

/* Any address without a page of its own shows not-found.tsx in the right language. */
export default async function Page({ params }: { params: Promise<{ rest: string[] }> }) {
  const { rest } = await params;
  if (rest[0] === "404") return <NotFoundPage lang="en" />;
  notFound();
}

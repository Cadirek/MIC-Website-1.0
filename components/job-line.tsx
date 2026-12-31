"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { COMPANY } from "@/content/company";
import { useHash } from "@/lib/use-hash";
import { LineLink } from "./line-link";

/** The LINE ID that takes applications for a position. */
export type JobLine = { id: string; title: string; line: string };

type Props = { jobs: JobLine[]; named?: boolean; children: string };

function FollowJob({ jobs, named, children }: Props) {
  const { hash } = useHash();
  const param = useSearchParams().get("job");
  const linked = jobs.find((job) => job.id === hash) ?? jobs.find((job) => job.id === param);
  // With nothing chosen, the form and the details show the first position.
  const job = linked ?? (named && param !== "any" ? jobs[0] : undefined);
  return (
    <>
      <LineLink id={job?.line}>{children}</LineLink>
      {named && (
        <p className="small jline">
          {job && `${job.title} · `}LINE ID: {job?.line ?? COMPANY.jobLine}
        </p>
      )}
    </>
  );
}

/** A LINE button that follows the position in the address. "named" also shows which position and LINE ID it is for. */
export function JobLineLink(props: Props) {
  return (
    <Suspense fallback={<LineLink>{props.children}</LineLink>}>
      <FollowJob {...props} />
    </Suspense>
  );
}

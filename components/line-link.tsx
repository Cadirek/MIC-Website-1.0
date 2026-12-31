import { COMPANY } from "@/content/company";

/** Opens a LINE account that takes job applications. */
export function LineLink({ id = COMPANY.jobLine, children }: { id?: string; children: string }) {
  return (
    <a className="btn b-line" href={`https://line.me/ti/p/~${id}`} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

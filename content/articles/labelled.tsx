import type { ReactNode } from "react";

/** A list item that starts with a bold label. */
export type Item = [label: string, text: ReactNode];

/** The <li> elements for a list of labelled items. A plain function, so that <Thai> can see the text. */
export const lines = (items: Item[]) =>
  items.map(([label, text]) => (
    <li key={label}>
      <strong>{label}</strong> {text}
    </li>
  ));

/** The same for a list of sentences without a label. */
export const plainLines = (items: ReactNode[]) => items.map((text, i) => <li key={i}>{text}</li>);

/** A list item with a bold label and its own labelled points below it. */
export type Stage = [label: string, points: Item[]];

/** The <li> elements for a list of stages. */
export const stages = (items: Stage[]) =>
  items.map(([label, points]) => (
    <li key={label}>
      <strong>{label}</strong>
      <ul>{lines(points)}</ul>
    </li>
  ));

/** A linked source, with an optional note after the link. */
export type Source = [name: string, href: string, note?: string];

/** The <li> elements for the reference list at the end of an article. */
export const sources = (items: Source[]) =>
  items.map(([name, href, note]) => (
    <li key={href}>
      <a href={href} target="_blank" rel="noopener">
        {name}
      </a>
      {note && ` ${note}`}
    </li>
  ));

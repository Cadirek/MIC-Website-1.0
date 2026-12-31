import type { ReactNode } from "react";

/*
 * Line drawing for the About page, drawn for MIC. Each part is placed with its own "at", measured from the middle
 * of the face. Colours that change in dark mode (--ink, --hair) are in styles/pages.css.
 */
type Point = [number, number];

const BLUE = "#0070eb";
const WHITE = "#fff";
const HAIR = "var(--hair)";

const At = ({ at: [x, y], turn = 0, children }: { at: Point; turn?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y})${turn ? ` rotate(${turn})` : ""}`}>{children}</g>
);

/** Body, neck and face. The hair goes on top, and behind for long hair. */
function Figure({ at, shirt, look = 0, hair, back }: FigureProps) {
  return (
    <At at={at}>
      {back}
      <path fill={shirt} d="M-15 58C-52 68-80 80-88 140L-96 300H96L88 140C80 80 52 68 15 58C8 76-8 76-15 58Z" />
      <path fill={WHITE} d="M-15 38V62C-8 78 8 78 15 62V38Z" />
      <path fill={WHITE} d="M-36-10C-37 28-20 50 0 50C20 50 37 28 36-10C34-52-34-52-36-10Z" />
      {hair}
      <g transform={`translate(${look} 0)`} strokeWidth="3">
        <circle cx="-13" cy="6" r="2.2" fill="var(--ink)" />
        <circle cx="13" cy="6" r="2.2" fill="var(--ink)" />
        <path d="M-19-6q6-5 12-1M7-7q6-4 12 1M1 10q5 8-3 10" />
        <path fill="var(--ink)" d="M-11 27q11 3 22 0q-2 13-11 13t-11-13Z" />
        <g fill={BLUE} stroke="none" opacity=".22">
          <ellipse cx="-22" cy="19" rx="6" ry="4" />
          <ellipse cx="22" cy="19" rx="6" ry="4" />
        </g>
      </g>
    </At>
  );
}
type FigureProps = {
  at: Point;
  shirt: string;
  look?: number;
  hair: ReactNode;
  back?: ReactNode;
};

const fringe = <path fill={HAIR} d="M-39 6C-44-36-18-54 2-52C32-52 42-28 39 6C32-6 22-18 13-30C-2-14-22-6-39 6Z" />;
const longHair = (
  <path
    fill={HAIR}
    stroke={HAIR}
    d="M0-62C-54-62-60-14-57 24C-55 48-66 62-50 66C-20 72 20 72 50 66C66 62 55 48 57 24C60-14 54-62 0-62Z"
  />
);

/** A sleeve: a wide line in the ink colour with a narrower one on top. The circle hides the seam at the shoulder. */
function Arm({ d, shirt, width, shoulder: [x, y] }: { d: string; shirt: string; width: number; shoulder: Point }) {
  return (
    <>
      <path d={d} strokeWidth={width + 8} />
      <path d={d} stroke={shirt} strokeWidth={width} />
      <circle cx={x} cy={y} r={width / 2 + 7} fill={shirt} stroke="none" />
    </>
  );
}

const Hand = ({ at: [x, y], r = 13 }: { at: Point; r?: number }) => <circle cx={x} cy={y} r={r} fill={WHITE} />;

const NOTES = {
  done: <path stroke={BLUE} strokeWidth="6" d="M-13 1L-4 11L14-10" />,
  people: (
    <>
      <circle cx="-7" cy="-7" r="6" />
      <circle cx="10" cy="-5" r="5" />
      <path d="M-18 14c0-14 22-14 22 0M8 6c8-1 11 4 11 8" />
    </>
  ),
  star: <path fill={BLUE} d="M0-15L4.5-4.5 16-3.5 7 4 10 15 0 9-10 15-7 4-16-3.5-4.5-4.5Z" />,
};
function Note({ at, turn, show }: { at: Point; turn: number; show: keyof typeof NOTES }) {
  return (
    <At at={at} turn={turn}>
      <rect x="-31" y="-31" width="62" height="62" rx="11" fill={WHITE} />
      <g strokeWidth="3">{NOTES[show]}</g>
    </At>
  );
}

const LINE = {
  className: "lineart",
  fill: "none",
  stroke: "var(--ink)",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Someone with a staff card holding up a note, for the invitation to apply. */
export function WelcomeArt() {
  return (
    <svg viewBox="0 0 390 260" aria-hidden="true" {...LINE}>
      <ellipse cx="190" cy="230" rx="170" ry="90" fill={BLUE} stroke="none" opacity=".12" />
      <Figure at={[176, 124]} shirt={BLUE} look={3} hair={fringe} back={longHair} />
      <Arm shirt={BLUE} width={30} shoulder={[236, 244]} d="M242 240Q298 222 288 128" />
      <Note at={[292, 62]} turn={10} show="done" />
      <Hand at={[288, 116]} r={14} />
      <Note at={[346, 170]} turn={-10} show="star" />
      <Note at={[52, 84]} turn={-12} show="people" />
      <path stroke={WHITE} strokeWidth="5" d="M150 190L172 236M202 190L180 236" />
      <rect x="157" y="230" width="38" height="28" rx="6" fill={WHITE} />
      <path strokeWidth="3" d="M167 244h18" />
    </svg>
  );
}

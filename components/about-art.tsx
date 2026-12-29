import type { ReactNode } from "react";

/*
 * Line drawings for the About page, drawn for MIC. Each part is placed with its own "at", measured from the middle
 * of the face. Colours that change in dark mode (--ink, --hair, --free) are in styles/pages.css.
 */
type Point = [number, number];

const BLUE = "#0070eb";
const PALE = "#cfe3fb";
const WHITE = "#fff";
const HAIR = "var(--hair)";
const FREE = "var(--free)";

const At = ({ at: [x, y], turn = 0, children }: { at: Point; turn?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y})${turn ? ` rotate(${turn})` : ""}`}>{children}</g>
);

/** Body, neck and face. The hair goes on top, or behind for long hair. */
function Figure({ at, shirt, ears, open, look = 0, stripes, hair, back }: FigureProps) {
  return (
    <At at={at}>
      {back}
      <path fill={shirt} d="M-15 58C-52 68-80 80-88 140L-96 300H96L88 140C80 80 52 68 15 58C8 76-8 76-15 58Z" />
      {stripes && <path strokeWidth="3" d="M-70 96H70M-82 118H82M-87 140H87" />}
      <path fill={WHITE} d="M-15 38V62C-8 78 8 78 15 62V38Z" />
      {ears && (
        <>
          <ellipse fill={WHITE} cx="-37" cy="8" rx="7" ry="10" />
          <ellipse fill={WHITE} cx="37" cy="8" rx="7" ry="10" />
        </>
      )}
      <path fill={WHITE} d="M-36-10C-37 28-20 50 0 50C20 50 37 28 36-10C34-52-34-52-36-10Z" />
      {hair}
      <g transform={`translate(${look} 0)`} strokeWidth="3">
        <circle cx="-13" cy="6" r="2.2" fill="var(--ink)" />
        <circle cx="13" cy="6" r="2.2" fill="var(--ink)" />
        <path d="M-19-6q6-5 12-1M7-7q6-4 12 1M1 10q5 8-3 10" />
        {open ? <path fill="var(--ink)" d="M-11 27q11 3 22 0q-2 13-11 13t-11-13Z" /> : <path d="M-11 29q11 10 22 0" />}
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
  ears?: boolean;
  open?: boolean;
  look?: number;
  stripes?: boolean;
  hair: ReactNode;
  back?: ReactNode;
};

const shortHair = (
  <path
    fill={HAIR}
    d="M-39 2C-50-36-34-66-4-64C6-74 52-62 39 2C36-10 34-20 27-27C8-16-12-18-22-30C-32-22-35-10-39 2Z"
  />
);
const fringe = <path fill={HAIR} d="M-39 6C-44-36-18-54 2-52C32-52 42-28 39 6C32-6 22-18 13-30C-2-14-22-6-39 6Z" />;
const longHair = (
  <path
    fill={HAIR}
    stroke={HAIR}
    d="M0-62C-54-62-60-14-57 24C-55 48-66 62-50 66C-20 72 20 72 50 66C66 62 55 48 57 24C60-14 54-62 0-62Z"
  />
);
const headset = (
  <>
    <path stroke={BLUE} strokeWidth="6" d="M-42 2C-52-80 52-80 42 2" />
    <g strokeWidth="3">
      <rect x="-49" y="-4" width="14" height="26" rx="7" fill={BLUE} />
      <rect x="35" y="-4" width="14" height="26" rx="7" fill={BLUE} />
      <path d="M-42 22q2 18 22 18" />
    </g>
  </>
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
  calendar: <path d="M-15-9H15M-15-15H15V15H-15ZM-7-20V-12M7-20V-12M-7 0h1M6 0h1M-7 8h1M6 8h1" />,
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
function Note({ at, turn, show, fill = WHITE }: { at: Point; turn: number; show: keyof typeof NOTES; fill?: string }) {
  return (
    <At at={at} turn={turn}>
      <rect x="-31" y="-31" width="62" height="62" rx="11" fill={fill} />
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

/** Three people planning at a desk: one with a laptop, one with a megaphone, one with a headset. */
export function PlanningArt({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 650 416" role="img" aria-label={label} {...LINE}>
      <ellipse cx="310" cy="300" rx="290" ry="130" fill={BLUE} stroke="none" opacity=".1" />
      <Note at={[62, 104]} turn={-10} show="calendar" />
      <Note at={[190, 64]} turn={7} show="people" fill={PALE} />
      <Note at={[590, 100]} turn={11} show="done" />
      <path
        stroke={BLUE}
        strokeWidth="3"
        strokeDasharray="1 10"
        d="M98 92q26-24 54-24M226 66q20 4 32 18M552 96q-22-14-44-10"
      />

      <Figure at={[312, 166]} shirt={BLUE} ears open look={2} hair={shortHair} />
      <Arm shirt={BLUE} width={30} shoulder={[372, 282]} d="M378 278Q428 258 416 166" />
      <At at={[412, 120]} turn={-26}>
        <path fill={WHITE} d="M-8 14L-2 36H10L6 14Z" />
        <path fill={WHITE} d="M-26-13H4L46-34V34L4 13H-26C-38 13-38-13-26-13ZM4-13V13" />
        <path stroke={BLUE} strokeWidth="9" d="M46-34V34" />
        <path stroke={FREE} d="M62-14L78-22M64 0H82M62 14L78 22" />
      </At>
      <Hand at={[416, 152]} r={14} />

      <Figure at={[150, 222]} shirt={WHITE} look={4} stripes hair={fringe} back={longHair} />
      <Figure
        at={[502, 226]}
        shirt={PALE}
        ears
        look={-4}
        hair={
          <>
            {fringe}
            {headset}
          </>
        }
      />
      <Arm shirt={WHITE} width={26} shoulder={[86, 340]} d="M82 350Q66 400 130 400" />
      <Arm shirt={PALE} width={26} shoulder={[566, 344]} d="M570 354Q586 404 510 400" />

      <path fill={WHITE} d="M160 330H278Q286 330 287 338L296 412H148L153 338Q153 330 160 330Z" />
      <circle cx="221" cy="370" r="9" fill={BLUE} stroke="none" />
      <Hand at={[140, 400]} />
      <path fill={WHITE} d="M384 406L404 374H480L468 406Z" />
      <path strokeWidth="3" d="M414 385h42M408 395h34" />
      <path stroke={BLUE} strokeWidth="7" d="M498 398L470 382" />
      <Hand at={[504, 400]} />
      <path fill={BLUE} d="M598 410V378H626V410Z" />
      <path stroke={FREE} d="M628 386q12 0 12 8t-12 8" />
      <path stroke={FREE} strokeWidth="3" d="M606 368q-5-7 0-13M618 368q-5-7 0-13" />
      <path stroke={FREE} strokeWidth="5" d="M6 412H644" />
    </svg>
  );
}

/** Someone with a staff card holding up a note, for the invitation to apply. */
export function WelcomeArt() {
  return (
    <svg viewBox="0 0 390 260" aria-hidden="true" {...LINE}>
      <ellipse cx="190" cy="230" rx="170" ry="90" fill={BLUE} stroke="none" opacity=".12" />
      <Figure at={[176, 124]} shirt={BLUE} open look={3} hair={fringe} back={longHair} />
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

/* Large icons on a 48 x 48 grid. The second path is in the brand colour. */
const DUO = {
  target: ["M5 26a17 17 0 1 0 34 0a17 17 0 1 0-34 0M13 26a9 9 0 1 0 18 0a9 9 0 1 0-18 0", "M22 26L40 8M34 7v7h7"],
  flag: ["M10 44V6M10 8c9-5 15 5 27 0v20c-12 5-18-5-27 0", "M18 18l5 5 8-9"],
  people: ["M10 15a8 8 0 1 0 16 0a8 8 0 1 0-16 0M4 42c0-18 28-18 28 0", "M32 8a8 8 0 0 1 0 14M37 28c5 3 7 8 7 14"],
  mega: ["M8 20h8L34 9v30L16 28H8a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3ZM13 28l4 13h5l-3-12", "M40 17c4 4 4 10 0 14"],
  paper: ["M10 6h20l8 8v28H10ZM30 6v8h8", "M17 27l5 5 9-10"],
  link: [
    "M18 12a6 6 0 1 0 12 0a6 6 0 1 0-12 0M4 34a6 6 0 1 0 12 0a6 6 0 1 0-12 0M32 34a6 6 0 1 0 12 0a6 6 0 1 0-12 0",
    "M20 17l-7 12M28 17l7 12M16 34h16",
  ],
  shield: ["M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11Z", "M17 24l5 5 9-10"],
} as const;
export type DuoName = keyof typeof DUO;

export function DuoIcon({ name }: { name: DuoName }) {
  const [main, accent] = DUO[name];
  return (
    <svg
      className="duo-i"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={main} />
      <path d={accent} stroke="var(--accent)" />
    </svg>
  );
}

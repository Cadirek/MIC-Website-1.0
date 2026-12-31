// Draws the illustrations in public/scenes. Run after editing: node scripts/draw-scenes.mjs
import { writeFileSync } from "node:fs";

const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- Illustrations: drawn in code, blue and cyan palette ---------- */
const svg = (w, h, inner, al = "xMidYMid") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="${al} slice">${inner}</svg>`;
const lg = (id, a, b, x2 = 0, y2 = 1, oa = 1, ob = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></linearGradient>`;

const P = (x, y, s, o) => {
  const { sk, hr, tp, pt, st = "short", bd = 1 } = o;
  const hair =
    st === "long"
      ? `<path d="M-20 -196Q-23 -224 0 -224Q23 -224 20 -196L23 -164Q12 -168 11 -186Q0 -207 -11 -186Q-12 -168 -23 -164Z" fill="${hr}"/>`
      : st === "bun"
        ? `<circle cx="0" cy="-226" r="8" fill="${hr}"/><path d="M-19 -198Q-20 -221 0 -221Q20 -221 19 -198Q12 -210 0 -210Q-12 -210 -19 -198Z" fill="${hr}"/>`
        : `<path d="M-19 -198Q-20 -222 0 -222Q20 -222 19 -198Q13 -211 0 -211Q-13 -211 -19 -198Z" fill="${hr}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
<ellipse cx="3" cy="1" rx="30" ry="6" fill="#000" opacity=".3"/>
<rect x="-14" y="-88" width="12" height="86" rx="5" fill="${pt}"/><rect x="2" y="-88" width="12" height="86" rx="5" fill="${pt}"/>
<rect x="-16" y="-7" width="15" height="7" rx="3" fill="#05080f"/><rect x="1" y="-7" width="15" height="7" rx="3" fill="#05080f"/>
<rect x="-33" y="-164" width="11" height="68" rx="5.5" fill="${tp}"/><rect x="22" y="-164" width="11" height="68" rx="5.5" fill="${tp}"/><rect x="22" y="-164" width="11" height="68" rx="5.5" fill="#000" opacity=".14"/>
<circle cx="-27.5" cy="-95" r="6" fill="${sk}"/><circle cx="27.5" cy="-95" r="6" fill="${sk}"/>
<path d="M-24 -86V-150Q-24 -172 0 -172Q24 -172 24 -150V-86Z" fill="${tp}"/>
<path d="M7 -171Q24 -168 24 -150V-86H11Z" fill="#000" opacity=".12"/>
<path d="M-24 -150Q-24 -172 0 -172" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none"/>
<rect x="-6" y="-184" width="12" height="14" fill="${sk}"/>
<circle cx="0" cy="-198" r="19" fill="${sk}"/>
<path d="M3 -216Q19 -213 19 -198Q19 -185 7 -180Q14 -193 3 -216Z" fill="#000" opacity=".09"/>
${hair}
${bd ? '<path d="M-8 -171L0 -150L8 -171" stroke="#00bfff" stroke-width="2.4" fill="none"/><rect x="-6" y="-151" width="12" height="15" rx="2" fill="#fff" stroke="#b9d4ee"/>' : ""}
</g>`;
};

const office = (id) =>
  svg(
    640,
    320,
    `<defs>${lg(id + "a", "#0f5fd0", "#05204a")}${lg(id + "b", "#d6ecff", "#d6ecff", 0, 1, 0.2, 0.04)}</defs>
<rect width="640" height="320" fill="url(#${id}a)"/>
${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${14 + i * 79}" y="24" width="64" height="196" rx="4" fill="url(#${id}b)"/>`).join("")}
<polygon points="0,0 240,0 480,320 180,320" fill="#fff" opacity=".06"/>
<rect y="232" width="640" height="88" fill="#041531"/><rect y="232" width="640" height="3" fill="#7fd9ff" opacity=".35"/>
<rect x="34" y="188" width="30" height="46" rx="4" fill="#dfeaf8"/><rect x="34" y="188" width="10" height="46" fill="#fff" opacity=".4"/>
<ellipse cx="40" cy="174" rx="9" ry="24" fill="#18a3b8" transform="rotate(-22 40 174)"/><ellipse cx="60" cy="170" rx="9" ry="26" fill="#0f8297" transform="rotate(20 60 170)"/><ellipse cx="50" cy="162" rx="8" ry="28" fill="#4accdc"/>
<g transform="translate(32 30.6) scale(.9)">${P(222, 258, 0.7, { sk: "#d9a06f", hr: "#2b1d16", tp: "#0a1d3f", pt: "#0b1730" })}
${P(452, 258, 0.7, { sk: "#c68e62", hr: "#241812", tp: "#cfe6ff", pt: "#16305c", st: "bun" })}
${P(128, 302, 0.9, { sk: "#f1c9a5", hr: "#1d1d1f", tp: "#ffffff", pt: "#0b1a38", st: "long" })}
${P(332, 306, 0.94, { sk: "#e0ac7e", hr: "#1d1d1f", tp: "#00a8ff", pt: "#0b1a38" })}
${P(536, 302, 0.9, { sk: "#f5d2b8", hr: "#3a2a20", tp: "#e3f0ff", pt: "#0b1a38", st: "long" })}</g>`,
    "xMidYMax",
  );

const stage = (id, w, h, o = {}) => {
  const r = rng(w * 7 + h * 3 + id.length * 11);
  const sw = w * 0.4,
    sx = (w - sw) / 2,
    sy = h * 0.14,
    sh = h * 0.34;
  const L = [0.1, 0.26, 0.42, 0.58, 0.74, 0.9].map((f) => f * w);
  const beams = L.map((x, i) => {
    const d = (i % 2 ? 1 : -1) * w * 0.06,
      s = w * 0.07;
    return `<polygon points="${x - 4},${h * 0.12} ${x + 4},${h * 0.12} ${x + d + s},${h * 0.8} ${x + d - s},${h * 0.8}" fill="url(#${id}m)"/>`;
  }).join("");
  let scr;
  if (o.screen === "car") {
    const k = (sw * 0.62) / 100;
    scr = `<g transform="translate(${sx + sw * 0.19} ${sy + sh * 0.26}) scale(${k})"><path d="M4 32Q2 22 12 20L30 17Q41 6 57 6L71 6Q82 7 89 17L95 20Q100 23 98 32Z" fill="#fff"/><path d="M36 17Q44 10 56 10L68 10Q76 11 81 17Z" fill="#0a3f8f" opacity=".75"/><circle cx="25" cy="33" r="7" fill="#061533" stroke="#fff" stroke-width="3"/><circle cx="77" cy="33" r="7" fill="#061533" stroke="#fff" stroke-width="3"/></g>`;
  } else if (o.screen === "video") {
    scr = `<polygon points="${sx + sw * 0.56},${sy} ${sx + sw * 0.86},${sy} ${sx + sw * 0.62},${sy + sh} ${sx + sw * 0.32},${sy + sh}" fill="#fff" opacity=".1"/>`;
  } else {
    scr = `<circle cx="${sx + sw * 0.27}" cy="${sy + sh * 0.5}" r="${sh * 0.22}" fill="none" stroke="#fff" stroke-width="${sh * 0.07}"/><rect x="${sx + sw * 0.46}" y="${sy + sh * 0.36}" width="${sw * 0.36}" height="${sh * 0.1}" rx="3" fill="#fff"/><rect x="${sx + sw * 0.46}" y="${sy + sh * 0.54}" width="${sw * 0.24}" height="${sh * 0.08}" rx="3" fill="#fff" opacity=".7"/>`;
  }
  const hb = h * 0.84,
    hf = h * 0.935,
    rb = h * 0.032,
    rf = h * 0.046;
  let crowd = "";
  for (let x = 8; x < w; x += rb * 3)
    crowd += `<circle cx="${x}" cy="${hb}" r="${rb}" fill="#12305f"/><ellipse cx="${x}" cy="${hb + rb * 2.2}" rx="${rb * 1.7}" ry="${rb * 1.5}" fill="#12305f"/>`;
  [0.2, 0.47, 0.78].forEach((f) => {
    const x = w * f;
    crowd += `<path d="M${x + rf * 0.6} ${hf + rf} L${x + rf * 1.2} ${hf - rf * 2.4}" stroke="#040a19" stroke-width="${rf * 0.55}" stroke-linecap="round"/><rect x="${x + rf * 0.78}" y="${hf - rf * 3.7}" width="${rf * 0.9}" height="${rf * 1.35}" rx="2" fill="#a8e8ff"/>`;
  });
  for (let x = -4; x < w + rf * 2; x += rf * 3.1)
    crowd += `<circle cx="${x}" cy="${hf}" r="${rf}" fill="#040a19"/><ellipse cx="${x}" cy="${hf + rf * 2.3}" rx="${rf * 1.75}" ry="${rf * 1.6}" fill="#040a19"/>`;
  const C = ["#00bfff", "#4da3ff", "#ffffff", "#7fdcff"];
  let conf = "";
  for (let i = 0; i < 30; i++) {
    const x = r() * w,
      y = h * 0.05 + r() * h * 0.5,
      a = r() * 180;
    conf += `<rect x="${x}" y="${y}" width="${w * 0.006}" height="${w * 0.013}" fill="${C[i % 4]}" opacity=".8" transform="rotate(${a} ${x} ${y})"/>`;
  }
  return svg(
    w,
    h,
    `<defs>${lg(id + "g", "#0a2656", "#030811")}<radialGradient id="${id}r" cx=".5" cy=".36" r=".55"><stop offset="0" stop-color="#007bff" stop-opacity=".7"/><stop offset="1" stop-color="#007bff" stop-opacity="0"/></radialGradient>${lg(id + "m", "#c5ebff", "#c5ebff", 0, 1, 0.5, 0)}${lg(id + "s", "#0066e6", "#00bfff", 1, 1)}</defs>
<rect width="${w}" height="${h}" fill="url(#${id}g)"/><rect width="${w}" height="${h}" fill="url(#${id}r)"/>
<rect y="${h * 0.07}" width="${w}" height="${h * 0.028}" fill="#1c3767"/>
${L.map((x) => `<rect x="${x - 9}" y="${h * 0.095}" width="18" height="${h * 0.045}" rx="3" fill="#4c78bd"/><circle cx="${x}" cy="${h * 0.143}" r="${h * 0.012}" fill="#e9f8ff"/>`).join("")}
${beams}
<rect x="${sx - 5}" y="${sy - 5}" width="${sw + 10}" height="${sh + 10}" rx="9" fill="#00bfff" opacity=".22"/><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="6" fill="url(#${id}s)"/>${scr}
<rect x="${w * 0.1}" y="${h * 0.56}" width="${w * 0.8}" height="${h * 0.045}" fill="#15336b"/><rect x="${w * 0.1}" y="${h * 0.605}" width="${w * 0.8}" height="${h * 0.07}" fill="#0a1c41"/><rect x="${w * 0.1}" y="${h * 0.602}" width="${w * 0.8}" height="${Math.max(2, h * 0.008)}" fill="#00bfff" opacity=".9"/>
${P(w * (o.px || 0.5), h * 0.565, h * 0.00092, { sk: "#e0ac7e", hr: "#1d1d1f", tp: "#ffffff", pt: "#0b1a38", bd: 0 })}
${crowd}${conf}`,
  );
};

const SCENES = {
  office: office("o1"),
  showreel: stage("rl", 1200, 500, { screen: "video", px: 0.735 }),
  launch: stage("p1", 400, 250, { screen: "car" }),
  seminar: stage("y3", 400, 250, {}),
};
const dir = new URL("../public/scenes/", import.meta.url);
for (const [name, svg] of Object.entries(SCENES)) writeFileSync(new URL(name + ".svg", dir), svg);

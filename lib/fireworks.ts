import { COUNTDOWN, WORDS, YEAR } from "./new-year-dots";

/**
 * The night of the New Year slide: 3, 2, 1, a rocket, a firework, and "Happy New Year 2027" in glitter over a city by
 * the water. Everything is worked out from the time alone, so any moment can be painted without the ones before it.
 * Sizes are in CSS pixels, times in seconds.
 */

const DIGIT = 0.7;
const BURST = DIGIT * COUNTDOWN.length;
const GATHER = BURST + 1.25;
/** From here on the lettering is complete. */
export const WRITTEN = GATHER + 1.8;
/** How long the lettering takes to fall. */
export const FALL = 1.7;

const WHITE = "#fff6ef";
const GOLD = "#ffcf68";
const COLOURS = [GOLD, "#ffffff", "#5ff0dc", "#7fc4ff", "#b79bff", "#ff8fc4", "#ff6f7d", "#ffb35c"];
/** The colours of the glitter as pixels: blue, green, red. */
const WHITE_DUST = 0xeff6ff;
const GOLD_DUST = 0x68cfff;
const TURN = Math.PI * 2;

type Paint = CanvasRenderingContext2D;
type Dot = { x: number; y: number; a: number; b: number; c: number };

/** The same "random" numbers between 0 and 1 every time, one row per seed. */
const dice = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let n = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
  return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
};
const between = (n: number) => Math.min(Math.max(n, 0), 1);
const smooth = (n: number) => between(n) ** 2 * (3 - 2 * between(n));

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const read = (text: string, seed: number): Dot[] => {
  const random = dice(seed);
  const at = (i: number) => (LETTERS.indexOf(text[i]) * 64 + LETTERS.indexOf(text[i + 1]) - 2048) / 4;
  return Array.from({ length: text.length / 4 }, (_, i) => ({
    x: at(i * 4),
    y: at(i * 4 + 2),
    a: random(),
    b: random(),
    c: random(),
  }));
};

/** Points spread evenly over a ball, seen from the front: the sparks of one firework. */
const ball = (count: number, seed: number) => {
  const random = dice(seed);
  return Array.from({ length: count }, (_, i) => {
    const z = 1 - (2 * i + 1) / count;
    const flat = Math.sqrt(1 - z * z);
    const angle = i * 2.39996 + random() * 0.4;
    const reach = 0.92 + random() * 0.08;
    return { x: Math.cos(angle) * flat * reach, y: Math.sin(angle) * flat * reach, blink: random() };
  });
};

const layer = (width: number, height: number, scale: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const paint = canvas.getContext("2d");
  paint?.scale(scale, scale);
  return { canvas, paint };
};

const glow = (paint: Paint, x: number, y: number, radius: number, colour: string, strength: number) => {
  if (strength <= 0 || radius <= 0) return;
  const light = paint.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, colour);
  light.addColorStop(1, "transparent");
  paint.globalAlpha = Math.min(strength, 1);
  paint.fillStyle = light;
  paint.fillRect(x - radius, y - radius, radius * 2, radius * 2);
};

function sky(paint: Paint, width: number, horizon: number) {
  const random = dice(11);
  const air = paint.createLinearGradient(0, 0, 0, horizon);
  air.addColorStop(0, "#040818");
  air.addColorStop(0.6, "#0a1433");
  air.addColorStop(1, "#16264f");
  paint.fillStyle = air;
  paint.fillRect(0, 0, width, horizon + 1);
  paint.fillStyle = "#cfe0ff";
  for (let i = 0; i < width / 9; i++) {
    paint.globalAlpha = 0.12 + random() * 0.4;
    const size = random() > 0.9 ? 1.6 : 1;
    paint.fillRect(random() * width, random() * horizon * 0.8, size, size);
  }
  paint.globalAlpha = 1;
}

function city(paint: Paint, width: number, horizon: number, unit: number) {
  const random = dice(5);
  const row = (colour: string, low: number, high: number, lights: number) => {
    for (let x = -8; x < width;) {
      const wide = (12 + random() * 22) * unit;
      // Taller towards the sides, so the middle stays open for the lettering.
      const side = 0.55 + 0.45 * Math.abs((x / width) * 2 - 1);
      const tall = (low + random() ** 2 * (high - low)) * unit * side;
      paint.fillStyle = colour;
      paint.fillRect(x, horizon - tall, wide + 1, tall);
      if (random() > 0.78) paint.fillRect(x + wide / 2, horizon - tall - 9 * unit, 1.4, 9 * unit);
      for (let y = horizon - tall + 5; y < horizon - 5; y += 5)
        for (let left = x + 3; left < x + wide - 3; left += 4.5) {
          if (random() > lights) continue;
          paint.fillStyle = random() > 0.35 ? "#ffd9a0" : "#a9c8ff";
          paint.globalAlpha = 0.25 + random() * 0.5;
          paint.fillRect(left, y, 1.5, 1.8);
          paint.globalAlpha = 1;
        }
      x += wide + (random() > 0.7 ? 3 * unit : 0);
    }
  };
  row("#13214a", 22, 92, 0.16);
  row("#0a1330", 10, 58, 0.24);
}

function tower(paint: Paint, x: number, horizon: number, tall: number) {
  const wide = tall * 0.2;
  const top = horizon - tall;
  const stone = paint.createLinearGradient(0, top, 0, horizon);
  stone.addColorStop(0, "#c98a45");
  stone.addColorStop(0.45, "#e0a052");
  stone.addColorStop(1, "#8a5423");
  glow(paint, x, top + tall * 0.42, tall * 0.62, "rgba(255,170,80,.55)", 0.55);
  paint.globalAlpha = 1;
  const box = (width: number, from: number, to: number, colour: string | CanvasGradient) => {
    paint.fillStyle = colour;
    paint.fillRect(x - width / 2, top + tall * from, width, tall * (to - from));
  };
  const roof = (width: number, from: number, to: number, colour: string) => {
    paint.fillStyle = colour;
    paint.beginPath();
    paint.moveTo(x, top + tall * from);
    paint.lineTo(x + width / 2, top + tall * to);
    paint.lineTo(x - width / 2, top + tall * to);
    paint.fill();
  };
  box(1.4, 0, 0.1, "#e8b266");
  roof(wide * 0.62, 0.05, 0.2, "#7c5230");
  box(wide * 0.62, 0.2, 0.25, stone);
  roof(wide * 1.12, 0.21, 0.32, "#6b4526");
  box(wide * 1.12, 0.32, 0.52, stone);
  box(wide * 1.22, 0.51, 0.535, "#f0b768");
  box(wide, 0.535, 1, stone);
  box(wide * 1.3, 0.965, 1, "#a56a30");
  paint.fillStyle = "rgba(70,36,10,.6)";
  for (let i = 0; i < 4; i++)
    for (let y = 0.57; y < 0.94; y += 0.075)
      paint.fillRect(x - wide * 0.38 + i * wide * 0.215, top + tall * y, wide * 0.09, tall * 0.052);
  // The clock stands at midnight.
  const face = top + tall * 0.42;
  const radius = wide * 0.4;
  paint.fillStyle = "#fff3d2";
  paint.beginPath();
  paint.arc(x, face, radius, 0, TURN);
  paint.fill();
  paint.strokeStyle = "#7a4a1c";
  paint.lineWidth = Math.max(1, wide * 0.05);
  paint.stroke();
  paint.strokeStyle = "#2b1a0a";
  paint.lineWidth = Math.max(1, wide * 0.07);
  paint.beginPath();
  paint.moveTo(x, face);
  paint.lineTo(x, face - radius * 0.78);
  paint.stroke();
}

/**
 * The glitter is written straight into pixels. Thousands of dots in every frame cost a phone far less that way than as
 * many drawn squares.
 */
const dust = (width: number, height: number, scale: number) => {
  const { canvas, paint } = layer(width, height, scale);
  const image = paint?.createImageData(canvas.width, canvas.height);
  const pixels = image ? new Uint32Array(image.data.buffer) : new Uint32Array();
  /** The part of the picture that holds glitter, now and in the frame before. Only that part is painted. */
  const none = { left: canvas.width, top: canvas.height, right: 0, bottom: 0 };
  let now = { ...none };
  let before = { ...none };
  return {
    clear() {
      if (now.bottom > now.top) pixels.fill(0, now.top * canvas.width, now.bottom * canvas.width);
      before = now;
      now = { ...none };
    },
    add(x: number, y: number, wide: number, tall: number, colour: number, light: number) {
      const left = Math.max(Math.round(x * scale), 0);
      const top = Math.max(Math.round(y * scale), 0);
      const right = Math.min(Math.round(x * scale) + Math.max(1, Math.round(wide * scale)), canvas.width);
      const bottom = Math.min(Math.round(y * scale) + Math.max(1, Math.round(tall * scale)), canvas.height);
      if (right <= left || bottom <= top) return;
      if (left < now.left) now.left = left;
      if (top < now.top) now.top = top;
      if (right > now.right) now.right = right;
      if (bottom > now.bottom) now.bottom = bottom;
      const value = ((Math.min(light, 1) * 255) << 24) | colour;
      for (let row = top; row < bottom; row++)
        for (let at = left; at < right; at++) pixels[row * canvas.width + at] = value;
    },
    /** Lays the glitter over the picture. */
    spread(target: Paint) {
      const x = Math.min(now.left, before.left);
      const y = Math.min(now.top, before.top);
      const wide = Math.max(now.right, before.right) - x;
      const tall = Math.max(now.bottom, before.bottom) - y;
      if (!image || !paint || wide <= 0 || tall <= 0) return;
      paint.putImageData(image, 0, 0, x, y, wide, tall);
      target.globalAlpha = 1;
      target.drawImage(canvas, x, y, wide, tall, x / scale, y / scale, wide / scale, tall / scale);
    },
  };
};

/** Null when the browser cannot paint. */
export function fireworks(canvas: HTMLCanvasElement) {
  const paint = canvas.getContext("2d");
  if (!paint) return null;
  const words = read(WORDS, 1);
  const year = read(YEAR, 2);
  const digits = COUNTDOWN.map((text, i) => read(text, 3 + i));
  const sparks = { big: ball(420, 21), small: ball(200, 22) };
  let width = 0;
  let height = 0;
  let scale = 1;
  let back = layer(1, 1, 1);
  let front = layer(1, 1, 1);
  let halo = layer(1, 1, 1);
  let glitter = dust(1, 1, 1);
  /** The lettering: its middle, the size of one unit, and its two lines. */
  let text = { x: 0, y: 0, unit: 1, lines: [] as { dots: Dot[]; colour: string; pixel: number; size: number }[] };

  /** Fits the picture to the size of the canvas on the page. */
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    // Sharper than this cannot be told from it in the dark, and costs a lot more to paint.
    scale = Math.min(window.devicePixelRatio || 1, width > 700 ? 1.5 : 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const horizon = Math.round(height * 0.85);
    const wide = width > 700;
    back = layer(width, height, scale);
    front = layer(width, height, scale);
    halo = layer(width, height, scale);
    glitter = dust(width, horizon, scale);
    const unit = Math.min((width * (wide ? 0.5 : 0.93)) / 1000, (horizon * 0.8) / 415);
    // Smaller lettering needs fewer dots.
    const share = between(0.62 + unit * 0.75);
    const dot = Math.max(1.35, Math.min(2.4, unit * 3.6));
    text = {
      x: width / 2,
      y: horizon * (wide ? 0.47 : 0.45),
      unit,
      lines: [
        { dots: words.slice(0, words.length * share), colour: WHITE, pixel: WHITE_DUST, size: dot * 0.86 },
        { dots: year.slice(0, year.length * share), colour: GOLD, pixel: GOLD_DUST, size: dot },
      ],
    };
    // A soft light around every dot joins them into strokes. It is painted once and laid under the lettering.
    for (const { dots, colour, size } of text.lines) {
      if (!halo.paint) break;
      halo.paint.fillStyle = colour;
      halo.paint.globalAlpha = colour === WHITE ? 0.22 : 0.14;
      for (const { x, y } of dots)
        halo.paint.fillRect(text.x + x * unit - size * 1.3, text.y + y * unit - size * 1.3, size * 2.6, size * 2.6);
    }
    if (back.paint) sky(back.paint, width, horizon);
    if (front.paint) {
      city(front.paint, width, horizon, wide ? 1 : 0.8);
      tower(front.paint, wide ? Math.max(width * 0.115, 118) : width * 0.13, horizon, horizon * (wide ? 0.47 : 0.33));
    }
  }

  /**
   * Paints the moment `time`. `fallen` is how long the lettering has been falling. `calm` leaves out the flash and
   * all big movement: the figures and the lettering fade in and out where they stand.
   */
  function draw(time: number, fallen = 0, calm = false) {
    if (!paint || !width) return;
    const g = paint;
    const horizon = Math.round(height * 0.85);
    const wide = width > 700;
    const middle = width / 2;
    const heart = horizon * (wide ? 0.4 : 0.42);
    const { unit } = text;

    /** One firework: a ball of sparks that opens fast, hangs, sinks and goes out. */
    const firework = (x: number, y: number, reach: number, colour: string, age: number, life: number, big = false) => {
      if (age <= 0 || age >= life) return;
      const open = (at: number) => 1 - Math.exp(-4.6 * Math.max(at, 0));
      const now = open(age) * reach;
      const before = open(age - 0.07) * reach;
      const sink = 16 * age * age * (reach / 60);
      const left = 1 - age / life;
      glow(g, x, y, reach * 1.5, colour, 0.34 * left ** 2);
      if (age < 0.22 && !calm) glow(g, x, y, reach * 0.55, "#ffffff", (1 - age / 0.22) * 0.6);
      g.strokeStyle = colour;
      g.lineWidth = big ? 1.7 : 1.4;
      for (let group = 0; group < 3; group++) {
        g.globalAlpha = left ** 0.85 * (left > 0.5 ? 1 : 0.55 + 0.45 * Math.sin(age * 34 + group * 2.1));
        g.beginPath();
        (big ? sparks.big : sparks.small).forEach((spark, i) => {
          if (i % 3 !== group) return;
          g.moveTo(x + spark.x * before, y + spark.y * before + sink * 0.8);
          g.lineTo(x + spark.x * now + 0.8, y + spark.y * now + sink + 0.8);
        });
        g.stroke();
      }
    };

    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
    g.drawImage(back.canvas, 0, 0, width, height);
    g.globalCompositeOperation = "lighter";

    // Fireworks beside the lettering, one after another, each from its own seed.
    const every = calm ? 1.1 : 0.5;
    const life = calm ? 2.6 : 1.7;
    const since = time - WRITTEN + 0.5;
    for (let n = Math.max(0, Math.floor((since - life) / every)); n * every < since; n++) {
      const random = dice(400 + n * 7);
      const side = n % 2 ? 1 : 0;
      const x = wide
        ? side
          ? 0.79 + random() * 0.15
          : 0.05 + random() * 0.17
        : 0.1 + ((n * 0.37 + random() * 0.2) % 0.8);
      const y = wide ? 0.16 + random() * 0.42 : side ? 0.09 + random() * 0.08 : 0.74 + random() * 0.1;
      const reach = horizon * (wide ? 0.13 + random() * 0.09 : 0.1 + random() * 0.05);
      const colour = COLOURS[Math.floor(random() * COLOURS.length)];
      firework(
        x * width,
        y * horizon,
        reach,
        colour,
        (since - n * every) * (calm ? 0.65 : 1),
        life * (calm ? 0.65 : 1),
      );
    }

    // The rocket climbs from the water to the middle of the sky.
    const way = (at: number) => horizon + (heart - horizon) * (1 - (1 - between((at - 0.25) / (BURST - 0.25))) ** 1.7);
    if (time > 0.25 && time < BURST + 0.5) {
      const random = dice(77);
      g.fillStyle = "#ffc46b";
      for (let i = 0; i < 70; i++) {
        const age = i * 0.011 + random() * 0.01;
        const from = time - age;
        const drift = (random() - 0.5) * 26 * age;
        if (from < 0.25 || from > BURST) continue;
        g.globalAlpha = (1 - age / 0.8) * 0.8;
        g.fillRect(middle + drift, way(from) + 40 * age * random(), 1.8, 1.8);
      }
      if (time < BURST) {
        glow(g, middle, way(time), horizon * 0.15, "#ffab45", 0.75 + 0.15 * Math.sin(time * 50));
        glow(g, middle, way(time), horizon * 0.045, "#fffbe8", 1);
      }
    }
    // The big firework, then a ring of eight small ones in all colours.
    const flash = 1 - between((time - BURST) / 0.6);
    if (time > BURST && !calm) glow(g, middle, heart, horizon * 0.75, "#ffdf9c", 0.75 * flash ** 2);
    firework(middle, heart, horizon * 0.37, "#ffdc9a", time - BURST, 1.7, true);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * TURN - TURN / 4;
      const ring = horizon * 0.23;
      const x = middle + Math.cos(angle) * ring;
      firework(x, heart + Math.sin(angle) * ring, horizon * 0.12, COLOURS[i], time - BURST - 0.4 - i * 0.05, 1.6);
    }
    // 3, 2, 1: the same glitter moves from one figure to the next, and the firework blows it away. Calm: they fade.
    if (time < BURST + 0.6) {
      const now = Math.min(Math.floor(time / DIGIT), digits.length - 1);
      const move = smooth((time - now * DIGIT) / 0.26);
      const blown = Math.max(time - BURST, 0);
      const size = (horizon * 0.34) / 260;
      glitter.clear();
      digits[now].forEach((dot, i) => {
        const last = digits[Math.max(now - 1, 0)][i];
        const wave = Math.sin(move * Math.PI) * 26;
        const x = calm ? dot.x : last.x + (dot.x - last.x) * move + (dot.a - 0.5) * wave;
        const y = calm ? dot.y : last.y + (dot.y - last.y) * move + (dot.b - 0.5) * wave;
        const push = calm ? 1 : 1 + blown * (5 + dot.c * 6);
        const seen = calm ? move : between(time / 0.25);
        const light = seen * (0.78 + 0.22 * Math.sin(time * (calm ? 2 : 9) + dot.c * TURN)) * (1 - blown / 0.6);
        glitter.add(middle + x * size * push, horizon * 0.27 + y * size * push, 2.4, 2.4, GOLD_DUST, light);
      });
      glitter.spread(g);
    }

    // The lettering: a cloud of glitter out of the firework that settles into the words, twinkles, and falls.
    if (time > GATHER) {
      const written = calm ? smooth((time - GATHER) / 1.6) : between((time - GATHER) / 1.4);
      const gone = 1 - between(fallen / FALL);
      glow(g, text.x, text.y + unit * 60, unit * 560, "rgba(255,190,90,.5)", 0.34 * written * gone);
      g.globalAlpha = calm ? written * gone : smooth((time - GATHER - 1) / 0.7) * (1 - between(fallen / 0.4));
      g.drawImage(halo.canvas, 0, 0, width, height);
      const speed = calm ? 1.6 : 4.2;
      glitter.clear();
      for (const { dots, pixel, size } of text.lines) {
        for (const dot of dots) {
          let x = text.x + dot.x * unit;
          let y = text.y + dot.y * unit;
          let light = 0.74 + 0.26 * Math.sin(time * speed * (0.6 + dot.a) + dot.b * TURN);
          let tail = size;
          if (calm) light *= written * gone;
          else {
            const age = time - GATHER;
            const home = smooth((age - 0.25 - dot.c * 0.45) / 1.05);
            if (home < 1) {
              const out = 1 - Math.exp(-5 * age);
              const angle = dot.a * TURN + age * 0.8;
              // Dense in the middle and thin at the rim, so the cloud has no edge.
              const reach = dot.b ** 0.8 * (0.7 + dot.c * 0.6) * out;
              const cloudX = middle + Math.cos(angle) * reach * width * (wide ? 0.38 : 0.52);
              const cloudY = text.y + Math.sin(angle) * reach * horizon * 0.5;
              x = cloudX + (x - cloudX) * home;
              y = cloudY + (y - cloudY) * home;
              light *= between(age / 0.25) * (0.55 + 0.45 * home);
            }
            const drop = fallen - dot.c * 0.55;
            if (drop > 0) {
              x += (dot.a - 0.5) * 26 * drop;
              y += 150 * drop * drop;
              tail = size + 14 * drop;
              light *= 1 - between(drop / (FALL - 0.55));
            }
          }
          if (light <= 0.02) continue;
          glitter.add(x - size / 2, y - size / 2, size, tail, pixel, light);
          // Now and then one of them flashes.
          if (!calm && Math.sin(time * (1.3 + dot.b) + dot.a * 40) > 0.996) {
            glitter.add(x - size * 2.2, y - 0.5, size * 4.4, 1, pixel, 0.9);
            glitter.add(x - 0.5, y - size * 2.2, 1, size * 4.4, pixel, 0.9);
          }
        }
      }
      glitter.spread(g);
    }

    // The city stands in front of the sky, and the water below mirrors all of it.
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
    g.drawImage(front.canvas, 0, 0, width, height);
    const water = height - horizon;
    const seen = Math.min(horizon, water * 3.4);
    g.fillStyle = "#050b1f";
    g.fillRect(0, horizon, width, water);
    g.globalAlpha = 0.5;
    g.save();
    g.translate(0, height);
    g.scale(1, -1);
    g.drawImage(canvas, 0, (horizon - seen) * scale, canvas.width, seen * scale, 0, 0, width, water);
    g.restore();
    g.fillStyle = "#050b1f";
    for (let y = 3; y < water; y += 4) {
      g.globalAlpha = 0.3 + 0.18 * Math.sin(y * 1.7 + time * (calm ? 0.7 : 1.8));
      g.fillRect(0, horizon + y, width, 1.8);
    }
    g.globalAlpha = 1;
    g.fillStyle = "#c97f35";
    g.fillRect(0, horizon - 1.5, width, 2.5);
    g.fillStyle = "#ffe0ad";
    for (let x = 3; x < width; x += 9) g.fillRect(x, horizon - 2, 2, 2);
  }

  return { resize, draw };
}

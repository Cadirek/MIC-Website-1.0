/*
 * Makes the photos light to load. Runs by itself before "npm run dev" and "npm run build".
 * Every public/photos/<name>.webp gets AVIF copies in several widths in public/photos/sized, listed in
 * content/photos.json for components/media.tsx. The file names change with the photo, so browsers can keep them for good.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const PHOTOS = "public/photos";
const SIZED = `${PHOTOS}/sized`;
const LIST = "content/photos.json";
/* 64 is for the blurred backdrops of the banner. */
const WIDTHS = [64, 480, 640, 828, 1080];

mkdirSync(SIZED, { recursive: true });
const old = new Set(readdirSync(SIZED));
const lines = [];
for (const file of readdirSync(PHOTOS).filter((name) => name.endsWith(".webp"))) {
  const photo = readFileSync(`${PHOTOS}/${file}`);
  const { width, height } = await sharp(photo).metadata();
  const id = `${file.slice(0, -5)}-${createHash("sha256").update(photo).digest("hex").slice(0, 8)}`;
  const widths = [...WIDTHS.filter((each) => each < width * 0.9), width];
  const make = async (each) => {
    const copy = `${id}-${each}.avif`;
    if (old.delete(copy)) return;
    writeFileSync(`${SIZED}/${copy}`, await sharp(photo).resize(each).avif({ quality: 56, effort: 3 }).toBuffer());
  };
  await Promise.all(widths.map(make));
  lines.push(`  "${file.slice(0, -5)}": ${JSON.stringify({ id, width, height, widths })}`);
}
for (const copy of old) rmSync(`${SIZED}/${copy}`);

const list = `{\n${lines.join(",\n")}\n}\n`;
if (list !== readFileSync(LIST, { encoding: "utf8", flag: "a+" })) writeFileSync(LIST, list);

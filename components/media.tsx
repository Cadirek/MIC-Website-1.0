import Image from "next/image";
import type { Work } from "@/content/works";

const PHOTO_SIZE = {
  fest: [1024, 768],
  band: [1024, 768],
  panasonic: [880, 550],
  iris: [880, 550],
  brother: [880, 550],
  dahua: [880, 550],
  "mic-office": [1696, 605],
  "city-office": [1248, 832],
  "call-center": [680, 425],
  "office-team": [678, 424],
  "payroll-desk": [592, 370],
  "call-center-pair": [576, 360],
  "office-pair": [640, 400],
  "office-desk": [526, 329],
  "event-crew": [1350, 482],
  "si-racha-lighting": [1760, 616],
  "si-racha-wall-lamps": [1760, 616],
  "si-racha-bulbs": [1760, 616],
  "homepro-lamps": [1320, 462],
  "homepro-pendants": [1320, 462],
  "homepro-front": [1320, 462],
  "blackmores-booth": [1477, 1108],
  "blackmores-draw": [1280, 960],
  "wonderfruit-crew": [1578, 1064],
  "battery-exchange-laos": [1491, 932],
  "blackmores-makro": [1419, 888],
  "pantum-ofm": [1440, 900],
  "spark-your-move": [1409, 881],
  "fest-makro": [1420, 840],
  "blackmores-draw-1": [1440, 900],
  "iris-pinklao": [1440, 900],
  "iris-utcc": [1440, 900],
  "fizzers-roadshow": [1420, 840],
  "pantum-fashion": [1440, 900],
  "quantum-commvault": [1440, 900],
  "quantum-mc": [1440, 672],
  "pantum-rama2": [1440, 900],
  "battery-roiet": [1440, 900],
  "battery-phitsanulok": [1440, 900],
  "battery-nan": [1440, 900],
  "battery-chiangrai": [1440, 900],
  "battery-buriram": [1440, 900],
  "iris-tsuruha": [1440, 900],
  "battery-udon": [1440, 900],
  "battery-krabi": [1440, 900],
  "battery-ratchaburi": [1440, 900],
  "pantum-seacon": [1440, 900],
  "brother-temca": [1440, 900],
  "nakarat-awards": [1440, 900],
  "outsourcing-01": [1344, 756],
  "outsourcing-02": [1344, 756],
  "outsourcing-03": [1344, 756],
  "outsourcing-04": [1344, 756],
  "outsourcing-05": [1344, 756],
  "outsourcing-06": [1344, 756],
  "outsourcing-07": [1344, 756],
  "outsourcing-08": [1344, 756],
  "outsourcing-09": [1344, 756],
  "outsourcing-10": [1344, 756],
  "outsourcing-11": [1344, 756],
  "outsourcing-12": [1344, 756],
  "outsourcing-13": [1344, 756],
  "outsourcing-14": [1344, 756],
  "outsourcing-15": [1344, 756],
  "outsourcing-16": [1344, 756],
  "outsourcing-17": [1344, 756],
  "outsourcing-18": [1344, 756],
  "outsourcing-19": [1344, 756],
  "outsourcing-20": [1344, 756],
  "outsourcing-21": [1344, 756],
  "outsourcing-22": [1344, 756],
  "outsourcing-23": [1344, 756],
  "outsourcing-24": [1344, 756],
  "about-10-years": [1134, 756],
  "about-group": [1302, 868],
  "team-13": [480, 480],
  "team-14": [480, 480],
  "team-15": [480, 480],
  "team-16": [480, 480],
  "team-17": [480, 480],
  "team-20": [480, 480],
  "team-22": [480, 480],
  "team-25": [480, 480],
} as const;

export type PhotoName = keyof typeof PHOTO_SIZE;

type PhotoProps = {
  name: PhotoName;
  alt: string;
  /** Which part stays visible when the photo is cropped, e.g. "50% 62%". */
  position?: string;
  /** Width on screen, so the browser downloads a fitting size. */
  sizes?: string;
  /** For the photo at the top of a page. */
  first?: boolean;
  /**
   * Loads with the page instead of when it comes into view, at low priority, for photos that are hidden at first
   * (banner slides). Low priority also stops React from preloading it ahead of the photo the visitor sees first.
   */
  eager?: boolean;
};

export function Photo({ name, alt, position, sizes = "(max-width: 900px) 100vw, 50vw", first, eager }: PhotoProps) {
  const [width, height] = PHOTO_SIZE[name];
  return (
    <Image
      src={`/photos/${name}.webp`}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      preload={first}
      loading={eager ? "eager" : undefined}
      fetchPriority={eager && !first ? "low" : undefined}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

export function WorkPhoto({ work, ...rest }: { work: Work; sizes?: string; first?: boolean }) {
  return <Photo name={work.id as PhotoName} alt={work.alt} position={work.position} {...rest} />;
}

/* Illustrations, drawn by scripts/draw-scenes.mjs. */
const SCENE_SIZE = {
  office: [640, 320],
  stage: [640, 280],
  showreel: [1200, 500],
  launch: [400, 250],
  seminar: [400, 250],
  roadshow: [400, 250],
  raffle: [400, 250],
} as const;

export type SceneName = keyof typeof SCENE_SIZE;

export function Scene({ name, alt = "" }: { name: SceneName; alt?: string }) {
  const [width, height] = SCENE_SIZE[name];
  return (
    <Image
      src={`/scenes/${name}.svg`}
      width={width}
      height={height}
      alt={alt}
      unoptimized
      loading="eager"
      style={name === "office" ? { objectPosition: "50% 100%" } : undefined}
    />
  );
}

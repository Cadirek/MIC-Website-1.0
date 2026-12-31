import "server-only";
import photos from "@/content/photos.json";
import type { Work } from "@/content/works";

/** The photos in public/photos. The list is made by scripts/photos.mjs. */
export type PhotoName = keyof typeof photos;

type PhotoProps = {
  name: PhotoName;
  alt: string;
  /** Which part stays visible when the photo is cropped, e.g. "50% 62%". */
  position?: string;
  /** Width on screen, so the browser downloads a fitting size. */
  sizes?: string;
  /** For the photo at the top of a page. The others load when they come into view. */
  first?: boolean;
};

/** Browsers that cannot show AVIF get the original file. */
export function Photo({ name, alt, position, sizes = "(max-width: 900px) 100vw, 50vw", first }: PhotoProps) {
  const { id, width, height, widths } = photos[name];
  const [, ...shown] = widths;
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={shown.map((each) => `/photos/sized/${id}-${each}.avif ${each}w`).join(", ")}
        sizes={sizes}
      />
      <img
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : undefined}
        decoding="async"
        src={`/photos/${name}.webp`}
        width={width}
        height={height}
        alt={alt}
        style={position ? { objectPosition: position } : undefined}
      />
    </picture>
  );
}

/** A tiny copy, for the blurred backdrops of the banner. */
export function Blur({ name }: { name: PhotoName }) {
  return <img loading="lazy" decoding="async" src={`/photos/sized/${photos[name].id}-64.avif`} alt="" />;
}

export function WorkPhoto({ work, ...rest }: { work: Work; sizes?: string; first?: boolean }) {
  return <Photo name={work.id as PhotoName} alt={work.alt} position={work.position} {...rest} />;
}

/* Illustrations, drawn by scripts/draw-scenes.mjs. */
const SCENE_SIZE = {
  office: [640, 320],
  showreel: [1200, 500],
  launch: [400, 250],
  seminar: [400, 250],
} as const;

export type SceneName = keyof typeof SCENE_SIZE;

export function Scene({ name, alt = "" }: { name: SceneName; alt?: string }) {
  const [width, height] = SCENE_SIZE[name];
  return (
    <img
      loading="lazy"
      decoding="async"
      src={`/scenes/${name}.svg`}
      width={width}
      height={height}
      alt={alt}
      style={name === "office" ? { objectPosition: "50% 100%" } : undefined}
    />
  );
}

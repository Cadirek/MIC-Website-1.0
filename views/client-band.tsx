import type { CSSProperties } from "react";

/*
 * Client logos, from public/clients, in the order shown: the first ten in the top row, the rest below.
 * Each file has a clear background, because the logos stand on a grey band and turn light in dark mode.
 */
const CLIENTS = [
  { name: "Panasonic", file: "panasonic.webp", width: 480, height: 73 },
  { name: "Dahua Technology", file: "dahua.webp", width: 480, height: 143 },
  { name: "ACA Pacific", file: "acapacific.webp", width: 311, height: 55 },
  { name: "Brother", file: "brother.webp", width: 480, height: 106 },
  { name: "S2O Songkran Music Festival", file: "s2o-mark.webp", width: 240, height: 174 },
  { name: "Blackmores", file: "blackmores.webp", width: 480, height: 52 },
  { name: "SCGP", file: "scgp-clear.webp", width: 389, height: 114 },
  { name: "IRIS OHYAMA", file: "iris-ohyama-full.webp", width: 480, height: 130 },
  { name: "Astra", file: "astra-clear.webp", width: 222, height: 188 },
  { name: "Pantum", file: "pantum.webp", width: 480, height: 55 },
  { name: "Panasonic Energy", file: "panasonic-energy.svg", width: 1053, height: 332 },
  { name: "Pronality Academy by Kru Fon", file: "pronality-academy.webp", width: 343, height: 361 },
  { name: "Wonderfruit", file: "wonderfruit-clear.webp", width: 480, height: 139 },
  { name: "SVOA", file: "svoa-clear.webp", width: 480, height: 121 },
  { name: "SiS Distribution", file: "sis.webp", width: 140, height: 100 },
  { name: "Iwatani", file: "iwatani.webp", width: 480, height: 99 },
  { name: "Kolour", file: "kolour.svg", width: 3517, height: 481 },
  { name: "Motorhomes & Caravans", file: "motorhomes-caravans-clear.webp", width: 210, height: 105 },
  { name: "SurfsTek", file: "surfstek-clear.webp", width: 376, height: 78 },
  { name: "MIDA", file: "mida-mark.webp", width: 480, height: 153 },
];
const ROWS = [CLIENTS.slice(0, 10), CLIENTS.slice(10)];

/** The height that gives every logo about the same area, so wide names do not look bigger than square marks. */
const logoHeight = (ratio: number) => Math.round(Math.min(66, Math.sqrt(4700 / ratio), 176 / ratio));

/** Two rows of client logos that move slowly to the left. Each row is there twice, so it never runs out. */
export function ClientBand() {
  return (
    <section className="band" aria-labelledby="clients-h">
      <div className="wrap hd">
        <h2 className="eb" id="clients-h">
          Our Clients
        </h2>
      </div>
      {ROWS.map((row) => (
        <div className="belt" key={row[0].name}>
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {row.map(({ name, file, width, height }) => (
                <li key={name}>
                  <img
                    loading="lazy"
                    decoding="async"
                    src={`/clients/${file}`}
                    width={width}
                    height={height}
                    alt={copy ? "" : name}
                    style={{ "--h": `${logoHeight(width / height)}px` } as CSSProperties}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
  );
}

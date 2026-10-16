"use client";

import { useMemo, useState } from "react";
import Img from "@/components/Img";
import imageSizes from "@/lib/image-sizes.json";

export type GalleryPhoto = { name: string; alt: string; category: string };

type Props = { photos: GalleryPhoto[]; categories: string[] };

const COLS = 4;
const EAGER = 8;
const SIZES: Record<string, number[]> = imageSizes;

/** How well a photo fills a 2:1 wide tile: only 1200px+ landscape sources qualify first. */
function wideScore(name: string) {
  const [w, h] = SIZES[name] ?? [0, 1];
  return (w >= 1200 ? 10 : 0) + w / h;
}

/**
 * Packs the visible photos into full rows of 4 cells. When the count isn't a multiple of 4,
 * the best-suited landscape photos (1200px+ wide, closest to 2:1) become 2-cell wide tiles.
 * A wide tile only starts on an even cell (0 or 2), so the 2-column phone grid stays full too.
 */
function layout(photos: GalleryPhoto[]) {
  const wideCount = Math.min((COLS - (photos.length % COLS)) % COLS, photos.length);
  const wideNames = new Set(
    photos
      .map((p, i) => ({ name: p.name, i, score: wideScore(p.name) }))
      .sort((a, b) => b.score - a.score || a.i - b.i)
      .slice(0, wideCount)
      .map((p) => p.name),
  );

  const queue = photos.map((photo) => ({ photo, wide: wideNames.has(photo.name) }));
  const out: typeof queue = [];
  let used = 0; // cells used in the current row
  while (queue.length) {
    let idx = 0;
    if (queue[0].wide && used % 2 === 1) {
      // A wide tile here would straddle rows (or leave a phone-grid hole): place the next square first.
      const sq = queue.findIndex((q) => !q.wide);
      if (sq > 0) idx = sq;
    }
    const [item] = queue.splice(idx, 1);
    out.push(item);
    used = (used + (item.wide ? 2 : 1)) % COLS;
  }
  return out;
}

export default function GalleryGrid({ photos, categories }: Props) {
  const [active, setActive] = useState("All");
  const items = useMemo(
    () => layout(active === "All" ? photos : photos.filter((p) => p.category === active)),
    [active, photos],
  );

  return (
    <>
      <div className="filters" role="group" aria-label="Filter photos by category">
        {["All", ...categories].map((c) => (
          <button type="button" key={c} aria-pressed={active === c} onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {`Showing ${items.length} ${active === "All" ? "" : `${active} `}photos`}
      </p>
      <div className="gallery gallery-page__grid">
        {items.map(({ photo, wide }, i) => (
          <button
            className={`gallery__item${wide ? " gallery__item--wide" : ""}`}
            type="button"
            data-lightbox={`/assets/img/${photo.name}.webp`}
            aria-label={`View photo: ${photo.alt}`}
            key={photo.name}
          >
            <Img
              name={photo.name}
              alt={photo.alt}
              eager={i < EAGER}
              sizes={wide ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 50vw, 25vw"}
            />
          </button>
        ))}
      </div>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import { PImg } from "@/components/Img";

/** swipeable photos (scroll-snap) + dots / thumbnails */
export function Gallery({ slug, n, alt, badge }: { slug: string; n: number; alt: string; badge?: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (k: number) => track.current?.scrollTo({ left: k * track.current.clientWidth, behavior: "smooth" });
  return (
    <div className="gal">
      <div className="gal-track" ref={track} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {Array.from({ length: n }, (_, k) => (
          <div className="gal-slide" key={k}>
            <PImg slug={slug} k={k} alt={k ? "" : alt} sizes="(max-width: 900px) 100vw, 640px" priority={k === 0} />
          </div>
        ))}
      </div>
      {badge}
      {n > 1 && (
        <div className="gal-thumbs">
          {Array.from({ length: n }, (_, k) => (
            <button key={k} type="button" className={k === i ? "on" : ""} onClick={() => go(k)} aria-label={`Фото ${k + 1}`}>
              <PImg slug={slug} k={k} alt="" sizes="64px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

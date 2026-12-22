"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { IconBack } from "./Icons";
import { ProductCard } from "./ProductCard";

const plural = (n: number) => {
  const a = n % 10, b = n % 100;
  return a === 1 && b !== 11 ? "товар" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? "товари" : "товарів";
};

/** voenso-style carousel: title + «Показати все» + count, arrows on desktop, swipe on phones */
export function Rail({ title, href, link = "Показати все", items, lead }: { title: string; href?: string; link?: string; items: Product[]; lead?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);
  const move = (d: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="sec">
      <div className="sec-head">
        <div>
          <div className="sec-head-l">
            <h2 className="h2">{title}</h2>
            {href && (
              <Link href={href} className="tlink">
                {link}
              </Link>
            )}
          </div>
          <p className="sec-lead">{lead ?? `${items.length} ${plural(items.length)}`}</p>
        </div>
        <div className="arrows">
          <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Назад">
            <IconBack size={22} />
          </button>
          <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Далі" style={{ transform: "scaleX(-1)" }}>
            <IconBack size={22} />
          </button>
        </div>
      </div>
      <div className="rail" ref={track} onScroll={sync}>
        {items.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * Full-bleed muted video (Pexels #8955658, free licence; cut + re-encoded in research/video).
 * Phones get a portrait crop (hero-m.mp4). Reduced motion → poster only.
 */
export function VideoHero() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    const small = window.matchMedia("(max-width: 700px)").matches;
    const src = small ? "/video/hero-m.mp4" : "/video/hero.mp4";
    if (!v.src.endsWith(src)) {
      v.poster = small ? "/video/hero-m.jpg" : "/video/hero.jpg";
      v.src = src;
    }
    v.play().catch(() => {});
  }, []);

  return (
    <section className="vhero" aria-label="Косметос">
      <video ref={ref} muted loop playsInline autoPlay preload="auto" poster="/video/hero.jpg" aria-hidden />
      <div className="vhero-top">
        <span>Makeup</span>
        <span className="only-d">Skincare · Hair · Body</span>
        <span>Хмельницький</span>
      </div>
      <div className="vhero-bot">
        <div>
          <h1 className="vhero-title">Твоє сяйво<br />щодня</h1>
        </div>
        <div className="vhero-right">
          <p className="vhero-sub">Улюблена косметика, догляд та аксесуари — у двох магазинах у центрі Хмельницького та з доставкою по Україні.</p>
          <div className="vhero-cta">
            <Link href="/catalog" className="btn btn-light">
              До каталогу
            </Link>
            <Link href="/catalog/lips" className="btn btn-ghost">
              Губи
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

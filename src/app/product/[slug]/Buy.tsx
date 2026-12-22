"use client";

import { useEffect, useRef, useState } from "react";
import { IconHeart, IconMinus, IconPlus } from "@/components/Icons";
import { bySlug } from "@/data/products";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";

export function Buy({ slug }: { slug: string }) {
  const p = bySlug(slug)!;
  const { add, fav, toggleFav, setCartOpen } = useStore();
  const [v, setV] = useState(p.variants?.[0] ?? "");
  const [qty, setQty] = useState(1);
  const [stuck, setStuck] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const liked = fav.includes(p.slug);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="pp-price">
        <b>{money(p.price * qty)}</b>
        {p.size && <span>{p.size}</span>}
        {qty > 1 && <span>· {qty} × {money(p.price)}</span>}
      </div>
      {p.variants && p.variants.length > 1 && (
        <div className="vsel-wrap">
          <p className="vsel-label">
            {p.vlabel ?? "Варіант"}: <b>{v.split(" — ")[0]}</b>
          </p>
          <div className="vsel" role="radiogroup" aria-label={p.vlabel ?? "Варіант"}>
            {p.variants.map((x) => (
              <button key={x} type="button" role="radio" aria-checked={v === x} className={v === x ? "on" : ""} onClick={() => setV(x)}>
                {x}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="buy" ref={box}>
        <div className="qty qty-lg" aria-label="Кількість">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Менше">
            <IconMinus size={18} />
          </button>
          <span>{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(30, q + 1))} aria-label="Більше">
            <IconPlus size={18} />
          </button>
        </div>
        <button type="button" className="btn" onClick={() => add(p.slug, v, qty)}>
          У кошик
        </button>
        <button type="button" className="ibtn fav-lg" style={{ color: liked ? "var(--accent)" : undefined }} onClick={() => toggleFav(p.slug)} aria-label={liked ? "Прибрати з обраного" : "В обране"} aria-pressed={liked}>
          <IconHeart filled={liked} />
        </button>
      </div>
      <button type="button" className="btn btn-ghost btn-block" onClick={() => { add(p.slug, v, qty); setCartOpen(true); }}>
        Купити зараз
      </button>

      <div className={`stickybuy${stuck ? " on" : ""}`} aria-hidden={!stuck}>
        <div>
          <b>{money(p.price * qty)}</b>
          <small>{v ? v.split(" — ")[0] : p.size}</small>
        </div>
        <button type="button" className="btn" onClick={() => add(p.slug, v, qty)} tabIndex={stuck ? 0 : -1}>
          У кошик
        </button>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { BADGE, type Product } from "@/data/products";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconBag, IconHeart } from "./Icons";
import { PImg } from "./Img";

export function ProductCard({ p, priority }: { p: Product; priority?: boolean }) {
  const { add, fav, toggleFav, setChoose } = useStore();
  const liked = fav.includes(p.slug);
  const n = p.variants?.length ?? 0;
  const onAdd = () => (n > 1 ? setChoose(p.slug) : add(p.slug, p.variants?.[0] ?? ""));
  return (
    <article className="pc">
      <div className="pc-media">
        <Link href={`/product/${p.slug}`} aria-label={`${p.brand} ${p.name}`} className="pc-img">
          <PImg slug={p.slug} alt={`${p.brand} ${p.name}`} sizes="(max-width: 760px) 46vw, (max-width: 1100px) 30vw, 320px" priority={priority} />
        </Link>
        {p.badge && <span className={`badge badge-${p.badge}`}>{BADGE[p.badge]}</span>}
        <button type="button" className={`pc-fav${liked ? " on" : ""}`} onClick={() => toggleFav(p.slug)} aria-label={liked ? "Прибрати з обраного" : "В обране"} aria-pressed={liked}>
          <IconHeart size={19} filled={liked} />
        </button>
        <button type="button" className="pc-add" onClick={onAdd} aria-label={`Додати в кошик: ${p.brand} ${p.name}`}>
          <IconBag size={19} />
        </button>
      </div>
      <div className="pc-body">
        <p className="pc-brand">{p.brand}</p>
        <Link href={`/product/${p.slug}`} className="pc-name">{p.name}</Link>
        <p className="pc-note">{[n > 1 ? `${n} ${vword(p.vlabel, n)}` : n === 1 ? p.variants![0] : "", p.size].filter(Boolean).join(" · ") || " "}</p>
        <p className="pc-price">{money(p.price)}</p>
      </div>
    </article>
  );
}

export function vword(label = "Варіант", n: number) {
  const forms: Record<string, [string, string, string]> = {
    Відтінок: ["відтінок", "відтінки", "відтінків"],
    Смак: ["смак", "смаки", "смаків"],
    Ефект: ["ефект", "ефекти", "ефектів"],
    Варіант: ["варіант", "варіанти", "варіантів"],
  };
  const f = forms[label] ?? forms["Варіант"];
  const a = n % 10, b = n % 100;
  return a === 1 && b !== 11 ? f[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? f[1] : f[2];
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";
import { CATS, PRODUCTS, type CatId } from "@/data/products";

const norm = (s: string) => s.toLowerCase().replace(/['’ʼ`]/g, "").replace(/ё/g, "е").trim();
const ORDER: Record<string, number> = { hit: 0, new: 1, gift: 2 };

export function CatalogView({ cat }: { cat?: CatId }) {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState("pop");

  const items = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    let list = PRODUCTS.filter((p) => !cat || p.cat === cat);
    if (words.length) {
      list = PRODUCTS.filter((p) => {
        const hay = norm(`${p.brand} ${p.name} ${p.size ?? ""} ${p.tags ?? ""} ${(p.variants ?? []).join(" ")}`);
        return words.every((w) => hay.includes(w));
      });
    }
    if (sort === "cheap") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "dear") list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => (ORDER[a.badge ?? ""] ?? 9) - (ORDER[b.badge ?? ""] ?? 9));
    return list;
  }, [cat, q, sort]);

  const onQ = (v: string) => {
    setQ(v);
    const u = new URL(window.location.href);
    if (v) u.searchParams.set("q", v);
    else u.searchParams.delete("q");
    router.replace(u.pathname + u.search, { scroll: false });
  };

  return (
    <>
      <nav className="catnav" aria-label="Категорії">
        <Link href="/catalog" className={!cat ? "on" : ""}>Усі</Link>
        {CATS.map((c) => (
          <Link key={c.id} href={`/catalog/${c.id}`} className={cat === c.id ? "on" : ""}>{c.name}</Link>
        ))}
      </nav>
      <div className="tools">
        <div className="tools-row">
          <input type="search" value={q} onChange={(e) => onQ(e.target.value)} placeholder="Пошук: туш, Topface, бальзам…" aria-label="Пошук товарів" enterKeyHint="search" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Сортування">
            <option value="pop">Популярні</option>
            <option value="cheap">Дешевші</option>
            <option value="dear">Дорожчі</option>
          </select>
        </div>
      </div>
      <p className="count">
        {q && cat ? "Пошук по всьому каталогу · " : ""}
        {items.length} {plural(items.length)}
      </p>
      {items.length ? (
        <div className="grid">
          {items.map((p, k) => (
            <ProductCard key={p.slug} p={p} priority={k < 4} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>Нічого не знайшли за запитом «{q}». Напишіть нам у Direct — можливо, товар є в магазині.</p>
          <button type="button" className="btn btn-ghost" onClick={() => onQ("")}>
            Скинути пошук
          </button>
        </div>
      )}
    </>
  );
}

function plural(n: number) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return "товар";
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return "товари";
  return "товарів";
}

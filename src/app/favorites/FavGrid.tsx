"use client";

import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { bySlug, type Product } from "@/data/products";
import { useStore } from "@/lib/store";

export function FavGrid() {
  const { fav, ready } = useStore();
  const items = fav.map((s) => bySlug(s)).filter((p): p is Product => Boolean(p));
  if (!ready) return null;
  if (!items.length)
    return (
      <div className="empty">
        <p>Тут з&apos;являться товари, які ви позначите сердечком.</p>
        <Link href="/catalog" className="btn">
          До каталогу
        </Link>
      </div>
    );
  return (
    <div className="grid" style={{ marginTop: 16 }}>
      {items.map((p) => (
        <ProductCard key={p.slug} p={p} />
      ))}
    </div>
  );
}

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { bySlug, type Product } from "@/data/products";

/** Cart line: product + chosen variant (scent / design; "" when the product has none) */
export type Line = { slug: string; v: string; qty: number };
export type FullLine = Line & { p: Product; sum: number };

type Store = {
  lines: FullLine[];
  count: number;
  total: number;
  add: (slug: string, v: string, qty?: number) => void;
  setQty: (slug: string, v: string, qty: number) => void;
  remove: (slug: string, v: string) => void;
  clear: () => void;
  fav: string[];
  toggleFav: (slug: string) => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  /** product whose variant chooser (bottom sheet) is open */
  choose: string;
  setChoose: (slug: string) => void;
  toast: string;
  ready: boolean;
};

const Ctx = createContext<Store | null>(null);
const KEY = "kosmetos:cart";
const FKEY = "kosmetos:fav";

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}
const validV = (p: Product | undefined, v: string) => Boolean(p && (p.variants ? p.variants.includes(v) : v === ""));

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  const [fav, setFav] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [choose, setChoose] = useState("");
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setRaw(read<Line[]>(KEY, []).filter((l) => validV(bySlug(l.slug), l.v)));
    setFav(read<string[]>(FKEY, []).filter((s) => bySlug(s)));
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) write(KEY, raw);
  }, [raw, ready]);
  useEffect(() => {
    if (ready) write(FKEY, fav);
  }, [fav, ready]);

  const say = useCallback((t: string) => {
    setToast(t);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2200);
  }, []);

  const add = useCallback(
    (slug: string, v: string, qty = 1) => {
      setRaw((ls) => {
        const i = ls.findIndex((l) => l.slug === slug && l.v === v);
        if (i < 0) return [...ls, { slug, v, qty }];
        const next = [...ls];
        next[i] = { ...next[i], qty: Math.min(99, next[i].qty + qty) };
        return next;
      });
      const p = bySlug(slug);
      if (p) say(`Додано: ${p.brand} ${p.name}${v ? ` · ${v.split(" — ")[0]}` : ""}`);
    },
    [say],
  );
  const setQty = useCallback((slug: string, v: string, qty: number) => {
    setRaw((ls) => (qty <= 0 ? ls.filter((l) => !(l.slug === slug && l.v === v)) : ls.map((l) => (l.slug === slug && l.v === v ? { ...l, qty: Math.min(99, qty) } : l))));
  }, []);
  const remove = useCallback((slug: string, v: string) => setRaw((ls) => ls.filter((l) => !(l.slug === slug && l.v === v))), []);
  const clear = useCallback(() => setRaw([]), []);
  const toggleFav = useCallback(
    (slug: string) => {
      const on = fav.includes(slug);
      setFav((f) => (on ? f.filter((s) => s !== slug) : [...f, slug]));
      say(on ? "Прибрано з обраного" : "Додано в обране");
    },
    [fav, say],
  );

  const lines = useMemo(
    () =>
      raw.flatMap((l) => {
        const p = bySlug(l.slug);
        return p ? [{ ...l, p, sum: p.price * l.qty }] : [];
      }),
    [raw],
  );
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.sum, 0);

  const value = { lines, count, total, add, setQty, remove, clear, fav, toggleFav, cartOpen, setCartOpen, choose, setChoose, toast, ready };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
}

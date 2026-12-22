"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { IconBag, IconGrid, IconHeart, IconHome } from "./Icons";

/** bottom navigation on phones */
export function TabBar() {
  const path = usePathname();
  const { count, fav, setCartOpen } = useStore();
  if (path.startsWith("/checkout")) return null;
  const on = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <nav className="tabbar" aria-label="Навігація">
      <Link href="/" className={on("/") ? "on" : ""}>
        <IconHome size={22} />
        Головна
      </Link>
      <Link href="/catalog" className={on("/catalog") || on("/product") ? "on" : ""}>
        <IconGrid size={22} />
        Каталог
      </Link>
      <Link href="/favorites" className={on("/favorites") ? "on" : ""}>
        <span className="tb-ic">
          <IconHeart size={22} />
          {fav.length > 0 && <i className="dot">{fav.length}</i>}
        </span>
        Обране
      </Link>
      <button type="button" onClick={() => setCartOpen(true)}>
        <span className="tb-ic">
          <IconBag size={22} />
          {count > 0 && <i className="dot">{count}</i>}
        </span>
        Кошик
      </button>
    </nav>
  );
}

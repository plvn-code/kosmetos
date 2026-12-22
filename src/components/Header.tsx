"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATS } from "@/data/products";
import { directUrl, instagramUrl, site, telUrl } from "@/lib/site";
import { useStore } from "@/lib/store";
import { IconBag, IconClose, IconHeart, IconMenu, IconSearch } from "./Icons";

export function Header() {
  const { count, setCartOpen, fav } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");
  const path = usePathname();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [path]);
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);
  useEffect(() => {
    if (search) input.current?.focus();
  }, [search]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const v = q.trim();
    router.push(v ? `/catalog?q=${encodeURIComponent(v)}` : "/catalog");
    setSearch(false);
  };

  return (
    <>
      <div className="ann"><span className="ann-l">Відправляємо щодня · Хмельницький, {site.shops[0].street} та {site.shops[1].street}</span><span className="ann-s">Відправляємо щодня · 2 магазини в Хмельницькому</span></div>
      <header className={`hdr${scrolled || search ? " scrolled" : ""}`}>
        <div className="hdr-row wrap">
          <div className="hdr-l">
            <button type="button" className="ibtn only-m" onClick={() => setMenu(true)} aria-label="Меню">
              <IconMenu />
            </button>
            <button type="button" className="hdr-txt" onClick={() => setMenu(true)}>
              <IconMenu size={20} /> Меню
            </button>
            <button type="button" className="ibtn only-m" onClick={() => setSearch((s) => !s)} aria-label="Пошук" aria-expanded={search}>
              <IconSearch />
            </button>
            <button type="button" className="hdr-txt hdr-search" onClick={() => setSearch((s) => !s)} aria-expanded={search}>
              <IconSearch size={20} /> Що ви шукаєте?
            </button>
          </div>
          <Link href="/" className="logo" aria-label={`${site.name} — на головну`}>
            <span className="logo-word">{site.latin}</span>
          </Link>
          <div className="hdr-r">
            <a href={directUrl} target="_blank" rel="noopener" className="hdr-txt">
              Зв&apos;язок з нами
            </a>
            <Link href="/favorites" className="ibtn only-d" aria-label="Обране">
              <IconHeart />
              {fav.length > 0 && <i className="dot">{fav.length}</i>}
            </Link>
            <button type="button" className="ibtn" onClick={() => setCartOpen(true)} aria-label={`Кошик, товарів: ${count}`}>
              <IconBag />
              {count > 0 && <i className="dot">{count}</i>}
            </button>
          </div>
        </div>
        <nav className="hnav wrap" aria-label="Категорії">
          <Link href="/catalog" className={path === "/catalog" ? "on" : ""}>
            Усі товари
          </Link>
          {CATS.map((c) => (
            <Link key={c.id} href={`/catalog/${c.id}`} className={path === `/catalog/${c.id}` ? "on" : ""}>
              {c.name}
            </Link>
          ))}
        </nav>
        {search && (
          <form className="search wrap" onSubmit={go} role="search">
            <IconSearch size={20} />
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Туш, Topface, бальзам для губ…" aria-label="Пошук товарів" enterKeyHint="search" />
            <button type="submit" className="btn btn-sm">Знайти</button>
          </form>
        )}
      </header>

      <div className={`sheet-bg${menu ? " on" : ""}`} onClick={() => setMenu(false)} aria-hidden />
      <aside className={`menu${menu ? " on" : ""}`} aria-hidden={!menu} aria-label="Меню">
        <div className="menu-top">
          <span className="logo-word">{site.latin}</span>
          <button type="button" className="ibtn" onClick={() => setMenu(false)} aria-label="Закрити меню">
            <IconClose />
          </button>
        </div>
        <nav className="menu-cats">
          <Link href="/catalog" tabIndex={menu ? 0 : -1}>Усі товари</Link>
          {CATS.map((c) => (
            <Link key={c.id} href={`/catalog/${c.id}`} tabIndex={menu ? 0 : -1}>
              {c.name}
            </Link>
          ))}
        </nav>
        <nav className="menu-links">
          <Link href="/favorites" tabIndex={menu ? 0 : -1}>Обране</Link>
          <Link href="/delivery" tabIndex={menu ? 0 : -1}>Доставка та оплата</Link>
          <Link href="/about" tabIndex={menu ? 0 : -1}>Про нас і магазини</Link>
          <a href={instagramUrl} target="_blank" rel="noopener" tabIndex={menu ? 0 : -1}>Instagram</a>
          <a href={site.telegram} target="_blank" rel="noopener" tabIndex={menu ? 0 : -1}>Telegram</a>
        </nav>
        <div className="menu-foot">
          <a href={directUrl} target="_blank" rel="noopener" className="btn btn-block" tabIndex={menu ? 0 : -1}>
            Написати в Direct
          </a>
          <a href={telUrl} className="btn btn-ghost btn-block" tabIndex={menu ? 0 : -1}>
            {site.phoneText}
          </a>
          <p className="muted">{site.city} · {site.hours}</p>
        </div>
      </aside>
    </>
  );
}

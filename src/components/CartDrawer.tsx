"use client";

import Link from "next/link";
import { useEffect } from "react";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconClose, IconMinus, IconPlus } from "./Icons";
import { PImg } from "./Img";

export function CartDrawer() {
  const { lines, total, count, setQty, remove, cartOpen, setCartOpen, toast } = useStore();
  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [cartOpen, setCartOpen]);

  return (
    <>
      <div className={`toast${toast ? " on" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
      <div className={`sheet-bg${cartOpen ? " on" : ""}`} onClick={() => setCartOpen(false)} aria-hidden />
      <aside className={`cart${cartOpen ? " on" : ""}`} aria-hidden={!cartOpen} aria-label="Кошик" role="dialog">
        <div className="cart-top">
          <h2 className="h3">Кошик {count > 0 && <span className="muted">· {count}</span>}</h2>
          <button type="button" className="ibtn" onClick={() => setCartOpen(false)} aria-label="Закрити кошик">
            <IconClose />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>Кошик поки порожній.</p>
            <Link href="/catalog" className="btn" onClick={() => setCartOpen(false)} tabIndex={cartOpen ? 0 : -1}>
              До каталогу
            </Link>
          </div>
        ) : (
          <>
            <p className="cart-note">Відправляємо щодня Новою поштою · самовивіз у Хмельницькому</p>
            <ul className="cart-list">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.v}`} className="cl">
                  <Link href={`/product/${l.slug}`} className="cl-img" onClick={() => setCartOpen(false)} tabIndex={cartOpen ? 0 : -1}>
                    <PImg slug={l.slug} alt={l.p.name} sizes="88px" />
                  </Link>
                  <div className="cl-body">
                    <p className="pc-brand">{l.p.brand}</p>
                    <p className="cl-name">{l.p.name}</p>
                    {(l.v || l.p.size) && <p className="muted small">{l.v || l.p.size}</p>}
                    <div className="cl-row">
                      <div className="qty" aria-label="Кількість">
                        <button type="button" onClick={() => setQty(l.slug, l.v, l.qty - 1)} aria-label="Менше" tabIndex={cartOpen ? 0 : -1}>
                          <IconMinus size={16} />
                        </button>
                        <span>{l.qty}</span>
                        <button type="button" onClick={() => setQty(l.slug, l.v, l.qty + 1)} aria-label="Більше" tabIndex={cartOpen ? 0 : -1}>
                          <IconPlus size={16} />
                        </button>
                      </div>
                      <b>{money(l.sum)}</b>
                    </div>
                  </div>
                  <button type="button" className="cl-x" onClick={() => remove(l.slug, l.v)} aria-label={`Видалити ${l.p.name}`} tabIndex={cartOpen ? 0 : -1}>
                    <IconClose size={16} />
                  </button>
                </li>
              ))}
            </ul>
            <div className="cart-foot">
              <div className="cart-total">
                <span>Разом</span>
                <b>{money(total)}</b>
              </div>
              <Link href="/checkout" className="btn btn-block btn-lg" onClick={() => setCartOpen(false)} tabIndex={cartOpen ? 0 : -1}>
                Оформити замовлення
              </Link>
              <button type="button" className="tlink center" onClick={() => setCartOpen(false)} tabIndex={cartOpen ? 0 : -1}>
                Продовжити покупки
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

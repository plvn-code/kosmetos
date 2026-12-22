"use client";

import { bySlug } from "@/data/products";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconClose, IconPlus } from "./Icons";
import { PImg } from "./Img";

/** bottom sheet: pick a scent / design before adding to the cart */
export function ChooseSheet() {
  const { choose, setChoose, add } = useStore();
  const p = choose ? bySlug(choose) : undefined;
  const on = Boolean(p);
  return (
    <>
      <div className={`sheet-bg${on ? " on" : ""}`} onClick={() => setChoose("")} aria-hidden />
      <aside className={`choose${on ? " on" : ""}`} aria-hidden={!on} role="dialog" aria-label="Оберіть варіант">
        {p && (
          <>
            <div className="choose-top">
              <span className="choose-img"><PImg slug={p.slug} alt="" sizes="64px" /></span>
              <div>
                <p className="pc-brand">{p.brand}</p>
                <p className="choose-name">{p.name}</p>
                <b>{money(p.price)}</b>
              </div>
              <button type="button" className="ibtn" onClick={() => setChoose("")} aria-label="Закрити">
                <IconClose />
              </button>
            </div>
            <p className="kicker">{p.vlabel ?? "Варіант"}</p>
            <ul className="choose-list">
              {p.variants?.map((v) => (
                <li key={v}>
                  <button type="button" onClick={() => { add(p.slug, v); setChoose(""); }}>
                    <span>{v}</span>
                    <IconPlus size={18} />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconCheck } from "@/components/Icons";
import { PImg } from "@/components/Img";
import { money } from "@/lib/format";
import { DELIVERY, PAYMENT } from "@/lib/order";
import { directUrl, site } from "@/lib/site";
import { useStore } from "@/lib/store";

type Done = { id: string; text?: string };

export function CheckoutForm() {
  const { lines, total, clear, ready } = useStore();
  const [delivery, setDelivery] = useState<string>(DELIVERY[0].id);
  const [payment, setPayment] = useState<string>(PAYMENT[0].id);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (done) window.scrollTo({ top: 0 });
  }, [done]);
  const d = DELIVERY.find((x) => x.id === delivery)!;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: f.get("website"),
          delivery,
          payment,
          customer: { name: f.get("name"), phone: f.get("phone"), city: f.get("city"), address: f.get("address"), comment: f.get("comment") },
          lines: lines.map((l) => ({ slug: l.slug, v: l.v, qty: l.qty })),
        }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Не вдалося надіслати");
      setDone({ id: data.id, text: data.direct ? data.text : undefined });
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Помилка, спробуйте ще раз");
    } finally {
      setBusy(false);
    }
  }

  async function copyAndOpen() {
    if (!done?.text) return;
    try {
      await navigator.clipboard.writeText(done.text);
      setCopied(true);
    } catch {}
    window.open(directUrl, "_blank", "noopener");
  }

  if (done)
    return (
      <div className="done fade">
        <span className="done-ic"><IconCheck size={30} /></span>
        <h2 className="h2">Дякуємо! Замовлення {done.id}</h2>
        {done.text ? (
          <>
            <p>Залишився один крок: надішліть текст замовлення нам у Direct — ми підтвердимо наявність і дату відправки.</p>
            <pre>{done.text}</pre>
            <button type="button" className="btn btn-lg btn-block" onClick={copyAndOpen}>
              {copied ? "Скопійовано — відкриваємо Direct" : "Скопіювати й відкрити Direct"}
            </button>
          </>
        ) : (
          <p>Ми отримали замовлення й зв&apos;яжемося з вами найближчим часом, щоб підтвердити деталі.</p>
        )}
        <Link href="/" className="tlink">На головну</Link>
      </div>
    );

  if (ready && !lines.length)
    return (
      <div className="empty">
        <p>Кошик порожній — додайте щось смачне.</p>
        <Link href="/catalog" className="btn">До каталогу</Link>
      </div>
    );

  return (
    <form className="co" onSubmit={submit}>
      <div className="co-box">
        <h2 className="co-step">Контакти</h2>
        <div className="two">
          <div className="field">
            <label htmlFor="name">Ім&apos;я та прізвище</label>
            <input id="name" name="name" required minLength={2} autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="phone">Телефон</label>
            <input id="phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="+380" />
          </div>
        </div>

        <h2 className="co-step">Отримання</h2>
        <div className="opts">
          {DELIVERY.map((x) => (
            <label key={x.id} className="opt">
              <input type="radio" name="delivery" checked={delivery === x.id} onChange={() => setDelivery(x.id)} />
              <span>
                <b>{x.label}</b>
                <span>{x.hint}</span>
              </span>
            </label>
          ))}
        </div>
        {d.pickup ? (
          <div className="field">
            <label htmlFor="address">Магазин</label>
            <select id="address" name="address" required defaultValue={site.shops[0].street}>
              {site.shops.map((x) => (
                <option key={x.street} value={x.street}>{`${site.city}, ${x.street}`}</option>
              ))}
            </select>
            <input type="hidden" name="city" value={site.city} />
          </div>
        ) : (
          <div className="two">
            <div className="field">
              <label htmlFor="city">Місто</label>
              <input id="city" name="city" required autoComplete="address-level2" />
            </div>
            <div className="field">
              <label htmlFor="address">{d.needsBranch ? "Відділення / поштомат №" : "Адреса"}</label>
              <input id="address" name="address" required autoComplete={d.needsBranch ? "off" : "street-address"} />
            </div>
          </div>
        )}

        <h2 className="co-step">Оплата</h2>
        <div className="opts">
          {PAYMENT.map((x) => (
            <label key={x.id} className="opt">
              <input type="radio" name="payment" checked={payment === x.id} onChange={() => setPayment(x.id)} />
              <span>
                <b>{x.label}</b>
                <span>{x.hint}</span>
              </span>
            </label>
          ))}
        </div>
        <div className="field">
          <label htmlFor="comment">Коментар</label>
          <textarea id="comment" name="comment" placeholder="Наприклад: друга за вибором — інший аромат" />
        </div>
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden />
      </div>

      <aside className="summary">
        <h2 className="h3">Ваше замовлення</h2>
        {lines.map((l) => (
          <div key={`${l.slug}-${l.v}`} className="sum-line">
            <span className="cl-img"><PImg slug={l.slug} alt="" sizes="52px" /></span>
            <span>
              {l.p.brand} {l.p.name}
              <br />
              <span className="muted small">{[l.v, l.p.size].filter(Boolean).join(" · ")}{l.v || l.p.size ? " · " : ""}× {l.qty}</span>
            </span>
            <b>{money(l.sum)}</b>
          </div>
        ))}
        <div className="sum-row">
          <span>Доставка</span>
          <span>За тарифами НП</span>
        </div>
        <div className="sum-total">
          <span>Разом</span>
          <b>{money(total)}</b>
        </div>
        {error && <p className="err" role="alert">{error}</p>}
        <button type="submit" className="btn btn-lg btn-block" disabled={busy || !lines.length}>
          {busy ? "Надсилаємо…" : "Підтвердити замовлення"}
        </button>
        <p className="muted small">Ми зв&apos;яжемося з вами, щоб підтвердити наявність і дату відправки.</p>
      </aside>
    </form>
  );
}

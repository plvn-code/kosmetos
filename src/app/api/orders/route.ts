import { NextResponse } from "next/server";
import { bySlug } from "@/data/products";
import { money } from "@/lib/format";
import { DELIVERY, PAYMENT } from "@/lib/order";
import { site } from "@/lib/site";
import { notifyManagers, tgConfigured } from "@/lib/telegram";

/**
 * Orders → the shop's Telegram (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID). Without the bot the order text comes back
 * with `direct: true` and the customer sends it to Instagram Direct (how the shop takes orders today).
 * Prices are recalculated from the catalogue — never trusted from the browser.
 */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 6;
}
const str = (v: unknown, n = 120) => String(v ?? "").trim().slice(0, n);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Забагато спроб, спробуйте за кілька хвилин" }, { status: 429 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad json" }, { status: 400 });
  }
  if (str(body.website)) return NextResponse.json({ ok: true, id: "KS-0" }); // honeypot

  const c = (body.customer ?? {}) as Record<string, unknown>;
  const name = str(c.name, 80);
  const phone = str(c.phone, 24);
  const digits = phone.replace(/\D/g, "");
  const delivery0 = DELIVERY.find((d) => d.id === str(body.delivery));
  const pickup = delivery0?.pickup ?? false;
  const city = pickup ? site.city : str(c.city, 80);
  const address = pickup ? (site.shops.find((x) => x.street === str(c.address, 200))?.street ?? "") : str(c.address, 200);
  const comment = str(c.comment, 600);
  const delivery = delivery0;
  const payment = PAYMENT.find((p) => p.id === str(body.payment)) ?? PAYMENT[0];

  const raw = Array.isArray(body.lines) ? body.lines.slice(0, 40) : [];
  const lines = raw
    .map((l: Record<string, unknown>) => {
      const p = bySlug(str(l.slug, 80));
      if (!p) return null;
      const v = str(l.v, 120);
      if (p.variants ? !p.variants.includes(v) : v !== "") return null;
      const qty = Math.min(99, Math.max(1, Math.floor(Number(l.qty)) || 1));
      return { p, v, qty, sum: p.price * qty };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const errors: string[] = [];
  if (name.length < 2) errors.push("ім'я");
  if (digits.length < 10 || digits.length > 13) errors.push("телефон");
  if (!delivery || city.length < 2 || address.length < 1) errors.push("доставка");
  if (!lines.length) errors.push("товари");
  if (errors.length) return NextResponse.json({ ok: false, error: `Перевірте: ${errors.join(", ")}` }, { status: 422 });

  const id = `KS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const total = lines.reduce((s, l) => s + l.sum, 0);
  const plain = [
    `Замовлення ${id} з сайту ${site.name}`,
    "",
    ...lines.map((l) => `• ${l.p.brand} ${l.p.name}${l.v ? ` (${l.v})` : ""}${l.p.size ? `, ${l.p.size}` : ""} × ${l.qty} — ${money(l.sum)}`),
    "",
    pickup ? `Разом: ${money(total)}` : `Разом: ${money(total)} + доставка за тарифами НП`,
    "",
    `Ім'я: ${name}`,
    `Телефон: ${phone}`,
    `Отримання: ${delivery!.label} — ${city}, ${address}`,
    `Оплата: ${payment.label}`,
    comment ? `Коментар: ${comment}` : null,
  ]
    .filter((x) => x !== null)
    .join("\n");

  if (!tgConfigured()) return NextResponse.json({ ok: true, direct: true, id, text: plain });
  try {
    await notifyManagers([`🛍 <b>Нове замовлення ${id}</b>`, "", esc(plain.split("\n").slice(2).join("\n"))].join("\n"), { parse_mode: "HTML", disable_web_page_preview: true });
  } catch (e) {
    console.error("[orders] telegram failed", e);
    return NextResponse.json({ ok: true, direct: true, id, text: plain });
  }
  return NextResponse.json({ ok: true, id });
}

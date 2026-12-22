import type { Metadata } from "next";
import Image from "next/image";
import { directUrl, instagramUrl, mapUrl, site, telUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Про нас", description: `${site.full}: ${site.shops.map((s) => s.street).join(" та ")}, ${site.hours}.` };

export default function About() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="kicker">Про нас</p>
        <h1 className="h1">{site.name} — {site.tagline.toLowerCase()}</h1>
      </div>
      <div className="store" style={{ marginTop: 20 }}>
        <div className="store-img">
          <Image src="/img/ed/models.jpg" alt="Дівчата з макіяжем на білому фоні" fill sizes="(max-width: 900px) 100vw, 50vw" priority />
        </div>
        <div className="store-text">
          <p>«Косметос» — магазин косметики в Хмельницькому. Збираємо для вас улюблені бренди: Topface, Bogenia, SOIKA, Neverti, ZOLA, WiSHLiST, HOLLYSKIN, Triology, deeply та інші — декоративну косметику, догляд за обличчям, волоссям і тілом, аксесуари.</p>
          <p>Нас знають за Instagram, де ми щодня показуємо новинки, свотчі й lip combo. Чекаємо в магазинах або відправимо замовлення Новою поштою в будь-яке місто.</p>
          <ul className="pp-points">
            {site.shops.map((s) => (
              <li key={s.street}>
                <a href={mapUrl(s.street)} target="_blank" rel="noopener" className="tlink">{site.city}, {s.street}</a>
                {s.note ? ` — ${s.note}` : ""}
              </li>
            ))}
            <li>{site.hours}</li>
          </ul>
          <div className="store-actions">
            <a href={directUrl} target="_blank" rel="noopener" className="btn">Написати в Direct</a>
            <a href={telUrl} className="btn btn-ghost">{site.phoneText}</a>
          </div>
          <a href={instagramUrl} target="_blank" rel="noopener" className="tlink">@{site.instagram}</a>
        </div>
      </div>
    </div>
  );
}

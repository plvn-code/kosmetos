import Link from "next/link";
import { CATS } from "@/data/products";
import { directUrl, instagramUrl, mapUrl, site, telUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <h3 className="ftr-h">Допомога</h3>
          <ul>
            <li><a href={directUrl} target="_blank" rel="noopener">Написати в Direct</a></li>
            <li><a href={telUrl}>{site.phoneText}</a></li>
            <li><Link href="/delivery">Доставка та оплата</Link></li>
            <li><Link href="/about">Про нас</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="ftr-h">Каталог</h3>
          <ul>
            {CATS.map((c) => (
              <li key={c.id}>
                <Link href={`/catalog/${c.id}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="ftr-h">Магазини</h3>
          <ul>
            {site.shops.map((s) => (
              <li key={s.street}>
                <a href={mapUrl(s.street)} target="_blank" rel="noopener">{site.city}, {s.street}</a>
              </li>
            ))}
            <li>{site.hours}</li>
          </ul>
        </div>
        <div>
          <h3 className="ftr-h">Стежте за нами</h3>
          <ul>
            <li><a href={instagramUrl} target="_blank" rel="noopener">Instagram @{site.instagram}</a></li>
            <li><a href={site.telegram} target="_blank" rel="noopener">Telegram</a></li>
          </ul>
        </div>
      </div>
      <div className="ftr-line" />
      <div className="wrap ftr-bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.city} · {site.hours}</span>
      </div>
      <div className="ftr-logo">
        <span className="logo-word">{site.latin}</span>
      </div>
    </footer>
  );
}

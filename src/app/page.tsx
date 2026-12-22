import Image from "next/image";
import Link from "next/link";
import { Brands } from "@/components/Brands";
import { Rail } from "@/components/Rail";
import { VideoHero } from "@/components/VideoHero";
import { bySlug, CATS, img, inCat, PRODUCTS, type Product } from "@/data/products";
import { money } from "@/lib/format";
import { directUrl, mapUrl, site, telUrl } from "@/lib/site";

const pick = (slugs: string[]) => slugs.map((s) => bySlug(s)).filter((p): p is Product => Boolean(p));

export default function Home() {
  const hits = PRODUCTS.filter((p) => p.badge === "hit");
  const news = pick(["topface-pro-palette", "moday-cushion", "hollyskin-glass-skin", "bogenia-biotin-collagen", "zola-lip-souffle", "topface-cherie-blush", "soika-lash-serum", "deeply-body-mist"]);
  const combo = pick(["topface-lipliner-pt621", "neverti-adore-kiss", "topface-sheer-glow", "wishlist-lip-gloss-balm", "bogenia-lip-balm"]);
  return (
    <>
      <VideoHero />

      <Brands />

      <Rail title="Хіти продажу" href="/catalog" items={hits} />

      <section className="sec">
        <div className="ed">
          <div className="ed-img">
            <Image src="/img/ed/lips.jpg" alt="Нанесення помади пензликом" className="pos-l" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="ed-text">
            <p className="kicker">Lip combo</p>
            <h2 className="ed-title">Ідеальні губи<br />у два кроки</h2>
            <p>Олівець, що тримає контур, і помада чи блиск поверх — наш улюблений тренд. Збирайте свій дует:</p>
            <div className="ed-list">
              {combo.map((p) => (
                <Link key={p.slug} href={`/product/${p.slug}`}>
                  <span>{p.brand} · {p.name.replace(/ (PT|NP|BG)\d+.*$/, "")}</span>
                  <span>{money(p.price)}</span>
                </Link>
              ))}
            </div>
            <Link href="/catalog/lips" className="btn">Усі засоби для губ</Link>
          </div>
        </div>
      </section>

      <Rail title="Новинки" href="/catalog" items={news} />

      <section className="sec wrap" aria-labelledby="cats-h">
        <h2 className="h2 sec-title-c" id="cats-h">Категорії</h2>
        <div className="cats">
          {CATS.map((c) => (
            <Link key={c.id} href={`/catalog/${c.id}`} className="cat">
              <span className="cat-img">
                <Image src={img(c.img)} alt="" fill sizes="(max-width: 760px) 50vw, 33vw" />
              </span>
              <span className="cat-n">
                {c.name} <small>{inCat(c.id).length}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="ed rev">
          <div className="ed-img">
            <Image src="/img/ed/brush.jpg" alt="Дівчина наносить рум'яна пензликом" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="ed-text">
            <p className="kicker">Обличчя</p>
            <h2 className="ed-title">Сяйво,<br />що виглядає природно</h2>
            <p>Легкі тональні основи ZOLA, запечені рум&apos;яна й хайлайтер Topface, кушон MODAY і спреї-фіксатори, щоб макіяж тримався до вечора.</p>
            <Link href="/catalog/face" className="btn btn-ghost">Дивитись</Link>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="about-h">
        <h2 className="h2 sec-title-c" id="about-h">Що таке {site.name}?</h2>
        <div className="about3">
          <div>
            <h3>Улюблені бренди поруч</h3>
            <p>Topface, Bogenia, SOIKA, Neverti, ZOLA, WiSHLiST, HOLLYSKIN, Triology — косметика, яку обирають сотні тисяч дівчат і яку ми самі перевірили.</p>
          </div>
          <div>
            <h3>Два магазини в центрі</h3>
            <p>Приходьте на {site.shops[0].street} або {site.shops[1].street} у Хмельницькому — допоможемо підібрати відтінок і покажемо новинки наживо.</p>
          </div>
          <div>
            <h3>Відправляємо щодня</h3>
            <p>Замовляйте на сайті, в Direct або за телефоном — відправимо Новою поштою в день замовлення або відкладемо для самовивозу.</p>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="shops-h">
        <h2 className="h2 sec-title-c" id="shops-h">Наші магазини</h2>
        <div className="shops">
          {site.shops.map((s) => (
            <div key={s.street} className="shop">
              <p className="kicker">{site.city}</p>
              <h3>{s.street}</h3>
              <p>{s.note ? `${s.note} · ` : ""}{site.hours}</p>
              <a href={mapUrl(s.street)} target="_blank" rel="noopener" className="tlink">Прокласти маршрут</a>
            </div>
          ))}
        </div>
        <div className="perks" style={{ marginTop: 40 }}>
          <div className="perk">Відправка щодня<span>Новою поштою по Україні</span></div>
          <div className="perk">Самовивіз<span>з двох магазинів у Хмельницькому</span></div>
          <div className="perk"><a href={directUrl} target="_blank" rel="noopener">Консультація</a><span>підберемо відтінок у Direct</span></div>
          <div className="perk"><a href={telUrl}>{site.phoneText}</a><span>{site.hours}</span></div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Rail } from "@/components/Rail";
import { BADGE, bySlug, catOf, img, inCat, PRODUCTS } from "@/data/products";
import { directUrl, site, telUrl } from "@/lib/site";
import { Buy } from "./Buy";
import { Gallery } from "./Gallery";

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return {};
  return { title: `${p.brand} ${p.name}`, description: p.desc, openGraph: { images: [img(p.slug)] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const c = catOf(p.cat)!;
  const more = inCat(p.cat).filter((x) => x.slug !== p.slug);
  const also = (more.length >= 4 ? more : [...more, ...PRODUCTS.filter((x) => x.cat !== p.cat && x.badge === "hit")]).slice(0, 8);
  return (
    <>
      <div className="wrap">
        <div className="pp">
          <Gallery slug={p.slug} n={p.imgs ?? 1} alt={`${p.brand} ${p.name}`} badge={p.badge && <span className={`badge badge-${p.badge}`}>{BADGE[p.badge]}</span>} />
          <div className="pp-info">
            <nav className="crumbs" aria-label="Навігація">
              <Link href="/catalog">Каталог</Link>
              <span>/</span>
              <Link href={`/catalog/${c.id}`}>{c.name}</Link>
            </nav>
            <p className="pp-brand">{p.brand}</p>
            <h1 className="pp-title">{p.name}</h1>
            <p className="pp-stock">
              <i /> В наявності · відправляємо щодня
            </p>
            <Buy slug={p.slug} />
            <p className="pp-desc">{p.desc}</p>
            {p.points && (
              <ul className="pp-points">
                {p.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
            <div className="facts">
              <details open>
                <summary>Доставка</summary>
                <div>
                  <p>Відправляємо Новою поштою щодня — у відділення, поштомат або кур&apos;єром. Доставка за тарифами перевізника.</p>
                  <p>Самовивіз: {site.city}, {site.shops.map((x) => x.street).join(" або ")} · {site.hours}.</p>
                </div>
              </details>
              <details>
                <summary>Оплата</summary>
                <div>
                  <p>При отриманні на Новій пошті чи в магазині або переказом на картку — реквізити надішлемо після підтвердження.</p>
                </div>
              </details>
              <details>
                <summary>Допомога з вибором</summary>
                <div>
                  <p>
                    Не впевнені з відтінком? Надішліть фото в{" "}
                    <a href={directUrl} target="_blank" rel="noopener" className="tlink">
                      Direct
                    </a>{" "}
                    або зателефонуйте{" "}
                    <a href={telUrl} className="tlink">
                      {site.phoneText}
                    </a>
                    .
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
      <Rail title="Вам також сподобається" items={also} href={`/catalog/${c.id}`} link={c.name} />
    </>
  );
}

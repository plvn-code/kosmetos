import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CATS, catOf } from "@/data/products";
import { CatalogView } from "../CatalogView";

export const dynamicParams = false;
export const generateStaticParams = () => CATS.map((c) => ({ cat: c.id }));

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const c = catOf((await params).cat);
  return c ? { title: c.name, description: c.lead } : {};
}

export default async function CatPage({ params }: { params: Promise<{ cat: string }> }) {
  const c = catOf((await params).cat);
  if (!c) notFound();
  return (
    <div className="wrap">
      <div className="page-head">
        <nav className="crumbs" aria-label="Навігація">
          <Link href="/">Головна</Link>
          <span>/</span>
          <Link href="/catalog">Каталог</Link>
          <span>/</span>
          <span>{c.name}</span>
        </nav>
        <h1 className="h1">{c.name}</h1>
        <p className="muted">{c.lead}</p>
      </div>
      <Suspense>
        <CatalogView cat={c.id} />
      </Suspense>
    </div>
  );
}

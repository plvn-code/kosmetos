import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CatalogView } from "./CatalogView";

export const metadata: Metadata = { title: "Каталог", description: "Косметика й догляд: губи, очі та брови, обличчя, догляд за шкірою, волосся й тіло — Topface, Bogenia, SOIKA, ZOLA, WiSHLiST." };

export default function Catalog() {
  return (
    <div className="wrap">
      <div className="page-head">
        <nav className="crumbs" aria-label="Навігація">
          <Link href="/">Головна</Link>
          <span>/</span>
          <span>Каталог</span>
        </nav>
        <h1 className="h1">Усі товари</h1>
      </div>
      <Suspense>
        <CatalogView />
      </Suspense>
    </div>
  );
}

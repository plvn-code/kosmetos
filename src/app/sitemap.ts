import type { MetadataRoute } from "next";
import { CATS, PRODUCTS } from "@/data/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: `${site.url}${p}` });
  return [u("/"), u("/catalog"), u("/delivery"), u("/about"), ...CATS.map((c) => u(`/catalog/${c.id}`)), ...PRODUCTS.map((p) => u(`/product/${p.slug}`))];
}

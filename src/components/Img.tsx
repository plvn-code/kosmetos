import Image from "next/image";
import { img } from "@/data/products";

/** product photo: transparent cut-out (1200², /public/img/p) shown on the soft card background */
export function PImg({ slug, k = 0, alt, sizes, priority, className }: { slug: string; k?: number; alt: string; sizes: string; priority?: boolean; className?: string }) {
  return <Image src={img(slug, k)} alt={alt} fill sizes={sizes} priority={priority} className={className} quality={85} />;
}

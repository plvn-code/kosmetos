import Link from "next/link";
import { PRODUCTS } from "@/data/products";

/** brand circles (voenso «Рекомендовані бренди») — wordmarks set in type, no third-party logos */
const LIST: { name: string; cls: string; label?: string }[] = [
  { name: "Topface", cls: "bw-sans" },
  { name: "Bogenia", cls: "bw-serif" },
  { name: "SOIKA", cls: "bw-caps" },
  { name: "Neverti", cls: "bw-thin" },
  { name: "ZOLA", cls: "bw-bold" },
  { name: "WiSHLiST", cls: "bw-didot" },
  { name: "HOLLYSKIN", cls: "bw-caps", label: "HOLLY SKIN" },
  { name: "Triology", cls: "bw-sans", label: "triology." },
  { name: "deeply", cls: "bw-serif" },
  { name: "Mr.SCRUBBER", cls: "bw-didot", label: "Mr.Scrubber" },
  { name: "Golden Rose", cls: "bw-serif" },
  { name: "MODAY", cls: "bw-thin" },
];

export function Brands() {
  return (
    <section className="sec" aria-labelledby="brands-h">
      <div className="sec-head">
        <h2 className="h2" id="brands-h">Рекомендовані бренди</h2>
      </div>
      <div className="brands">
        {LIST.filter((b) => PRODUCTS.some((p) => p.brand === b.name)).map((b) => (
          <Link key={b.name} href={`/catalog?q=${encodeURIComponent(b.name)}`} className="brand">
            <span className="brand-c">
              <span className={`bw ${b.cls}`}>{b.label ?? b.name}</span>
            </span>
            <span className="brand-n">{b.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

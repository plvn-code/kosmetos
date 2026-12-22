import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap empty" style={{ padding: "80px 0" }}>
      <h1 className="h1">Сторінку не знайдено</h1>
      <Link href="/catalog" className="btn">До каталогу</Link>
    </div>
  );
}

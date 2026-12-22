import type { Metadata } from "next";
import { FavGrid } from "./FavGrid";

export const metadata: Metadata = { title: "Обране" };

export default function Favorites() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1 className="h1">Обране</h1>
      </div>
      <FavGrid />
    </div>
  );
}

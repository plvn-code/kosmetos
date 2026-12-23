import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Comfortaa, Nunito } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { ChooseSheet } from "@/components/ChooseSheet";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TabBar } from "@/components/TabBar";
import { site } from "@/lib/site";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

// soft, rounded type (client 2026-12-23: «шрифти більш мʼякі, кругліші»)
const body = Nunito({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500", "600", "700"], variable: "--f-nunito", display: "swap" });
const display = Comfortaa({ subsets: ["latin"], weight: ["700"], variable: "--f-comfortaa", display: "swap" });
// only for a couple of brand wordmarks in the brand circles
const serif = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--f-bodoni", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — косметика, догляд та аксесуари · Хмельницький`, template: `%s — ${site.name}` },
  description: "Магазин косметики в Хмельницькому: Topface, Bogenia, SOIKA, Neverti, ZOLA, WiSHLiST, HOLLYSKIN, Triology. Два магазини в центрі міста та відправка Новою поштою щодня.",
  openGraph: { type: "website", locale: "uk_UA", siteName: site.name, images: ["/og.jpg"] },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f7b3d6", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${body.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <StoreProvider>
          <a href="#main" className="skip">До змісту</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <TabBar />
          <CartDrawer />
          <ChooseSheet />
        </StoreProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { ChooseSheet } from "@/components/ChooseSheet";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TabBar } from "@/components/TabBar";
import { site } from "@/lib/site";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

const body = Jost({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500", "600", "700"], variable: "--f-jost", display: "swap" });
const logo = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-bodoni", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — косметика, догляд та аксесуари · Хмельницький`, template: `%s — ${site.name}` },
  description: "Магазин косметики в Хмельницькому: Topface, Bogenia, SOIKA, Neverti, ZOLA, WiSHLiST, HOLLYSKIN, Triology. Два магазини в центрі міста та відправка Новою поштою щодня.",
  openGraph: { type: "website", locale: "uk_UA", siteName: site.name, images: ["/og.jpg"] },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${body.variable} ${logo.variable}`}>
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

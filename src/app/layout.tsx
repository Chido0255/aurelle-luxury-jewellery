import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { QuickViewProvider } from "@/context/QuickViewContext";
import { ClientLayoutWrapper } from "@/components/layout/ClientLayoutWrapper";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURELLE — Fine Jewellery & High Joaillerie | Official Maison",
  description:
    "Contemporary luxury jewellery handcrafted in 100% recycled 18-karat gold and ethically certified conflict-free diamonds. Made to become part of your story.",
  keywords: [
    "Aurelle",
    "luxury jewellery",
    "high joaillerie",
    "18k solid gold",
    "ethical diamonds",
    "fine jewellery",
    "bespoke engagement rings",
    "Mayfair London",
  ],
  authors: [{ name: "AURELLE Haute Joaillerie & IAD Tech Limited" }],
  openGraph: {
    title: "AURELLE — Contemporary Luxury Jewellery",
    description: "Made to become part of your story. Bespoke craftsmanship and timeless elegance.",
    siteName: "AURELLE",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "AURELLE — Contemporary Luxury Jewellery",
    description: "Made to become part of your story.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="antialiased selection:bg-[#C5A880]/30 selection:text-[#121212]">
        <CurrencyProvider>
          <CartProvider>
            <WishlistProvider>
              <QuickViewProvider>
                <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
              </QuickViewProvider>
            </WishlistProvider>
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}

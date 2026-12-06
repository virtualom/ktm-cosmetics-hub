import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchModal } from "@/components/SearchModal";
import { ToastNotification } from "@/components/ToastNotification";
import { StoreProvider } from "@/context/StoreContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KTM COSMETICS HUB | BEAUTY . STYLE . YOU — Luxury Cosmetics Store Nepal",
  description:
    "Discover authentic luxury makeup, Korean skincare, haircare, and international designer fragrances in Kathmandu, Nepal. Shop MAC, Dior, Charlotte Tilbury, COSRX, CeraVe & more in NPR.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-ivory text-rose-900 antialiased">
        <StoreProvider>
          <div className="flex min-h-screen flex-col overflow-x-clip">
            <Header />
            <main className="flex-1 overflow-x-clip">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
          <SearchModal />
          <QuickViewModal />
          <FloatingWhatsApp />
          <ToastNotification />
        </StoreProvider>
      </body>
    </html>
  );
}

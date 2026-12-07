import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartToast } from "@/components/cart/CartWidgets";
import { Header } from "@/components/layout/Header";
import { FeatureStrip, Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { SITE } from "@/lib/site";

const body = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const display = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Hoa tươi, trái cây Việt, quà tặng & mâm lễ`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Ngọc An Farmers Market: hoa tươi, trái cây Việt và nhập khẩu, giỏ quà, mâm cúng lễ, thực phẩm dinh dưỡng, cây xanh phong thủy. Giao hỏa tốc nội thành TP.HCM.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <FeatureStrip />
          <Footer />
          <FloatingContact />
          <CartToast />
        </CartProvider>
      </body>
    </html>
  );
}

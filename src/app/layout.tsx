import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Header, Footer, CartDrawer, MobileNav } from "@/components/ui";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const sans = Archivo({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-sans" });
export const metadata: Metadata = {
  title: "RED TAG Menswear — Trusted Export Collection in Sylhet",
  description: "Sweaters, puffer jackets and custom jersey sets at a fixed price. East Zindabazar, Sylhet. Quality you can feel. Confidence you can wear.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <MobileNav />
        </StoreProvider>
      </body>
    </html>
  );
}

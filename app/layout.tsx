import type { Metadata, Viewport } from "next";
import { Archivo, Public_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/Blocks";
import { BackToTop, MobileActionBar } from "@/components/Extras";
import { EnquiryPopup } from "@/components/EnquiryPopup";
import { Reveal } from "@/components/Reveal";

const display = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display-face" });
const body = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: "M S Construction | Civil Contractor in Noida - Construction, Manpower & Plumbing", template: "%s | M S Construction, Noida" },
  description:
    "M S Construction, Sector 72 Noida - civil & structural works, house construction, manpower supply and plumbing across Noida, Greater Noida and Delhi NCR. Call 9810276881.",
  keywords: ["civil contractor Noida", "house construction Noida", "manpower supply Noida", "plumber Noida", "builder floor construction", "M S Construction"],
  openGraph: { type: "website", locale: "en_IN", siteName: "M S Construction" },
};

export const viewport: Viewport = { themeColor: "#0F2A44", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body className="pb-[60px] font-sans md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileActionBar />
        <BackToTop />
        <Reveal />
        <EnquiryPopup />
      </body>
    </html>
  );
}

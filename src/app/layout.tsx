import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Main headings: Egista (high-contrast display serif). */
const egista = localFont({
  src: "./fonts/Egista.woff",
  variable: "--font-egista",
  weight: "400",
  display: "swap",
  fallback: ["Cormorant Garamond", "Georgia", "serif"],
});

/** Subheadings, buttons and navigation: French (hairline all-caps). */
const french = localFont({
  src: "./fonts/French-FreeDemo.woff",
  variable: "--font-french",
  weight: "400",
  display: "swap",
  fallback: ["Jost", "system-ui", "sans-serif"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vasudha Stay Inn | Luxury Rooms in Jagtial",
    template: "%s | Vasudha Stay Inn",
  },
  description:
    "Fifty well-appointed rooms, warm hospitality and a convenient Karimnagar Road address in Jagtial, Telangana.",
};

export const viewport: Viewport = {
  themeColor: "#190a17",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${egista.variable} ${french.variable} ${cormorant.variable} ${jost.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-gold-300 px-5 py-3 text-sm font-medium text-plum-950 transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

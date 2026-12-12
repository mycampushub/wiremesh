import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MapStrip from "@/components/MapStrip";
import WhatsAppButton from "@/components/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  /* Absolute URL base for resolving og:image and canonical links.
     Set NEXT_PUBLIC_SITE_URL to the production domain at build time
     (e.g. https://wiremesh.pages.dev or https://www.wiremesh.studio). */
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://wiremesh.pages.dev"
  ),
  title: {
    default: "Wiremesh Design Studio — Interior Design in Dhaka: Residential, Office, Showroom, Hotel, Restaurant",
    template: "%s — Wiremesh Design Studio",
  },
  description:
    "Wiremesh Design Studio is an interior design studio in Dhaka, Bangladesh — residential, corporate office, showroom, hotel & resort and restaurant interior design, delivered end-to-end: fit-out, furniture, kitchens, wardrobes and lighting.",
  openGraph: {
    title: "Wiremesh Design Studio — Interior Design in Dhaka: Residential, Office, Showroom, Hotel, Restaurant",
    description:
      "Interior design studio in Dhaka — residential, corporate office, showroom, hotel & resort and restaurant interiors, designed and built turnkey: fit-out, furniture, kitchens, wardrobes and lighting.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      // Scripts (bootstrap js/seen-preloader classes, Lenis) mutate <html>
      // attributes after render — attribute diffs are intentional.
      suppressHydrationWarning
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col grain">
        {/* Bootstrap: runs before paint — gates reveal animations behind JS. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <SmoothScroll />
        <Preloader />
        <Cursor />
        <Header />
        {/* The studio on WhatsApp — floating disc, bottom-right, all pages */}
        <WhatsAppButton />
        <main className="flex-1">{children}</main>
        {/* The studio on the map — a full-width strip on every page,
            placed above the footer (as on the contact page) rather than
            interrupting the footer's own composition. */}
        <MapStrip />
        <Footer />
      </body>
    </html>
  );
}

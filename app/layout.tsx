import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { brand } from "@/lib/site";
import "./globals.css";

const gabarito = Gabarito({ subsets: ["latin"], variable: "--font-gabarito" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://consultation.dineshpanjiyar.com.np";

const title = `Free 30-Minute AI Digital Marketing Consultation | ${brand}`;
const description =
  "People message you. Why don't they buy? Find out on a free 30-minute one-to-one call for small and medium businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: brand,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${gabarito.variable} ${figtree.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

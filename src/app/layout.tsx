import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JumpButton } from "@/components/JumpButton";
import { PointerLight } from "@/components/PointerLight";
import { RestOffscreen } from "@/components/RestOffscreen";
import { getPosts } from "@/lib/posts";
import { shareImage, site, siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme-script";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: site.title,
    description: site.description,
    url: "/",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#081A14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="pf" id="top">
          <a className="skip" href="#content">
            Skip to content
          </a>
          <div className="track" aria-hidden="true" />
          <Header hasPosts={getPosts().length > 0} />
          {children}
          <Footer />
          <JumpButton />
        </div>
        <PointerLight />
        <RestOffscreen />
      </body>
    </html>
  );
}

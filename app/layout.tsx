import type { Metadata, Viewport } from "next";
import IconSprite from "@/components/IconSprite";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteScripts from "@/components/SiteScripts";
import { SITE_URL } from "@/lib/metadata";
import "./styles/tokens.css";
import "./styles/main.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: { url: "/assets/img/cropped-balitrees-logo.png", type: "image/png" },
    apple: "/assets/img/cropped-balitrees-logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f2e8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Enables the .js-only styles (scroll reveal) before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        <link rel="preload" href="/assets/fonts/spectral-400.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/assets/fonts/spectral-600.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <IconSprite />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SiteScripts />
      </body>
    </html>
  );
}

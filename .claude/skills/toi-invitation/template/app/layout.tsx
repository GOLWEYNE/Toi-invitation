import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Nunito } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--nf-display",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});
const body = Manrope({ variable: "--nf-body", subsets: ["latin", "cyrillic", "cyrillic-ext"] });
// Rounded face for the playful Балапан theme. Must cover the Kazakh letters (ә ғ қ ң ө ұ ү һ і): Comfortaa misses ұ.
const round = Nunito({ variable: "--nf-round", subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["700", "800"] });

const site = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Шақыру",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#1b1410" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="kk" className={`${display.variable} ${body.variable} ${round.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

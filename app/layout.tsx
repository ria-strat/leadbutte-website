import type { Metadata } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/site.config";

const heading = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-heading",
  display: "swap"
});

const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap"
});

const description =
  "A 10-month leadership cohort building the cross-sector relationships and skills Butte County needs to thrive. Applications for 2027–28 open April 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "LEADButte | Leadership development for Butte County", template: "%s | LEADButte" },
  description,
  openGraph: { title: "LEADButte", description, url: site.url, siteName: "LEADButte", locale: "en_US", type: "website" },
  // Keep search engines out until launch.
  robots: site.launched ? { index: true, follow: true } : { index: false, follow: false }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Content stays visible if JavaScript never runs; reveal motion is an enhancement. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <Nav ctaLabel={site.applicationsOpen ? "Apply now" : "Join the interest list"} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

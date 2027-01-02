import type { Metadata } from "next";
import { description, github, linkedin, portrait, siteName, siteUrl, structuredData } from "@/lib/site";
import { Navigation, OutLink } from "./components/Links";
import SmoothScroll from "./components/SmoothScroll";
import "@fontsource/source-serif-4/latin-500.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: siteName, template: `%s — ${siteName}` },
  description,
  metadataBase: new URL(siteUrl),
  authors: [{ name: siteName, url: siteUrl }],
  verification: { google: "gKXEvyn8ofOHTjb7c4TUPU9aeXf3lFUvaz92FlfEpRw" },
  openGraph: {
    type: "profile",
    title: siteName,
    description,
    siteName,
    url: siteUrl,
    images: [{ url: portrait, alt: siteName }],
  },
  twitter: {
    card: "summary",
    title: siteName,
    description,
    images: [{ url: portrait, alt: siteName }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <SmoothScroll />
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <a className="name" href="#top">Jayden Shin</a>
          <Navigation />
        </header>
        <main id="main">{children}</main>
        <footer>
          <OutLink href="mailto:j86shin@uwaterloo.ca">Email</OutLink>
          <OutLink href={github}>GitHub</OutLink>
          <OutLink href={linkedin}>LinkedIn</OutLink>
          <OutLink href="https://se-webring.xyz/">SE Webring</OutLink>
          <small>sat 1580</small>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

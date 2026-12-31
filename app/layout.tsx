import type { Metadata } from "next";
import { Navigation, OutLink } from "./components/Links";
import "@fontsource/source-serif-4/latin-500.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Jayden Shin", template: "%s — Jayden Shin" },
  description: "Software engineering at Waterloo. Machine learning, game development, and selected projects by Jayden Shin.",
  metadataBase: new URL("https://www.jaydenshin.com"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <a className="name" href="#top">Jayden Shin</a>
          <Navigation />
        </header>
        <main id="main">{children}</main>
        <footer>
          <OutLink href="mailto:j86shin@uwaterloo.ca">Email</OutLink>
          <OutLink href="https://github.com/influxtion">GitHub</OutLink>
          <OutLink href="https://www.linkedin.com/in/jayden-shin/">LinkedIn</OutLink>
          <OutLink href="https://se-webring.xyz/">SE Webring</OutLink>
        </footer>
      </body>
    </html>
  );
}

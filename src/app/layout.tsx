import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Campus Event Hub",
  description: "Discover upcoming university workshops, seminars, and activities.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="Campus Event Hub home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 7.5 12 3l8 4.5-8 4.5-8-4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
                <path d="M7 10v5.2c0 1.7 2.2 3.3 5 3.3s5-1.6 5-3.3V10M20 8v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="brand-copy"><strong>Campus</strong><small>EVENT HUB</small></span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/events">Events</Link>
            <Link href="/about">About</Link>
          </nav>
          <Link className="header-action" href="/events">Explore events</Link>
        </header>
        <main>{children}</main>
        <footer>
          <p>Muzamil Elahi</p>
          <p>Registration No: SP24-BCS-081</p>
        </footer>
      </body>
    </html>
  );
}

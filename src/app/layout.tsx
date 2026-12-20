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
            <span className="brand-mark">CE</span>
            <span>Campus Event Hub</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/events">Events</Link>
            <Link href="/about">About</Link>
          </nav>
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

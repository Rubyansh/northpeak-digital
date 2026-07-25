import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Northpeak Digital",
  description:
    "We build digital that doesn't blend in. Strategy, design, code, growth — for brands that refuse to follow templates.",
  openGraph: {
    title: "Northpeak Digital",
    description:
      "We build digital that doesn't blend in. Strategy, design, code, growth — for brands that refuse to follow templates.",
    url: "https://rubyansh.github.io/northpeak-digital",
    siteName: "Northpeak Digital",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        {/* Hidden SVG filter for noise/grain texture on body::after */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1   0 0 0 0.04 0"
            />
          </filter>
        </svg>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:text-signal focus:text-[0.7rem] focus:tracking-widest focus:uppercase"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NorthPeak Digital — Digital Agency",
  description:
    "We build digital that works. Strategy, design, and development for brands that want to reach new heights.",
  openGraph: {
    title: "NorthPeak Digital — Digital Agency",
    description:
      "We build digital that works. Strategy, design, and development for brands that want to reach new heights.",
    url: "https://rubyansh.github.io/northpeak-digital",
    siteName: "NorthPeak Digital",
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
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Faizal Taj | TAJ Group of Companies",
  description:
    "Director at TAJ Group of Companies. Third generational family business with decades of entrepreneurial legacy. Advisory Consulting, Fund Management, International Logistics, and Products & Properties.",
  keywords: [
    "Faizal Taj",
    "TAJ Group",
    "Advisory Consulting",
    "Fund Management",
    "International Logistics",
    "Malaysia",
    "Singapore",
    "AABCD",
  ],
  authors: [{ name: "Faizal Taj" }],
  openGraph: {
    title: "Faizal Taj | TAJ Group of Companies",
    description:
      "Director at TAJ Group of Companies — Third Generational Family Business. Advisory Consulting, Fund Management, International Logistics & Trading.",
    url: "https://tajgroup.in",
    siteName: "Faizal Taj",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faizal Taj | TAJ Group of Companies",
    description:
      "Director at TAJ Group of Companies — Third Generational Family Business spanning Arab & Asia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-[family-name:var(--font-inter)] antialiased`}>
        {children}
      </body>
    </html>
  );
}

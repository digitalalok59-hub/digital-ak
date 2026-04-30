import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metagrowthpartner.com"),
  title: "Meta Ads Growth System for Better Leads | Digital Marketing Expert",
  description:
    "Stop wasting money on boosted posts and weak ads. Get a Meta Ads Growth System designed to bring better leads, serious inquiries, bookings, visits, and clearer business numbers.",
  icons: {
    icon: "/favicon-large.png",
    shortcut: "/favicon-large.png",
    apple: "/favicon-large.png",
  },
  openGraph: {
    title: "Meta Ads Growth System for Better Leads | Digital Marketing Expert",
    description:
      "Get a Meta Ads Growth System built to bring better leads, serious inquiries, bookings, visits, and clearer business numbers.",
    url: "https://metagrowthpartner.com",
    siteName: "Meta Growth Partner",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Meta Growth Partner dashboard preview for lead generation campaigns",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meta Ads Growth System for Better Leads",
    description:
      "A sales-focused Meta ads system for business owners who need better leads, not just more clicks.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}

import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/template.css";
import "../styles/style.scss";

import React from "react";
import ClientLayout from "./ClientLayout";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { Raleway, Unbounded } from "next/font/google";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-raleway",
});
const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  variable: "--font-unbounded",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devagency.ma"),
  title: {
    default: "Agence web à Tétouan | Création de site web, WordPress, Shopify | DEV Agency",
    template: "%s | DEV Agency",
  },
  description:
    "Agence web à Tétouan, Maroc. Création de sites web professionnels, boutiques Shopify, WordPress et applications Next.js sur mesure.",
  keywords: [
    "agence web Tétouan",
    "création site web Maroc",
    "WordPress",
    "Shopify",
    "développement web",
  ],
  authors: [{ name: "DEV Agency" }],
  creator: "DEV Agency",
  publisher: "DEV Agency",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "DEV Agency",
    title: "Agence web à Tétouan | Création de site web, WordPress, Shopify | DEV Agency",
    description:
      "Agence web à Tétouan, Maroc. Création de sites web professionnels, boutiques Shopify, WordPress et applications Next.js sur mesure.",
    url: "https://devagency.ma",
    images: [
      {
        url: "/assets/img/og-image.png",
        width: 1200,
        height: 630,
        alt: "DEV Agency – Agence web à Tétouan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agence web à Tétouan | Création de site web, WordPress, Shopify | DEV Agency",
    description:
      "Agence web à Tétouan, Maroc. Création de sites web professionnels, boutiques Shopify, WordPress et applications Next.js sur mesure.",
    images: ["/assets/img/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${raleway.variable} ${unbounded.variable}`}
    >
      <head>
        <link
          rel="preload"
          href="/assets/img/bg-img/underHero.webp"
          as="image"
          fetchPriority="high"
        />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
        <Analytics />
      </body>
    </html>
  );
}

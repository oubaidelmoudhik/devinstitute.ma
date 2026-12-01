import type { Metadata } from "next";
import Service from "../../components/service";

const title = "Services de Développement Web, WordPress & Shopify | DEV Agency";
const description =
  "Découvrez nos services de création de sites web à Tétouan et partout au Maroc : WordPress, Shopify, Next.js, SEO local et maintenance.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "développement web",
    "création de site internet",
    "WordPress",
    "Shopify",
    "SEO Maroc",
    "agence web Tétouan",
  ],
  alternates: {
    canonical: "https://devagency.ma/service",
    languages: {
      fr: "https://devagency.ma/service",
      en: "https://devagency.ma/en/service",
      "x-default": "https://devagency.ma/service",
    },
  },
  openGraph: {
    title,
    description,
    url: "https://devagency.ma/service",
    type: "website",
    locale: "fr_MA",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ServicesPage() {
  return <Service />;
}

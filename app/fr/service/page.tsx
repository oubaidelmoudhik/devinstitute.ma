import type { Metadata } from "next";
import Service from "@/components/service";

export const metadata: Metadata = {
  title: "Services Professionnels de Développement Web | Dev Agency",
  description:
    "Découvrez nos services complets de développement web au Maroc : présence en ligne, conception UX/UI, développement web, SEO local, e-commerce et maintenance.",
  keywords: [
    "développement web",
    "création de site internet",
    "SEO Maroc",
    "e-commerce Maroc",
    "agence web Maroc",
  ],
  alternates: {
    canonical: "https://devagency.ma/fr/service",
    languages: {
      en: "https://devagency.ma/service",
      fr: "https://devagency.ma/fr/service",
      "x-default": "https://devagency.ma/service",
    },
  },
  openGraph: {
    title: "Services Professionnels de Développement Web | Dev Agency",
    description:
      "Découvrez nos services complets de développement web au Maroc : présence en ligne, conception UX/UI, développement web, SEO local, e-commerce et maintenance.",
    url: "https://devagency.ma/fr/service",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services Professionnels de Développement Web | Dev Agency",
    description:
      "Découvrez nos services complets de développement web au Maroc avec Dev Agency.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function FrenchServicesPage() {
  return <Service />;
}

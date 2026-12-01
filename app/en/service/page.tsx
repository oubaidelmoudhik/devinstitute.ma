import type { Metadata } from "next";
import Service from "@/components/service";

const title = "Web Development, WordPress & Shopify Services | DEV Agency";
const description =
  "Discover our web development services in Tetouan and across Morocco: WordPress, Shopify, Next.js web apps, local SEO, and maintenance.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "web development",
    "website design",
    "WordPress",
    "Shopify",
    "SEO Morocco",
    "web agency Tetouan",
  ],
  alternates: {
    canonical: "https://devagency.ma/en/service",
    languages: {
      fr: "https://devagency.ma/service",
      en: "https://devagency.ma/en/service",
      "x-default": "https://devagency.ma/service",
    },
  },
  openGraph: {
    title,
    description,
    url: "https://devagency.ma/en/service",
    type: "website",
    locale: "en_US",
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

export default function EnglishServicesPage() {
  return <Service />;
}

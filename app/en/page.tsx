import CategoryArea from "@/components/home/CategoryArea";
import FaqArea from "@/components/home/FaqArea";
import HeroArea from "@/components/home/HeroArea";
import MissionArea from "@/components/home/MissionArea";
import ProcessArea from "@/components/home/ProcessArea";
import ProjectArea from "@/components/home/ProjectArea";
import UnderHero from "@/components/home/UnderHero";
import type { Metadata } from "next";

const enHomeTitle =
  "Web Agency in Tetouan | Website Creation, WordPress, Shopify | DEV Agency";
const enHomeDescription =
  "Web agency in Tetouan, Morocco. Custom websites, WordPress, Shopify stores, and Next.js web apps built to bring you clients. Free demo within 24h.";

export const metadata: Metadata = {
  title: {
    absolute: enHomeTitle,
  },
  description: enHomeDescription,
  alternates: {
    canonical: "https://devagency.ma/en",
    languages: {
      fr: "https://devagency.ma",
      en: "https://devagency.ma/en",
      "x-default": "https://devagency.ma",
    },
  },
  openGraph: {
    title: enHomeTitle,
    description: enHomeDescription,
    url: "https://devagency.ma/en",
    locale: "en_US",
    images: [
      {
        url: "/assets/img/og-image.png",
        width: 1200,
        height: 630,
        alt: "DEV Agency – Web Agency in Tetouan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: enHomeTitle,
    description: enHomeDescription,
    images: ["/assets/img/og-image.png"],
  },
};

const EnglishHome = () => {
  return (
    <>
      <HeroArea />
      <UnderHero />
      <MissionArea />
      <ProjectArea />
      <CategoryArea />
      <ProcessArea />
      <FaqArea />
    </>
  );
};

export default EnglishHome;

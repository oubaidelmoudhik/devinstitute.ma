import CategoryArea from "@/components/home/CategoryArea";
import FaqArea from "@/components/home/FaqArea";
import HeroArea from "@/components/home/HeroArea";
import MissionArea from "@/components/home/MissionArea";
import ProcessArea from "@/components/home/ProcessArea";
import ProjectArea from "@/components/home/ProjectArea";
import UnderHero from "@/components/home/UnderHero";
import type { Metadata } from "next";

const homeTitle =
  "Agence web à Tétouan | Création de site web, WordPress, Shopify | DEV Agency";
const homeDescription =
  "Agence web à Tétouan, Maroc. Création de sites web professionnels, WordPress, Shopify et Next.js conçus pour attirer des clients. Démo gratuite sous 24h.";

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: homeDescription,
  alternates: {
    canonical: "https://devagency.ma",
    languages: {
      fr: "https://devagency.ma",
      en: "https://devagency.ma/en",
      "x-default": "https://devagency.ma",
    },
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "https://devagency.ma",
    locale: "fr_MA",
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
    title: homeTitle,
    description: homeDescription,
    images: ["/assets/img/og-image.png"],
  },
};

const Home = () => {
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

export default Home;

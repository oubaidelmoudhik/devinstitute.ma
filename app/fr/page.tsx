import CategoryArea from "@/components/home/CategoryArea";
import FaqArea from "@/components/home/FaqArea";
import HeroArea from "@/components/home/HeroArea";
import MissionArea from "@/components/home/MissionArea";
import ProcessArea from "@/components/home/ProcessArea";
import ProjectArea from "@/components/home/ProjectArea";
import UnderHero from "@/components/home/UnderHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accueil | Dev Agency – Agence de Développement Web au Maroc",
  description:
    "Bienvenue chez Dev Agency, votre partenaire de confiance en développement web au Maroc. Nous créons des sites web et applications modernes, performants et sur mesure.",
  alternates: {
    canonical: "https://devagency.ma/fr",
    languages: {
      en: "https://devagency.ma",
      fr: "https://devagency.ma/fr",
      "x-default": "https://devagency.ma",
    },
  },
  openGraph: {
    title: "Accueil | Dev Agency – Agence de Développement Web au Maroc",
    description:
      "Bienvenue chez Dev Agency, votre partenaire de confiance en développement web au Maroc.",
    url: "https://devagency.ma/fr",
  },
};

const FrenchHome = () => {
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

export default FrenchHome;

import type { Metadata } from "next";
import Breacrumb from "@/components/common/Breacrumb";
import Cta2Area from "@/components/home/Cta2Area";
import ContactArea from "@/components/contact/ContactArea";

export const metadata: Metadata = {
  title: "Contactez-nous | Dev Agency",
  description:
    "Contactez Dev Agency pour tous vos besoins en développement web. Contactez notre équipe au Maroc pour des services professionnels de création de sites web.",
  alternates: {
    canonical: "https://devagency.ma/fr/contact",
    languages: {
      en: "https://devagency.ma/contact",
      fr: "https://devagency.ma/fr/contact",
      "x-default": "https://devagency.ma/contact",
    },
  },
  openGraph: {
    title: "Contactez-nous | Dev Agency",
    description:
      "Contactez Dev Agency pour tous vos besoins en développement web.",
    url: "https://devagency.ma/fr/contact",
  },
};

const FrenchContact = () => {
  return (
    <>
      <Breacrumb
        titleKey="title_2"
        subtitleKey="title_3"
        isMainHeading={true}
        background="/assets/img/bg-img/services.webp"
      />
      <ContactArea />
      <Cta2Area />
    </>
  );
};

export default FrenchContact;

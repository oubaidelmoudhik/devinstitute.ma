import type { Metadata } from "next";
import Breacrumb from "../../components/common/Breacrumb";
import Cta2Area from "../../components/home/Cta2Area";
import ContactArea from "../../components/contact/ContactArea";

const title = "Contactez-nous | Devis gratuit sous 24h";
const description =
  "Contactez DEV Agency à Tétouan pour votre projet de site web, WordPress ou Shopify. Réponse et démo gratuite sous 24h.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://devagency.ma/contact",
    languages: {
      fr: "https://devagency.ma/contact",
      en: "https://devagency.ma/en/contact",
      "x-default": "https://devagency.ma/contact",
    },
  },
  openGraph: {
    title: `${title} | DEV Agency`,
    description,
    url: "https://devagency.ma/contact",
    locale: "fr_MA",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | DEV Agency`,
    description,
  },
};

const Contact = () => {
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

export default Contact;

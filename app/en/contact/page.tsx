import type { Metadata } from "next";
import Breacrumb from "@/components/common/Breacrumb";
import Cta2Area from "@/components/home/Cta2Area";
import ContactArea from "@/components/contact/ContactArea";

const title = "Contact Us | Free Demo Within 24h";
const description =
  "Get in touch with DEV Agency in Tetouan for your website, WordPress, or Shopify project. Free demo and quote within 24h.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://devagency.ma/en/contact",
    languages: {
      fr: "https://devagency.ma/contact",
      en: "https://devagency.ma/en/contact",
      "x-default": "https://devagency.ma/contact",
    },
  },
  openGraph: {
    title: `${title} | DEV Agency`,
    description,
    url: "https://devagency.ma/en/contact",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | DEV Agency`,
    description,
  },
};

const EnglishContact = () => {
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

export default EnglishContact;

import { Suspense } from "react";
import type { Metadata } from "next";
import Breacrumb from "@/components/common/Breacrumb";
import BlogArea from "@/components/blog/BlogArea";
import Cta2Area from "@/components/home/Cta2Area";

const title = "Blog & Conseils Web";
const description =
  "Articles et guides pratiques sur la création de sites web, WordPress, Shopify, le SEO local et la croissance digitale au Maroc.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://devagency.ma/blog",
    languages: {
      fr: "https://devagency.ma/blog",
      en: "https://devagency.ma/en/blog",
      "x-default": "https://devagency.ma/blog",
    },
  },
  openGraph: {
    title: `${title} | DEV Agency`,
    description,
    url: "https://devagency.ma/blog",
    locale: "fr_MA",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | DEV Agency`,
    description,
  },
};

function BlogAreaFallback() {
  return (
    <div className="blog-page-wrap">
      <div className="divider"></div>
      <div className="container">
        <div className="row g-4 g-xl-5">
          <div className="col-12 col-md-7 col-lg-8">
            <div className="d-flex flex-column gap-5">
              <div className="text-center py-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Chargement...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const BlogPage = () => {
  return (
    <>
      <Breacrumb
        titleKey="title_5"
        subtitleKey="title_5"
        isMainHeading
        background="/assets/img/bg-img/services.webp"
      />
      <Suspense fallback={<BlogAreaFallback />}>
        <BlogArea />
      </Suspense>
      <Cta2Area />
    </>
  );
};

export default BlogPage;

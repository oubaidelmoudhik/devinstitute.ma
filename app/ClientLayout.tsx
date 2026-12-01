"use client";

import React, { useEffect } from "react";
import FooterOne from "@/layouts/footers/FooterOne";
import ClientProviders from "./ClientProviders";
import HeaderOne from "@/layouts/headers/HeaderOne";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import BackToTop from "@/components/common/BackToTop";
import GoogleAnalytics from "@/components/common/GoogleAnalytics";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Import Bootstrap JS for navbar collapse functionality on client side only
    // @ts-expect-error - Bootstrap JS bundle doesn't have type definitions
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
    // @ts-expect-error - animate.css has no types
    import("animate.css");
  }, []);

  return (
    <ClientProviders>
      <GoogleAnalytics />
      <HeaderOne style_2={true} />
      <main>{children}</main>
      <FooterOne style_2={true} />
      <WhatsAppButton />
      <BackToTop />
    </ClientProviders>
  );
}

"use client";

import { LOGO } from "@/data/constants";
import Link from "next/link";
import Image from "next/image";
import { useContext } from "react";
import { I18nContext } from "@/i18n";

export default function Logo({ className }: { className?: string }) {
  const i18nCtx = useContext(I18nContext);
  const homeLink = i18nCtx?.locale === "fr" ? "/fr" : "/";

  return (
    <Link className={className} href={homeLink}>
      <Image
        className="dark-logo"
        src={LOGO.dark}
        alt="Dev Agency Logo"
        width={200}
        height={92}
        priority
      />
      <Image
        className="light-logo"
        src={LOGO.light}
        alt="Dev Agency Logo"
        width={200}
        height={94}
        priority
      />
    </Link>
  );
}

"use client";

import { initGA } from "@/app/ga";
import { useEffect } from "react";

export default function ClientInitializer() {
  useEffect(() => {
    initGA();
    // @ts-expect-error - wowjs does not have official type declarations
    import("wowjs").then((WOW) => {
      new WOW.default.WOW().init();
    });
  }, []);

  return null;
}

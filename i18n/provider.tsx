"use client";

import { ReactNode, useState, useEffect, useMemo, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  I18nContext,
  I18nContextType,
  createTranslationFunction,
} from "./index";
import { Locale } from "./config";

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale?: Locale;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // If path starts with /en, it's English; otherwise French (default)
  const isEnglishRoute = pathname === "/en" || (pathname ? pathname.startsWith("/en/") : false);
  const routeLocale: Locale = isEnglishRoute ? "en" : (initialLocale || "fr");

  const [locale, setLocale] = useState<Locale>(routeLocale);

  useEffect(() => {
    setLocale(routeLocale);
    if (typeof document !== "undefined") {
      document.documentElement.lang = routeLocale;
    }
  }, [routeLocale]);

  const changeLocale = useCallback(
    (newLocale: Locale) => {
      if (!pathname) return;

      if (newLocale === "en") {
        const cleanPath = pathname.replace(/^\/en(\/|$)/, "$1") || "/";
        const target = cleanPath === "/" ? "/en" : `/en${cleanPath}`;
        router.push(target);
      } else {
        const target = pathname.replace(/^\/en(\/|$)/, "/") || "/";
        router.push(target);
      }
    },
    [pathname, router],
  );

  const t = useMemo(() => createTranslationFunction(locale), [locale]);

  const contextValue: I18nContextType = useMemo(
    () => ({ locale, t, changeLocale }),
    [locale, t, changeLocale],
  );

  return (
    <I18nContext.Provider value={contextValue}>
      {children}
    </I18nContext.Provider>
  );
}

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

  // If path starts with /fr, it's French; otherwise English
  const isFrenchRoute = pathname === "/fr" || (pathname ? pathname.startsWith("/fr/") : false);
  const routeLocale: Locale = isFrenchRoute ? "fr" : (initialLocale || "en");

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

      if (newLocale === "fr") {
        const cleanPath = pathname.replace(/^\/fr(\/|$)/, "$1") || "/";
        const target = cleanPath === "/" ? "/fr" : `/fr${cleanPath}`;
        router.push(target);
      } else {
        const target = pathname.replace(/^\/fr(\/|$)/, "/") || "/";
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

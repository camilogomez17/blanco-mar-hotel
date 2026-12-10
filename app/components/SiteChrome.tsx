"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader as EsHeader, SiteFooter as EsFooter } from "./SiteChromeES";
import { SiteHeader as EnHeader, SiteFooter as EnFooter } from "./SiteChromeEN";
import { languages, localeForPath } from "../data/locales";

export function SiteHeader() {
  const locale = localeForPath(usePathname());
  useEffect(() => {
    document.documentElement.lang = languages[locale].tag;
  }, [locale]);
  if (locale === "es") return <EsHeader />;
  if (locale === "en") return <EnHeader />;
  return <EnHeader language={locale} />;
}

export function SiteFooter() {
  const locale = localeForPath(usePathname());
  if (locale === "es") return <EsFooter />;
  return <EnFooter language={locale} />;
}

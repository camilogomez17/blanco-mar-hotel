"use client";

import { usePathname } from "next/navigation";
import { languages, localeForPath, locales, localizedPath, routeForPath, type Locale } from "../data/locales";

export default function LanguageChooser() {
  const path = usePathname();
  const locale = localeForPath(path);
  const route = routeForPath(path) ?? "home";

  return <label className="language-chooser" data-language-chooser>
    <span className="sr-only">{languages[locale].prompt}</span>
    <span aria-hidden="true" className="language-chooser-icon">◎</span>
    <select value={locale} onChange={event => {
      const destination = localizedPath(route, event.target.value as Locale);
      window.location.assign(destination + window.location.search + window.location.hash);
    }}>
      {locales.map(code => <option key={code} value={code} lang={languages[code].tag}>{languages[code].label}</option>)}
    </select>
  </label>;
}

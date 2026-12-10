export const translatedLocales = ["pt-br", "fr", "zh-cn"] as const;
export type TranslatedLocale = (typeof translatedLocales)[number];
export type Locale = "es" | "en" | TranslatedLocale;

export const languages = {
  es: { label: "Español", tag: "es-CO", prompt: "Idioma" },
  en: { label: "English", tag: "en", prompt: "Language" },
  "pt-br": { label: "Português (Brasil)", tag: "pt-BR", prompt: "Idioma" },
  fr: { label: "Français", tag: "fr", prompt: "Langue" },
  "zh-cn": { label: "简体中文", tag: "zh-CN", prompt: "语言" },
} as const;

export const locales = ["es", "en", ...translatedLocales] as const;

export const routes = {
  home: { es: "", en: "" },
  rooms: { es: "habitaciones", en: "rooms" },
  information: { es: "informacion-del-hotel", en: "hotel-information" },
  gallery: { es: "galeria", en: "gallery" },
  location: { es: "ubicacion", en: "location" },
  policies: { es: "politicas", en: "policies" },
  contact: { es: "contacto", en: "contact" },
} as const;

export type Route = keyof typeof routes;
export const routeKeys = Object.keys(routes) as Route[];

export function localizedPath(route: Route, locale: Locale) {
  const slug = routes[route][locale === "es" ? "es" : "en"];
  return "/" + [locale === "es" ? "" : locale, slug].filter(Boolean).join("/");
}

export function localeForPath(path: string): Locale {
  return locales.find(locale => locale !== "es" && path.split("/")[1] === locale) ?? "es";
}

export function routeForPath(path: string): Route | undefined {
  const normalized = path.replace(/\/$/, "") || "/";
  return routeKeys.find(key => localizedPath(key, localeForPath(normalized)) === normalized);
}

export function alternatePaths(route: Route) {
  return Object.fromEntries([
    ...locales.map(locale => [languages[locale].tag, localizedPath(route, locale)]),
    ["x-default", localizedPath(route, "es")],
  ]);
}

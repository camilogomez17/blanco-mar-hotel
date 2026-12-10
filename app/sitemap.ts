import { alternatePaths, locales, localizedPath, routeKeys } from "./data/locales";
import type { MetadataRoute } from "next";
const origin = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
const site = origin.replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return routeKeys.flatMap(route => {
    const languages = Object.fromEntries(Object.entries(alternatePaths(route)).map(([tag, path]) => [tag, site + path]));
    return locales.map(locale => ({ url: site + localizedPath(route, locale), alternates: { languages } }));
  });
}

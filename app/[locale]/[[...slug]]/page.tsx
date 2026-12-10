import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { alternatePaths, languages, localizedPath, routeKeys, routes, translatedLocales } from "../../data/locales";
import { copy } from "../../data/localized-copy";

import EnglishHome from "../../components/EnglishHome";
import RoomsCatalog from "../../components/RoomsCatalog";
import HotelInformationPage from "../../components/HotelInformationPage";
import PhotoGalleryPage from "../../components/PhotoGalleryPage";
import HotelLocation from "../../components/HotelLocation";
import HotelPoliciesPage from "../../components/HotelPoliciesPage";
import ContactOverview from "../../components/ContactOverview";

const pages = {
  home: EnglishHome,
  rooms: RoomsCatalog,
  information: HotelInformationPage,
  gallery: PhotoGalleryPage,
  location: HotelLocation,
  policies: HotelPoliciesPage,
  contact: ContactOverview,
};

type Props = PageProps<"/[locale]/[[...slug]]">;

export function generateStaticParams() {
  return translatedLocales.flatMap(locale => routeKeys.map(key => ({
    locale,
    slug: routes[key].en ? [routes[key].en] : [],
  })));
}

async function resolvePage(params: Props["params"]) {
  const { locale: segment, slug = [] } = await params;
  const locale = translatedLocales.find(language => language === segment);
  const route = routeKeys.find(key => routes[key].en === slug.join("/"));
  if (!locale || !route) notFound();
  return { locale, route, messages: copy[locale] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, route, messages } = await resolvePage(params);
  const { title, description } = messages.pages[route];
  return {
    title: route === "home" ? title : `${title} | Blanco Mar Hotel`,
    description,
    alternates: { canonical: localizedPath(route, locale), languages: alternatePaths(route) },
    openGraph: { title, description, type: "website", siteName: "Blanco Mar Hotel", locale: languages[locale].tag.replace("-", "_") },
  };
}


export default async function TranslatedPage({ params }: Props) {
  const { locale, route } = await resolvePage(params);
  const Component = pages[route];
  return <div lang={languages[locale].tag}><Component language={locale} /></div>;
}

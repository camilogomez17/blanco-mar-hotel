import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryViewer } from "../../components/GalleryViewer";
import LanguageChooser from "../../components/LanguageChooser";
import { email, emailHref, phoneDisplay, phoneHref, whatsapp } from "../../data/contact";
import { getGallery } from "../../data/gallery";
import { rooms } from "../../data/hotel";
import { alternatePaths, languages, localizedPath, routeKeys, routes, translatedLocales } from "../../data/locales";
import { copy } from "../../data/localized-copy";
import { hotelDirections } from "../../data/touristGuide";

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
  const { locale, route, messages } = await resolvePage(params);
  const page = messages.pages[route];

  return <div lang={languages[locale].tag}>
    <header className="border-b border-slate-200">
      <div className="section-wrap flex flex-wrap items-center justify-between gap-3 py-3">
        <Link href={localizedPath("home", locale)} aria-label="Blanco Mar Hotel">
          <Image src="/blanco-mar/brand.png" width={88} height={88} alt="" className="size-16 object-contain" />
        </Link>
        <LanguageChooser />
        <a className="button button-dark" href={whatsapp}>{messages.booking}</a>
      </div>
      <nav aria-label={messages.navigation} className="section-wrap flex flex-wrap justify-center gap-x-5 gap-y-2 pb-3 text-sm font-semibold">
        {routeKeys.filter(key => key !== "home").map(key =>
          <Link key={key} aria-current={route === key ? "page" : undefined} href={localizedPath(key, locale)}>{messages.pages[key].title}</Link>
        )}
      </nav>
    </header>
    <main className="template-page">
      <section className="template-page-hero">
        {route !== "home" && <p className="eyebrow">BLANCO MAR HOTEL</p>}
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </section>
      {route === "home" && <section className="section-wrap content-page-section">
        <Image src="/blanco-mar-gallery/hotel_entrance_leveled.jpg" width={1024} height={511} alt={messages.photoCaptions[0]} className="mx-auto h-auto w-full max-w-4xl rounded-lg" priority />
        <div className="home-intro-actions mt-5 justify-center">
          <Link className="button button-dark" href={localizedPath("rooms", locale)}>{messages.pages.rooms.title}</Link>
          <Link className="button button-outline" href={localizedPath("location", locale)}>{messages.pages.location.title}</Link>
        </div>
      </section>}
      {route === "rooms" && <section className="section-wrap content-page-section">
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
          {rooms.map((room, index) => <li key={room.src} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <Image src={room.src} width={room.width} height={room.height} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" alt="" className="aspect-video w-full object-cover" />
            <div className="grid gap-3 p-4">
              <h2>{messages.roomNames[index]}</h2>
              <p>{messages.roomDescriptions[index]}</p>
              <ul className="list-disc pl-5">{[...room.beds, ...room.features.slice(1)].map(feature => <li key={feature}>{messages.roomFeatures[feature]}</li>)}</ul>
              <a className="button button-dark" href={whatsapp}>{messages.booking}</a>
            </div>
          </li>)}
        </ul>
      </section>}
      {route === "gallery" && <section className="section-wrap content-page-section">
        <GalleryViewer photos={getGallery(locale)} locale={locale} />
      </section>}
      {page.sections && <section className="section-wrap content-page-section">
        <div className="hotel-policy-accordion">
          {page.sections.map(([title, description]) => <details key={title} open>
            <summary>{title}</summary>
            <div className="hotel-policy-accordion-content"><p>{description}</p></div>
          </details>)}
        </div>
      </section>}
      {(route === "policies" || route === "home") && <dl className="section-wrap hotel-facts">
        <div><dt>{messages.arrival}</dt><dd><strong>15:00</strong></dd></div>
        <div><dt>{messages.departure}</dt><dd><strong>13:00</strong></dd></div>
      </dl>}
      {(route === "contact" || route === "location") && <section className="section-wrap content-page-section">
        <address className="mb-4 not-italic">{messages.pages.location.description}</address>
        <div className="home-intro-actions">
          <a className="button button-dark" href={hotelDirections}>{messages.directions}</a>
          {route === "contact" && <>
            <a className="button button-outline" href={phoneHref}>{messages.call}</a>
            <a className="button button-outline" href={emailHref}>{messages.email}</a>
          </>}
        </div>
      </section>}
    </main>
    <footer className="border-t border-slate-200">
      <div className="section-wrap flex flex-wrap items-center gap-4 py-6">
        <strong>Blanco Mar Hotel</strong>
        <a href={phoneHref}>{phoneDisplay}</a>
        <a href={emailHref}>{email}</a>
        <Link href={localizedPath("policies", locale)}>{messages.pages.policies.title}</Link>
      </div>
    </footer>
  </div>;
}

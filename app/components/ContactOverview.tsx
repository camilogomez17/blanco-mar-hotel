import { translate } from "../data/full-translations";
import type { Locale } from "../data/locales";
import { email, emailHref, phoneDisplay, phoneHref } from "@/app/data/contact";
import Image from "next/image";
import entrancePhoto from "../../public/blanco-mar-gallery/hotel_entrance_leveled.jpg";
import { expediaUrl, hotelsUrl, tripAdvisor, whatsapp } from "../data/hotel";

const mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=11.195237,-74.226814";
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=11.195237%2C-74.226814";
const bookingUrl = "https://www.booking.com/hotel/co/caribe-mar.html";


const copy = {
  es: {
    title: "Contáctanos",
    intro: "Consulta disponibilidad o contacta al hotel para coordinar tu llegada a El Rodadero.",
    message: "Consultar disponibilidad",
    call: "Llámanos",
    channels: "Habla con el hotel",
    whatsapp: "Reservas y consultas",
    phone: "Teléfono",
    email: "Correo electrónico",
    arrival: "Cómo llegar",
    address: "Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colombia.",
    directions: "Cómo llegar en Google Maps",
    mapTitle: "Mapa de Blanco Mar Hotel",
    photoAlt: "Fachada y entrada de Blanco Mar Hotel",
    booking: "Consulta tarifas y disponibilidad",
    bookingInfo: "Elige tus fechas en el sitio de reservas.",
    reviews: "Opiniones de huéspedes",
    googleReviews: "Ver ubicación en Google Maps",
    tripReviews: "Leer opiniones en Booking.com",
    socials: "Encuéntranos en línea",
  },
  en: {
    title: "Contact us",
    intro: "Check availability or contact the hotel to plan your arrival in El Rodadero.",
    message: "Check availability",
    call: "Call the hotel",
    channels: "Talk to the hotel",
    whatsapp: "Reservations and inquiries",
    phone: "Phone",
    email: "Email",
    arrival: "Getting here",
    address: "Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colombia.",
    directions: "Get directions in Google Maps",
    mapTitle: "Map of Blanco Mar Hotel",
    photoAlt: "Blanco Mar Hotel facade and entrance",
    booking: "Check rates and availability",
    bookingInfo: "Choose your dates on the booking site.",
    reviews: "Guest reviews",
    googleReviews: "Find us on Google Maps",
    tripReviews: "Read reviews on Booking.com",
    socials: "Find us online",
  },
};

const socials = [
  { name: "Booking.com", href: "https://www.booking.com/hotel/co/caribe-mar.html" },
  { name: "Conecta Región Caribe", href: "https://conectaregioncaribe.com.co/vitrina/8665683/biography/" },
  { name: "Google Maps", href: mapsUrl },
];

function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function ContactOverview({ language }: { language: Locale }) {
  const t = (key: keyof typeof copy.en) => translate(language, copy[language === "es" ? "es" : "en"][key]);
  const mapEmbed = `https://www.google.com/maps?q=Blanco+Mar+Hotel&ll=11.195237,-74.226814&z=17&hl=${language}&output=embed`;

  return (
    <main className="contact-page">
      <div className="contact-welcome">
        <section className="section-wrap contact-page-hero" aria-labelledby="contact-title">
          <div className="contact-hero-copy">
            <p className="eyebrow">Blanco Mar Hotel</p>
            <h1 id="contact-title">{t("title")}</h1>
            <p>{t("intro")}</p>
            <div className="contact-actions">
              <ExternalLink href={whatsapp} className="button button-dark">{t("message")}</ExternalLink>
              <a href={phoneHref} className="button button-outline">{t("call")}</a>
            </div>
          </div>
          <div className="contact-hero-photo">
            <Image src={entrancePhoto} alt={t("photoAlt")}
              fill sizes="(max-width: 760px) 100vw, 50vw" loading="eager" />
          </div>
        </section>
      </div>
      <section className="section-wrap contact-page-channels" aria-labelledby="contact-channels">
        <h2 id="contact-channels">{t("channels")}</h2>
        <div className="contact-channel-grid">
          <ExternalLink href={whatsapp} className="contact-channel"><strong>WhatsApp</strong><small>{t("whatsapp")}</small></ExternalLink>
          <a className="contact-channel" href={phoneHref}><strong>{t("phone")}</strong><small>{phoneDisplay}</small><span aria-hidden="true">↗</span></a>
          <a className="contact-channel" href={emailHref}><strong>{t("email")}</strong><small>{email}</small><span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <div className="contact-map-band">
        <section className="section-wrap contact-page-arrival" aria-labelledby="contact-arrival">
          <div>
            <h2 id="contact-arrival">{t("arrival")}</h2>
            <address>{t("address")}</address>
            <ExternalLink href={directionsUrl} className="button button-dark">{t("directions")}</ExternalLink>
          </div>
          <iframe title={t("mapTitle")} src={mapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </section>
      </div>
      <div className="section-wrap contact-page-resources">
        <section aria-labelledby="contact-booking">
          <h2 id="contact-booking">{t("booking")}</h2>
          <p>{t("bookingInfo")}</p>
          <div className="contact-provider-links">
            <ExternalLink href={bookingUrl}>Booking.com</ExternalLink>
            <ExternalLink href={expediaUrl}>{translate(language, "Ficha / Hotel listing")}</ExternalLink>
            <ExternalLink href={hotelsUrl}>{translate(language, "Ficha / Hotel listing")}</ExternalLink>
            <ExternalLink href={tripAdvisor}>Booking.com</ExternalLink>
          </div>
        </section>
        <section aria-labelledby="contact-reviews">
          <h2 id="contact-reviews">{t("reviews")}</h2>
          <div className="contact-provider-links">
            <ExternalLink href={mapsUrl}>{t("googleReviews")}</ExternalLink>
            <ExternalLink href={tripAdvisor}>{t("tripReviews")}</ExternalLink>
          </div>
        </section>
      </div>
      <section className="section-wrap contact-page-socials" aria-labelledby="contact-socials">
        <h2 id="contact-socials">{t("socials")}</h2>
        <div className="contact-provider-links">
          {socials.map(social => <ExternalLink key={social.name} href={social.href}>{social.name}</ExternalLink>)}
        </div>
      </section>
    </main>
  );
}

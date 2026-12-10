"use client";

import type { Locale } from "../data/locales";
import { localizedPath } from "../data/locales";
import { translate } from "../data/full-translations";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import roomPhoto from "../../public/blanco-mar-gallery/hotel_bedroom_white_bed.jpg";
import receptionPhoto from "../../public/blanco-mar-gallery/hotel_reception_front_desk.jpg";
import entrancePhoto from "../../public/blanco-mar-gallery/hotel_entrance_leveled.jpg";
import loungePhoto from "../../public/blanco-mar-gallery/hotel_waiting_room_window.jpg";

export default function FeaturedAmenities({ language }: { language: Locale }) {
  const es = language === "es";
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState(false);
  const items = [
    { title: es ? "Habitaciones" : translate(language, "Rooms"), image: roomPhoto, href: es ? "/habitaciones" : localizedPath("rooms", language) },
    { title: es ? "Recepción 24 horas" : translate(language, "24-hour front desk"), image: receptionPhoto, href: es ? "/informacion-del-hotel" : localizedPath("information", language) },
    { title: es ? "Contacto" : translate(language, "Contact"), image: entrancePhoto, href: es ? "/contacto" : localizedPath("contact", language) },
    { title: es ? "Servicios del hotel" : translate(language, "Hotel amenities"), image: loungePhoto, href: es ? "/informacion-del-hotel" : localizedPath("information", language) },
  ];
  const move = (offset: number) => setActive(current => (current + offset + items.length) % items.length);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const item = items[active];
  return (
    <section className="featured-amenities featured-service-gallery" aria-labelledby="featured-amenities-title">
      <h2 id="featured-amenities-title">{es ? "Servicios destacados" : translate(language, "Featured amenities")}</h2>
      <div className="filmstrip-frame" id="featured-amenities">
        <div className="filmstrip-track">
          {[-1, 0, 1].map(offset => {
            const photo = items[(active + offset + items.length) % items.length];
            return <button key={offset} type="button" className={offset === 0 ? "filmstrip-slide is-current" : "filmstrip-slide"} onClick={() => offset === 0 ? setOpen(true) : move(offset)} aria-label={translate(language, photo.title)}>
              <Image src={photo.image} alt="" sizes="(max-width: 600px) 86vw, (max-width: 1097px) 70vw, 768px" />
              <span className="featured-amenity-shade"><strong>{translate(language, photo.title)}</strong></span>
            </button>;
          })}
        </div>
        <button className="filmstrip-arrow filmstrip-prev" type="button" onClick={() => move(-1)} aria-label={es ? "Anterior" : translate(language, "Previous")}>‹</button>
        <button className="filmstrip-arrow filmstrip-next" type="button" onClick={() => move(1)} aria-label={es ? "Siguiente" : translate(language, "Next")}>›</button>
        <button className="filmstrip-count" type="button" onClick={() => setShowAll(!showAll)} aria-expanded={showAll}>{active + 1}/{items.length}</button>
      </div>
      {showAll && (
        <div className="filmstrip-thumbnails">
          {items.map((photo, index) => (
            <button key={translate(language, photo.title)} type="button" className={active === index ? "filmstrip-thumb is-active" : "filmstrip-thumb"} onClick={() => setActive(index)} aria-label={translate(language, photo.title)}>
              <Image src={photo.image} alt="" sizes="(max-width: 600px) 50vw, 225px" />
            </button>
          ))}
        </div>
      )}
      {open && <div className="featured-amenity-backdrop" onClick={() => setOpen(false)}>
        <div role="dialog" aria-modal="true" aria-label={translate(language, item.title)} className="featured-amenity-dialog" onClick={event => event.stopPropagation()}>
          <button type="button" className="featured-amenity-close" onClick={() => setOpen(false)} aria-label={es ? "Cerrar" : translate(language, "Close")}>×</button>
          <Image src={item.image} alt="" sizes="(max-width: 800px) 100vw, 800px" />
          <h3>{translate(language, item.title)}</h3><Link className="button button-dark" href={item.href}>{es ? "Ver más" : translate(language, "Learn more")}</Link>
        </div>
      </div>}
    </section>
  );
}

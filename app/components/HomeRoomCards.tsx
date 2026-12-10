"use client";

import type { Locale } from "../data/locales";
import { localizedPath } from "../data/locales";
import { translate } from "../data/full-translations";
import { useEffect, useState } from "react";
import { rooms, whatsapp } from "../data/hotel";
import { roomTranslations } from "../data/roomTranslations";
import Link from "next/link";
import Image from 'next/image'

export default function HomeRoomCards({ language = "es" }: { language?: Locale }) {
  const en = language !== "es";
  const roomPath = en ? localizedPath("rooms", language) : "/habitaciones";
  const roomText = (value: string) => en ? translate(language, roomTranslations[value] ?? value) : value;
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    if (selected === null) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selected]);

  const orderedRooms = [...rooms].reverse();

  return (
    <>
    <section className="home-room-showcase rooms-section section-wrap" id="habitaciones" aria-labelledby="home-room-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{en ? translate(language, "ROOMS") : "HABITACIONES"}</p>
          <h2 id="home-room-heading">{en ? translate(language, "Find your space") : "Encuentra tu espacio"}<br />{en ? translate(language, "to ") : "para "}<em>{en ? translate(language, "unwind.") : "descansar."}</em></h2>
        </div>
        <p>{en ? translate(language, "Browse photos of the available rooms.") : "Explora las fotos de las habitaciones disponibles."}</p>
      </div>
      <div className="room-grid" aria-label={en ? translate(language, "Available rooms") : "Habitaciones disponibles"}>
        {orderedRooms.map((room) => {
          const name = roomText(room.name);
          const beds = room.features.filter(feature => /cama/i.test(feature)).map(roomText).join(" + ");
          const highlights = room.features.filter(feature => /personas?|Aire acondicionado/i.test(feature));
          return (
            <article className="room-card" key={room.name + room.src}>
              <Image width={1200} height={800} src={room.src} alt={name} loading="lazy" />
              <div className="room-card-content">
                <h3>{name}</h3>
                <p className="text-sm text-[#52616f]">{roomText(room.features[0])}</p>
                {en ? <Link className="room-details-link" href={roomPath}>{translate(language, "View room details")}</Link> : (
                  <button type="button" className="room-details-link" onClick={() => setSelected(rooms.indexOf(room))}>Ver detalles de la habitación</button>
                )}
                <ul className="room-card-features flex flex-wrap gap-x-6 gap-y-1 pl-4 text-sm text-[#52616f]">
                  {[beds, ...highlights.map(roomText)].filter(Boolean).map(feature => <li className="list-disc wrap-break-word" key={feature}>{feature}</li>)}
                </ul>
                <div className="room-card-spacer" />
                <a className="room-book-button" href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? translate(language, "Check availability") : "Consultar tarifas"}</a>
              </div>
            </article>
          );
        })}
      </div>
      <div className="room-more">
        <Link className="room-explore-button" href={roomPath}>{en ? translate(language, "Explore all rooms") : "Explorar todas las habitaciones"}</Link>
        <p className="room-rate-note">{en ? translate(language, "Confirm rates, occupancy and amenities with the hotel.") : "Confirma tarifas, ocupación y servicios con el hotel."}</p>
      </div>
    </section>
      {selected !== null && (
        <div className="home-room-modal-backdrop" onClick={() => setSelected(null)}>
          <div className="home-room-modal" role="dialog" aria-modal="true" aria-label={rooms[selected].name} onClick={(event) => event.stopPropagation()}>
            <button type="button" className="home-room-modal-close" onClick={() => setSelected(null)} aria-label="Cerrar">×</button>
            <Image width={1200} height={800} src={rooms[selected].src} alt={rooms[selected].name} />
            <h3>{rooms[selected].name}</h3>
            <p>{rooms[selected].description}</p>
            <h4>Características de la habitación</h4>
            <ul className="home-room-modal-features">{rooms[selected].features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a className="home-room-book" href={whatsapp} target="_blank" rel="noopener noreferrer">Consultar disponibilidad y tarifas</a>
          </div>
        </div>
      )}
    </>
  );
}

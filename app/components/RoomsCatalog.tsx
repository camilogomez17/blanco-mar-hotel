"use client";

import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { useState } from "react";
import { rooms, tripAdvisor } from "../data/hotel";
import { roomTranslations } from "../data/roomTranslations";

import { hotelDirections } from "../data/touristGuide";
import Image from "next/image";

export default function RoomsCatalog({ language = "es" }: { language?: Locale }) {
  const en = language !== "es";
  const [category, setCategory] = useState("all");
  const tr = (value: string) => en ? translate(language, roomTranslations[value] ?? value) : value;
  const tabs = [
    { id: "all", es: "Todas", en: "All" },
    ...rooms.map((room, index) => ({ id: String(index), es: room.name, en: roomTranslations[room.name] })),
  ];
  const visibleRooms = category === "all" ? rooms : rooms.filter((_, index) => String(index) === category);
  const stayFeatures = [
    tr("Aire acondicionado"),
    tr("Baño privado"),
    tr("Televisor de pantalla plana"),
    en ? translate(language, "Non-smoking rooms") : "Habitaciones para no fumadores",
    en ? translate(language, "Free Wi-Fi in public areas") : "Wi-Fi gratis en zonas comunes",
  ];

  return <main className="blue-rooms-page">
    <header className="section-wrap">
      <h1 className="py-6 text-center text-[32px] leading-tight font-bold text-[#002b55] sm:py-7 sm:text-[40px]">{en ? translate(language, "Rooms") : "Habitaciones"}</h1>
      <p className="mb-5 text-center text-base text-[#52616f]">
        {en
          ? translate(language, "Single, double, triple and quadruple rooms for stays in El Rodadero, Santa Marta.")
          : "Habitaciones individuales, dobles, triples y cuádruples en El Rodadero, Santa Marta."}
      </p>
      <div className="mb-4 sm:mb-5">
        <h2 className="pb-2 text-center text-lg font-bold text-[#002b55]">{en ? translate(language, "Amenities and stay options") : "Comodidades y opciones para tu estadía"}</h2>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-base">
          {stayFeatures.map(feature => (
            <li key={feature} className="flex items-center gap-1">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </header>
    <section aria-label={en ? translate(language, "Room categories") : "Categorías de habitaciones"}>
      <div className="border-y border-[#d7e0e8]">
        <div className="section-wrap">
          <div role="tablist" aria-label={en ? translate(language, "Room types") : "Tipos de habitación"} className="flex overflow-x-auto pt-2" onKeyDown={event => {
            const index = tabs.findIndex(tab => tab.id === category);
            const next = event.key === "ArrowRight" ? (index + 1) % tabs.length : event.key === "ArrowLeft" ? (index + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1;
            if (next < 0) return;
            event.preventDefault();
            setCategory(tabs[next].id);
            document.getElementById("room-tab-" + tabs[next].id)?.focus();
          }}>
            {tabs.map(tab => <button key={tab.id} id={"room-tab-" + tab.id} type="button" role="tab" aria-selected={category === tab.id} aria-controls="room-category-panel" tabIndex={category === tab.id ? 0 : -1} onClick={() => setCategory(tab.id)} className={"grow cursor-pointer whitespace-nowrap border-b-4 px-4 py-3 text-lg font-bold sm:text-xl " + (category === tab.id ? "border-[#003b71] text-[#003b71]" : "border-transparent text-[#202b36] hover:text-[#003b71]")}>{en ? translate(language, tab.en) : tab.es}</button>)}
          </div>
        </div>
      </div>
      <div id="room-category-panel" role="tabpanel" aria-labelledby={"room-tab-" + category} tabIndex={0} className="section-wrap py-5">
        <p className="mb-4 text-sm" aria-live="polite">{en ? translate(language, "Room options: ") : "Opciones de alojamiento: "}{visibleRooms.length}</p>
        {visibleRooms.length === 0 && <p className="py-8 text-center">{en ? translate(language, "No rooms in this category.") : "No hay habitaciones en esta categoría."}</p>}
        <ul className="blue-rooms-list grid! grid-cols-1! gap-4! p-0! md:grid-cols-2! lg:grid-cols-3! xl:grid-cols-4!">
          {visibleRooms.map((room, index) => (
            <li key={room.name + room.src} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#d7e0e8] bg-white">
              <Image width={room.width} height={room.height} sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="aspect-7/4 w-full object-cover" src={room.src} alt="" loading={index < 2 ? "eager" : "lazy"} />
              <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
                <h3 className="text-lg leading-snug font-bold">{tr(room.name)}</h3>
                <p className="text-sm text-[#52616f]">{tr(room.features[0])}</p>
                <div className="mt-3 mb-4 text-sm">
                  <p className="font-semibold">{en ? translate(language, "Bed setup") : "Camas"}</p>
                  <ul className="list-disc pl-5">{room.beds.map(bed => <li key={bed}>{tr(bed)}</li>)}</ul>
                  {room.beds.length > 1 && (
                    <p className="mt-1 text-[#52616f]">{en ? translate(language, "Bed setup is subject to availability.") : "La configuración de camas está sujeta a disponibilidad."}</p>
                  )}
                </div>
                <details className="mb-4">
                  <summary className="cursor-pointer py-1 text-sm font-semibold text-[#003b71] underline">{en ? translate(language, "Room amenities") : "Comodidades de la habitación"}</summary>
                  <ul className="mt-2 list-disc pl-5 text-sm">
                    {room.features.slice(1).map(feature => <li key={feature}>{tr(feature)}</li>)}
                  </ul>
                </details>
                <a className="mt-auto block rounded bg-[#003b71] px-3 py-3 text-center text-sm font-bold text-white! hover:bg-[#002b55]" href={tripAdvisor} target="_blank" rel="noopener noreferrer">{en ? translate(language, "Check rates and availability") : "Consultar tarifas y disponibilidad"}</a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-[#52616f]">
          {en
            ? translate(language, "Photos show examples of the hotel’s rooms. Check-in starts at 3:00 p.m. and check-out is by 1:00 p.m.")
            : "Las fotos muestran ejemplos de las habitaciones. El registro de entrada comienza a las 3:00 p. m. y la salida es hasta la 1:00 p. m."}
        </p>
      </div>
    </section>
    <footer className="section-wrap blue-rooms-footer"><a href={hotelDirections} target="_blank" rel="noopener noreferrer">{en ? translate(language, "View Blanco Mar Hotel On Google Maps ↗") : "Ver Blanco Mar Hotel En Google Maps ↗"}</a></footer>
  </main>;
}

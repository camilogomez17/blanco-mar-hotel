"use client";

import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { phoneDisplay, phoneHref } from "@/app/data/contact";
import { useRef } from "react";
import { ServiceIcon } from "./ServicesGrid";

type Language = Locale;

const categories = {
  en: [
    { icon: "wifi", title: "Connectivity", items: ["Free Wi-Fi in public areas"] },
    { icon: "bath", title: "Rooms", items: ["Private bathroom", "Air conditioning", "Flat-screen TV"] },
    { icon: "service", title: "Guest services", items: ["24-hour front desk", "Luggage storage", "Housekeeping"] },
    { icon: "key", title: "Access", items: ["Key access"] },
  ],
  es: [
    { icon: "wifi", title: "Conectividad", items: ["Wi-Fi gratuito en zonas comunes"] },
    { icon: "bath", title: "Habitaciones", items: ["Baño privado", "Aire acondicionado", "Televisor de pantalla plana"] },
    { icon: "service", title: "Servicios", items: ["Recepción las 24 horas", "Guardaequipaje", "Servicio de limpieza"] },
    { icon: "key", title: "Acceso", items: ["Acceso con llave"] },
  ],
};

export default function HotelAmenities({ language }: { language: Language }) {
  const es = language === "es";
  return (
    <section className="hotel-amenities" aria-labelledby="hotel-amenities-heading">
      <h2 id="hotel-amenities-heading">{es ? "Nuestros servicios" : translate(language, "Our services")}</h2>
      <div className="hotel-amenities-categories">
        {categories[es ? "es" : "en"].map((category) => (
          <div className="hotel-amenities-category" key={category.title}>
            <span className="hotel-amenities-icon" aria-hidden="true"><ServiceIcon icon={category.icon} /></span>
            <div>
              <h3>{translate(language, category.title)}</h3>
              <ul>{category.items.map((item) => <li key={item} id={/^(Llave digital|Digital Key)$/i.test(item) ? "digital-key" : /^(Traslados al aeropuerto y locales|Airport and local transfers)$/.test(item) ? "private-transport" : undefined} style={/^(Llave digital|Digital Key|Traslados al aeropuerto y locales|Airport and local transfers)$/i.test(item) ? {scrollMarginTop: "160px"} : undefined}>{translate(language, item)}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
      <HotelAccessibility language={language} />
    </section>
  );
}

export function HotelAccessibility({ language }: { language: Language }) {
  const es = language === "es";
  const dialog = useRef<HTMLDialogElement>(null);
  return (
      <div className="hotel-accessibility-details">
        <button type="button" className="button button-dark" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{es ? "Características de accesibilidad" : translate(language, "Accessible features")}</button>
        <dialog ref={dialog} className="hotel-accessibility-modal" aria-labelledby="accessibility-modal-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          <div className="hotel-accessibility-modal-header">
            <h2 id="accessibility-modal-title">{es ? "Características de accesibilidad" : translate(language, "Accessible features")}</h2>
            <button type="button" className="hotel-accessibility-modal-close" onClick={() => dialog.current?.close()} aria-label={es ? "Cerrar" : translate(language, "Close")}>×</button>
          </div>
          <div className="hotel-accessibility-modal-body">
            <p>{es ? "Nos esforzamos por ofrecer una estadía cómoda a todos los huéspedes. Si tienes preguntas adicionales sobre las características de accesibilidad del hotel o alguna solicitud relacionada con una discapacidad, comunícate directamente con la recepción del hotel." : translate(language, "We strive to provide a comfortable stay for every guest. If you have additional questions about the hotel's accessibility features or a request related to a disability of any kind, please contact the hotel directly and select the option to reach the front desk.")}</p>
            <p><a href={phoneHref}>{phoneDisplay}</a></p>
          </div>
        </dialog>
      </div>
  );
}

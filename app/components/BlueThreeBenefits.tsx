import type { Locale } from "../data/locales";
import { localizedPath } from "../data/locales";
import { translate } from "../data/full-translations";
import Link from "next/link";

const icons = [
  <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/></>,
  <><path d="M3 19V9m18 10v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2m0 4h18M7 11V8h4v3"/><path d="M16 7c-4-2.5-1-5 0-3 1-2 4 .5 0 3Z"/></>,
  <><path d="M3 10 12 3l9 7v10H3z"/><path d="M9 20v-7h6v7"/></>,
  <><path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></>,
  <><path d="M4 8h16v12H4zM8 8V5h8v3M4 13h16"/><path d="M10 16h4"/></>,
  <><rect x="3" y="2" width="10" height="20" rx="2"/><path d="M7 18h2"/><circle cx="17" cy="8" r="3"/><path d="M17 11v9m0-3h3m-3-3h2"/></>
];

export default function BlueThreeBenefits({language}:{language: Locale}) {
  const english=language !== "es";
  const items=english?[
    [translate(language, "Explore our rooms"),localizedPath("rooms", language)],
    [translate(language, "Guest information"),localizedPath("information", language)],
    [translate(language, "Discover amenities"),localizedPath("information", language)],
    [translate(language, "Explore our location"),localizedPath("location", language)],
    [translate(language, "Ask about special stays"),localizedPath("contact", language)],
    [translate(language, "Contact and reservations"),localizedPath("contact", language)]
  ]:[
    ["Explora nuestras habitaciones","/habitaciones"],
    ["Información para huéspedes","/informacion-del-hotel"],
    ["Conoce los servicios","/informacion-del-hotel"],
    ["Descubre la ubicación","/ubicacion"],
    ["Consulta estadías especiales","/contacto"],
    ["Contacto y reservas","/contacto"]
  ];
  return <section className="bluethree-benefits" aria-labelledby="bluethree-benefits-title">
    <div className="bluethree-benefits-inner">
      <h2 id="bluethree-benefits-title">Blanco Mar Hotel</h2>
      <ul className="bluethree-benefits-list">
        {items.map(([label,href],index)=><li key={href+label}>
          <Link href={href}>
            <svg className="bluethree-benefit-icon" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[index]}</svg>
            <span>{translate(language, label)}</span>
          </Link>
        </li>)}
      </ul>
    </div>
  </section>;
}

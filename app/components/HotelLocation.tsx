import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { whatsapp } from "../data/hotel";
import { formatDrivingDistance, locationDescription, nearbyRoutes } from "../data/location";
import HotelMap from './HotelMapLoader'

import TouristGuide from "./TouristGuide";

export default function HotelLocation({ language = "es" }: { language?: Locale }) {
  const en = language !== "es";
  return <main className="hotel-location-page">
    <section className="section-wrap hotel-location-intro" style={{ textAlign: "center" }}>
      <h1>{en ? translate(language, "Location and transportation") : "Ubicación y transporte"}</h1>
    </section>
    <section className="hotel-location-wide">
      <div className="hotel-map-frame"><HotelMap language={language} /></div>
      <p className="hotel-location-description">{locationDescription[language]}</p>
      <div className="hotel-location-info">
        <section className="hotel-location-info-panel">
          <h2>{en ? translate(language, "Parking") : "Estacionamiento"}</h2>
          <div className="hotel-location-panel-body">
            <dl className="hotel-location-facts">
              <div><dt>{en ? translate(language, "Self-parking:") : "Estacionamiento propio:"}</dt><dd>{en ? translate(language, "Check with the hotel") : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? translate(language, "Valet parking:") : "Servicio de valet:"}</dt><dd>{en ? translate(language, "Check with the hotel") : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? translate(language, "EV charging:") : "Carga de vehículos eléctricos:"}</dt><dd>{en ? translate(language, "Check with the hotel") : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? translate(language, "Secured:") : "Seguridad:"}</dt><dd>{en ? translate(language, "Check with the hotel") : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? translate(language, "Covered:") : "Estacionamiento techado:"}</dt><dd>{en ? translate(language, "Check with the hotel") : "Consulta con el hotel"}</dd></div>
              <div><dt>{en ? translate(language, "In/out privileges:") : "Entradas y salidas:"}</dt><dd>{en ? translate(language, "Check with the hotel") : "Consulta con el hotel"}</dd></div>
            </dl>
          </div>
        </section>
        <section className="hotel-location-info-panel hotel-location-info-panel--base">
          <h2>{en ? translate(language, "Airports") : "Aeropuertos"}</h2>
          <div className="hotel-location-panel-body">
            <div className="hotel-location-airport">
              <div className="hotel-location-airport-heading">
                <div className="hotel-location-airport-name">
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M21 3 3 10l7 3 3 8 8-18Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m10 13 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  <strong>{en ? translate(language, "Simón Bolívar International Airport (SMR)") : "Aeropuerto Internacional Simón Bolívar (SMR)"}</strong>
                </div>
              </div>
              <p>{translate(language, "Santa Marta, Colombia")}</p>
              <p>{en ? translate(language, "Airport shuttle") : "Traslado al aeropuerto"}</p>
              <div className="hotel-location-airport-status">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <strong>{en ? translate(language, "Check availability") : "Consulta disponibilidad"}</strong>
              </div>
              <p className="hotel-location-airport-note">{en ? translate(language, "Ask the hotel about transportation options.") : "Consulta las opciones de transporte con el hotel."}</p>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? translate(language, "Arrange airport transfer ↗") : "Coordinar traslado ↗"}</a>
            </div>
          </div>
        </section>
        <section className="hotel-location-info-panel">
          <h2>{en ? translate(language, "What's nearby") : "Lugares cercanos"}</h2>
          <div className="hotel-location-panel-body">
            <ul className="hotel-location-facts hotel-location-nearby">
              {nearbyRoutes.map(({ name, distance }) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{formatDrivingDistance(distance, language)}</span>
                </li>
              ))}
            </ul>
            <p className="hotel-location-nearby-note">{en ? translate(language, "Approximate distances from the hotel.") : "Distancias aproximadas desde el hotel."}</p>
          </div>
        </section>
      </div>
    </section>
    <TouristGuide language={language} />
  </main>;
}

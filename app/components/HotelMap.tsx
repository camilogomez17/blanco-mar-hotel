"use client";

import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./HotelMap.css";
import { numberedMapIcon } from "./numberedMapIcon";
import { hotelDirections, hotelMarkerColor, hotelPosition } from "../data/touristGuide";

const hotelIcon = numberedMapIcon(1, hotelMarkerColor);

function Fullscreen({ language }: { language: Locale }) {
  const map = useMap();
  useEffect(() => {
    const control = new L.Control({ position: "topright" });
    control.onAdd = () => {
      const wrapper = L.DomUtil.create("div", "leaflet-bar bluethree-fullscreen");
      const button = L.DomUtil.create("button", "", wrapper);
      button.type = "button";
      button.textContent = "⛶";
      button.title = language !== "es" ? translate(language, "Toggle fullscreen") : "Pantalla completa";
      button.setAttribute("aria-label", button.title);
      L.DomEvent.disableClickPropagation(wrapper);
      button.addEventListener("click", () => {
        const action = document.fullscreenElement === map.getContainer()
          ? document.exitFullscreen()
          : map.getContainer().requestFullscreen?.();
        action?.catch(() => {});
      });
      return wrapper;
    };
    const resize = () => map.invalidateSize();
    control.addTo(map);
    document.addEventListener("fullscreenchange", resize);
    return () => {
      control.remove();
      document.removeEventListener("fullscreenchange", resize);
    };
  }, [map, language]);
  return null;
}

export default function HotelMap({ language = "es" }: { language?: Locale }) {
  const en = language !== "es";
  return (
    <MapContainer className="bluethree-leaflet" center={hotelPosition} zoom={16} zoomControl={false} scrollWheelZoom={false}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
      <ZoomControl position="bottomright" />
      <Fullscreen language={language} />
      <Marker position={hotelPosition} icon={hotelIcon} title="1. Blanco Mar Hotel" />
        <Popup position={hotelPosition} offset={[0, -14]} className="bluethree-popup" closeButton={false} closeOnClick={false} closeOnEscapeKey={false} autoClose={false} autoPan={false} maxWidth={300} minWidth={180}>
          <div className="bluethree-popup-content">
            <div>
              <strong>1. Blanco Mar Hotel</strong>
              <span>Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colombia</span>
              <a href={hotelDirections} target="_blank" rel="noopener noreferrer">{en ? translate(language, "Get directions ↗") : "Cómo llegar ↗"}</a>
            </div>
          </div>
        </Popup>
    </MapContainer>
  );
}

"use client";

import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { useEffect, useRef } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, ZoomControl, useMap } from "react-leaflet";
import { type TouristStop } from "../data/touristGuide";
import "leaflet/dist/leaflet.css";
import "./HotelMap.css";
import { numberedMapIcon } from "./numberedMapIcon";

type MapProps = {
  stops: TouristStop[];
  language: Locale;
  requested: { number: number } | null;
  onSelect: (number: number) => void;
};

function TouristMarkers({ stops, language, requested, onSelect }: MapProps) {
  const markers = useRef(new Map<number, L.Marker>());
  const map = useMap();

  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize({ debounceMoveend: true }));
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  // A new request lets guests reopen the same popup after closing it.
  useEffect(() => {
    if (!requested) return;
    const marker = markers.current.get(requested.number);
    if (!marker) return;
    map.setView(marker.getLatLng(), 17, { animate: false });
    marker.openPopup();
    marker.getPopup()?.getElement()?.scrollIntoView({ block: "nearest" });
  }, [map, requested]);

  return stops.map(stop => {
    if (!stop.position) return null;
    const label = `${stop.number}. ${stop.name}`;
    return (
      <Marker key={stop.number} position={stop.position} icon={numberedMapIcon(stop.number, stop.color)} title={label}
        ref={marker => {
          if (marker) markers.current.set(stop.number, marker);
          else markers.current.delete(stop.number);
        }}
        eventHandlers={{ popupopen: () => onSelect(stop.number) }}>
        <Popup className="bluethree-popup">
          <div className="bluethree-popup-content">
            <div>
              <strong>{stop.number}. {stop.name}</strong>
              <span>{stop.description}</span>
              {stop.address && <span>{stop.address}</span>}
              <a href={stop.directions} target="_blank" rel="noopener noreferrer">{language !== "es" ? translate(language, "Get directions ↗") : "Cómo llegar ↗"}</a>
            </div>
          </div>
        </Popup>
      </Marker>
    );
  });
}

export default function TouristMap(props: MapProps) {
  const nearbyPositions = props.stops.flatMap(stop =>
    stop.position && !stop.outsideOverview ? [stop.position] : [],
  );

  return (
    <MapContainer className="bluethree-leaflet tourist-map"
      bounds={L.latLngBounds(nearbyPositions)}
      boundsOptions={{ padding: [36, 36], maxZoom: 16 }} zoomControl={false} scrollWheelZoom={false}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
      <ZoomControl position="bottomright" zoomInTitle={props.language !== "es" ? translate(props.language, "Zoom in") : "Acercar"} zoomOutTitle={props.language !== "es" ? translate(props.language, "Zoom out") : "Alejar"} />
      <TouristMarkers {...props} />
    </MapContainer>
  );
}

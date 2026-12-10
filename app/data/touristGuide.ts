import type { LatLngTuple } from "leaflet";
import { locationDescription } from "./location";

export const hotelMarkerColor = "#253a92";
// https://www.openstreetmap.org/node/10124000172
export const hotelPosition: LatLngTuple = [11.19582, -74.22559];

const hotelDestination = "Blanco Mar Hotel, Carrera 3 #18-113, El Rodadero, Santa Marta, Colombia";

function directionsTo(destination: string, origin?: string) {
  const params = new URLSearchParams({ api: "1", destination });
  if (origin) params.set("origin", origin);
  return `https://www.google.com/maps/dir/?${params}`;
}

export const hotelDirections = directionsTo(hotelDestination);

import type { Locale } from "./locales";
import { translate } from "./full-translations";
type LocalizedText = Record<"es" | "en", string>;

type Place = {
  name: string;
  category: keyof typeof categories;
  position?: LatLngTuple;
  destination?: string;
  address?: string;
  outsideOverview?: boolean;
};

const categories = {
  beach: { es: "Playa", en: "Beach" },
  aquarium: { es: "Acuario", en: "Aquarium" },
  viewpoint: { es: "Mirador", en: "Scenic viewpoint" },
  pier: { es: "Embarcadero", en: "Boat pier" },
  shopping: { es: "Centro comercial", en: "Shopping center" },
  grocery: { es: "Supermercado", en: "Supermarket" },
  convenience: { es: "Tienda", en: "Convenience store" },
  airport: { es: "Aeropuerto (SMR)", en: "Airport (SMR)" },
  bus: { es: "Transporte terrestre", en: "Bus service" },
  restaurant: { es: "Restaurante", en: "Restaurant" },
  camping: { es: "Camping", en: "Campground" },
  health: { es: "Centro de salud", en: "Health center" },
} satisfies Record<string, LocalizedText>;

const places: Place[] = [
  // https://es.wikipedia.org/wiki/El_Rodadero
  { name: "Playa El Rodadero", category: "beach", position: [11.20145, -74.22812] },
  // https://www.ecoregistros.org/site_br/imagen.php?id=703591
  { name: "Playa Puerto Gaira", category: "beach", position: [11.201193, -74.22745] },
  // https://www.openstreetmap.org/way/341216791
  { name: "Playa Salguero", category: "beach", position: [11.18806, -74.23437] },
  // https://colombia.worldplaces.me/review/100583340-acuario-mundo-marino-fundacion-museo-del-mar.html
  { name: "Acuario Mundo Marino", category: "aquarium", position: [11.20183, -74.22722] },
  // https://www.openstreetmap.org/node/4758241326
  { name: "Cerro Ziruma", category: "viewpoint", position: [11.21592, -74.21449], destination: "Mirador Ziruma" },
  // https://www.openstreetmap.org/way/252225212
  { name: "Centro Comercial Arrecife", category: "shopping", position: [11.20034, -74.22557] },
  // https://mapcarta.com/es/24947194
  { name: "Aeropuerto Internacional Simón Bolívar", category: "airport", position: [11.11916, -74.23157], outsideOverview: true },
  { name: "Puente Turístico El Rodadero", category: "pier" },
  // https://www.openstreetmap.org/way/576826832
  { name: "Olímpica Rodadero", category: "grocery", position: [11.19905, -74.2265], address: "Carrera 4 #13-58" },
  // https://www.openstreetmap.org/way/1103646779
  { name: "ARA Gaira (Troncal)", category: "grocery", position: [11.18918, -74.21584] },
  // https://www.openstreetmap.org/node/12563473601 (near Carrera 4 and Calle 9)
  { name: "Tiendas D1 Rodadero", category: "grocery", position: [11.20395, -74.22461], address: "Carrera 4 #9-45" },
  { name: "Megatiendas Rodadero", category: "grocery" },
  // https://www.openstreetmap.org/node/5410533562
  { name: "Berlinastur", category: "bus", position: [11.20238, -74.22588] },
  // https://www.openstreetmap.org/way/620717873
  { name: "Nuncio Pizza", category: "restaurant", position: [11.19694, -74.224] },
  // https://www.openstreetmap.org/node/4592506570
  { name: "RodaSur", category: "convenience", position: [11.1949, -74.22758], address: "Calle 19 #2-10, Gaira" },
  // https://www.openstreetmap.org/node/2768378090
  { name: "Camping Cantamar", category: "camping", position: [11.19162, -74.22959] },
  // https://www.openstreetmap.org/way/1103646780
  { name: "Centro de Salud de Gaira", category: "health", position: [11.18919, -74.21554] },
];

const markerColors = ["#ac460b", "#6724a0", "#886000", "#426a20", "#006796", "#9a317d", "#245653", "#b32530"];

export type TouristStop = {
  number: number;
  name: string;
  description: string;
  address?: string;
  outsideOverview?: boolean;
  position: LatLngTuple | undefined;
  color: string;
  directions: string;
};

export function getTouristStops(language: Locale, includeNearby: boolean): TouristStop[] {
  const hotel = {
    number: 1,
    name: "Blanco Mar Hotel",
    description: locationDescription[language],
    position: hotelPosition,
    color: hotelMarkerColor,
    directions: hotelDirections,
  };

  if (!includeNearby) return [hotel];

  return [hotel, ...places.map((place, index) => ({
    number: index + 2,
    name: place.name,
    description: translate(language, categories[place.category][language === "es" ? "es" : "en"]),
    position: place.position,
    address: place.address,
    outsideOverview: place.outsideOverview,
    color: markerColors[index % markerColors.length],
    directions: directionsTo(
      [place.destination ?? place.name, place.address, "Santa Marta, Colombia"].filter(Boolean).join(", "),
      hotelDestination,
    ),
  }))];
}

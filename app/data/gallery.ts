import type { Locale } from "./locales";
import { copy } from "./localized-copy";

export type GalleryCategory = "hotel" | "rooms" | "amenities";

export type GalleryPhoto = {
  src: string;
  name: string;
  category: GalleryCategory;
  width: number;
  height: number;
};



const photos = [
  { file: "hotel_entrance_leveled.jpg", category: "hotel", width: 1024, height: 511, es: "Fachada y entrada de Blanco Mar Hotel", en: "Blanco Mar Hotel facade and entrance" },
  { file: "hotel_bedroom_white_bed.jpg", category: "rooms", width: 947, height: 768, es: "Habitación con cama doble y colcha a cuadros", en: "Guest room with a double bed and checkered cover" },
  { file: "hotel_reception_hall.jpg", category: "hotel", width: 1024, height: 768, es: "Vestíbulo y escalera del hotel", en: "Hotel lobby and staircase" },
  { file: "hotel_waiting_room_window.jpg", category: "hotel", width: 1024, height: 768, es: "Sala de espera junto a la ventana", en: "Window-side lounge" },
  { file: "hotel_bedroom_green_bed_window.jpg", category: "rooms", width: 1024, height: 768, es: "Habitación con colcha verde y luz natural", en: "Daylit guest room with a green bedspread" },
  { file: "hotel_reception_front_desk.jpg", category: "hotel", width: 768, height: 768, es: "Mostrador de recepción", en: "Reception desk" },
  { file: "hotel_entrance_aesthetic.jpg", category: "hotel", width: 959, height: 768, es: "Letrero del hotel junto a una palmera", en: "Hotel sign beside a palm tree" },
  { file: "hotel_bedroom_pink_bed.jpg", category: "rooms", width: 1024, height: 768, es: "Habitación con colcha rosa", en: "Guest room with a pink bedspread" },
  { file: "hotel_bedroom_red_bed.jpg", category: "rooms", width: 768, height: 768, es: "Habitación con colcha roja", en: "Guest room with a red bedspread" },
  { file: "hotel_two_bedroom_green_beds.jpg", category: "rooms", width: 768, height: 768, es: "Habitación con dos camas y colchas verdes", en: "Two-bed guest room with green bedspreads" },
  { file: "hotel_bedroom_three_beds.jpg", category: "rooms", width: 768, height: 768, es: "Habitación con litera", en: "Guest room with a bunk bed" },
  { file: "hotel_hallway_hd.jpg", category: "hotel", width: 1024, height: 768, es: "Pasillo de la planta baja", en: "Ground-floor hallway" },
  { file: "hotel_second_floor.jpg", category: "hotel", width: 1024, height: 768, es: "Pasillo y descansillo del segundo piso", en: "Second-floor hallway and landing" },
  { file: "hotel_staircase_top_down_view.jpg", category: "hotel", width: 1024, height: 768, es: "Escalera vista desde el piso superior", en: "Staircase viewed from the upper floor" },
  { file: "hotel_driveway.jpg", category: "amenities", width: 1024, height: 768, es: "Acceso vehicular del hotel", en: "Hotel driveway" },
  { file: "parrot_wall_decorations.jpg", category: "hotel", width: 1024, height: 768, es: "Cuadros de loros en el hotel", en: "Parrot artwork inside the hotel" },
] satisfies (Record<"es" | "en", string> & Pick<GalleryPhoto, "category" | "width" | "height"> & { file: string })[];

export function getGallery(locale: Locale): GalleryPhoto[] {
  return photos.map(({ file, category, width, height, ...names }, index) => ({
    src: `/blanco-mar-gallery/${file}`,
    name: locale === "es" || locale === "en" ? names[locale] : copy[locale].photoCaptions[index],
    category,
    width,
    height,
  }));
}

export function getHomePhotos(locale: Locale): GalleryPhoto[] {
  return getGallery(locale).slice(0, 4);
}

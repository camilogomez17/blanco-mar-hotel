import { languages, type Locale } from "./locales";

export const nearbyRoutes = [
  { name: "Supermercado Rapimercar", distance: 0.15 },
  { name: "Octopus Dive Center", distance: 0.25 },
  { name: "Acuario Mundo Marino", distance: 0.65 },
  { name: "Iglesia San Jacinto de Gaira", distance: 0.8 },
  { name: "El Saltillo", distance: 1.5 },
  { name: "Cerro Ziruma", distance: 2.7 },
  { name: "Acuario y Museo del Mar del Rodadero", distance: 2.8 },
];

export const locationDescription = {
  es: "Blanco Mar Hotel está en la Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colombia.",
  "pt-br": "O Blanco Mar Hotel fica na Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colômbia.",
  "zh-cn": "Blanco Mar 酒店位于哥伦比亚圣玛尔塔的埃尔罗达德罗，地址为 Carrera 3 No. 18-113。",
  fr: "Le Blanco Mar Hotel se trouve Carrera 3 No. 18-113, à El Rodadero, Santa Marta, en Colombie.",
  en: "Blanco Mar Hotel is at Carrera 3 No. 18-113 in El Rodadero, Santa Marta, Colombia.",
};

export function formatDrivingDistance(distance: number, language: Locale) {
  const format = new Intl.NumberFormat(language === "en" ? "en-US" : languages[language].tag, {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 2,
  });
  return format.format(distance);
}

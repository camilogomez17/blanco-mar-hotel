import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Hotel Information | Blanco Mar Hotel",
  description: "Blanco Mar Hotel in El Rodadero, Santa Marta. Find rooms, amenities and contact details.",
};
import HotelInformationPage from "../../components/HotelInformationPage";
export default function Page() { return <HotelInformationPage />; }

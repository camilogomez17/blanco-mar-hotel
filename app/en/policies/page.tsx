import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Hotel policies | Blanco Mar Hotel",
  description: "Review hotel policies for fees, children, parking, pets, smoking and Wi-Fi.",
};
import HotelPoliciesPage from "../../components/HotelPoliciesPage";
export default function Page() { return <HotelPoliciesPage />; }

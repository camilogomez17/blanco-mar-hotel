import type { Metadata } from "next";
export const metadata:Metadata={title:"Gallery | Blanco Mar Hotel",description:"Photos of guest rooms, the exterior and common areas at Blanco Mar Hotel."};
import PhotoGalleryPage from "../../components/PhotoGalleryPage";
export default function Page() { return <PhotoGalleryPage />; }

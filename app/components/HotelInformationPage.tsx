import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import AdditionalPolicies from "./AdditionalPolicies";
import HotelAmenities from "./HotelAmenities";
import ForYourStay from "./ForYourStay";
import FeaturedAmenities from "./FeaturedAmenities";
import { ServicesGrid } from "../en/components/ServicesGrid";



export default function HotelInformationPage({ language = "en" }: { language?: Locale }) {
  return <main className="services-page">
    <div className="services-page-banner">
      <h1>{translate(language, "Hotel Information")}</h1>
      <p>{translate(language, "Discover the amenities and services available during your stay in Blanco Mar Hotel.")}</p>
    </div>
    <section className="section-wrap hotel-policies-page">
      <HotelAmenities language={language} />
      <FeaturedAmenities language={language} />
      <h2 className="hotel-our-policies-heading">{translate(language, "Amenities")}</h2><ServicesGrid full language={language} />
      <ForYourStay language={language} showTitle={false} />
    </section>
    <section className="section-wrap hotel-information-policies" aria-labelledby="hotel-information-policies">
      <h2 className="hotel-our-policies-heading" id="hotel-information-policies">{translate(language, "Our policies")}</h2>
      <AdditionalPolicies language={language} />
    </section>
  </main>;
}

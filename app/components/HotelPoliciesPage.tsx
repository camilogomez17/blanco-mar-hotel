import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import PolicyTabs from "./PolicyTabs";
import HotelAmenities from "./HotelAmenities";
import FeaturedAmenities from "./FeaturedAmenities";
import ForYourStay from "./ForYourStay";
import AdditionalPolicies from "./AdditionalPolicies";



export default function Politicas({ language = "en" }: { language?: Locale }) {
  return <main className="template-page">
    <section className="template-page-hero">
      <p className="eyebrow">BLANCO MAR HOTEL</p>
      <h1>{translate(language, "Hotel policies")}</h1>
      <p>{translate(language, "Review the conditions for your stay.")}</p>
    </section>
    <section className="section-wrap hotel-policies-page">
      <HotelAmenities language={language} />
      <FeaturedAmenities language={language} />
      <ForYourStay language={language} />
      <h2 className="hotel-our-policies-heading">{translate(language, "Our policies")}</h2>
      <PolicyTabs language={language} />
      <AdditionalPolicies language={language} />
    </section>
  </main>;
}

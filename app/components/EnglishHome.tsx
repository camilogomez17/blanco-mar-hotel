"use client";
import type { Locale } from "../data/locales";
import { localizedPath } from "../data/locales";
import { email, emailHref, phoneDisplay, phoneHref } from "@/app/data/contact";
import { translate } from "../data/full-translations";

import BlueThreeBenefits from "./BlueThreeBenefits";
import HomeFaq from "./HomeFaq";
import TouristGuide from "./TouristGuide";

import { useState } from "react";
import { ServicesGrid } from "../en/components/ServicesGrid";
import PolicyTabs from "./PolicyTabs";

import HomeRoomCards from "./HomeRoomCards";
import Image from "next/image";
import { getHomePhotos } from "../data/gallery";



const tripAdvisor = "https://www.booking.com/hotel/co/caribe-mar.html"

function BookingLinks({ compact = false, language }: { compact?: boolean; language: Locale }) {
  return <div className={compact ? "booking-links compact" : "booking-links"}>
    <a className="button button-dark" href={tripAdvisor} target="_blank" rel="noreferrer">{translate(language, "Book on Booking.com")}{" "}<span>↗</span></a>
    <a className="button button-outline" href={"https://www.booking.com/hotel/co/caribe-mar.html"} target="_blank" rel="noreferrer">{translate(language, "Contact the hotel")}{" "}<span>↗</span></a>
  </div>;
}

export default function Home({ language = "en" }: { language?: Locale }) {
  const photos = getHomePhotos(language);
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [utilityTab, setUtilityTab] = useState<"reviews" | "contact" | "arrival">("reviews");
  const previous = () => setActive((current) => (current - 1 + photos.length) % photos.length);
  const next = () => setActive((current) => (current + 1) % photos.length);

  return (
    <main id="inicio" className="hotel-home">
      <section className="filmstrip-hero" id="galeria" aria-label={translate(language, "Hotel photo gallery")}>
        <div className="filmstrip-frame">
          <div className="filmstrip-track">
            {[-1, 0, 1].map((offset) => {
              const index = (active + offset + photos.length) % photos.length;
              const photo = photos[index];
              return <button key={offset} type="button" className={offset === 0 ? "filmstrip-slide is-current" : "filmstrip-slide"} onClick={() => offset < 0 ? previous() : offset > 0 ? next() : setShowAll(!showAll)} aria-label={`${translate(language, offset === 0 ? "Show featured photos" : "View photo")}: ${photo.name}`}>
                <Image width={photo.width} height={photo.height} src={photo.src} alt="" sizes="(max-width: 480px) 86vw, (max-width: 800px) 78vw, (max-width: 1097px) 70vw, 768px" loading={offset === 0 ? "eager" : "lazy"} />
              </button>;
            })}
          </div>
          <button className="filmstrip-arrow filmstrip-prev" type="button" onClick={previous} aria-label={translate(language, "Previous photo")}>‹</button>
          <button className="filmstrip-arrow filmstrip-next" type="button" onClick={next} aria-label={translate(language, "Next photo")}>›</button>
          <button className="filmstrip-count" type="button" onClick={() => setShowAll(!showAll)} aria-label={translate(language, "Show featured photos")}>{active + 1}/{photos.length}</button>
        </div>
        {showAll && <div className="filmstrip-thumbnails" aria-label={translate(language, "All photos")}>
          {photos.map((photo, index) => <button key={photo.src} type="button" className={active === index ? "filmstrip-thumb is-active" : "filmstrip-thumb"} onClick={() => setActive(index)} aria-label={`Seleccionar ${photo.name}`}><Image width={photo.width} height={photo.height} src={photo.src} alt="" sizes="(max-width: 800px) 50vw, 270px" loading="lazy" /></button>)}
        </div>}
      </section>

      <aside className="hotel-utility-rail" aria-label={translate(language, "Hotel information and contact")}>
        <div className="hotel-utility-inner">
          <div className="utility-reviews">
            <div className="tripadvisor-brand" aria-label="Booking.com">
              <svg className="tripadvisor-owl" viewBox="0 0 48 32" role="img" aria-label={translate(language, "Logotipo de Booking.com")}>
                <path d="M6 9 1 6l9-1C17 1 31 1 38 5l9 1-5 3c2 3 3 6 3 10a12 12 0 0 1-21 8A12 12 0 0 1 3 19c0-4 1-7 3-10Z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round"/>
                <circle cx="15" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                <circle cx="33" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                <circle cx="15" cy="18" r="3" fill="currentColor"/>
                <circle cx="33" cy="18" r="3" fill="currentColor"/>
                <path d="m21 26 3 4 3-4" fill="#ffca31" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <strong>Booking.com</strong>
            </div>
            <div className="tripadvisor-score" aria-label="Booking.com">
              <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span>
              <strong>↗</strong>
            </div>
            <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">{translate(language, "Read reviews ↗")}</a>
          </div>
          <div className="utility-contact">
            <div><strong>{translate(language, "Call")}</strong><a href={phoneHref}>{phoneDisplay}</a></div>
            <div><strong>{translate(language, "Email")}</strong><a href={emailHref}>{email}</a></div>
          </div>
          <div className="utility-times">
            <div><strong>{translate(language, "Check-in")}</strong><span>{translate(language, "3:00 p. m.")}</span></div>
            <span className="utility-time-arrow" aria-hidden="true">→</span>
            <div><strong>{translate(language, "Check-out")}</strong><span>{translate(language, "1:00 p. m.")}</span></div>
          </div>
        </div>
      </aside>

      <div className="hotel-utility-mobile" aria-label={translate(language, "Hotel information")}>
        <div className="hotel-utility-tabs" role="tablist" aria-label={translate(language, "Quick information")}>
          <button type="button" role="tab" id="utility-tab-reviews" aria-controls="utility-panel-reviews" aria-selected={utilityTab === "reviews"} className={utilityTab === "reviews" ? "is-active" : ""} onClick={() => setUtilityTab("reviews")}><span aria-hidden="true">☆</span>{translate(language, "Reviews")}</button>
          <button type="button" role="tab" id="utility-tab-contact" aria-controls="utility-panel-contact" aria-selected={utilityTab === "contact"} className={utilityTab === "contact" ? "is-active" : ""} onClick={() => setUtilityTab("contact")}><span aria-hidden="true">☎</span>{translate(language, "Contact")}</button>
          <button type="button" role="tab" id="utility-tab-arrival" aria-controls="utility-panel-arrival" aria-selected={utilityTab === "arrival"} className={utilityTab === "arrival" ? "is-active" : ""} onClick={() => setUtilityTab("arrival")}><span aria-hidden="true">◷</span>{translate(language, "Hours")}</button>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-reviews" role="tabpanel" aria-labelledby="utility-tab-reviews" hidden={utilityTab !== "reviews"}>
          <div className="utility-mobile-reviews"><strong>Booking.com</strong><span className="tripadvisor-circles" aria-label="Booking.com"><i/><i/><i/><i/><i/></span><strong>↗</strong><a href={tripAdvisor} target="_blank" rel="noopener noreferrer">{translate(language, "Read reviews ↗")}</a></div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-contact" role="tabpanel" aria-labelledby="utility-tab-contact" hidden={utilityTab !== "contact"}>
          <div className="utility-mobile-contact"><a href={phoneHref}>{translate(language, "Call")}: {phoneDisplay}</a><a href={emailHref}>{email}</a></div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-arrival" role="tabpanel" aria-labelledby="utility-tab-arrival" hidden={utilityTab !== "arrival"}>
          <div className="utility-mobile-times"><span><strong>{translate(language, "Check-in")}</strong> {translate(language, "3:00 p. m.")}</span><span aria-hidden="true">→</span><span><strong>{translate(language, "Check-out")}</strong> {translate(language, "1:00 p. m.")}</span></div>
        </div>
      </div>

      <div className="hotel-overview-split">
      <div className="hotel-overview-info">
      <section className="filmstrip-intro" aria-label={translate(language, "About Blanco Mar Hotel")}>
        <h2>Blanco Mar Hotel</h2>
        <p>{translate(language, "Blanco Mar Hotel is near the beach in El Rodadero, Santa Marta. Rooms have air conditioning, a private bathroom, and a flat-screen TV.")}</p><div className="home-intro-actions"><a className="button button-dark" href={localizedPath("rooms", language)}>{translate(language, "Explore rooms")}</a><a className="button button-outline" href={localizedPath("location", language)}>{translate(language, "View location")}</a></div>
      </section>

      </div>
      <section className="services-section" id="servicios"><ServicesGrid language={language} /></section>
      </div>

      <section className="intro section-wrap">
        <div className="intro-label"><span className="rule" /> BLANCO MAR HOTEL</div>
        <div className="intro-copy">
          <h1>{translate(language, "Discover El Rodadero.")}<br/><em>{translate(language, "Relax")}</em>{` ${translate(language, "at Blanco Mar Hotel.")}`}</h1>
          <div>
            <p className="lead">{translate(language, "Stay near the beach in El Rodadero, Santa Marta.")}</p>
            <p>{translate(language, "Blanco Mar Hotel is an ideal starting point for exploring the city and its surroundings. Discover our rooms and amenities, and contact the hotel directly to plan your stay.")}</p>
            <BookingLinks language={language} />
          </div>
        </div>
        <div className="hotel-facts">
          <div><span>{translate(language, "CHECK-IN")}</span><strong>{translate(language, "3:00 p. m.")}</strong></div>
          <div><span>{translate(language, "CHECK-OUT")}</span><strong>{translate(language, "1:00 p. m.")}</strong></div>
          <div><span>{translate(language, "LOCATION")}</span><strong>El Rodadero · Santa Marta</strong></div>
          <div><span>{translate(language, "BOOKINGS")}</span><strong><a href={tripAdvisor} target="_blank" rel="noreferrer">Booking.com ↗</a></strong></div>
        </div>
      </section>

      <HomeRoomCards language={language} />

      <BlueThreeBenefits language={language} />

      <section className="home-policies-section section-wrap" id="politicas">
        <div className="section-heading"><h2>{translate(language, "Policies")}</h2></div>
        <PolicyTabs language={language} />
        <div className="home-policies-more"><a className="button button-dark" href={localizedPath("policies", language)}>{translate(language, "View all policies")}</a></div>
      </section>

      <TouristGuide variant="home" language={language} />
      <HomeFaq language={language} />

    </main>
  );
}

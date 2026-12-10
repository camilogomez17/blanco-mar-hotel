import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { emailHref, phoneDisplay, phoneHref } from "@/app/data/contact";
import { tripAdvisor, whatsapp } from "../data/hotel";



const socialLinks = [
  { name: "Booking.com", href: tripAdvisor, icon: <path d="M4 5h8a3 3 0 0 1 2 1 3 3 0 0 1 2-1h4v14h-4a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4V5Zm2 2v10h6V7H6Zm10 0v10h2V7h-2Z" /> },
  { name: "Email", href: emailHref, icon: <path d="M2 5h20v14H2V5Zm2 2 8 6 8-6H4Zm16 10V9l-8 6-8-6v8h16Z" /> },
  { name: "Google Maps", href: "https://www.google.com/maps/dir/?api=1&destination=11.195237,-74.226814", icon: <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /> },
];

export default function HotelInformationContact({ language }: { language: Locale }) {
  const es = language === "es";

  return (
    <section className="services-page-contact" aria-label={es ? "Contacto del hotel" : translate(language, "Hotel contact")}>
      <div className="section-wrap hotel-information-contact">
        <div className="hotel-information-contact-channels">
          <a className="hotel-information-phone" href={phoneHref}>{phoneDisplay}</a>
          <ul className="hotel-information-socials">
            {socialLinks.map(({ name, href, icon }) => (
              <li key={name}>
                <a href={href} aria-label={translate(language, name)} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icon}</svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hotel-information-contact-actions">
          <a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">
            {es ? "Reservas" : translate(language, "Reservations")}
          </a>
          <a className="button button-outline" href={phoneHref}>
            {es ? "Contactar al hotel" : translate(language, "Contact the hotel")}
          </a>
        </div>
      </div>
    </section>
  );
}

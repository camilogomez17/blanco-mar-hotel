"use client";

import { emailHref } from "@/app/data/contact";
import brandLogo from "../../public/blanco-mar/brand.png";
import { expediaUrl, hotelsUrl } from "../data/hotel";
import LanguageChooser from "./LanguageChooser";
import StayCalendar from "./StayCalendar";
import HotelInformationContact from "./HotelInformationContact";
import { useEffect, useState } from "react";
import Image from 'next/image'
import { usePathname } from "next/navigation";

const tripAdvisor = "https://www.booking.com/hotel/co/caribe-mar.html";
const linktree = emailHref;
const mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=11.195237,-74.226814";
const address = "Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colombia";


export function SiteHeader() {
 const [menuOpen,setMenuOpen]=useState(false);
 const [rooms,setRooms]=useState(1);
 const [today,setToday]=useState("");
 const [checkIn,setCheckIn]=useState("");
 const [checkOut,setCheckOut]=useState("");
 function nextDay(date:string){
  const day=new Date(date+"T00:00:00Z");
  day.setUTCDate(day.getUTCDate()+1);
  return day.toISOString().slice(0,10);
 }
 useEffect(()=>{
  const timer=window.setTimeout(()=>{
   const date=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Bogota",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
   setToday(date);
   setCheckIn(date);
   setCheckOut(nextDay(date));
  },0);
  return ()=>window.clearTimeout(timer);
 },[]);
 const validDates=Boolean(today && checkIn && checkOut && checkIn>=today && checkOut>checkIn);
 return <>
      <header className="site-header">
        <div className="hotel-top-navigation"><button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
              <span></span><span></span><span></span>
            </button><LanguageChooser /></div>
        <div className="header-inner">
          <a className="brand" href="/en/" aria-label="Blanco Mar Hotel, go to homepage" onClick={() => setMenuOpen(false)}>
            <Image className="brand-logo" src={brandLogo} alt="" width={88} height={88} onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.nextElementSibling?.classList.remove("brand-fallback-hidden"); }} /><span className="brand-mark brand-fallback-hidden" aria-hidden="true">B<span>M</span></span>
            
          </a>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} id="main-navigation" aria-label="Main navigation">
            <a href="/en" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="/en/rooms" onClick={() => setMenuOpen(false)}>Rooms</a>
            <a href="/en/hotel-information" onClick={() => setMenuOpen(false)}>Hotel Information</a>
            <a href="/en/gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
            <a href="/en/location" onClick={() => setMenuOpen(false)}>Location</a>
            <a href="/en/contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <div className="header-actions">
            
            <a className="header-cta" href="https://www.booking.com/hotel/co/caribe-mar.html" target="_blank" rel="noopener noreferrer">Book <span aria-hidden="true">↗</span></a>
            
          </div>
        </div>
      </header>

      <section className="hotel-search-widget" aria-label="Stay inquiry">
        <div className="hotel-search-inner">
          <div className="hotel-search-identity">
            <h1>Blanco Mar Hotel</h1>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">{address} <span aria-hidden="true">↗</span></a>
          </div>
          <form className="hotel-search-form" onSubmit={event=>{
            event.preventDefault();
            if(validDates) window.open("https://www.booking.com/hotel/co/caribe-mar.html?checkin="+checkIn+"&checkout="+checkOut+"&no_rooms="+rooms,"_blank","noopener,noreferrer");
          }}>
            <StayCalendar locale="en-US" today={today} checkIn={checkIn} checkOut={checkOut} onCheckIn={date=>{
              setCheckIn(date);
              if(!checkOut || checkOut<=date) setCheckOut(nextDay(date));
            }} onCheckOut={setCheckOut}/>
            <label className="hotel-bed-choice">
              <span className="sr-only">Number of rooms</span>
              <select value={rooms} onChange={event=>setRooms(Number(event.target.value))}>
                {Array.from({length:16},(_,index)=>index+1).map(count=><option key={count} value={count}>{count} {count===1 ? "room" : "rooms"}</option>)}
              </select>
            </label>
            <button className="hotel-search-submit" type="submit" disabled={!validDates}>Check prices ↗</button>
          </form>
        </div>
        <p className="hotel-search-disclaimer">Dates are shown in Colombia local time. Confirm availability, rates and conditions directly with the hotel.</p>
      </section>

 </>;
}
export function SiteFooter() {
 const pathname = usePathname().replace(/\/$/, "") || "/";
 const home = "/en";
 const links = [["/en","Home"],["/en/rooms","Rooms"],["/en/hotel-information","Hotel Information"],["/en/gallery","Gallery"],["/en/location","Location"],["/en/contact","Contact"]];
 const current = links.find(([href]) => href === pathname);
 const policy = pathname === "/en/policies";
 const pageLabel = current?.[1] ?? (policy ? "Hotel policies" : pathname.split("/").filter(Boolean).pop()?.replace(/-/g, " "));
 return (
      <footer className="site-footer">
        <div className="footer-breadcrumbs">
          <nav aria-label="Breadcrumb" className="footer-breadcrumbs-inner">
            <ol>
              <li><a href="/en/location">Location</a></li>
              <li><span aria-hidden="true">/</span><a href="https://www.google.com/maps/dir/?api=1&destination=11.195237,-74.226814">Colombia</a></li>
              <li><span aria-hidden="true">/</span><a href="https://www.google.com/maps/dir/?api=1&destination=11.195237,-74.226814">Santa Marta</a></li>
              <li><span aria-hidden="true">/</span><a href={home} aria-current={pathname === home ? "page" : undefined}>Blanco Mar Hotel</a></li>
              {pathname !== home && pageLabel && <li><span aria-hidden="true">/</span><span aria-current="page">{pageLabel}</span></li>}
            </ol>
          </nav>
        </div>
        <div className="footer-inner">
          <div className="footer-split">
          <div className="footer-help">
            <h2>How can we help?</h2>
            <HotelInformationContact language="en" />
          </div>
          <div className="footer-main">
            <div className="footer-column">

              {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            </div>
            <div className="footer-column">

              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Book on Booking.com ↗</a>
              <a href="https://www.booking.com/hotel/co/caribe-mar.html" target="_blank" rel="noopener noreferrer">Book on Booking.com ↗</a>
              <a href={expediaUrl} target="_blank" rel="noopener noreferrer">View the hotel listing ↗</a>
              <a href={hotelsUrl} target="_blank" rel="noopener noreferrer">View another hotel listing ↗</a>
              <a href={linktree} target="_blank" rel="noopener noreferrer">Contact the hotel ↗</a>
              <a href="/en/policies">Hotel policies</a>
            </div>
            
          </div>
          </div>
          <div className="footer-bottom">
            <a href="/en/">Back to top ↑</a>
          </div>
        </div>
      </footer>
 );;
}

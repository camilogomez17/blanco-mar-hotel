"use client";

import { emailHref } from "@/app/data/contact";
import brandLogo from "../../public/blanco-mar/brand.png";
import { expediaUrl, hotelsUrl } from "../data/hotel";
import LanguageChooser from "./LanguageChooser";
import StayCalendar from "./StayCalendar";
import HotelInformationContact from "./HotelInformationContact";
import { useEffect, useState } from "react";
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';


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
        <div className="hotel-top-navigation"><button className="menu-toggle" type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
              <span></span><span></span><span></span>
            </button><LanguageChooser /></div>
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Blanco Mar Hotel, ir al inicio" onClick={() => setMenuOpen(false)}>
            <Image className="brand-logo" src={brandLogo} alt="" width={88} height={88} onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.nextElementSibling?.classList.remove("brand-fallback-hidden"); }} /><span className="brand-mark brand-fallback-hidden" aria-hidden="true">B<span>M</span></span>
          </Link>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} id="main-navigation" aria-label="Navegación principal">
            <Link href="/" onClick={() => setMenuOpen(false)}>Inicio</Link>
            <a href="/habitaciones" onClick={() => setMenuOpen(false)}>Habitaciones</a>
            <a href="/informacion-del-hotel" onClick={() => setMenuOpen(false)}>Información de Hotel</a>
            <a href="/galeria" onClick={() => setMenuOpen(false)}>Galería</a>
            <a href="/ubicacion" onClick={() => setMenuOpen(false)}>Ubicación</a>
            <a href="/contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
          </nav>
          <div className="header-actions">
            
            <a className="header-cta" href="https://www.booking.com/hotel/co/caribe-mar.html" target="_blank" rel="noopener noreferrer">Reservar <span aria-hidden="true">↗</span></a>
            
          </div>
        </div>
      </header>

      <section className="hotel-search-widget" aria-label="Consulta de estadía">
        <div className="hotel-search-inner">
          <div className="hotel-search-identity">
            <h1>Blanco Mar Hotel</h1>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">{address} <span aria-hidden="true">↗</span></a>
          </div>
          <form className="hotel-search-form" onSubmit={event=>{
            event.preventDefault();
            if(validDates) window.open("https://www.booking.com/hotel/co/caribe-mar.html?checkin="+checkIn+"&checkout="+checkOut+"&no_rooms="+rooms,"_blank","noopener,noreferrer");
          }}>
            <StayCalendar locale="es-CO" today={today} checkIn={checkIn} checkOut={checkOut} onCheckIn={date=>{
              setCheckIn(date);
              if(!checkOut || checkOut<=date) setCheckOut(nextDay(date));
            }} onCheckOut={setCheckOut}/>
            <label className="hotel-bed-choice">
              <span className="sr-only">Número de habitaciones</span>
              <select value={rooms} onChange={event=>setRooms(Number(event.target.value))}>
                {Array.from({length:16},(_,index)=>index+1).map(count=><option key={count} value={count}>{count} {count===1 ? "habitación" : "habitaciones"}</option>)}
              </select>
            </label>
            <button className="hotel-search-submit" type="submit" disabled={!validDates}>Consultar precios ↗</button>
          </form>
        </div>
        <p className="hotel-search-disclaimer">Fechas mostradas según la hora de Colombia. Confirma disponibilidad, tarifas y condiciones directamente con el hotel.</p>
      </section>

 </>;
}
export function SiteFooter() {
 const pathname = usePathname().replace(/\/$/, "") || "/";
 const home = "/";
 const links = [["/","Inicio"],["/habitaciones","Habitaciones"],["/informacion-del-hotel","Información de Hotel"],["/galeria","Galería"],["/ubicacion","Ubicación"],["/contacto","Contacto"]];
 const current = links.find(([href]) => href === pathname);
 const policy = pathname === "/politicas";
 const pageLabel = current?.[1] ?? (policy ? "Políticas del hotel" : pathname.split("/").filter(Boolean).pop()?.replace(/-/g, " "));
 return (
      <footer className="site-footer">
        <div className="footer-breadcrumbs">
          <nav aria-label="Ruta de navegación" className="footer-breadcrumbs-inner">
            <ol>
              <li><a href="/ubicacion">Ubicación</a></li>
              <li><span aria-hidden="true">/</span><a href="https://www.google.com/maps/dir/?api=1&destination=11.195237,-74.226814">Colombia</a></li>
              <li><span aria-hidden="true">/</span><a href="https://www.google.com/maps/dir/?api=1&destination=11.195237,-74.226814">Santa Marta</a></li>
              <li><span aria-hidden="true">/</span><Link href={home} aria-current={pathname === home ? "page" : undefined}>Blanco Mar Hotel</Link></li>
              {pathname !== home && pageLabel && <li><span aria-hidden="true">/</span><span aria-current="page">{pageLabel}</span></li>}
            </ol>
          </nav>
        </div>
        <div className="footer-inner">
          <div className="footer-split">
          <div className="footer-help">
            <h2>¿En qué podemos ayudar?</h2>
            <HotelInformationContact language="es" />
          </div>
          <div className="footer-main">
            <div className="footer-column">

              {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            </div>
            <div className="footer-column">

              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Reservar en Booking.com ↗</a>
              <a href="https://www.booking.com/hotel/co/caribe-mar.html" target="_blank" rel="noopener noreferrer">Reservar en Booking.com ↗</a>
              <a href={expediaUrl} target="_blank" rel="noopener noreferrer">Ver ficha del hotel ↗</a>
              <a href={hotelsUrl} target="_blank" rel="noopener noreferrer">Ver otra ficha del hotel ↗</a>
              <a href={linktree} target="_blank" rel="noopener noreferrer">Consultar al hotel ↗</a>
              <a href="/politicas">Políticas del hotel</a>
            </div>
            
          </div>
          </div>
          <div className="footer-bottom">
            <Link href="/">Volver arriba ↑</Link>
          </div>
        </div>
      </footer>
 );;
}

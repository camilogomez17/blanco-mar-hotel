"use client";

import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { useState } from "react";

type Language = Locale;
const policyContent = {
  es: [
    { title: "Tarifas y cargos", icon: "S/", body: "Los precios se expresan en pesos colombianos." },
    { title: "Familias y niños", icon: "♧", body: "No se ofrecen cunas." },
    { title: "Estacionamiento", icon: "P", rows: [["Parking / Estacionamiento", "Confirm availability / Confirma disponibilidad"]] },
    { title: "Mascotas", icon: "♧", body: "No se admiten mascotas." },
    { title: "Fumar", icon: "⊘", body: "Se puede aplicar una penalización por fumar en habitaciones para no fumadores." },
    { title: "Wi-Fi", icon: "⌁", body: "Wi-Fi gratuito en zonas comunes." },
  ],
  en: [
    { title: "Fees and charges", icon: "S/", body: "Prices are quoted in Colombian pesos." },
    { title: "Families and kids", icon: "♧", body: "Cribs are unavailable." },
    { title: "Parking", icon: "P", rows: [["Parking / Estacionamiento", "Confirm availability / Confirma disponibilidad"]] },
    { title: "Pets", icon: "♧", body: "Pets are not allowed." },
    { title: "Smoking", icon: "⊘", body: "A penalty may apply for smoking in non-smoking rooms." },
    { title: "Wi-Fi", icon: "⌁", body: "Free Wi-Fi in public areas." },
  ],
};

export default function PolicyTabs({ language }: { language: Language }) {
  const [active, setActive] = useState(0);
  const content = policyContent[language === "es" ? "es" : "en"];
  const policies = [...content.slice(1), content[0]];
  const policy = policies[active];
  return <section className="policy-tabs" aria-label={language === "es" ? "Políticas del hotel" : translate(language, "Hotel policies")}>
    <div className="policy-tabs-list" role="tablist" aria-label={language === "es" ? "Categorías de políticas" : translate(language, "Policy categories")}>
      {policies.map((item, index) => <button key={item.title} id={`policy-tab-${index}`} type="button" role="tab" aria-controls={`policy-panel-${index}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} className={active === index ? "policy-tab is-active" : "policy-tab"} onClick={() => setActive(index)}>
        <span className="policy-tab-icon" aria-hidden="true">{item.icon}</span><span>{translate(language, item.title)}</span>
      </button>)}
    </div>
    <div className="policy-tab-panel" role="tabpanel" id={`policy-panel-${active}`} aria-labelledby={`policy-tab-${active}`} tabIndex={0}>
      {"rows" in policy && policy.rows ? <dl className="policy-tab-rows">{policy.rows.map(([label, value]) => <div key={label}><dt>{translate(language, label)}</dt><dd>{translate(language, value)}</dd></div>)}</dl> : <p>{translate(language, policy.body ?? "")}</p>}
    </div>
  </section>;
}

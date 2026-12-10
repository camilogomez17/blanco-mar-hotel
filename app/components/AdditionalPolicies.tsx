import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { whatsapp } from "../data/hotel";

export default function AdditionalPolicies({ language }: { language: Locale }) {
  const es = language === "es";
  return (
    <div className="hotel-policy-note">
      <div className="hotel-policy-accordion">
        <details open>
          <summary>{es ? "Daños y/o Perjuicios" : translate(language, "Damage to hotel property")} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>
              {es
                ? "Consulta al hotel sobre posibles cargos. "
                : translate(language, "For questions about potential charges, contact the hotel. ")}
              <strong>{es ? "IMPORTANTE:" : translate(language, "IMPORTANT:")}</strong>{" "}
              {es
                ? "Confirma las políticas con recepción."
                : translate(language, "Confirm hotel policies with reception.")}
            </p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Cancelación" : translate(language, "Cancellation")} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "Las condiciones de cancelación pueden variar según la tarifa y las fechas de la reserva. Consulta tu confirmación para verificar las condiciones aplicables." : translate(language, "Cancellation terms may vary by rate and reservation dates. Review your confirmation for the applicable terms.")}</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">{es ? "Consultar con el hotel" : translate(language, "Contact the hotel")}</a>
          </div>
        </details>
        <details open>
          <summary>{es ? "Entrada/Salida" : translate(language, "Check-in/Check-out")} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <dl className="hotel-policy-accordion-rows">
              <div><dt>{es ? "Edad mínima para registrarse" : translate(language, "Minimum age to register")}</dt><dd>{es ? "18 años" : "18"}</dd></div>
              <div><dt>{es ? "Horario de entrada" : translate(language, "Check-in time")}</dt><dd>{es ? "3:00 p. m." : "3:00 p.m."}</dd></div>
              <div><dt>{es ? "Horario de salida" : translate(language, "Check-out time")}</dt><dd>{es ? "1:00 p. m." : "1:00 p.m."}</dd></div>
              <div><dt>{es ? "Cargo por salida anticipada" : translate(language, "Early checkout fee")}</dt><dd>{es ? "Consulta con recepción." : translate(language, "Check with reception.")}</dd></div>
              <div><dt>{es ? "Cargo por salida tardía" : translate(language, "Late checkout fee")}</dt><dd>{es ? "Consulta con recepción." : translate(language, "Confirm with reception.")}</dd></div>
            </dl>
          </div>
        </details>
        <details open>
          <summary>{es ? "Pago" : translate(language, "Payment")} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <dl className="hotel-policy-accordion-rows">
              <div>
                <dt>{es ? "Moneda" : translate(language, "Currency")}</dt>
                <dd>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0" role="list">
                    <li>{es ? "Pesos colombianos" : translate(language, "Colombian pesos")}</li>
                    <li>{es ? "Consulta la moneda de pago" : translate(language, "Confirm payment currency")}</li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>{es ? "Métodos de pago aceptados" : translate(language, "Accepted payment methods")}</dt>
                <dd>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0" role="list">
                    <li>{es ? "Consulta medios de pago con el hotel." : translate(language, "Confirm payment methods with the hotel.")}</li>


                    <li>{es ? "Efectivo" : translate(language, "Cash")}</li>
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </details>
      </div>
    </div>
  );
}

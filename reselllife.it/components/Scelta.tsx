"use client";

import Link from "next/link";
import { ACADEMY_URL, FORNITORI_URL } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

export default function Scelta() {
  return (
    <section className="sec scelta py-14 lg:py-24 relative overflow-hidden" id="scelta" aria-labelledby="scelta-h">
      <div className="wrap mx-auto px-4 max-w-7xl relative z-10">
        <div className="head">
          <p className="eyebrow">Scegli il tuo percorso</p>
          <h2 className="h" id="scelta-h">
            Da dove vuoi partire?
          </h2>
        </div>
        <div className="paths">
          <div className="path p1 flex flex-col">
            <div className="step-lbl">01 <span>TESTARE</span></div>
            <h3>Partire dai fornitori</h3>
            <p className="desc">Accedi ai pack di fornitori verificati e al Manuale Vinted per testare il mercato.</p>
            <ul className="checks flex-1">
              <li><i>–</i>6 pack disponibili per livello e categoria</li>
              <li><i>–</i>Nessun abbonamento</li>
            </ul>
            <Link
              href={FORNITORI_URL}
              onClick={() => trackEvent("fornitore_click")}
              className="btn btn-line mt-auto text-center block"
            >
              Vedi i fornitori disponibili
            </Link>
          </div>

          <div className="path p2">
            <div className="step-lbl">02 <span>COSTRUIRE</span> <span className="rec">CONSIGLIATO</span></div>
            <h3>Academy Resellife</h3>
            <p className="desc">Metodo completo, strumenti e supporto. Tutto in un posto solo.</p>
            <ul className="checks">
              <li><i>✓</i>Fornitori verificati</li>
              <li><i>✓</i>Bot Resellife incluso</li>
              <li><i>✓</i>Guide operative PDF</li>
              <li><i>✓</i>Community di oltre 700 persone</li>
              <li><i>✓</i>Supporto diretto</li>
              <li><i>✓</i>Un solo pagamento</li>
            </ul>
            <a
              href={ACADEMY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("academy_click")}
              className="w-full min-h-[52px] py-3.5 px-6 rounded-2xl bg-[#25D366] text-[#0A0A0A] font-poppins font-extrabold text-base uppercase tracking-wide inline-flex items-center justify-center gap-2 text-center"
            >
              CHIEDI INFO SU WHATSAPP
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

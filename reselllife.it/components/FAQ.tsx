"use client";

import { trackEvent } from "@/lib/analytics";

const faqs = [
  {
    q: "Serve esperienza?",
    a: "No. L'Academy parte dal presupposto che tu non abbia mai venduto nulla online. Il primo modulo è pensato esattamente per chi inizia da zero.",
  },
  {
    q: "Quanto capitale serve per iniziare?",
    a: "Si può partire con cifre piccole, anche poche decine di euro. Quanto serve dipende da cosa scegli di rivendere: dentro l'Academy trovi come impostare il primo acquisto in base al budget che hai.",
  },
  {
    q: "Che marketplace posso utilizzare?",
    a: "Il più usato è Vinted, ma l'Academy tratta anche Subito, eBay, Vinted Pro e altri marketplace di settore. Ogni fornitore ha i canali più adatti al tipo di prodotto.",
  },
  {
    q: "Come funziona il Bot?",
    a: "Il Bot Resellife scansiona continuamente il mercato e ti invia notifiche quando trova annunci sottovalutati o errori di prezzo da valutare rapidamente. È incluso nell'Academy.",
  },
  {
    q: "Cosa ricevo entrando nell'Academy?",
    a: "Accesso a: fornitori privati verificati (italiani e internazionali), Bot Resellife, guide operative PDF, community di oltre 700 persone e supporto diretto.",
  },
  {
    q: "Come funziona la chiamata conoscitiva?",
    a: "È un confronto gratuito da 15 minuti con il nostro team per capire da dove parti e quale percorso è più adatto alla tua situazione. Puoi prenotarla dopo aver fatto il quiz o scriverci direttamente su WhatsApp.",
  },
  {
    q: "Posso iniziare anche se studio o lavoro?",
    a: "Sì. Il reselling non ha orari fissi — puoi dedicarci il tempo che hai. Molte persone nella community lo fanno parallelamente a studio o lavoro.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-14 lg:py-20 bg-[#0A0A0E] relative"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-white/45 mb-2">
            06 · Chiarimenti
          </p>
          <h2
            id="faq-heading"
            style={{ fontFamily: "var(--font-anton), sans-serif" }}
            className="text-[clamp(1.85rem,6vw,3.1rem)] uppercase text-white leading-[1.14]"
          >
            DOMANDE FREQUENTI.
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group"
              onToggle={(e) => {
                if ((e.target as HTMLDetailsElement).open) {
                  trackEvent("faq_open", { question: faq.q.slice(0, 50) });
                }
              }}
            >
              <summary className="flex items-center justify-between gap-4 py-4 min-h-[52px] cursor-pointer text-white/90 font-poppins font-medium text-sm sm:text-base leading-snug hover:text-white transition-colors list-none [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <span
                  className="w-7 h-7 flex-shrink-0 rounded-lg border border-white/15 flex items-center justify-center text-white/60 text-base leading-none group-open:border-[#A78BFA] group-open:text-white transition-colors"
                  aria-hidden
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>

              <div className="faq-body pb-4 pr-8 text-sm text-white/70 font-poppins leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

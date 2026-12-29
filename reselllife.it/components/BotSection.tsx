"use client";

import Image from "next/image";
import { SHOW_BOT_SECTION } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

const PRICE_ERROR_SCREENS = [
  {
    id: "lacoste-650",
    src: "/bot/screen-1.webp",
    title: "Polo Lacoste Taglia S · 6,50 €",
    date: "19 mar 2026 · 04:57",
    sellerNote: "Venditore coperto",
    alt: "Notifica reale Telegram del Bot Resellife: Polo Lacoste appena postata a 6,50 euro",
  },
  {
    id: "ralph-lauren-2",
    src: "/bot/screen-2.webp",
    title: "Polo Ralph Lauren · 2,00 €",
    date: "21 mar 2026 · 09:14",
    sellerNote: "Venditore coperto",
    alt: "Notifica reale Telegram del Bot Resellife: Polo Ralph Lauren a 2 euro in Italia",
  },
  {
    id: "north-face-1",
    src: "/bot/screen-4.webp",
    title: "Gilet The North Face · 1,00 €",
    date: "21 mar 2026 · 02:17",
    sellerNote: "Venditore coperto",
    alt: "Notifica reale Telegram del Bot Resellife: Gilet The North Face a 1 euro",
  },
  {
    id: "adidas-samba-1",
    src: "/bot/screen-5.webp",
    title: "Adidas Samba · 1,00 €",
    date: "21 mar 2026 · 11:05",
    sellerNote: "Venditore coperto",
    alt: "Notifica reale Telegram del Bot Resellife: scarpe Adidas Samba a 1 euro",
  },
  {
    id: "ralph-dettaglio",
    src: "/bot/screen-3.webp",
    title: "Dettaglio scheda · Polo Ralph Lauren 2,00 €",
    date: "21 mar 2026 · 09:14",
    sellerNote: "Venditore coperto",
    alt: "Dettaglio scheda Bot Resellife: Polo Ralph Lauren taglia S a 2 euro",
  },
];

export default function BotSection() {
  if (!SHOW_BOT_SECTION) return null;

  return (
    <section
      id="bot"
      aria-labelledby="bot-h"
      className="py-14 lg:py-20 bg-[#0D0D12] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-white/45 mb-2">
            03 · Bot Resellife 24/7
          </p>
          <h2
            id="bot-h"
            style={{ fontFamily: "var(--font-anton), sans-serif" }}
            className="text-[clamp(1.85rem,6.2vw,3.3rem)] uppercase text-white leading-[1.14] mb-3"
          >
            IL TUO RADAR SUL MERCATO.
          </h2>
          <p className="font-poppins text-sm sm:text-base text-white/70 leading-relaxed">
            Il Bot monitora Vinted 24 ore su 24 e invia una notifica su Telegram
            appena esce un errore di prezzo o un articolo sottoprezzato. Scorri
            alcune catture reali.
          </p>
        </div>

        {/* Screen veri da scorrere col dito — data visibile, venditori coperti */}
        <div
          className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
          aria-label="Catture reali di errori di prezzo intercettati dal Bot"
        >
          {PRICE_ERROR_SCREENS.map((item) => (
            <figure
              key={item.id}
              onClick={() =>
                trackEvent("bot_notification_click", { id: item.id })
              }
              className="snap-start shrink-0 w-[68vw] max-w-[240px] sm:w-[235px] rounded-2xl border border-white/10 bg-[#13121A] overflow-hidden flex flex-col"
            >
              <div className="px-3 py-2 border-b border-white/[0.08] flex items-center justify-between gap-2 text-[11px] font-poppins">
                <span className="text-white/75 font-medium">{item.date}</span>
                <span className="text-white/45">{item.sellerNote}</span>
              </div>

              <div className="relative aspect-[9/15] w-full bg-[#0A0A0E]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="240px"
                  className="object-contain"
                />
              </div>

              <figcaption className="px-3 py-2.5 border-t border-white/[0.08] font-poppins text-xs font-semibold text-white/90 text-left">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-3 font-poppins text-xs text-white/55">
          Un errore di prezzo può essere annullato dal venditore.
        </p>
      </div>
    </section>
  );
}

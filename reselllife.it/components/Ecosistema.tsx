"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import {
  ACADEMY_URL,
  WHATSAPP_URL,
  QUIZ_URL,
  IS_QUIZ_EXTERNAL,
} from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

interface PillarItem {
  id: string;
  num: string;
  label: string;
  desc: string;
  href: string;
  ctaLabel: string;
  external?: boolean;
  img?: string;
  imgAlt?: string;
}

const pillars: PillarItem[] = [
  {
    id: "fornitori",
    num: "01",
    label: "Fornitori verificati",
    desc: "Contatti reali italiani e internazionali già testati: abbigliamento, sneakers, maglie sportive, profumi, elettronica e accessori.",
    img: "/ecosistema/fornitori-reale.webp",
    imgAlt: "Merce reale dei fornitori verificati Resellife",
    href: "/fornitori",
    ctaLabel: "Vedi i pack",
  },
  {
    id: "bot",
    num: "02",
    label: "Bot Resellife incluso",
    desc: "Il tuo radar sul mercato attivo 24/7 per intercettare annunci sottoprezzati ed errori di prezzo.",
    img: "/ecosistema/bot.webp",
    imgAlt: "Segnalazione del Bot Resellife",
    href: "/#bot",
    ctaLabel: "Guarda gli screen",
  },
  {
    id: "guide",
    num: "03",
    label: "Guide operative",
    desc: "Manuali pratici in PDF per impostare profilo, foto, descrizioni, prezzi e trattative.",
    img: "/ecosistema/guide.webp",
    imgAlt: "Copertina del Manuale Vinted 2026",
    href: "/fornitori#manuale-vinted",
    ctaLabel: "Scopri il manuale",
  },
  {
    id: "community",
    num: "04",
    label: "Community di oltre 700 persone",
    desc: "Confronto quotidiano con una community di oltre 700 persone che seguono lo stesso percorso.",
    href: "/#video",
    ctaLabel: "Ascolta le storie",
  },
  {
    id: "supporto",
    num: "05",
    label: "Supporto diretto",
    desc: "Rispondiamo direttamente noi su WhatsApp per aiutarti a sbloccare ogni dubbio operativo.",
    href: WHATSAPP_URL,
    ctaLabel: "Scrivici su WhatsApp",
    external: true,
  },
];

const ACADEMY_HIGHLIGHTS = [
  "Fornitori verificati inclusi",
  "Bot Resellife incluso",
  "Guide operative PDF",
  "Community di oltre 700 persone",
  "Supporto diretto su WhatsApp",
  "Un solo pagamento · Nessun abbonamento",
];

function WhatsAppDarkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Ecosistema() {
  const quizExternalProps = IS_QUIZ_EXTERNAL
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <section
      id="ecosistema"
      aria-labelledby="ecosistema-heading"
      className="py-14 lg:py-20 bg-[#0A0A0E] relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-8 lg:mb-10">
          <p className="text-white/45 font-poppins font-semibold text-xs uppercase tracking-[0.18em] mb-2">
            02 · L&apos;Academy
          </p>
          <h2
            id="ecosistema-heading"
            style={{ fontFamily: "var(--font-anton), sans-serif" }}
            className="text-[clamp(1.85rem,6.2vw,3.3rem)] uppercase text-white leading-[1.15] mb-3"
          >
            COSA C&apos;È NELL&apos;ACADEMY RESELLIFE.
          </h2>
          <p className="font-poppins text-sm sm:text-base text-white/70 leading-relaxed">
            Non è un semplice corso teorico: è un percorso pratico con
            fornitori, strumenti operativi e supporto quotidiano.
          </p>
        </div>

        {/* 5 Pillars */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
          {pillars.map((p) => (
            <Link
              key={p.id}
              href={p.href}
              {...(p.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group snap-center shrink-0 w-[80vw] sm:w-auto rounded-2xl border border-white/10 hover:border-white/25 bg-[#121118] p-4 flex flex-col transition-colors"
            >
              {p.img && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] mb-3.5 bg-[#0A0A0E]">
                  <Image
                    src={p.img}
                    alt={p.imgAlt ?? p.label}
                    fill
                    sizes="(max-width: 640px) 78vw, 340px"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              )}
              <span className="font-poppins text-xs font-semibold tracking-widest text-white/40 mb-1.5">
                {p.num}
              </span>
              <h3
                style={{ fontFamily: "var(--font-anton), sans-serif" }}
                className="text-xl uppercase text-white mb-1.5"
              >
                {p.label}
              </h3>
              <p className="font-poppins text-sm text-white/70 leading-relaxed flex-1">
                {p.desc}
              </p>
              <span className="mt-3.5 pt-3 border-t border-white/[0.08] inline-flex items-center justify-between text-xs font-poppins font-medium text-[#A78BFA] group-hover:text-white transition-colors">
                <span>{p.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        {/* Academy Action Box — nessun prezzo esposto, WhatsApp #25D366 con testo e icona scuri */}
        <div
          id="scelta"
          className="mt-8 rounded-2xl border border-white/14 bg-[#13121B] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-poppins font-semibold uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
                Percorso completo
              </p>
              <h3
                style={{ fontFamily: "var(--font-anton), sans-serif" }}
                className="text-[clamp(1.65rem,5vw,2.35rem)] uppercase text-white leading-[1.15] mb-2.5"
              >
                ACADEMY RESELLIFE
              </h3>
              <p className="font-poppins text-sm sm:text-base text-white/75 mb-4">
                Un solo pagamento. Nessun abbonamento, nessun costo nascosto.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ACADEMY_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-poppins text-sm text-white/85"
                  >
                    <Check className="w-4 h-4 text-[#A78BFA] shrink-0" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-2.5">
              <a
                href={ACADEMY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("academy_click")}
                className="w-full min-h-[52px] py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#0A0A0A] font-poppins font-extrabold text-sm uppercase tracking-wide inline-flex items-center justify-center gap-2.5 transition-colors"
              >
                <WhatsAppDarkIcon />
                <span>CHIEDI INFO SU WHATSAPP</span>
              </a>
              <Link
                href={QUIZ_URL}
                {...quizExternalProps}
                onClick={() => trackEvent("quiz_click_section")}
                className="w-full min-h-[50px] py-3 px-6 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins font-bold text-sm uppercase tracking-wide inline-flex items-center justify-center text-center transition-colors"
              >
                FAI IL QUIZ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

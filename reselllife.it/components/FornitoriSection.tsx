"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const bundles = [
  {
    src: "/fornitori/bundle-italiani.jpg",
    label: "Bundle Fornitori Italiani",
    desc: "Contatti diretti verificati in Italia per comunicazioni e spedizioni nazionali rapide.",
    tag: "Italia",
    href: "https://payhip.com/b/bekUq",
    price: "27,99 €",
  },
  {
    src: "/fornitori/bundle-internazionali.jpg",
    label: "Bundle Fornitori Internazionali",
    desc: "Contatti esteri testati dal team su abbigliamento, sneakers, maglie, profumi, tech e accessori.",
    tag: "Internazionale",
    href: "https://payhip.com/b/OIhY5",
    price: "34,99 €",
  },
  {
    src: "/fornitori/manuale-vinted.jpg",
    label: "Manuale Vinted 2026",
    desc: "Guida operativa in PDF per impostare profilo, foto, prezzi, descrizioni e trattative.",
    tag: "Guida PDF",
    href: "https://payhip.com/b/TIwXx",
    price: "14,99 €",
  },
];

export default function FornitoriSection() {
  return (
    <section
      id="fornitori"
      aria-labelledby="forn-h"
      className="py-14 lg:py-20 bg-[#0D0D12] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-xl">
            <p className="font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-white/45 mb-2">
              05 · I fornitori
            </p>
            <h2
              id="forn-h"
              style={{ fontFamily: "var(--font-anton), sans-serif" }}
              className="text-[clamp(1.85rem,6.2vw,3.3rem)] uppercase text-white leading-[1.14] mb-3"
            >
              NON PARTI DA ZERO. PARTI DA UNA BASE.
            </h2>
            <p className="font-poppins text-sm sm:text-base text-white/70 leading-relaxed">
              Non vuoi ancora il percorso completo? Puoi partire dai singoli
              pack di contatti verificati o dal Manuale Vinted per fare i primi
              test in autonomia.
            </p>
          </div>

          <Link
            href="/fornitori"
            className="self-start lg:self-auto min-h-[48px] py-3 px-5 rounded-xl bg-[#15141E] hover:bg-[#1D1B29] border border-white/15 hover:border-white/30 text-white font-poppins font-semibold text-sm uppercase tracking-wide inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <span>Vedi tutti i 6 pack</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 passaggi d'acquisto */}
        <div className="mb-6 rounded-2xl bg-[#13121A] border border-white/10 p-4 sm:p-5">
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm font-poppins text-white/80">
            <li className="flex items-center gap-2.5">
              <span className="font-semibold text-xs text-[#A78BFA] tracking-wider">
                01
              </span>
              <span>Scegli il pack adatto al tuo punto di partenza</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="font-semibold text-xs text-[#A78BFA] tracking-wider">
                02
              </span>
              <span>Completi l&apos;acquisto sicuro su Payhip</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="font-semibold text-xs text-[#A78BFA] tracking-wider">
                03
              </span>
              <span>Ricevi subito i file PDF via email, senza attese</span>
            </li>
          </ol>
        </div>

        {/* Cards pack */}
        <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
          {bundles.map((b) => (
            <a
              key={b.href}
              href={b.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("fornitore_click")}
              className="group snap-start shrink-0 w-[80vw] sm:w-[320px] md:w-auto rounded-2xl bg-[#13121A] border border-white/10 hover:border-white/25 overflow-hidden flex flex-col transition-colors"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#0A0A0E]">
                <Image
                  src={b.src}
                  alt={b.label}
                  fill
                  sizes="(max-width: 768px) 80vw, 33vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 border border-white/15 font-poppins text-[11px] font-semibold uppercase tracking-wider text-white/90">
                  {b.tag}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <h3 className="font-poppins font-semibold text-base text-white leading-snug">
                    {b.label}
                  </h3>
                  <span
                    style={{ fontFamily: "var(--font-anton), sans-serif" }}
                    className="text-xl text-white leading-none pt-0.5 whitespace-nowrap shrink-0"
                  >
                    {b.price}
                  </span>
                </div>
                <p className="font-poppins text-sm text-white/65 leading-relaxed flex-1">
                  {b.desc}
                </p>
                <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-poppins font-semibold text-[#A78BFA] group-hover:text-white transition-colors">
                  <span>Acquista su Payhip</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Coaching row */}
        <Link
          href="/fornitori#coaching"
          onClick={() => trackEvent("coaching_click_home")}
          className="group mt-6 rounded-2xl bg-[#13121A] border border-white/10 hover:border-white/25 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
        >
          <div>
            <p className="font-poppins text-xs font-semibold uppercase tracking-wider text-[#A78BFA] mb-1">
              Percorso affiancato
            </p>
            <h3
              style={{ fontFamily: "var(--font-anton), sans-serif" }}
              className="text-xl sm:text-2xl uppercase text-white leading-[1.15] mb-1.5"
            >
              LAVORA CON IL TEAM RESELLIFE
            </h3>
            <p className="font-poppins text-sm text-white/70 leading-relaxed max-w-2xl">
              Un percorso su misura di reselling, dropshipping o drop branding
              costruito insieme al team sui nostri fornitori.
            </p>
          </div>
          <span className="self-start sm:self-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-white/[0.07] group-hover:bg-white/[0.14] border border-white/15 text-white font-poppins font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0">
            <span>Scopri il coaching</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}

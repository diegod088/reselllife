import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BuyButton from "@/components/BuyButton";
import {
  ACADEMY_URL,
  CALENDLY_URL,
  COACHING_APPLY_URL,
  QUIZ_URL,
  IS_QUIZ_EXTERNAL,
  WHATSAPP_URL,
  SITE_URL,
} from "@/lib/config";
import { products } from "@/lib/fornitori";

const fmt = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

export const metadata: Metadata = {
  title: "Fornitori | Resellife Academy",
  description:
    "Pack di fornitori italiani e internazionali testati dal team Resellife, più il manuale Vinted. Scegli il pack adatto a te.",
  alternates: {
    canonical: `${SITE_URL}/fornitori`,
  },
  openGraph: {
    url: `${SITE_URL}/fornitori`,
    description:
      "Pack di fornitori italiani e internazionali testati dal team Resellife, più il manuale Vinted. Scegli il pack adatto a te.",
  },
};

export default function FornitoriPage() {
  return (
    <>
      <Navbar academyUrl={ACADEMY_URL} />
      <main id="main-content" className="min-h-screen bg-[#0A0A0E]">
        {/* Header sobrio */}
        <section className="pt-28 pb-10 lg:pt-32 lg:pb-14 bg-[#0D0D12] border-b border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-[#A78BFA] mb-2">
              Catalogo digitale · Consegna immediata
            </p>
            <h1
              style={{ fontFamily: "var(--font-anton), sans-serif" }}
              className="text-[clamp(1.95rem,6.2vw,3.6rem)] uppercase text-white leading-[1.14] mb-3.5"
            >
              I FORNITORI RESELLIFE.
            </h1>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl">
              Contatti diretti testati dal team Resellife e guide operative in
              PDF, acquistabili singolarmente senza abbonamento.
            </p>
          </div>
        </section>

        {/* Grid prodotti */}
        <section aria-labelledby="prodotti-heading" className="py-12 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Passaggi di acquisto */}
            <div className="mb-10 rounded-2xl bg-[#13121A] border border-white/10 p-4 sm:p-5">
              <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm font-poppins text-white/80">
                <li className="flex items-center gap-2.5">
                  <span className="font-semibold text-xs text-[#A78BFA] tracking-wider">
                    01
                  </span>
                  <span>Scegli il pack più adatto a te</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="font-semibold text-xs text-[#A78BFA] tracking-wider">
                    02
                  </span>
                  <span>Paghi in sicurezza su Payhip</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="font-semibold text-xs text-[#A78BFA] tracking-wider">
                    03
                  </span>
                  <span>Ricevi subito i file via email, nessuna attesa</span>
                </li>
              </ol>
            </div>

            <h2 id="prodotti-heading" className="sr-only">
              Pack disponibili
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product, idx) => {
                const priceFormatted = fmt.format(product.price);
                const savings = product.compareAtPrice
                  ? fmt.format(product.compareAtPrice - product.price)
                  : null;

                return (
                  <article
                    key={product.id}
                    id={product.id}
                    className={`scroll-mt-24 bg-[#121118] rounded-2xl overflow-hidden flex flex-col border ${product.featured
                        ? "border-white/30"
                        : "border-white/10"
                      }`}
                  >
                    {product.featured && (
                      <div className="bg-[#1D1A2B] border-b border-white/10 px-4 py-1.5 flex items-center justify-between">
                        <span className="text-white/90 text-[11px] font-poppins font-semibold uppercase tracking-wider">
                          Pack più completo
                        </span>
                      </div>
                    )}

                    <div className="relative aspect-square w-full bg-[#0A0A0E] overflow-hidden">
                      {product.image && (
                        <Image
                          src={product.image}
                          alt={`Copertina ${product.title}`}
                          fill
                          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px"
                          className="object-cover"
                          priority={idx === 0}
                          fetchPriority={idx === 0 ? "high" : "auto"}
                        />
                      )}
                    </div>

                    <div className="p-5 flex flex-col gap-3.5 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-poppins font-semibold text-white text-base leading-snug">
                          {product.title}
                        </h3>
                        <span
                          style={{ fontFamily: "var(--font-anton), sans-serif" }}
                          className="text-2xl text-white leading-none pt-0.5 whitespace-nowrap shrink-0"
                        >
                          {priceFormatted}
                        </span>
                      </div>

                      {product.compareAtPrice && (
                        <div className="flex items-baseline gap-2">
                          <span className="text-white/40 line-through text-xs">
                            {fmt.format(product.compareAtPrice)}
                          </span>
                          <span className="text-[#A78BFA] text-xs font-medium">
                            Risparmi {savings}
                          </span>
                        </div>
                      )}

                      <p className="text-white/65 text-sm leading-relaxed">
                        {product.description}
                      </p>

                      {product.includes.length > 0 && (
                        <ul className="space-y-1.5 pt-1">
                          {product.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs sm:text-sm text-white/80"
                            >
                              <Check
                                size={15}
                                className="text-[#A78BFA] mt-0.5 flex-shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-auto pt-3">
                        <BuyButton
                          url={product.url}
                          productId={product.id}
                          price={product.price}
                          label="Acquista su Payhip"
                          ariaLabel={`Acquista ${product.title} a ${priceFormatted}`}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="text-white/45 text-xs sm:text-sm text-center mt-8 max-w-2xl mx-auto leading-relaxed">
              Prodotti digitali. Pagamento sicuro tramite Payhip e consegna
              immediata via email subito dopo l&apos;acquisto.{" "}
              <Link
                href="/condizioni-generali"
                className="text-white/75 underline underline-offset-2 hover:text-white"
              >
                Condizioni generali di vendita
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Coaching */}
        <section
          id="coaching"
          aria-labelledby="coaching-heading"
          className="py-12 lg:py-20 bg-[#0D0D12] border-y border-white/[0.08]"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-12">
              <div className="relative w-full max-w-[280px] aspect-square rounded-2xl overflow-hidden bg-[#0A0A0E] border border-white/10 flex-shrink-0">
                <Image
                  src="/fornitori/coaching.jpg"
                  alt="Percorso coaching con il team Resellife"
                  fill
                  sizes="280px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-3.5">
                <p className="font-poppins text-xs font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
                  Percorso su misura
                </p>
                <h2
                  id="coaching-heading"
                  style={{ fontFamily: "var(--font-anton), sans-serif" }}
                  className="text-[clamp(1.75rem,4.5vw,2.7rem)] uppercase text-white leading-[1.14]"
                >
                  LAVORA CON IL TEAM RESELLIFE.
                </h2>
                <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                  Un percorso affiancato di reselling, dropshipping o drop
                  branding, costruito sui nostri fornitori insieme al team.
                </p>
                <div className="pt-1">
                  <a
                    href={COACHING_APPLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] py-3 px-6 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins font-bold text-sm uppercase tracking-wide inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Candidati ora</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Domande / Quiz & WhatsApp */}
        <section
          aria-labelledby="chiamata-heading"
          className="py-12 lg:py-20 bg-[#0A0A0E]"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-white/12 bg-[#13121B] p-6 sm:p-8 text-center">
              <h2
                id="chiamata-heading"
                style={{ fontFamily: "var(--font-anton), sans-serif" }}
                className="text-[clamp(1.7rem,5vw,2.4rem)] uppercase text-white mb-3 leading-[1.14]"
              >
                NON SAI QUALE PACK SCEGLIERE?
              </h2>
              <p className="text-white/70 leading-relaxed mb-6 text-sm sm:text-base max-w-lg mx-auto">
                Fai il quiz in 60 secondi per capire da dove partire oppure
                scrivici direttamente su WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
                <Link
                  href={QUIZ_URL}
                  {...(IS_QUIZ_EXTERNAL
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex-1 min-h-[50px] py-3 px-6 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins font-bold text-sm uppercase inline-flex items-center justify-center transition-colors"
                >
                  FAI IL QUIZ
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[50px] py-3 px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#0A0A0A] font-poppins font-extrabold text-sm uppercase inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="19"
                    height="19"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>SCRIVICI SU WHATSAPP</span>
                </a>
              </div>
              <div className="mt-3">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[40px] px-3 text-xs text-white/55 hover:text-white underline underline-offset-2"
                >
                  Oppure prenota una chiamata gratuita con il team →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

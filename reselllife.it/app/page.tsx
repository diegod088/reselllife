import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  SITE_URL,
  QUIZ_URL,
  IS_QUIZ_EXTERNAL,
  ACADEMY_URL,
  CALENDLY_URL,
  WHATSAPP_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_E164,
  SHOW_BONUS_WHEEL,
} from "@/lib/config";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Metodo from "@/components/Metodo";
import Ecosistema from "@/components/Ecosistema";
import BotSection from "@/components/BotSection";
import VideoSection from "@/components/VideoSection";
import FornitoriSection from "@/components/FornitoriSection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import BonusWheel from "@/components/BonusWheel";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Resellife Academy",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE_E164,
      sameAs: [
        "https://www.instagram.com/resellife_/",
        "https://www.tiktok.com/@_resellife._",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE_E164,
        url: "https://wa.me/393398420279",
        availableLanguage: ["Italian"],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Serve esperienza per iniziare?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. L'Academy parte dal presupposto che tu non abbia mai venduto nulla online. Il primo modulo è pensato esattamente per chi inizia da zero.",
          },
        },
        {
          "@type": "Question",
          name: "Quanto capitale iniziale mi serve?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Si può partire con cifre piccole, anche poche decine di euro. Quanto serve dipende da cosa scegli di rivendere.",
          },
        },
        {
          "@type": "Question",
          name: "Il Bot è incluso nell'Academy?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sì, l'accesso al Bot Resellife è incluso nell'Academy.",
          },
        },
        {
          "@type": "Question",
          name: "Cosa ricevo entrando nell'Academy?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Accesso a fornitori privati verificati italiani e internazionali, Bot Resellife, guide operative PDF, community di oltre 700 persone e supporto diretto.",
          },
        },
      ],
    },
  ],
};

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

export default function HomePage() {
  const quizExternalProps = IS_QUIZ_EXTERNAL
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar academyUrl={ACADEMY_URL} />

      <main id="main-content">
        {/* 1. Titolo, video corto, "FAI IL QUIZ" */}
        <Hero />

        {/* 2. Metodo in 3 passi */}
        <Metodo />

        {/* 3. Cosa c'è nell'Academy */}
        <Ecosistema />

        {/* 4. Bot con screen veri */}
        <BotSection />

        {/* 5. Video (saluti e testimonianze) */}
        <VideoSection />

        {/* 6. Fornitori */}
        <FornitoriSection />

        {/* 7. FAQ e chiusura con quiz e WhatsApp */}
        <FAQ />

        <section
          id="cta-finale"
          aria-labelledby="cta-finale-heading"
          className="pb-16 pt-4 lg:pb-24 bg-[#0A0A0E]"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-white/14 bg-[#13121B] p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <p className="font-poppins text-xs font-semibold uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
                    Ti bastano 60 secondi · 6 domande
                  </p>
                  <h2
                    id="cta-finale-heading"
                    style={{ fontFamily: "var(--font-anton), sans-serif" }}
                    className="text-[clamp(1.85rem,6.2vw,3.1rem)] uppercase text-white mb-3 leading-[1.14]"
                  >
                    SCOPRI DA DOVE PARTIRE.
                  </h2>
                  <p className="text-white/75 font-poppins text-sm sm:text-base leading-relaxed">
                    Rispondi a 6 domande rapide per capire il percorso più
                    adatto al tuo punto di partenza, oppure scrivici
                    direttamente su WhatsApp.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-2.5">
                  <Link
                    href={QUIZ_URL}
                    {...quizExternalProps}
                    id="cta-quiz-finale"
                    className="w-full min-h-[52px] py-3.5 px-6 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins font-bold text-sm uppercase tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>FAI IL QUIZ</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="cta-whatsapp-finale"
                    className="w-full min-h-[52px] py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#0A0A0A] font-poppins font-extrabold text-sm uppercase tracking-wide inline-flex items-center justify-center gap-2.5 transition-colors"
                  >
                    <WhatsAppDarkIcon />
                    <span>SCRIVICI SU WHATSAPP</span>
                  </a>

                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center justify-center min-h-[40px] px-2 font-poppins text-xs text-white/60 hover:text-white underline underline-offset-2"
                  >
                    Oppure prenota una chiamata gratuita con il team →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {SHOW_BONUS_WHEEL && <BonusWheel />}
    </>
  );
}

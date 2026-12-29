import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  SITE_URL,
  CONTACT_EMAIL,
  GA4_ID,
  META_PIXEL_ID,
  TIKTOK_PIXEL_ID,
  HAS_TRACKING_COOKIES,
} from "@/lib/config";

export const metadata: Metadata = {
  title: "Informativa sui Cookie | Resellife Academy",
  description:
    "Informativa sull'uso dei cookie e degli strumenti di archiviazione locale su resellife.it ai sensi del GDPR e delle Linee guida del Garante Privacy.",
  alternates: {
    canonical: `${SITE_URL}/informativa-sui-cookie`,
  },
};

export default function CookiePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-notte pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center min-h-[44px] mb-6 text-sm text-viola hover:text-viola-hover underline underline-offset-2"
          >
            ← Torna alla home
          </Link>

          <h1 className="font-anton text-[clamp(1.85rem,6vw,3.1rem)] uppercase text-testo mb-6 leading-[1.15]">
            Informativa sui Cookie
          </h1>

          <div className="space-y-6 text-sm sm:text-base text-testo/80 leading-relaxed font-poppins">
            <p className="text-xs text-testo/45">
              Ultimo aggiornamento: 18 dicembre 2026
            </p>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                1. Cookie e archiviazione tecnica (sempre attivi)
              </h2>
              <p>
                Questo sito utilizza strumenti tecnici di archiviazione locale
                (localStorage del browser) strettamente necessari per ricordare
                le tue scelte e garantire il corretto funzionamento delle pagine
                e del quiz, senza tracciare la navigazione su altri siti:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>
                  <code>rl_cookie_consent</code> — memorizza la preferenza
                  espressa sul banner cookie;
                </li>
                <li>
                  <code>resellifeQuizCompleted</code> e{" "}
                  <code>resellifeQuizAnswers</code> — permettono di visualizzare
                  l&apos;esito del quiz senza dover ricompilare tutte le domande
                  (cancellabili in qualsiasi momento cliccando su &ldquo;Rifai
                  il quiz&rdquo;).
                </li>
              </ul>
              <p className="mt-2">
                I caratteri tipografici del sito sono ospitati localmente dal
                nostro server (nessuna connessione automatica a Google Fonts
                durante la navigazione).
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                2. Cookie statistici e di marketing
              </h2>
              {HAS_TRACKING_COOKIES ? (
                <>
                  <p>
                    Esclusivamente previo consenso esplicito dell&apos;utente
                    tramite il banner cookie, sul sito vengono attivati i
                    seguenti strumenti di terze parti:
                  </p>
                  <ul className="list-disc pl-5 mt-2 space-y-2">
                    {GA4_ID && (
                      <li>
                        <strong>Google Analytics 4</strong> (Google Ireland
                        Limited) — analisi statistica aggregata delle visite al
                        sito.
                      </li>
                    )}
                    {META_PIXEL_ID && (
                      <li>
                        <strong>Meta Pixel</strong> (Meta Platforms Ireland
                        Limited) — misurazione dell&apos;efficacia delle
                        campagne pubblicitarie su Instagram e Facebook.
                      </li>
                    )}
                    {TIKTOK_PIXEL_ID && (
                      <li>
                        <strong>TikTok Pixel</strong> (TikTok Technology
                        Limited) — misurazione delle conversioni delle campagne
                        su TikTok.
                      </li>
                    )}
                  </ul>
                  <p className="mt-2">
                    Nessuno di questi script viene caricato prima del clic su
                    &ldquo;Accetta&rdquo;.
                  </p>
                </>
              ) : (
                <p>
                  <strong>
                    Attualmente sul sito non sono attivi cookie di
                    profilazione, marketing o analisi statistica di terze parti
                  </strong>{" "}
                  (nessun tracciamento pubblicitario attivo). Qualora in futuro
                  venissero attivati strumenti statistici o pubblicitari, questa
                  sezione verrà aggiornata automaticamente e verrà richiesto il
                  preventivo consenso tramite l&apos;apposito banner.
                </p>
              )}
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                3. Come gestire o revocare le preferenze
              </h2>
              <p>
                Puoi rivedere o modificare in ogni momento la tua scelta
                cliccando sulla voce{" "}
                <strong>&ldquo;Preferenze cookie&rdquo;</strong> presente nel
                footer di ogni pagina del sito, oppure cancellando i cookie e i
                dati dei siti dalle impostazioni del tuo browser. Per qualsiasi
                domanda puoi scrivere a{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-viola underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

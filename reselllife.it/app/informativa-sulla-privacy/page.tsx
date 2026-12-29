import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  SITE_URL,
  WHATSAPP_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
} from "@/lib/config";

export const metadata: Metadata = {
  title: "Informativa sulla Privacy | Resellife Academy",
  description:
    "Informativa sul trattamento dei dati personali ai sensi dell'art. 13 del GDPR (Regolamento UE 2016/679) per il sito e il quiz di Resellife Academy.",
  alternates: {
    canonical: `${SITE_URL}/informativa-sulla-privacy`,
  },
};

export default function PrivacyPage() {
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
            Informativa sulla Privacy
          </h1>

          <div className="space-y-6 text-sm sm:text-base text-testo/80 leading-relaxed font-poppins">
            <p className="text-xs text-testo/45">
              Ai sensi dell&apos;art. 13 del Regolamento (UE) 2016/679 (GDPR) —
              Ultimo aggiornamento: 18 dicembre 2026
            </p>

            {/* Nota per il Titolare: inserire qui nome completo / ragione sociale, sede e P.IVA appena comunicati */}
            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                1. Titolare del trattamento
              </h2>
              <p>
                Il Titolare del trattamento dei dati personali raccolti tramite{" "}
                <strong>resellife.it</strong> e il relativo quiz orientativo è{" "}
                <strong>Resellife Academy</strong>.
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>
                  Email per informazioni e richieste privacy:{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-viola underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  Telefono e WhatsApp:{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-viola underline"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                2. Dati raccolti
              </h2>
              <p>Trattiamo esclusivamente i dati strettamente necessari:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>
                  <strong>Dati tecnici di navigazione:</strong> indirizzo IP,
                  tipo di browser e log tecnici generati automaticamente dal
                  server di hosting per erogare il sito in sicurezza.
                </li>
                <li>
                  <strong>Dati forniti volontariamente nel Quiz:</strong> nome,
                  indirizzo email, numero di telefono e le risposte alle 6
                  domande orientative (esperienza pregressa, tempo disponibile,
                  obiettivo, fascia di budget iniziale, ostacolo principale,
                  fascia d&apos;età).
                </li>
                <li>
                  <strong>Dati di contatto diretto o acquisto:</strong> i dati
                  comunicati dall&apos;utente qualora avvii spontaneamente una
                  conversazione su WhatsApp, prenoti un colloquio su Calendly o
                  acquisti un prodotto digitale su Payhip.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                3. Finalità e base giuridica del trattamento
              </h2>
              <ul className="list-disc pl-5 mt-2 space-y-2">
                <li>
                  <strong>
                    Erogazione dell&apos;esito del quiz e ricontatto su
                    richiesta dell&apos;utente (art. 6, par. 1, lett. b GDPR):
                  </strong>{" "}
                  i dati inseriti nel modulo al termine del quiz sono utilizzati{" "}
                  <strong>
                    esclusivamente per mostrare il risultato orientativo e
                    ricontattare l&apos;utente che lo richiede inviando il
                    modulo
                  </strong>
                  , per rispondere alle sue domande sul percorso. Non inviamo
                  newsletter promozionali o comunicazioni commerciali
                  generalizzate a chi compila il modulo senza un separato ed
                  esplicito consenso.
                </li>
                <li>
                  <strong>
                    Gestione degli acquisti e adempimenti di legge (art. 6, par.
                    1, lett. b e c GDPR):
                  </strong>{" "}
                  consegna dei prodotti digitali acquistati tramite Payhip,
                  assistenza post-vendita e adempimento degli obblighi fiscali e
                  contabili.
                </li>
                <li>
                  <strong>
                    Sicurezza e funzionamento tecnico del sito (art. 6, par. 1,
                    lett. f GDPR):
                  </strong>{" "}
                  legittimo interesse del Titolare a mantenere il sito sicuro e
                  funzionante.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                4. Servizi e destinatari dei dati
              </h2>
              <p>
                I dati personali non vengono mai venduti né ceduti a terzi per
                finalità di marketing altrui. Per il funzionamento tecnico del
                sito e dei servizi richiesti dall&apos;utente ci avvaliamo di:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>
                  <strong>Fornitore di hosting web</strong> per l&apos;erogazione
                  sicura delle pagine di resellife.it;
                </li>
                <li>
                  <strong>Google Ireland Limited (Google Workspace / Google Sheets)</strong>{" "}
                  per la raccolta e gestione organizzata delle richieste inviate
                  tramite il modulo del quiz;
                </li>
                <li>
                  <strong>Payhip Ltd</strong> per il checkout e la consegna
                  immediata via email dei pack digitali acquistati;
                </li>
                <li>
                  <strong>Calendly LLC</strong> e{" "}
                  <strong>WhatsApp Ireland Limited</strong>, esclusivamente
                  quando l&apos;utente sceglie di prenotare un appuntamento o
                  scriverci in chat.
                </li>
              </ul>
              <p className="mt-2">
                Qualora alcuni fornitori trattino dati in Paesi extra-SEE (es.
                Stati Uniti), il trasferimento avviene sulla base del{" "}
                <em>EU-US Data Privacy Framework</em> o delle Clausole
                Contrattuali Standard approvate dalla Commissione Europea (artt.
                45–46 GDPR).
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                5. Periodo di conservazione
              </h2>
              <p>
                I dati inviati tramite il quiz o richieste informative sono
                conservati per il tempo necessario a dare riscontro
                all&apos;utente e comunque per un periodo massimo di{" "}
                <strong>24 mesi dall&apos;ultimo contatto</strong>, salvo
                richiesta anticipata di cancellazione. I dati relativi agli
                acquisti sono conservati per i termini previsti dalla normativa
                fiscale applicabile.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                6. Diritti dell&apos;interessato
              </h2>
              <p>
                Ai sensi degli artt. 15–22 del GDPR hai il diritto di chiedere
                in qualsiasi momento l&apos;accesso ai tuoi dati, la rettifica,
                la cancellazione, la limitazione o l&apos;opposizione al
                trattamento, nonché la portabilità dei dati, scrivendo a{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-viola underline"
                >
                  {CONTACT_EMAIL}
                </a>
                . Hai inoltre sempre il diritto di proporre reclamo al{" "}
                <strong>Garante per la protezione dei dati personali</strong> (
                <a
                  href="https://www.garanteprivacy.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-viola underline"
                >
                  www.garanteprivacy.it
                </a>
                ).
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                7. Cookie e archiviazione locale
              </h2>
              <p>
                Per tutti i dettagli sull&apos;utilizzo di cookie e strumenti di
                archiviazione tecnica consulta la nostra{" "}
                <Link
                  href="/informativa-sui-cookie"
                  className="text-viola underline"
                >
                  Informativa sui Cookie
                </Link>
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

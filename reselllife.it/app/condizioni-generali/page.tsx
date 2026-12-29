import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WithdrawalOnlineBox from "@/components/WithdrawalOnlineBox";
import {
  SITE_URL,
  WHATSAPP_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
} from "@/lib/config";

export const metadata: Metadata = {
  title: "Condizioni generali di vendita | Resellife Academy",
  description:
    "Condizioni generali di vendita dei prodotti digitali e servizi formativi di Resellife Academy: consegna, pagamenti, diritto di recesso e assistenza.",
  alternates: {
    canonical: `${SITE_URL}/condizioni-generali`,
  },
};

export default function CondizioniGeneraliPage() {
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
            Condizioni generali di vendita
          </h1>

          <div className="space-y-6 text-sm sm:text-base text-testo/80 leading-relaxed font-poppins">
            <p className="text-xs text-testo/45">
              Ultimo aggiornamento: 18 dicembre 2026
            </p>

            {/* Nota per il Titolare: inserire qui nome completo / ragione sociale, sede e P.IVA appena comunicati */}
            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                1. Venditore e contatti ufficiali
              </h2>
              <p>
                I prodotti e i percorsi presentati su <strong>resellife.it</strong>{" "}
                sono offerti da <strong>Resellife Academy</strong>.
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>
                  Email assistenza e comunicazioni legali:{" "}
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
                2. Oggetto: cosa si acquista
              </h2>
              <p>
                Attraverso la sezione{" "}
                <Link href="/fornitori" className="text-viola underline">
                  Fornitori
                </Link>{" "}
                del sito, l&apos;utente può acquistare prodotti digitali non
                forniti su supporto materiale (file in formato PDF / guide
                operative come il <em>Manuale Vinted</em> e raccolte digitali di
                contatti di fornitori verificati italiani e internazionali).
              </p>
              <p className="mt-2">
                I prodotti contengono materiale informativo, formativo e liste di
                contatti commerciali; l&apos;acquisto di un pack digitale non
                costituisce promessa o garanzia di guadagno, poiché gli esiti
                dell&apos;attività di compravendita dipendono esclusivamente
                dalle scelte e dall&apos;operatività dell&apos;acquirente.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                3. Prezzi e modalità di pagamento (Payhip)
              </h2>
              <p>
                I prezzi di ciascun pack digitale sono indicati in Euro (€) nella
                pagina prodotto e nella schermata di riepilogo prima del
                pagamento. Trattasi di <strong>un solo pagamento</strong> per il
                singolo pack scelto, senza alcun abbonamento ricorrente.
              </p>
              <p className="mt-2">
                Il checkout, l&apos;incasso sicuro e la fatturazione/ricevuta del
                contenuto digitale sono gestiti tramite la piattaforma{" "}
                <strong>Payhip</strong> (Payhip Ltd), che elabora il pagamento
                attraverso circuiti crittografati (carte di pagamento / PayPal).
                Resellife Academy non memorizza mai i dati della carta di
                pagamento dell&apos;utente.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                4. Consegna dei prodotti digitali
              </h2>
              <p>
                La consegna avviene in formato elettronico immediatamente dopo la
                conferma del pagamento su Payhip: l&apos;acquirente accede
                subito alla pagina di download e riceve contestualmente una
                email all&apos;indirizzo indicato in fase d&apos;ordine con il
                link per scaricare i file PDF acquistati.
              </p>
              <p className="mt-2">
                In caso di mancata ricezione dell&apos;email (ad esempio per
                errore di digitazione dell&apos;indirizzo o filtro antispam),
                l&apos;acquirente può contattare{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-viola underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                o il numero WhatsApp {CONTACT_PHONE_DISPLAY} per il reinvio
                immediato del file acquistato.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                5. Diritto di recesso ed eccezione per i contenuti digitali
              </h2>
              <p>
                Ai sensi degli artt. 52 e seguenti del D.Lgs. 206/2005 (Codice
                del Consumo), il consumatore dispone in via generale di un
                termine di <strong>14 (quattordici) giorni</strong> dalla
                conclusione del contratto per recedere da un contratto a
                distanza senza dover fornire alcuna motivazione.
              </p>
              <p className="mt-2">
                <strong>
                  Esclusione per contenuti digitali con esecuzione immediata
                  (art. 59, comma 1, lett. o del Codice del Consumo):
                </strong>{" "}
                il diritto di recesso è escluso relativamente alla fornitura di
                contenuto digitale mediante un supporto non materiale una volta
                che l&apos;esecuzione (download o accesso al file digitale) è
                iniziata con l&apos;accordo espresso del consumatore e con la sua
                accettazione del fatto che in tal caso avrebbe perso il diritto
                di recesso, come richiesto e confermato durante il checkout su
                Payhip.
              </p>
              <p className="mt-2">
                Qualora l&apos;esecuzione/download non sia ancora iniziata o per
                qualsiasi contratto a distanza concluso online per il quale il
                diritto di recesso sia applicabile nei 14 giorni, il consumatore
                può esercitare il recesso scrivendo a{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-viola underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                oppure utilizzando direttamente la funzione di recesso online
                qui sotto (prevista in attuazione della Direttiva UE 2023/2673).
                Ricevuta la dichiarazione, invieremo conferma di ricezione su
                supporto durevole (email).
              </p>

              <WithdrawalOnlineBox />
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                6. Rimborsi, conformità e assistenza
              </h2>
              <p>
                Restano in ogni caso salve le garanzie di legge sulla conformità
                dei contenuti e dei servizi digitali previste dagli artt.
                135-octies e seguenti del Codice del Consumo (file corrotti,
                illeggibili o difformi da quanto descritto nella scheda
                prodotto). In caso di problemi tecnici sul file ricevuto o
                richieste di rimborso nei casi previsti dalla legge, il rimborso
                viene effettuato utilizzando lo stesso mezzo di pagamento usato
                per la transazione iniziale entro 14 giorni dall&apos;accoglimento
                della richiesta.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                7. Proprietà intellettuale e divieto di ridistribuzione
              </h2>
              <p>
                Le guide, i manuali PDF e le liste di fornitori acquistati sono
                concessi in licenza per uso strettamente personale
                dell&apos;acquirente. È vietata la rivendita, pubblicazione,
                condivisione pubblica o cessione a terzi dei file ricevuti.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-testo text-lg mt-6 mb-2">
                8. Legge applicabile e foro competente
              </h2>
              <p>
                Le presenti Condizioni sono regolate dalla legge italiana. Per
                le controversie con i consumatori è competente il giudice del
                luogo di residenza o domicilio del consumatore, se ubicato nel
                territorio dello Stato italiano (art. 66-bis del Codice del
                Consumo).
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

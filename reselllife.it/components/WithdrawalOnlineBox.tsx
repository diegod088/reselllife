"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/config";

/**
 * Funzione di recesso online in due passaggi ("Esercita il recesso" -> "Conferma recesso")
 * conforme alla Direttiva (UE) 2023/2673 (applicabile dal 19 giugno 2026).
 */
export default function WithdrawalOnlineBox() {
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [ordine, setOrdine] = useState("");
  const [prodotto, setProdotto] = useState("");
  const [stepTwo, setStepTwo] = useState(false);
  const [error, setError] = useState("");

  const handlePrepare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !email.trim() || !prodotto.trim()) {
      setError("Compila nome, email utilizzata per l'acquisto e prodotto.");
      return;
    }
    setError("");
    setStepTwo(true);
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Dichiarazione di recesso online — ${nome.trim()}`
  )}&body=${encodeURIComponent(
    `Con la presente notifico il recesso dal contratto di acquisto del seguente prodotto:\n\n` +
      `- Nome e cognome: ${nome.trim()}\n` +
      `- Email utilizzata per l'acquisto: ${email.trim()}\n` +
      `- Prodotto acquistato: ${prodotto.trim()}\n` +
      `- Riferimento / Data ordine Payhip: ${ordine.trim() || "Non specificato"}\n` +
      `- Data invio richiesta: ${new Date().toLocaleDateString("it-IT")}\n`
  )}`;

  return (
    <div
      id="recesso-online"
      className="mt-4 rounded-2xl border border-viola/40 bg-superficie p-5 sm:p-6 not-prose"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-poppins font-bold text-white text-base">
            Funzione di recesso online
          </h3>
          <p className="font-poppins text-xs sm:text-sm text-testo/70 mt-0.5">
            Nei casi in cui il diritto di recesso è applicabile (entro 14 giorni
            dall&apos;acquisto, prima dell&apos;avvio del download del contenuto
            digitale), puoi inviare la dichiarazione direttamente da qui.
          </p>
        </div>
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-viola hover:bg-viola-hover text-white font-poppins font-bold text-xs uppercase tracking-wide shrink-0 cursor-pointer"
          >
            Esercita il recesso
          </button>
        )}
      </div>

      {open && !stepTwo && (
        <form onSubmit={handlePrepare} className="mt-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-testo/75 mb-1" htmlFor="rec-nome">
                Nome e cognome *
              </label>
              <input
                id="rec-nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-notte border border-bordo text-white text-sm"
                placeholder="Mario Rossi"
              />
            </div>
            <div>
              <label className="block text-xs text-testo/75 mb-1" htmlFor="rec-email">
                Email dell&apos;ordine *
              </label>
              <input
                id="rec-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-notte border border-bordo text-white text-sm"
                placeholder="email@esempio.it"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-testo/75 mb-1" htmlFor="rec-prod">
                Prodotto acquistato *
              </label>
              <input
                id="rec-prod"
                type="text"
                value={prodotto}
                onChange={(e) => setProdotto(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-notte border border-bordo text-white text-sm"
                placeholder="Es. Starter Pack / Bundle Fornitori"
              />
            </div>
            <div>
              <label className="block text-xs text-testo/75 mb-1" htmlFor="rec-ord">
                ID o data ordine Payhip
              </label>
              <input
                id="rec-ord"
                type="text"
                value={ordine}
                onChange={(e) => setOrdine(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-notte border border-bordo text-white text-sm"
                placeholder="Es. ricevuta del 18/12/2026"
              />
            </div>
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-viola hover:bg-viola-hover text-white font-poppins font-bold text-xs uppercase cursor-pointer"
            >
              Procedi alla conferma
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setError("");
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-bordo text-testo/75 text-xs font-semibold uppercase cursor-pointer"
            >
              Annulla
            </button>
          </div>
        </form>
      )}

      {open && stepTwo && (
        <div className="mt-4 p-4 rounded-xl bg-notte border border-bordo space-y-3">
          <p className="text-sm text-white font-medium">
            Riepilogo dichiarazione di recesso:
          </p>
          <ul className="text-xs text-testo/80 space-y-1">
            <li><strong>Acquirente:</strong> {nome} ({email})</li>
            <li><strong>Prodotto:</strong> {prodotto}</li>
            {ordine && <li><strong>Riferimento ordine:</strong> {ordine}</li>}
          </ul>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={mailtoHref}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-viola hover:bg-viola-hover text-white font-poppins font-bold text-xs uppercase inline-flex items-center justify-center"
            >
              Conferma il recesso
            </a>
            <button
              type="button"
              onClick={() => setStepTwo(false)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-bordo text-testo/75 text-xs font-semibold uppercase cursor-pointer"
            >
              Modifica dati
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

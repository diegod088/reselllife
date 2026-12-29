"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { X, Gift, Send, ExternalLink } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { QUIZ_URL } from "@/lib/config";

// ── Prize definitions (palette viola/magenta/sfondo scuro, nessun oro, alto contrasto) ──
// Se Giovanni conferma la riduzione a 3 premi, impostare USE_THREE_PRIZES = true
const USE_THREE_PRIZES = false;

const ALL_PRIZES = [
  {
    id: "guida",
    shortLines: ["GUIDA", "0–1000"],
    label: "GUIDA DA 0 A 1000",
    detail: "Il percorso passo-passo per partire da zero nel reselling.",
    color: "#7B2FD6",
    tag: "wheel-guida",
  },
  {
    id: "pdf-vinted",
    shortLines: ["PDF", "VINTED"],
    label: "PDF STRATEGIE VINTED",
    detail: "Come ottimizzare annunci, foto e prezzi per vendere più velocemente.",
    color: "#C026D3",
    tag: "wheel-pdf-vinted",
  },
  {
    id: "fornitori",
    shortLines: ["BONUS", "FORNITORI"],
    label: "BONUS FORNITORI",
    detail: "Panoramica sulle categorie e sui criteri di selezione dei fornitori.",
    color: "#2E1065",
    tag: "wheel-bonus-fornitori",
  },
  {
    id: "checklist",
    shortLines: ["CHECKLIST", "AVVIO"],
    label: "CHECKLIST AVVIO RESELLING",
    detail: "Tutti i controlli pratici prima di fare il tuo primo acquisto.",
    color: "#9333EA",
    tag: "wheel-checklist",
  },
  {
    id: "test",
    shortLines: ["TEST", "RESELLIFE"],
    label: "TEST RESELLIFE",
    detail: "Valutazione rapida per capire da quale categoria partire.",
    color: "#4C1D95",
    tag: "wheel-test",
  },
];

const PRIZES = USE_THREE_PRIZES
  ? ALL_PRIZES.filter((p) => ["guida", "checklist", "test"].includes(p.id))
  : ALL_PRIZES;

const TOTAL_PRIZES = PRIZES.length;
const SPIN_DURATION = 3400; // ms

// ── Storage helpers (sessionStorage + localStorage per non riapparire sullo stesso dispositivo) ──
const SS_WHEEL_SEEN = "rl_wheel_seen";
const SS_WHEEL_DONE = "rl_wheel_done";
const SS_EXIT_SHOWN = "rl_exit_shown";

function hasStorageFlag(key: string): boolean {
  try {
    return Boolean(sessionStorage.getItem(key) || localStorage.getItem(key));
  } catch {
    return false;
  }
}

function setStorageFlag(key: string, val = "1"): void {
  try {
    sessionStorage.setItem(key, val);
    localStorage.setItem(key, val);
  } catch {
    // ignore storage errors in private mode
  }
}

// ── Top-level SVG Wheel & Needle (non rimontati a ogni cambio di stato React) ──
function WheelSVG({ rotation, spinning }: { rotation: number; spinning: boolean }) {
  const cx = 150,
    cy = 150,
    r = 142;
  const segAngle = (2 * Math.PI) / TOTAL_PRIZES;

  const segments = PRIZES.map((prize, i) => {
    const startAngle = i * segAngle - Math.PI / 2;
    const endAngle = startAngle + segAngle;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const midAngle = startAngle + segAngle / 2;
    const tx = cx + r * 0.65 * Math.cos(midAngle);
    const ty = cy + r * 0.65 * Math.sin(midAngle);

    return (
      <g key={prize.id}>
        <path
          d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
          fill={prize.color}
          stroke="#0B0716"
          strokeWidth="2.5"
        />
        <text
          x={tx}
          y={ty}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#FFFFFF"
          stroke="#0B0716"
          strokeWidth="3"
          paintOrder="stroke fill"
          fontSize="14.5"
          fontFamily="var(--font-anton), Anton, sans-serif"
          fontWeight="400"
          letterSpacing="0.03em"
          transform={`rotate(${(midAngle * 180) / Math.PI + 90}, ${tx}, ${ty})`}
        >
          {prize.shortLines.map((line, wi) => (
            <tspan key={wi} x={tx} dy={wi === 0 ? "-7" : "16"}>
              {line}
            </tspan>
          ))}
        </text>
      </g>
    );
  });

  return (
    <div
      className="w-full h-full"
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: spinning
          ? `transform ${SPIN_DURATION}ms cubic-bezier(0.15, 0.8, 0.4, 1)`
          : "none",
      }}
    >
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full block"
        aria-hidden
      >
        {/* Outer ring */}
        <circle cx={cx} cy={cy} r={r + 4} fill="none" stroke="#C026D3" strokeWidth="3.5" />
        {segments}
        {/* Center hub */}
        <circle cx={cx} cy={cy} r={24} fill="#0B0716" stroke="#C026D3" strokeWidth="3.5" />
        <text
          x={cx}
          y={cy + 1}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#FFFFFF"
          fontSize="11.5"
          fontFamily="var(--font-anton), Anton, sans-serif"
          letterSpacing="0.06em"
        >
          GIRA
        </text>
      </svg>
    </div>
  );
}

function Needle() {
  return (
    <div
      className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 pointer-events-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
      aria-hidden
    >
      <svg width="28" height="34" viewBox="0 0 28 34">
        <polygon
          points="14,32 2,4 26,4"
          fill="#FF1FA8"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function BonusWheel() {
  const [notifVisible, setNotifVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [prizeIndex, setPrizeIndex] = useState<number | null>(null);
  const [phase, setPhase] = useState<"spin" | "form" | "done">("spin");
  const [exitVisible, setExitVisible] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", privacy: false });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const triggeredRef = useRef(false);
  const notifTimerRef = useRef<NodeJS.Timeout | null>(null);
  const spinTimerRef = useRef<NodeJS.Timeout | null>(null);

  // ── Trigger logic: time or scroll ─────────────────────────────────────────
  useEffect(() => {
    if (hasStorageFlag(SS_WHEEL_SEEN) || hasStorageFlag(SS_WHEEL_DONE)) return;

    const showNotif = () => {
      if (triggeredRef.current) return;
      triggeredRef.current = true;
      setStorageFlag(SS_WHEEL_SEEN, "1");
      setNotifVisible(true);
      trackEvent("bonus_wheel_notif_shown");
    };

    // Time trigger: 25 seconds
    notifTimerRef.current = setTimeout(showNotif, 25000);

    // Scroll trigger: 37% of page
    const onScroll = () => {
      const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (scrolled >= 0.37) showNotif();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (notifTimerRef.current) clearTimeout(notifTimerRef.current);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Cleanup spin timer on unmount
  useEffect(() => {
    return () => {
      if (spinTimerRef.current) clearTimeout(spinTimerRef.current);
    };
  }, []);

  // ── Exit-intent trigger ───────────────────────────────────────────────────
  useEffect(() => {
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY > 0) return;
      if (hasStorageFlag(SS_WHEEL_DONE) || hasStorageFlag(SS_EXIT_SHOWN) || modalOpen) return;
      setStorageFlag(SS_EXIT_SHOWN, "1");
      setExitVisible(true);
      trackEvent("bonus_exit_intent_shown");
    };
    document.addEventListener("mouseleave", onMouseLeave);
    return () => document.removeEventListener("mouseleave", onMouseLeave);
  }, [modalOpen]);

  // ── Close modal helper & Escape key listener ──────────────────────────────
  const closeModal = useCallback(() => {
    if (spinTimerRef.current) clearTimeout(spinTimerRef.current);
    setModalOpen(false);
    setSpinning(false);
    setPhase("spin");
    setPrizeIndex(null);
    setRotation(0);
  }, []);

  useEffect(() => {
    if (!modalOpen && !exitVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (modalOpen) closeModal();
        if (exitVisible) setExitVisible(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, exitVisible, closeModal]);

  // ── Dismiss notif ────────────────────────────────────────────────────────
  const dismissNotif = () => setNotifVisible(false);

  // ── Open wheel modal ─────────────────────────────────────────────────────
  const openWheel = () => {
    if (spinTimerRef.current) clearTimeout(spinTimerRef.current);
    setNotifVisible(false);
    setModalOpen(true);
    setSpinning(false);
    setPhase("spin");
    setPrizeIndex(null);
    setRotation(0);
    trackEvent("bonus_wheel_opened");
  };

  // ── Spin logic ───────────────────────────────────────────────────────────
  const spin = useCallback(() => {
    if (spinning || prizeIndex !== null) return;
    setSpinning(true);

    const idx = Math.floor(Math.random() * TOTAL_PRIZES);
    const segDeg = 360 / TOTAL_PRIZES;
    const extraRotations = 5 * 360;
    const targetAngle = extraRotations + (360 - (idx * segDeg + segDeg / 2));

    setRotation((prev) => prev + targetAngle);
    trackEvent("bonus_wheel_spin", { prize: PRIZES[idx].id });

    spinTimerRef.current = setTimeout(() => {
      setSpinning(false);
      setPrizeIndex(idx);
      setPhase("form");
    }, SPIN_DURATION + 150);
  }, [spinning, prizeIndex]);

  // ── Form submit ──────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.privacy) {
      setFormError("Accetta l'informativa sulla privacy per continuare.");
      return;
    }
    if (!form.email.includes("@")) {
      setFormError("Inserisci un'email valida.");
      return;
    }
    setFormError("");
    setSubmitting(true);

    const prize = prizeIndex !== null ? PRIZES[prizeIndex] : null;

    try {
      const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://httpbin.org/post";
      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          tag: prize?.tag,
          prize: prize?.label,
          source: "bonus_wheel",
        }),
      });
      trackEvent("bonus_wheel_submitted", { prize: prize?.id ?? "" });
    } catch (_) {
      // silent fail — don't block UX
    }

    setStorageFlag(SS_WHEEL_DONE, "1");
    setSubmitting(false);
    setPhase("done");
  };

  const wonPrize = prizeIndex !== null ? PRIZES[prizeIndex] : null;

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <>
      {/* ── Notification pill (posizionata sopra la barra fissa e il badge WhatsApp su mobile) ── */}
      {notifVisible && (
        <div
          role="alert"
          aria-live="polite"
          className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] md:bottom-6 left-1/2 -translate-x-1/2 z-[80] flex items-center gap-3 bg-notte/95 backdrop-blur-md border border-viola/50 rounded-full pl-4 pr-2 py-2 shadow-[0_4px_24px_rgba(123,47,214,0.35)] animate-[slideUp_0.4s_ease-out_both]"
        >
          <Gift className="w-4 h-4 text-viola flex-shrink-0" strokeWidth={2} aria-hidden />
          <span className="text-sm font-poppins font-medium text-testo whitespace-nowrap">
            🎁 Hai un bonus da sbloccare
          </span>
          <button
            onClick={openWheel}
            className="ml-1 px-3 py-1.5 rounded-full bg-viola text-testo text-xs font-poppins font-semibold hover:bg-viola-hover transition-colors"
            aria-label="Sblocca il bonus"
          >
            Scopri
          </button>
          <button
            onClick={dismissNotif}
            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-testo/50 hover:text-testo"
            aria-label="Chiudi notifica"
          >
            <X className="w-3.5 h-3.5" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* ── Wheel modal ──────────────────────────────────── */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resellife Bonus Wheel"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
        >
          {/* Backdrop — click fuori chiude il modale */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={closeModal}
            aria-hidden
          />

          <div className="relative z-10 w-full max-w-md max-h-[92dvh] overflow-y-auto bg-notte border border-viola/40 rounded-2xl shadow-[0_0_80px_rgba(123,47,214,0.4)]">
            {/* Header */}
            <div className="relative bg-gradient-to-br from-[#1a0835] to-notte px-5 sm:px-6 pt-5 pb-4 border-b border-viola/20 pr-14">
              <p className="text-xs font-poppins font-semibold uppercase tracking-[0.2em] text-viola mb-1">
                Resellife Bonus
              </p>
              <h2 className="font-anton text-2xl uppercase text-testo">
                {phase === "done"
                  ? "RISORSA SBLOCCATA!"
                  : phase === "form" && wonPrize
                    ? "PREMIO SBLOCCATO!"
                    : "Sblocca il tuo accesso gratuito"}
              </h2>
              {phase === "spin" && (
                <p className="text-sm font-poppins text-testo/75 mt-1.5">
                  Gira per sbloccare il tuo accesso alle risorse gratuite Resellife.
                </p>
              )}
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-testo/80 hover:text-testo"
                aria-label="Chiudi"
              >
                <X className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              {/* ─ SPIN PHASE (la ruota resta sempre montata e visibile durante tutto il giro) ─ */}
              {phase === "spin" && (
                <div>
                  <div className="relative w-[270px] h-[270px] sm:w-80 sm:h-80 max-w-full aspect-square mx-auto mb-5 rounded-full shadow-[0_0_40px_rgba(123,47,214,0.45)]">
                    <Needle />
                    <WheelSVG rotation={rotation} spinning={spinning} />
                  </div>
                  <button
                    type="button"
                    onClick={spin}
                    disabled={spinning}
                    className="w-full py-4 rounded-btn bg-viola text-testo font-poppins font-bold text-base sm:text-lg uppercase tracking-wide hover:bg-viola-hover transition-all hover:scale-[1.02] active:scale-[0.99] shadow-lg shadow-viola/30 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                  >
                    {spinning ? "Sblocco in corso..." : "GIRA PER SBLOCCARE →"}
                  </button>
                  <p className="text-center text-xs text-testo/45 font-poppins mt-3">
                    Accesso gratuito alle risorse introduttive Resellife
                  </p>
                </div>
              )}

              {/* ─ RESULT + FORM PHASE (schermata unica chiara con premio vinto e azione immediata) ─ */}
              {phase === "form" && wonPrize && (
                <div>
                  <div className="rounded-xl bg-superficie border-2 border-viola/60 p-4 mb-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-viola/20 border border-viola flex items-center justify-center mx-auto mb-2.5">
                      <Gift className="w-6 h-6 text-viola" strokeWidth={1.75} />
                    </div>
                    <p className="text-xs font-poppins font-semibold uppercase tracking-widest text-viola mb-1">
                      Hai vinto
                    </p>
                    <h3 className="font-anton text-xl sm:text-2xl uppercase text-testo leading-tight">
                      {wonPrize.label}
                    </h3>
                    <p className="text-testo/75 font-poppins text-xs sm:text-sm mt-1.5">
                      {wonPrize.detail}
                    </p>
                  </div>

                  {wonPrize.id === "test" && (
                    <div className="mb-4">
                      <a
                        href={QUIZ_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent("bonus_wheel_direct_quiz")}
                        className="w-full py-3.5 px-5 rounded-btn bg-accento text-white font-poppins font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2 mb-2"
                      >
                        <span>APRI SUBITO IL TEST RESELLIFE</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <p className="text-center text-xs text-testo/50 font-poppins">
                        Oppure inserisci i tuoi dati qui sotto per riceverlo anche via email:
                      </p>
                    </div>
                  )}

                  {wonPrize.id !== "test" && (
                    <p className="text-muted/80 font-poppins text-xs mb-3">
                      Inserisci i tuoi dati per ricevere subito <strong className="text-white">{wonPrize.label}</strong>:
                    </p>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Nome"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full bg-superficie border border-bordo rounded-lg px-4 py-3 text-sm font-poppins text-testo placeholder-muted/40 focus:outline-none focus:border-viola transition-colors"
                    />
                    <input
                      type="email"
                      placeholder="Email *"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full bg-superficie border border-bordo rounded-lg px-4 py-3 text-sm font-poppins text-testo placeholder-muted/40 focus:outline-none focus:border-viola transition-colors"
                    />
                    <input
                      type="tel"
                      placeholder="WhatsApp (opzionale)"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      className="w-full bg-superficie border border-bordo rounded-lg px-4 py-3 text-sm font-poppins text-testo placeholder-muted/40 focus:outline-none focus:border-viola transition-colors"
                    />
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.privacy}
                        onChange={(e) => setForm((f) => ({ ...f, privacy: e.target.checked }))}
                        className="mt-0.5 accent-viola flex-shrink-0"
                      />
                      <span className="text-xs text-muted/60 font-poppins leading-relaxed">
                        Accetto il trattamento dei dati personali come da{" "}
                        <a
                          href="/informativa-sulla-privacy"
                          className="text-viola hover:underline"
                          target="_blank"
                          rel="noopener"
                        >
                          informativa sulla privacy
                        </a>
                        .
                      </span>
                    </label>

                    {formError && (
                      <p className="text-xs text-red-400 font-poppins">{formError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 rounded-btn bg-viola text-testo font-poppins font-bold text-sm uppercase tracking-wide hover:bg-viola-hover transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" strokeWidth={2} />
                      {submitting ? "Invio in corso..." : `RICEVI ${wonPrize.label} →`}
                    </button>
                  </form>
                </div>
              )}

              {/* ─ DONE PHASE ─ */}
              {phase === "done" && (
                <div className="text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🎉</span>
                  </div>
                  <h3 className="font-anton text-2xl uppercase text-testo mb-2">
                    {wonPrize ? wonPrize.label : "INVIATO!"}
                  </h3>
                  <p className="text-muted/80 font-poppins text-sm leading-relaxed mb-5">
                    Ti abbiamo inviato la risorsa via email (controlla anche la cartella promozioni o spam).
                  </p>
                  <div className="flex flex-col gap-3">
                    <a
                      href={QUIZ_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("bonus_wheel_done_quiz")}
                      className="w-full py-3.5 px-6 rounded-btn bg-viola text-white font-poppins font-bold text-sm uppercase tracking-wide"
                    >
                      FAI IL QUIZ IN 60 SECONDI →
                    </a>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-6 py-3 rounded-btn border border-bordo text-testo/60 font-poppins text-sm hover:border-viola/40 hover:text-testo transition-all"
                    >
                      Torna al sito
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Exit-intent popup ─────────────────────────────── */}
      {exitVisible && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Prima di andare"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setExitVisible(false)}
            aria-hidden
          />
          <div className="relative z-10 w-full max-w-sm bg-notte border border-viola/30 rounded-2xl p-6 shadow-[0_0_60px_rgba(123,47,214,0.3)]">
            <button
              type="button"
              onClick={() => setExitVisible(false)}
              className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-testo/60 hover:text-testo"
              aria-label="Chiudi"
            >
              <X className="w-5 h-5" strokeWidth={2.5} />
            </button>
            <p className="text-viola font-poppins font-semibold text-xs uppercase tracking-widest mb-2">
              Prima di andare
            </p>
            <h3 className="font-anton text-2xl uppercase text-testo mb-3">
              VUOI LA GUIDA
              <br />
              <span className="text-viola">GRATUITA?</span>
            </h3>
            <p className="text-muted/60 font-poppins text-sm mb-5">
              La guida &ldquo;Da 0 a 1000&rdquo; — come iniziare nel reselling da zero.
            </p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                try {
                  const endpoint =
                    process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://httpbin.org/post";
                  await fetch(endpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      email: fd.get("email"),
                      source: "exit_intent",
                      tag: "exit-guida",
                    }),
                  });
                  trackEvent("exit_intent_submitted");
                } catch (_) {}
                setExitVisible(false);
              }}
              className="space-y-3"
            >
              <input
                name="email"
                type="email"
                placeholder="La tua email"
                required
                className="w-full bg-superficie border border-bordo rounded-lg px-4 py-3 text-sm font-poppins text-testo placeholder-muted/40 focus:outline-none focus:border-viola transition-colors"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-btn bg-viola text-testo font-poppins font-bold text-sm uppercase tracking-wide hover:bg-viola-hover transition-all"
              >
                RICEVI LA GUIDA →
              </button>
              <p className="text-center text-xs text-testo/30 font-poppins">
                Nessuno spam. Puoi cancellarti in qualsiasi momento.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

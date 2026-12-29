"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import { CALENDLY_URL, WHATSAPP_QUIZ_URL } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbypepFRVOrmmE8hR2wgSpRY-gyLLwxzf9VVVoFx1v4VWMP0wXvexiS5XKuXuYGjxwSgDg/exec";

const QUESTIONS = [
  {
    id: 1,
    title: "Hai già venduto qualcosa online (Vinted, Depop, o simili)?",
    options: [
      "Mai provato",
      "Qualche volta, per liberarmi di roba vecchia",
      "Sì, lo faccio già con una certa regolarità",
    ],
  },
  {
    id: 2,
    title: "Quanto tempo puoi dedicare al reselling ogni settimana?",
    options: ["Meno di 2 ore", "Tra 2 e 5 ore", "Più di 5 ore"],
  },
  {
    id: 3,
    title: "Cosa vuoi fare con il reselling?",
    options: [
      "Iniziare da zero",
      "Vendere di più e meglio",
      "Sto solo curiosando",
    ],
  },
  {
    id: 4,
    title: "Con che budget vuoi partire con il reselling?",
    options: ["Meno di 100 €", "100–300 €", "300–1.000 €", "Oltre 1.000 €"],
  },
  {
    id: 5,
    title: "Qual è la cosa che ti blocca di più in questo momento?",
    options: [
      "Non so da dove iniziare",
      "Non ho tempo per informarmi/organizzarmi",
      "Non so scegliere i prodotti giusti",
      "Non mi fido a partire senza sapere se funziona davvero",
    ],
  },
  {
    id: 6,
    title: "Quanti anni hai?",
    options: ["Meno di 18", "18–25", "Più di 25"],
  },
];

function calculateScore(ans: Record<number, string>): number {
  let score = 40;

  if (ans[1] === "Qualche volta, per liberarmi di roba vecchia") score += 10;
  else if (ans[1] === "Sì, lo faccio già con una certa regolarità") score += 20;

  if (ans[2] === "Tra 2 e 5 ore") score += 10;
  else if (ans[2] === "Più di 5 ore") score += 20;

  if (ans[4] === "100–300 €") score += 5;
  else if (ans[4] === "300–1.000 €") score += 10;
  else if (ans[4] === "Oltre 1.000 €") score += 15;

  return score;
}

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

const displayFont = { fontFamily: "var(--font-anton), sans-serif" };

export default function QuizFlow() {
  // 0: Start, 1..6: Questions, 7: Form, 8: Result
  const [screen, setScreen] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefono: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const isCompleted = localStorage.getItem("resellifeQuizCompleted");
      if (isCompleted === "true") {
        const saved = JSON.parse(
          localStorage.getItem("resellifeQuizAnswers") || "{}"
        );
        if (saved && Object.keys(saved).length > 0) {
          setAnswers(saved);
          setScreen(8);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const totalQuestions = QUESTIONS.length;
  const score = calculateScore(answers);

  const handleStart = () => {
    trackEvent("form_start");
    setScreen(1);
  };

  const handleAnswer = (questionId: number, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
    setScreen((prev) => prev + 1);
  };

  const handleBack = () => {
    if (screen > 1 && screen <= 7) {
      setSubmitError("");
      setScreen((prev) => prev - 1);
    } else if (screen === 1) {
      setScreen(0);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    if (submitError) setSubmitError("");
  };

  const validateForm = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.nome.trim()) errs.nome = "Inserisci il tuo nome";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = "Inserisci un indirizzo email valido";
    }

    const phoneRegex = /^[0-9+\s()-]{6,20}$/;
    if (!formData.telefono.trim() || !phoneRegex.test(formData.telefono.trim())) {
      errs.telefono = "Inserisci un numero di telefono valido";
    }

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError("");
    trackEvent("form_submit");

    const payload = {
      nome: formData.nome.trim(),
      email: formData.email.trim(),
      telefono: formData.telefono.trim(),
      privacy: "Informativa visionata",
      score: calculateScore(answers),
      answers,
    };

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Errore di rete");
      }

      const data = await response.json();
      if (!data || data.result !== "success") {
        throw new Error(data?.message || "Errore di salvataggio");
      }

      try {
        localStorage.setItem("resellifeQuizCompleted", "true");
        localStorage.setItem("resellifeQuizAnswers", JSON.stringify(answers));
      } catch {
        // ignore storage errors
      }

      trackEvent("form_success");
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setScreen(8);
    } catch {
      setSubmitError(
        "Non siamo riusciti a registrare la richiesta in questo momento. Riprova tra poco oppure scrivici direttamente su WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetQuiz = () => {
    try {
      localStorage.removeItem("resellifeQuizCompleted");
      localStorage.removeItem("resellifeQuizAnswers");
    } catch {
      // ignore storage errors
    }
    setAnswers({});
    setFormData({ nome: "", email: "", telefono: "" });
    setFormErrors({});
    setSubmitError("");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setScreen(0);
  };

  const CurrentQuestion =
    screen >= 1 && screen <= totalQuestions ? QUESTIONS[screen - 1] : null;

  return (
    <div className="relative min-h-screen bg-[#0A0A0E] text-white overflow-x-hidden font-poppins">
      {/* Subtle dark ambient video background (< 2 MB) */}
      <div className="fixed inset-0 z-0 overflow-hidden bg-[#0A0A0E]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35"
        >
          <source src="/videos/sito/quiz-bg.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10, 10, 14, 0.88) 0%, rgba(16, 12, 28, 0.92) 50%, rgba(10, 10, 14, 0.97) 100%)",
          }}
        />
      </div>

      {/* Top 3px Progress Line during questions */}
      {screen >= 1 && screen <= totalQuestions && (
        <div className="fixed top-0 inset-x-0 h-1 bg-white/10 z-50">
          <div
            className="h-full bg-[#8B5CF6] transition-all duration-300"
            style={{ width: `${(screen / totalQuestions) * 100}%` }}
          />
        </div>
      )}

      <div className="relative z-10 max-w-[500px] mx-auto px-4 sm:px-5 pt-5 pb-12 min-h-screen flex flex-col">
        {/* Top bar: Logo (links to site) */}
        <header className="flex items-center justify-between py-2 mb-3">
          <Link
            href="/"
            aria-label="Torna alla home di Resellife"
            className="inline-flex items-center min-h-[44px]"
          >
            <img
              src="/logo.png"
              alt="Resellife Academy"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          {screen === 0 || screen === 8 ? (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-semibold text-white/90 transition-colors"
            >
              <span>Vai al sito</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <span className="text-xs font-semibold tracking-wider uppercase text-white/55">
              {screen <= totalQuestions
                ? `Domanda ${screen} di ${totalQuestions}`
                : "Ultimo passaggio"}
            </span>
          )}
        </header>

        {/* Back button row during questions & form */}
        {screen >= 1 && screen <= 7 && (
          <div className="mb-3">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -ml-2 text-sm font-medium text-white/65 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Indietro</span>
            </button>
          </div>
        )}

        <div className="flex-1 flex flex-col justify-start">
          {/* ── SCREEN 0: START ── */}
          {screen === 0 && (
            <div className="my-auto py-6">
              <div className="rounded-2xl border border-white/12 bg-[#13121B]/95 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A78BFA] mb-3">
                  Test orientativo · 6 domande
                </p>
                <h1
                  style={displayFont}
                  className="text-[clamp(1.85rem,7vw,2.55rem)] uppercase text-white leading-[1.15] mb-4"
                >
                  SCOPRI IL TUO PROFILO DA RESELLER
                </h1>
                <p className="text-[0.98rem] sm:text-base text-white/75 leading-relaxed mb-7">
                  Scopri in 60 secondi da dove iniziare con il reselling
                </p>
                <button
                  type="button"
                  onClick={handleStart}
                  className="w-full min-h-[54px] rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold text-base uppercase tracking-wide px-6 py-3.5 inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer"
                >
                  <span>INIZIA IL QUIZ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ── SCREENS 1..6: QUESTIONS ── */}
          {CurrentQuestion && (
            <div className="pt-1">
              <h2
                style={displayFont}
                className="text-[clamp(1.45rem,5.6vw,1.95rem)] uppercase text-white leading-[1.18] mb-6"
              >
                {CurrentQuestion.title}
              </h2>

              <div className="flex flex-col gap-2.5">
                {CurrentQuestion.options.map((option) => {
                  const isSelected = answers[CurrentQuestion.id] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleAnswer(CurrentQuestion.id, option)}
                      className={`group w-full min-h-[56px] text-left rounded-xl px-4 py-3.5 text-[0.95rem] sm:text-base font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? "bg-[#7C3AED]/25 border border-[#A78BFA] text-white"
                          : "bg-[#14131D]/95 hover:bg-[#1C1A29] border border-white/12 hover:border-white/25 text-white/90"
                      }`}
                    >
                      <span className="leading-snug">{option}</span>
                      <ArrowRight
                        className="w-4 h-4 text-white/35 group-hover:text-white/80 group-hover:translate-x-0.5 transition-all shrink-0"
                        aria-hidden
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── SCREEN 7: DATA FORM ── */}
          {screen === 7 && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/12 bg-[#13121B]/95 p-5 sm:p-7"
            >
              <h2
                style={displayFont}
                className="text-[clamp(1.45rem,5.5vw,1.9rem)] uppercase text-white leading-[1.16] mb-2.5"
              >
                DOVE POSSIAMO CONTATTARTI?
              </h2>
              <p className="text-sm text-white/65 leading-relaxed mb-5">
                Inserisci i tuoi recapiti per vedere subito il risultato del
                quiz.
              </p>

              <div className="mb-3.5">
                <label
                  htmlFor="quiz-nome"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5"
                >
                  Nome
                </label>
                <input
                  id="quiz-nome"
                  type="text"
                  name="nome"
                  autoComplete="given-name"
                  placeholder="Es. Marco"
                  value={formData.nome}
                  onChange={handleFormChange}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[#0B0A10] border border-white/15 focus:border-[#8B5CF6] focus:outline-none text-white text-base"
                />
                {formErrors.nome && (
                  <span className="block text-red-400 text-xs mt-1">
                    {formErrors.nome}
                  </span>
                )}
              </div>

              <div className="mb-3.5">
                <label
                  htmlFor="quiz-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="quiz-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="nome@email.it"
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[#0B0A10] border border-white/15 focus:border-[#8B5CF6] focus:outline-none text-white text-base"
                />
                {formErrors.email && (
                  <span className="block text-red-400 text-xs mt-1">
                    {formErrors.email}
                  </span>
                )}
              </div>

              <div className="mb-5">
                <label
                  htmlFor="quiz-telefono"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5"
                >
                  Telefono
                </label>
                <input
                  id="quiz-telefono"
                  type="tel"
                  name="telefono"
                  autoComplete="tel"
                  placeholder="+39 333 123 4567"
                  value={formData.telefono}
                  onChange={handleFormChange}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[#0B0A10] border border-white/15 focus:border-[#8B5CF6] focus:outline-none text-white text-base"
                />
                {formErrors.telefono && (
                  <span className="block text-red-400 text-xs mt-1">
                    {formErrors.telefono}
                  </span>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="bg-red-950/60 border border-red-400/35 rounded-xl p-3.5 mb-4 text-xs sm:text-sm text-red-100"
                >
                  <p>{submitError}</p>
                  <a
                    href={WHATSAPP_QUIZ_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full min-h-[48px] rounded-xl bg-[#25D366] text-[#0A0A0A] font-extrabold text-sm uppercase inline-flex items-center justify-center gap-2 px-4 py-2.5"
                  >
                    <WhatsAppDarkIcon />
                    <span>SCRIVICI SU WHATSAPP</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[52px] rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-55 text-white font-bold text-sm sm:text-base uppercase tracking-wide px-6 py-3.5 transition-colors cursor-pointer"
              >
                {isSubmitting ? "INVIO IN CORSO..." : "VEDI IL RISULTATO"}
              </button>

              <div className="text-center mt-2">
                <Link
                  href="/informativa-sulla-privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[40px] px-2 text-[11px] text-white/55 hover:text-white/90 underline underline-offset-2"
                >
                  Informativa privacy
                </Link>
              </div>
            </form>
          )}

          {/* ── SCREEN 8: FINAL RESULT ── */}
          {screen === 8 && (
            <div className="space-y-5 pb-6">
              {/* 1. Risultato & Direzione */}
              <div className="rounded-2xl border border-white/12 bg-[#13121B]/95 p-5 sm:p-6">
                <div className="mb-4 pb-4 border-b border-white/10">
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Il tuo punteggio è:
                    </span>
                    <span
                      style={displayFont}
                      className="text-2xl text-white tracking-tight"
                    >
                      {score}/100
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#8B5CF6]"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>

                <h1
                  style={displayFont}
                  className="text-[clamp(1.5rem,5.6vw,1.95rem)] uppercase text-white leading-[1.15] mb-3.5"
                >
                  Hai la base. Ora ti serve la direzione.
                </h1>

                <p className="text-[0.94rem] text-white/80 leading-relaxed mb-2.5">
                  Con il fornitore giusto e un metodo smetti di andare a
                  tentativi: sai cosa comprare, come presentarlo e come venderlo.
                </p>

                <p className="text-[0.94rem] text-white font-semibold leading-relaxed">
                  Raccontaci da dove parti e ti diciamo qual è la prima cosa da
                  fare.
                </p>
              </div>

              {/* 2. I due bottoni principali */}
              <div className="flex flex-col gap-2.5">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("call_click", { section: "quiz_result" })
                  }
                  className="w-full min-h-[54px] rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold text-sm sm:text-base uppercase tracking-wide px-6 py-3.5 inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>PARLA CON NOI</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={WHATSAPP_QUIZ_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { section: "quiz_result" })
                  }
                  className="w-full min-h-[54px] rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#0A0A0A] font-extrabold text-sm sm:text-base uppercase tracking-wide px-6 py-3.5 inline-flex items-center justify-center gap-2.5 transition-colors"
                >
                  <WhatsAppDarkIcon />
                  <span>SCRIVICI SU WHATSAPP</span>
                </a>
              </div>

              {/* 3. Recap con immagini — schede interattive che portano direttamente alle sezioni del sito */}
              <div className="pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45 mb-2.5 px-0.5">
                  Esplora sul sito
                </p>

                <div className="flex flex-col gap-2.5">
                  {/* 1. Foto larga: Merce reale dei fornitori -> /fornitori */}
                  <Link
                    href="/fornitori"
                    className="group block rounded-xl border border-white/12 hover:border-white/30 bg-[#13121B]/95 overflow-hidden transition-colors"
                  >
                    <div className="overflow-hidden bg-[#0B0A10]">
                      <img
                        src="/ecosistema/fornitori-reale.webp"
                        alt="Merce reale dei fornitori"
                        className="w-full h-[148px] object-cover block group-hover:scale-[1.02] transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">
                        Merce reale dei fornitori
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#A78BFA] group-hover:text-white transition-colors shrink-0">
                        Vedi i pack
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>

                  {/* 2. Due screen affiancati: Dicono di noi -> /#video */}
                  <Link
                    href="/#video"
                    className="group block rounded-xl border border-white/12 hover:border-white/30 bg-[#13121B]/95 overflow-hidden transition-colors"
                  >
                    <div className="grid grid-cols-2 gap-1.5 p-2 pb-0">
                      <div className="overflow-hidden rounded-lg bg-[#0B0A10]">
                        <img
                          src="/videos/dicono/thumb-2.jpg"
                          alt="Testimonianza studente Resellife"
                          className="w-full aspect-[9/13] object-cover object-top block group-hover:scale-[1.02] transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <div className="overflow-hidden rounded-lg bg-[#0B0A10]">
                        <img
                          src="/videos/dicono/thumb-5.jpg"
                          alt="Testimonianza community Resellife"
                          className="w-full aspect-[9/13] object-cover object-top block group-hover:scale-[1.02] transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">
                        Dicono di noi
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#A78BFA] group-hover:text-white transition-colors shrink-0">
                        Guarda le storie
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>

                  {/* 3. Copertina: Manuale Vinted 2026 -> /fornitori#manuale-vinted */}
                  <Link
                    href="/fornitori#manuale-vinted"
                    className="group flex items-center gap-3.5 rounded-xl border border-white/12 hover:border-white/30 bg-[#13121B]/95 p-3 transition-colors"
                  >
                    <img
                      src="/ecosistema/guide.webp"
                      alt="Manuale Vinted 2026"
                      className="w-16 h-16 rounded-lg object-cover border border-white/10 shrink-0"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white leading-snug">
                        Manuale Vinted 2026
                      </p>
                      <p className="text-xs text-white/55 mt-0.5">
                        Guida operativa per vendere con metodo
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#A78BFA] group-hover:text-white transition-colors shrink-0 pr-1">
                      Scopri
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </div>
              </div>

              {/* 4. Bottoni finali ben separati e funzionanti: Torna al sito & Rifai il quiz */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <Link
                  href="/"
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-white hover:bg-white/90 text-[#0A0A0A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Torna al sito</span>
                </Link>

                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#161521] hover:bg-white/10 border border-white/15 text-white/85 hover:text-white font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Rifai il quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

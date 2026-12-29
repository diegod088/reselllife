"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { QUIZ_URL, IS_QUIZ_EXTERNAL } from "@/lib/config";

export default function QuizSection() {
  const quizExternalProps = IS_QUIZ_EXTERNAL
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="py-14 lg:py-24 rl-bg-b relative overflow-hidden"
    >
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rl-grad-border p-8 sm:p-12 shadow-[0_20px_80px_rgba(123,47,214,0.25)]">
          <div className="inline-flex items-center gap-2 bg-viola/15 border border-viola/30 rounded-full px-4 py-1.5 mb-5">
            <span className="w-2 h-2 rounded-full bg-viola inline-block" />
            <span className="text-xs font-poppins font-medium text-viola uppercase tracking-wider">
              Ti bastano 60 secondi
            </span>
          </div>

          <h2
            id="quiz-heading"
            className="font-anton text-[clamp(2.2rem,7vw,4.5rem)] uppercase leading-none text-testo mb-4"
          >
            SCOPRI DA DOVE <span className="rl-grad-text">INIZIARE.</span>
          </h2>

          <p className="text-muted/80 font-poppins leading-relaxed mb-7 max-w-lg mx-auto">
            60 secondi. 6 domande. Scopri il tuo punto di partenza nel reselling.
          </p>

          <Link
            href={QUIZ_URL}
            {...quizExternalProps}
            onClick={() => trackEvent("quiz_click_section")}
            id="cta-quiz-section"
            className="inline-block py-4 px-10 rounded-btn bg-viola text-testo font-poppins font-bold text-lg uppercase tracking-wide hover:bg-viola-hover transition-all shadow-lg shadow-viola/20"
          >
            FAI IL QUIZ
          </Link>

          <p className="mt-4 text-xs text-testo/60 font-poppins">
            Ti bastano 60 secondi
          </p>
        </div>
      </div>
    </section>
  );
}

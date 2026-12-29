"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { QUIZ_URL, IS_QUIZ_EXTERNAL } from "@/lib/config";
import { Play, X, ArrowRight } from "lucide-react";

const VIDEO_SRC = "/videos/sito/video-principale.mp4";
const VIDEO_POSTER = "/videos/sito/thumb-principale.jpg";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          trackEvent("view_hero");
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const quizExternalProps = IS_QUIZ_EXTERNAL
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero Resellife Academy"
      className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 bg-[#0A0A0E] overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Colonna testo — allineamento editoriale a sinistra su desktop, pulito su mobile */}
          <div className="lg:col-span-7 text-left">
            <p className="font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-[#A78BFA] mb-3">
              Resellife Academy · Italia
            </p>

            <h1
              style={{ fontFamily: "var(--font-anton), sans-serif" }}
              className="text-[clamp(2rem,7.5vw,4.3rem)] leading-[1.13] uppercase tracking-normal text-white mb-4"
            >
              INIZIA A FARE RESELLING
              <br />
              <span className="text-white/65">CON UN METODO.</span>
            </h1>

            <p className="font-poppins text-base sm:text-lg text-white/75 leading-relaxed max-w-xl mb-7">
              Fornitori già verificati, guide operative e il Bot Resellife per
              partire con ordine, senza sprecare tempo e budget andando a
              tentativi.
            </p>

            {/* CTA principale: FAI IL QUIZ */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md sm:max-w-lg">
              <Link
                href={QUIZ_URL}
                {...quizExternalProps}
                onClick={() => trackEvent("cta_quiz_hero")}
                id="cta-quiz-hero"
                className="flex-1 min-h-[52px] py-3.5 px-6 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins font-bold text-sm sm:text-base uppercase tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>FAI IL QUIZ</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/fornitori"
                onClick={() => trackEvent("fornitore_click")}
                id="cta-fornitori-hero"
                className="min-h-[52px] py-3.5 px-6 rounded-xl border border-white/15 bg-[#14131C] hover:border-white/30 text-white font-poppins font-semibold text-sm uppercase tracking-wide inline-flex items-center justify-center transition-colors"
              >
                VEDI I FORNITORI
              </Link>
            </div>

            <p className="mt-3 font-poppins text-xs text-white/55">
              Ti bastano 60 secondi · 6 domande rapide
            </p>
          </div>

          {/* Colonna video — cornice sobria, senza aloni al neon */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[260px] sm:max-w-[290px]">
              <div className="relative aspect-[344/538] rounded-2xl overflow-hidden bg-[#121118] border border-white/15">
                <video
                  ref={videoRef}
                  src={VIDEO_SRC}
                  poster={VIDEO_POSTER}
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden
                />

                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="absolute bottom-3.5 left-3.5 right-3.5 min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#111017]/90 hover:bg-black border border-white/20 text-white font-poppins font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Guarda con audio</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Video Player con audio */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8">
          <div className="relative w-full max-w-sm aspect-[344/538] max-h-[88vh] bg-black rounded-2xl overflow-hidden border border-white/15">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Chiudi video"
              className="absolute top-3 right-3 z-10 w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center bg-black/70 hover:bg-black rounded-full border border-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            <video
              src={VIDEO_SRC}
              poster={VIDEO_POSTER}
              className="absolute inset-0 w-full h-full object-contain"
              autoPlay
              controls
              controlsList="nodownload noremoteplayback noplaybackrate"
              disablePictureInPicture
              onContextMenu={(e) => e.preventDefault()}
              playsInline
            />
          </div>
        </div>
      )}
    </section>
  );
}

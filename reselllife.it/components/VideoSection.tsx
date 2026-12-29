"use client";

import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { SHOW_COLLAB_LABEL } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

interface GreetingClip {
  id: string;
  src: string;
  poster: string;
  title: string;
  subtitle: string;
  isCollaboration?: boolean;
}

const GREETING_CLIPS: GreetingClip[] = [
  {
    id: "vip-1",
    src: "/videos/sito/video-vip.mp4",
    poster: "/videos/sito/thumb-vip.jpg",
    title: "Lorenzo Xavier Fierro",
    subtitle: "Saluto alla community Resellife",
    isCollaboration: SHOW_COLLAB_LABEL,
  },
  {
    id: "bot-live",
    src: "/videos/sito/video-bot-demo.mp4",
    poster: "/videos/sito/thumb-bot.jpg",
    title: "Il Bot in azione",
    subtitle: "Esempio raccontato dagli studenti",
    isCollaboration: false,
  },
];

const TESTIMONIALS = [
  {
    id: 2,
    start: 0,
    end: 15.2,
    name: "Andrea",
    context: "Studente universitario",
    thumb: "/videos/dicono/thumb-2.jpg",
  },
  {
    id: 3,
    start: 15.25,
    end: 24.4,
    name: "Luca",
    context: "Lavora full-time",
    thumb: "/videos/dicono/thumb-3.jpg",
  },
  {
    id: 4,
    start: 24.45,
    end: 31.6,
    name: "Daniele",
    context: "Ha già un lavoro principale",
    thumb: "/videos/dicono/thumb-4.jpg",
  },
  {
    id: 5,
    start: 31.65,
    end: 37.0,
    name: "Simone",
    context: "Membro della community",
    thumb: "/videos/dicono/thumb-5.jpg",
  },
];

function VerticalTapCard({ clip }: { clip: GreetingClip }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.muted = isMuted;
      v.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          v.muted = true;
          setIsMuted(true);
          v.play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-white/10 bg-[#121118] overflow-hidden">
      <div className="relative aspect-[9/15] w-full bg-[#0A0A0E] overflow-hidden">
        <video
          ref={videoRef}
          src={clip.src}
          poster={clip.poster}
          playsInline
          preload="metadata"
          muted={isMuted}
          onPlaying={() => setHasFrame(true)}
          onEnded={() => setIsPlaying(false)}
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer"
        />

        {(!isPlaying || !hasFrame) && (
          <img
            src={clip.poster}
            alt={clip.title}
            onClick={togglePlay}
            className="absolute inset-0 w-full h-full object-cover cursor-pointer z-10"
          />
        )}

        {clip.isCollaboration && (
          <span className="absolute top-2.5 left-2.5 z-20 px-2.5 py-1 rounded-md bg-black/75 border border-white/15 font-poppins text-[10px] font-semibold uppercase tracking-wider text-white">
            Pubblicità
          </span>
        )}

        {isPlaying && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const next = !isMuted;
              setIsMuted(next);
              if (videoRef.current) videoRef.current.muted = next;
            }}
            aria-label={isMuted ? "Attiva audio" : "Disattiva audio"}
            className="absolute bottom-2.5 right-2.5 z-20 w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-black/75 border border-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        )}

        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Riproduci ${clip.title}`}
            className="absolute inset-0 m-auto z-20 w-12 h-12 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </button>
        )}
      </div>

      <div className="p-3 text-left border-t border-white/[0.08]">
        <h3 className="font-poppins font-semibold text-sm text-white leading-snug">
          {clip.title}
        </h3>
        <p className="font-poppins text-xs text-white/55 mt-0.5">
          {clip.subtitle}
        </p>
      </div>
    </div>
  );
}

export default function VideoSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const testimonialVideoRef = useRef<HTMLVideoElement>(null);

  const activeStory = TESTIMONIALS[currentIndex];

  const selectStory = (idx: number) => {
    setCurrentIndex(idx);
    const v = testimonialVideoRef.current;
    if (!v) return;
    const target = TESTIMONIALS[idx];
    v.currentTime = target.start;
    v.muted = isMuted;
    v.play()
      .then(() => {
        setIsPlaying(true);
        trackEvent("testimonial_view", { story: target.id });
      })
      .catch(() => {
        v.muted = true;
        setIsMuted(true);
        v.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      });
  };

  const toggleTestimonialPlay = () => {
    const v = testimonialVideoRef.current;
    if (!v) return;
    if (v.paused) {
      if (v.currentTime < activeStory.start || v.currentTime >= activeStory.end) {
        v.currentTime = activeStory.start;
      }
      v.muted = isMuted;
      v.play()
        .then(() => {
          setIsPlaying(true);
          trackEvent("testimonial_view", { story: activeStory.id });
        })
        .catch(() => {
          v.muted = true;
          setIsMuted(true);
          v.play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const v = testimonialVideoRef.current;
    if (!v || v.paused) return;
    if (v.currentTime >= activeStory.end) {
      const nextIdx = (currentIndex + 1) % TESTIMONIALS.length;
      setCurrentIndex(nextIdx);
      v.currentTime = TESTIMONIALS[nextIdx].start;
    }
  };

  return (
    <section
      id="video"
      aria-labelledby="video-heading"
      className="py-14 lg:py-20 bg-[#0A0A0E] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-white/45 mb-2">
            04 · Saluti e testimonianze
          </p>
          <h2
            id="video-heading"
            style={{ fontFamily: "var(--font-anton), sans-serif" }}
            className="text-[clamp(1.85rem,6.2vw,3.3rem)] uppercase text-white leading-[1.14] mb-3"
          >
            CHI LO STA FACENDO DAVVERO.
          </h2>
          <p className="font-poppins text-sm sm:text-base text-white/70">
            Tocca un video per avviarlo con audio e sottotitoli.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 1. I Vip Resellife */}
          <div className="lg:col-span-6">
            <p className="font-poppins text-xs font-semibold uppercase tracking-wider text-white/55 mb-3">
              I Vip Resellife
            </p>
            <div className="grid grid-cols-2 gap-3.5">
              {GREETING_CLIPS.map((clip) => (
                <VerticalTapCard key={clip.id} clip={clip} />
              ))}
            </div>
          </div>

          {/* 2. Testimonianze studenti */}
          <div className="lg:col-span-6">
            <p className="font-poppins text-xs font-semibold uppercase tracking-wider text-white/55 mb-3">
              Testimonianze studenti
            </p>
            <div className="rounded-2xl border border-white/10 bg-[#121118] p-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-6 relative aspect-[9/15] max-w-[240px] mx-auto w-full rounded-xl overflow-hidden bg-[#0A0A0E] border border-white/10">
                  <video
                    ref={testimonialVideoRef}
                    src="/videos/dicono/dicono-di-noi.mp4"
                    poster={activeStory.thumb}
                    playsInline
                    preload="metadata"
                    muted={isMuted}
                    onPlaying={() => setHasFrame(true)}
                    onTimeUpdate={handleTimeUpdate}
                    onClick={toggleTestimonialPlay}
                    className="w-full h-full object-cover cursor-pointer"
                  />

                  {(!isPlaying || !hasFrame) && (
                    <img
                      src={activeStory.thumb}
                      alt={`Testimonianza di ${activeStory.name}`}
                      onClick={toggleTestimonialPlay}
                      className="absolute inset-0 w-full h-full object-cover cursor-pointer z-10"
                    />
                  )}

                  <div className="absolute bottom-2.5 right-2.5 z-20 flex gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const next = !isMuted;
                        setIsMuted(next);
                        if (testimonialVideoRef.current) {
                          testimonialVideoRef.current.muted = next;
                        }
                      }}
                      aria-label={isMuted ? "Attiva audio" : "Disattiva audio"}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleTestimonialPlay();
                      }}
                      aria-label={isPlaying ? "Pausa" : "Riproduci"}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </button>
                  </div>

                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={toggleTestimonialPlay}
                      aria-label={`Ascolta la testimonianza di ${activeStory.name}`}
                      className="absolute inset-0 m-auto z-20 w-12 h-12 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  )}
                </div>

                <div className="sm:col-span-6 flex flex-col gap-2">
                  {TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectStory(idx)}
                      className={`w-full min-h-[52px] text-left rounded-xl p-2.5 border transition-colors flex items-center gap-3 cursor-pointer ${
                        idx === currentIndex
                          ? "border-[#A78BFA] bg-[#7C3AED]/20 text-white"
                          : "border-white/[0.08] bg-[#161520] text-white/80 hover:border-white/25"
                      }`}
                    >
                      <img
                        src={item.thumb}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <p className="font-poppins text-sm font-semibold text-white leading-tight">
                          {item.name}
                        </p>
                        <p className="font-poppins text-xs text-white/55 truncate">
                          {item.context}
                        </p>
                      </div>
                    </button>
                  ))}
                  <p className="font-poppins text-[11px] text-white/45 mt-1.5 leading-relaxed">
                    Esperienze individuali degli studenti. I risultati dipendono
                    dall&apos;impegno e dal tempo dedicato.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { QUIZ_URL } from "@/lib/config";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-[75vh] flex items-center justify-center pt-28 pb-20 px-4 bg-notte"
      >
        <div className="max-w-lg mx-auto text-center rl-card p-8 sm:p-10">
          <p className="font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-viola mb-3">
            Errore 404
          </p>
          <h1 className="font-anton text-[clamp(2rem,7.5vw,3.5rem)] uppercase text-white leading-[1.15] mb-4">
            Pagina non trovata
          </h1>
          <p className="font-poppins text-muted text-base leading-relaxed mb-8">
            La pagina che stai cercando non esiste o è stata spostata. Torna alla
            home per continuare la navigazione.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="bg-viola hover:bg-viola-hover text-white font-poppins font-bold text-sm px-6 py-3.5 rounded-btn transition-colors"
            >
              TORNA ALLA HOME
            </Link>
            <Link
              href={QUIZ_URL}
              className="border border-white/25 text-white font-poppins font-bold text-sm px-6 py-3.5 rounded-btn transition-colors"
            >
              FAI IL QUIZ
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

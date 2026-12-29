import { Gift } from "lucide-react";

const steps = [
  {
    n: "1",
    title: "Registrazione",
    text: "Ti registri sulle piattaforme indicate nella guida interna all'Academy.",
  },
  {
    n: "2",
    title: "Riscatto",
    text: "Riscatti i bonus di benvenuto disponibili seguendo le istruzioni.",
  },
  {
    n: "3",
    title: "Recupero",
    text: "Molti studenti recuperano parte dell'investimento tramite i bonus di benvenuto — tempi e importi variano da persona a persona.",
  },
];

export default function Bonus() {
  return (
    <section
      id="bonus"
      aria-labelledby="bonus-heading"
      className="py-14 lg:py-20 relative overflow-hidden"
    >
      <div aria-hidden className="rl-aurora -top-10 right-0 w-[300px] h-[300px] bg-fuchsia-500/25" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intestazione */}
        <div className="text-center mb-10">
          <span className="rl-chip mb-4">
            <Gift className="w-4 h-4 text-white" aria-hidden /> Incluso nell&apos;Academy
          </span>
          <h2
            id="bonus-heading"
            className="font-anton uppercase text-white"
          >
            INIZIA CON UN <span className="rl-grad-text">VANTAGGIO IN PIÙ.</span>
          </h2>
          <p className="mt-4 font-poppins text-base text-white/80">
            Bonus di benvenuto per i nuovi membri.
          </p>
        </div>

        {/* Passi: timeline verticale, comoda da leggere col pollice */}
        <ol className="relative">
          {/* linea di collegamento */}
          <span
            aria-hidden
            className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-white/60 via-white/25 to-transparent"
          />
          {steps.map((step, i) => (
            <li
              key={step.n}
              data-reveal
              style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
              className="relative flex gap-4 pb-5 last:pb-0"
            >
              <span className="relative z-10 grid place-items-center w-12 h-12 shrink-0 rounded-full bg-white text-viola font-anton text-xl shadow-[0_8px_24px_-6px_rgba(0,0,0,0.5)]">
                {step.n}
              </span>
              <div className="flex-1 rounded-2xl bg-black/25 border border-white/15 p-4">
                <h3 className="font-anton uppercase text-lg text-white mb-1">{step.title}</h3>
                <p className="font-poppins text-[0.95rem] leading-relaxed text-white/85">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Rinvio discreto alla voce FAQ dedicata ai requisiti 18+ e condizioni */}
        <p className="mt-6 text-center text-xs font-poppins text-white/60">
          Requisiti d&apos;età e condizioni delle piattaforme terze nelle{" "}
          <a
            href="#faq-bonus-18"
            className="underline underline-offset-2 text-white/85 hover:text-white transition-colors"
          >
            FAQ dedicate
          </a>{" "}
          e nelle{" "}
          <a
            href="/condizioni-generali"
            className="underline underline-offset-2 text-white/85 hover:text-white transition-colors"
          >
            condizioni generali
          </a>
          .
        </p>
      </div>
    </section>
  );
}

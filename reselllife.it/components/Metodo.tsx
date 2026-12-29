"use client";

const steps = [
  {
    id: "acquista",
    n: "01",
    title: "ACQUISTA",
    subtitle: "Selezione dei prodotti",
    body: "Individui i prodotti giusti a prezzo basso tramite fornitori già testati dall'Academy o segnalazioni in tempo reale del Bot Resellife.",
    detail: "Fornitori verificati · Bot Resellife 24/7",
    posterSrc: "/videos/metodo/aquista-poster.jpg",
    videoSrc: "/videos/metodo/aquista.mp4",
  },
  {
    id: "vendi",
    n: "02",
    title: "VENDI",
    subtitle: "Pubblicazione sui marketplace",
    body: "Pubblichi su Vinted, Subito, eBay o altri marketplace seguendo criteri precisi di foto, descrizione e posizionamento di prezzo.",
    detail: "Vinted · Subito · eBay · Altri marketplace",
    posterSrc: "/videos/metodo/vendi-poster.jpg",
    videoSrc: "/videos/metodo/vendi.mp4",
  },
  {
    id: "ripeti",
    n: "03",
    title: "RIPETI",
    subtitle: "Continuità operativa",
    body: "Reinvesti con ordine sulle categorie che ruotano meglio, passando da singole vendite occasionali a un metodo organizzato.",
    detail: "Metodo · Continuità · Gestione",
    posterSrc: "/videos/metodo/ripeti-poster.jpg",
    videoSrc: "/videos/metodo/ripeti.mp4",
  },
];

export default function Metodo() {
  return (
    <section
      id="metodo"
      aria-labelledby="metodo-heading"
      className="py-14 lg:py-20 bg-[#0D0D12] relative text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header allineato a sinistra */}
        <div className="max-w-xl mb-8 lg:mb-10">
          <p className="font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-white/45 mb-2">
            01 · Come funziona
          </p>
          <h2
            id="metodo-heading"
            style={{ fontFamily: "var(--font-anton), sans-serif" }}
            className="text-[clamp(1.85rem,6.2vw,3.3rem)] uppercase leading-[1.14] text-white mb-3"
          >
            IL METODO IN 3 PASSI.
          </h2>
          <p className="font-poppins text-white/70 text-sm sm:text-base leading-relaxed">
            Un processo concreto e ripetibile, senza passaggi inutili.
          </p>
        </div>

        {/* Vertical stack su telefono, 3 colonne su desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {steps.map((step) => (
            <article
              key={step.id}
              className="rounded-2xl bg-[#13121A] border border-white/10 p-5 flex flex-col justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="relative w-20 sm:w-24 aspect-[9/14] rounded-xl overflow-hidden bg-black border border-white/10 shrink-0">
                  <video
                    src={step.videoSrc}
                    poster={step.posterSrc}
                    data-autoplay-on-view="true"
                    muted
                    loop
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <span className="inline-block font-poppins text-xs font-semibold tracking-widest text-[#A78BFA] mb-1">
                    PASSO {step.n}
                  </span>
                  <h3
                    style={{ fontFamily: "var(--font-anton), sans-serif" }}
                    className="text-2xl uppercase text-white leading-tight"
                  >
                    {step.title}
                  </h3>
                  <p className="font-poppins text-xs font-medium text-white/50 mb-2">
                    {step.subtitle}
                  </p>
                  <p className="font-poppins text-sm text-white/75 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.08] text-xs font-poppins text-white/55">
                {step.detail}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

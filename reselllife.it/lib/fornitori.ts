/**
 * lib/fornitori.ts — Dati dei pack di fornitori venduti su Payhip.
 * Ordinati per prezzo ascendente. Nessun riferimento a Puff / Vape / Svapo.
 */

export interface FornitoreProduct {
  id: string;
  title: string;
  price: number;
  url: string;
  image: string;
  description: string;
  includes: string[];
  compareAtPrice?: number;
  featured?: boolean;
}

export const products: FornitoreProduct[] = [
  {
    id: "manuale-vinted",
    title: "Manuale Vinted 2026 — Guida operativa",
    price: 14.99,
    url: "https://payhip.com/b/TIwXx",
    image: "/fornitori/manuale-vinted.jpg",
    description:
      "La guida pratica in PDF per impostare il profilo Vinted, fotografare i capi, scrivere annunci chiari e gestire trattative e spedizioni.",
    includes: [
      "Ottimizzazione profilo e annunci su Vinted",
      "Strategie di prezzo, foto e descrizione",
      "Consegna immediata in PDF via email",
    ],
  },
  {
    id: "starter-pack",
    title: "Starter Pack — Fornitore + Manuale Vinted",
    price: 19.99,
    url: "https://payhip.com/b/4otCi",
    image: "/fornitori/starter-pack.jpg",
    description:
      "Il punto di partenza essenziale per chi vuole fare i primi test combinando contatti selezionati di abbigliamento e sneakers con il Manuale Vinted.",
    includes: [
      "Contatti selezionati abbigliamento e sneakers",
      "Manuale Vinted 2026 in formato PDF incluso",
      "Indicazioni pratiche per il primo ordine",
    ],
  },
  {
    id: "bundle-italiani",
    title: "Bundle Fornitori Italiani",
    price: 27.99,
    url: "https://payhip.com/b/bekUq",
    image: "/fornitori/bundle-italiani.jpg",
    description:
      "Raccolta di contatti diretti di fornitori operanti in Italia, pensata per chi preferisce comunicazioni rapide e spedizioni nazionali.",
    includes: [
      "Contatti diretti verificati in Italia",
      "Maglie sportive, profumi e abbigliamento",
      "Tempi di spedizione nazionali rapidi",
    ],
  },
  {
    id: "bundle-internazionali",
    title: "Bundle Fornitori Internazionali",
    price: 34.99,
    url: "https://payhip.com/b/OIhY5",
    image: "/fornitori/bundle-internazionali.jpg",
    description:
      "Contatti diretti di fornitori esteri testati dal team Resellife su più categorie merceologiche ad alta rotazione.",
    includes: [
      "Abbigliamento, sneakers e maglie sportive",
      "Profumi, elettronica, orologi e accessori",
      "Accesso diretto senza intermediari",
    ],
  },
  {
    id: "pack-completo",
    title: "Pack Completo Fornitori",
    price: 39.99,
    url: "https://payhip.com/b/ZXh9w",
    image: "/fornitori/pack-completo.jpg",
    description:
      "Tutti i contatti dei fornitori italiani e internazionali riuniti in un unico pack digitale completo.",
    includes: [
      "Tutti i fornitori italiani e internazionali",
      "Abbigliamento, sneakers, maglie, profumi, tech e accessori",
      "Un solo pagamento, consegna immediata via email",
    ],
    featured: true,
  },
  {
    id: "pack-completo-guida-vinted",
    title: "Pack Completo Fornitori + Manuale Vinted",
    price: 44.99,
    url: "https://payhip.com/b/4tc3z",
    image: "/fornitori/pack-completo-guida-vinted.jpg",
    description:
      "La soluzione completa che unisce tutti i contatti fornitori (Italia + estero) e il Manuale Vinted 2026 per curare anche la fase di vendita.",
    includes: [
      "Pack Completo Fornitori (Italia + Internazionali)",
      "Manuale Vinted 2026 completo incluso",
      "Consegna digitale immediata tramite Payhip",
    ],
  },
];

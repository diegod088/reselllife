import type { Metadata } from "next";
import QuizFlow from "@/components/QuizFlow";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Quiz Reseller in 60 secondi | Resellife Academy",
  description:
    "Scopri in 60 secondi da dove iniziare con il reselling. 6 domande rapide per capire il tuo punto di partenza.",
  alternates: {
    canonical: `${SITE_URL}/quiz`,
  },
  openGraph: {
    title: "Scopri il tuo profilo da Reseller | Resellife Academy",
    description:
      "Scopri in 60 secondi da dove iniziare con il reselling.",
    url: `${SITE_URL}/quiz`,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Quiz Resellife Academy",
      },
    ],
  },
};

export default function QuizPage() {
  return <QuizFlow />;
}

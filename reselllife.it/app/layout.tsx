import type { Metadata } from "next";
import { Archivo_Black, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/config";
import CookieBanner from "@/components/CookieBanner";
import WhatsAppBadge from "@/components/WhatsAppBadge";
import ScrollProgress from "@/components/motion/ScrollProgress";
import RevealObserver from "@/components/motion/RevealObserver";
import SmoothScroll from "@/components/motion/SmoothScroll";
import TextFx from "@/components/motion/TextFx";
import AutoPauseVideos from "@/components/motion/AutoPauseVideos";

const anton = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const poppins = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const SITE_DESCRIPTION =
  "Metodo, fornitori e Bot per iniziare nel reselling. Fai il quiz in 60 secondi.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Resellife Academy | Iniziare con il reselling in Italia",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "Resellife Academy | Iniziare con il reselling in Italia",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Resellife Academy",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Resellife Academy — Metodo, fornitori e Bot per iniziare nel reselling",
      },
    ],
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resellife Academy | Iniziare con il reselling in Italia",
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className={`${anton.variable} ${poppins.variable}`}>
      <body className="bg-notte text-testo font-poppins antialiased">
        <SmoothScroll />
        <TextFx />
        <AutoPauseVideos />
        <ScrollProgress />
        <RevealObserver />
        {children}
        <WhatsAppBadge />
        <CookieBanner />
      </body>
    </html>
  );
}

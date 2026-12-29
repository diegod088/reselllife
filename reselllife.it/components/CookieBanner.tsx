"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  GA4_ID,
  META_PIXEL_ID,
  TIKTOK_PIXEL_ID,
  HAS_TRACKING_COOKIES,
} from "@/lib/config";

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("rl:open-cookie-preferences"));
  }
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("rl_cookie_consent");
    if (!stored) {
      // Mostra automaticamente il banner all'ingresso solo se ci sono cookie di tracciamento attivi
      if (HAS_TRACKING_COOKIES) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setVisible(true);
      }
    } else {
      window.__consent = stored as "accepted" | "declined";
      if (stored === "accepted" && HAS_TRACKING_COOKIES) {
        loadAnalytics();
      }
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener("rl:open-cookie-preferences", handleOpen);
    return () =>
      window.removeEventListener("rl:open-cookie-preferences", handleOpen);
  }, []);

  function accept() {
    localStorage.setItem("rl_cookie_consent", "accepted");
    window.__consent = "accepted";
    if (HAS_TRACKING_COOKIES) loadAnalytics();
    setVisible(false);
  }

  function decline() {
    localStorage.setItem("rl_cookie_consent", "declined");
    window.__consent = "declined";
    setVisible(false);
  }

  function loadAnalytics() {
    if (GA4_ID && !document.getElementById("ga4-script")) {
      const s = document.createElement("script");
      s.id = "ga4-script";
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
      s.async = true;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function (...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag?.("js", new Date());
      window.gtag?.("config", GA4_ID);
    }

    if (META_PIXEL_ID && typeof window.fbq === "undefined") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const n: any = function (...args: unknown[]) {
        (n.q = n.q || []).push(args);
      };
      n.q = [];
      n.version = "2.0";
      window.fbq = n;
      const s = document.createElement("script");
      s.src = "https://connect.facebook.net/en_US/fbevents.js";
      s.async = true;
      document.head.appendChild(s);
      window.fbq?.("init", META_PIXEL_ID);
      window.fbq?.("track", "PageView");
    }

    if (TIKTOK_PIXEL_ID && !document.getElementById("tiktok-pixel-script")) {
      const s = document.createElement("script");
      s.id = "tiktok-pixel-script";
      s.async = true;
      s.innerHTML = `!function (w, d, t) {w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${TIKTOK_PIXEL_ID}');ttq.page();}(window, document, 'ttq');`;
      document.head.appendChild(s);
    }
  }

  if (!visible) return null;

  const activeTools = [
    GA4_ID ? "Google Analytics" : null,
    META_PIXEL_ID ? "Meta Pixel" : null,
    TIKTOK_PIXEL_ID ? "TikTok Pixel" : null,
  ].filter(Boolean);

  return (
    <div
      role="dialog"
      aria-label="Preferenze cookie"
      aria-modal="false"
      className="fixed bottom-0 left-0 right-0 z-[100] p-2.5 sm:p-4"
    >
      <div className="max-w-3xl mx-auto bg-superficie/98 border border-bordo rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-2xl">
        {HAS_TRACKING_COOKIES ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-testo/85 leading-snug">
              Usiamo cookie tecnici e, solo con il tuo consenso, strumenti di
              analisi/marketing ({activeTools.join(", ")}).{" "}
              <Link
                href="/informativa-sui-cookie"
                className="text-viola underline hover:text-viola-hover"
              >
                Informativa cookie
              </Link>
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={decline}
                className="flex-1 sm:flex-none min-h-[44px] px-4 py-2 rounded-xl border border-bordo text-testo/80 text-xs font-semibold uppercase hover:border-testo/40 transition-colors"
              >
                Solo tecnici
              </button>
              <button
                type="button"
                onClick={accept}
                className="flex-1 sm:flex-none min-h-[44px] px-4 py-2 rounded-xl bg-viola text-white text-xs font-bold uppercase hover:bg-viola-hover transition-colors"
              >
                Accetta
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-testo/85 leading-snug">
              Questo sito utilizza attualmente solo archiviazione e cookie
              tecnici necessari al funzionamento. Nessun tracciamento
              pubblicitario di terze parti è attivo.{" "}
              <Link
                href="/informativa-sui-cookie"
                className="text-viola underline hover:text-viola-hover"
              >
                Informativa cookie
              </Link>
            </p>
            <button
              type="button"
              onClick={decline}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-viola text-white text-xs font-bold uppercase hover:bg-viola-hover transition-colors shrink-0"
            >
              Ho capito
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

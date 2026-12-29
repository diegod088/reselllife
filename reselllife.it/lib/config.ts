/**
 * lib/config.ts — Single source of truth for all external URLs and env vars.
 */

const ENV: Record<string, string | undefined> = {
  NEXT_PUBLIC_ACADEMY_URL: process.env.NEXT_PUBLIC_ACADEMY_URL,
  NEXT_PUBLIC_FORM_ENDPOINT: process.env.NEXT_PUBLIC_FORM_ENDPOINT,
  NEXT_PUBLIC_CALENDLY_URL: process.env.NEXT_PUBLIC_CALENDLY_URL,
  NEXT_PUBLIC_COACHING_APPLY_URL: process.env.NEXT_PUBLIC_COACHING_APPLY_URL,
  NEXT_PUBLIC_QUIZ_URL: process.env.NEXT_PUBLIC_QUIZ_URL,
  NEXT_PUBLIC_GA4_ID: process.env.NEXT_PUBLIC_GA4_ID,
  NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  NEXT_PUBLIC_TIKTOK_PIXEL_ID: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID,
  NEXT_PUBLIC_SHOW_BOT_SECTION: process.env.NEXT_PUBLIC_SHOW_BOT_SECTION,
  NEXT_PUBLIC_SHOW_BONUS_WHEEL: process.env.NEXT_PUBLIC_SHOW_BONUS_WHEEL,
  NEXT_PUBLIC_SHOW_COLLAB_LABEL: process.env.NEXT_PUBLIC_SHOW_COLLAB_LABEL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
};

function get(key: string, fallback = ""): string {
  const val = ENV[key];
  return val && val.trim() !== "" ? val.trim() : fallback;
}

// ── Academy & WhatsApp URLs ──
export const WHATSAPP_ACADEMY_INFO_URL =
  "https://wa.me/393398420279?text=Ciao%21%20Vorrei%20informazioni%20sull%27Academy%20Resellife";
export const WHATSAPP_QUIZ_URL =
  "https://wa.me/393398420279?text=Ciao%21%20Ho%20fatto%20il%20quiz%20Resellife%20e%20vorrei%20capire%20da%20dove%20iniziare";
export const WHATSAPP_URL =
  "https://wa.me/393398420279?text=Ciao%2C+ho+visto+Resellife+e+vorrei+saperne+di+pi%C3%B9";
export const WHATSAPP_BADGE_URL =
  "https://wa.me/393398420279?text=Ciao%21%20Ho%20una%20domanda%20su%20Resellife%20Academy%2C%20potete%20aiutarmi%3F";

const academyEnv = get("NEXT_PUBLIC_ACADEMY_URL");
export const ACADEMY_URL =
  academyEnv && !/example\.com|placeholder/i.test(academyEnv)
    ? academyEnv
    : WHATSAPP_ACADEMY_INFO_URL;

export const FORM_ENDPOINT = get(
  "NEXT_PUBLIC_FORM_ENDPOINT",
  "https://httpbin.org/post"
);

export const CALENDLY_URL = get(
  "NEXT_PUBLIC_CALENDLY_URL",
  "https://calendly.com/resellifeacademy"
);

export const COACHING_APPLY_URL = get(
  "NEXT_PUBLIC_COACHING_APPLY_URL",
  "https://tally.so/r/Xx7jqO"
);

// ── Canonical links & contacts ──
export const CONTACT_EMAIL = "resellifeacademy@gmail.com";
export const CONTACT_PHONE_DISPLAY = "+39 339 842 0279";
export const CONTACT_PHONE_E164 = "+393398420279";
export const FORNITORI_URL = "/fornitori";
export const INSTAGRAM_URL = "https://www.instagram.com/resellife_/";
export const TIKTOK_URL = "https://www.tiktok.com/@_resellife._";

// Quiz stabile su /quiz (o URL esterno come https://quiz.resellife.it se impostato)
const rawQuizUrl = get("NEXT_PUBLIC_QUIZ_URL", "/quiz");
export const QUIZ_URL = /tally\.so/i.test(rawQuizUrl) ? "/quiz" : rawQuizUrl;
export const IS_QUIZ_EXTERNAL = /^https?:\/\//i.test(QUIZ_URL);

// ── Analytics (empty string = disabled) ──
export const GA4_ID = get("NEXT_PUBLIC_GA4_ID");
export const META_PIXEL_ID = get("NEXT_PUBLIC_META_PIXEL_ID");
export const TIKTOK_PIXEL_ID = get("NEXT_PUBLIC_TIKTOK_PIXEL_ID");
export const HAS_TRACKING_COOKIES = Boolean(
  GA4_ID || META_PIXEL_ID || TIKTOK_PIXEL_ID
);

// ── Feature flags ──
export const SHOW_BOT_SECTION =
  get("NEXT_PUBLIC_SHOW_BOT_SECTION", "true") === "true";

// Ruota dei bonus spenta al lancio senza cancellare il codice
export const SHOW_BONUS_WHEEL =
  get("NEXT_PUBLIC_SHOW_BONUS_WHEEL", "false") === "true";

export const SHOW_COLLAB_LABEL =
  get("NEXT_PUBLIC_SHOW_COLLAB_LABEL", "false") === "true";

// ── Site metadata (mai localhost nei metadati pubblici / sitemap / canonical) ──
const rawSiteUrl = get("NEXT_PUBLIC_SITE_URL", "https://www.resellife.it");
export const SITE_URL = /localhost|127\.0\.0\.1/i.test(rawSiteUrl)
  ? "https://www.resellife.it"
  : rawSiteUrl.replace(/\/+$/, "");

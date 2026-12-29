"use client";

import { usePathname } from "next/navigation";
import { WHATSAPP_BADGE_URL } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

export default function WhatsAppBadge() {
  const pathname = usePathname();
  if (pathname?.startsWith("/quiz")) {
    return null;
  }

  return (
    <a
      href={WHATSAPP_BADGE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_badge_click")}
      aria-label="Contattaci su WhatsApp"
      title="Hai una domanda? Scrivici su WhatsApp"
      className="fixed right-3.5 md:right-6 bottom-[calc(0.9rem+env(safe-area-inset-bottom))] md:bottom-6 z-[70] w-13 h-13 min-w-[52px] min-h-[52px] rounded-full bg-[#25D366] text-[#0A0A0A] border-2 border-[#0D0714] shadow-[0_8px_24px_rgba(37,211,102,0.45)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-200"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.2 28.8l6.56-1.72a12.74 12.74 0 0 0 6.244 1.624h.005c7.068 0 12.8-5.732 12.8-12.8s-5.737-12.704-12.805-12.704Zm0 23.344h-.004a10.58 10.58 0 0 1-5.394-1.477l-.387-.23-4.006 1.05 1.07-3.904-.252-.401a10.57 10.57 0 0 1-1.627-5.642c0-5.845 4.756-10.6 10.604-10.6 2.832 0 5.493 1.104 7.494 3.108a10.53 10.53 0 0 1 3.102 7.496c0 5.845-4.755 10.6-10.6 10.6Zm5.815-7.937c-.318-.16-1.886-.93-2.178-1.037-.292-.106-.505-.16-.717.16-.212.318-.823 1.036-1.009 1.249-.186.212-.372.239-.69.08-.319-.16-1.345-.496-2.562-1.581-.947-.844-1.586-1.887-1.772-2.206-.186-.319-.02-.491.14-.65.143-.143.318-.372.478-.558.159-.186.212-.319.318-.531.106-.213.053-.399-.026-.558-.08-.16-.717-1.727-.983-2.365-.259-.621-.522-.537-.717-.547l-.611-.01c-.212 0-.558.08-.85.398-.292.319-1.115 1.09-1.115 2.657s1.142 3.082 1.301 3.295c.16.212 2.248 3.431 5.446 4.812.761.329 1.355.525 1.818.672.764.243 1.46.208 2.01.126.613-.091 1.886-.77 2.151-1.514.266-.744.266-1.382.186-1.514-.08-.133-.292-.213-.61-.372Z" />
      </svg>
    </a>
  );
}

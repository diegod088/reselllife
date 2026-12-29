"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { QUIZ_URL, IS_QUIZ_EXTERNAL } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

interface NavbarProps {
  academyUrl?: string;
}

const LOGO_SRC = "/logo.png";

const NAV_LINKS = [
  { href: "/#ecosistema", label: "Academy" },
  { href: "/#bot", label: "Bot" },
  { href: "/fornitori", label: "Fornitori" },
  { href: "/#metodo", label: "Metodo" },
  { href: "/#faq", label: "FAQ" },
];

const MOBILE_MENU_LINKS = [
  { href: "/#ecosistema", label: "Academy" },
  { href: "/#bot", label: "Bot" },
  { href: "/fornitori", label: "Fornitori" },
  { href: "/#metodo", label: "Metodo" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar(_props: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const quizExternalProps = IS_QUIZ_EXTERNAL
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 h-16 ${scrolled || menuOpen
          ? "bg-[#0A0A0E]/95 backdrop-blur-md border-b border-white/10"
          : "bg-[#0A0A0E]/85 backdrop-blur-sm border-b border-white/[0.06]"
        }`}
      aria-label="Navigazione principale"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-2">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 hover:opacity-90 transition-opacity py-1 min-h-[44px]"
          aria-label="Resellife Academy — homepage"
        >
          {!logoError ? (
            <Image
              src={LOGO_SRC}
              alt="Resellife Academy"
              width={168}
              height={52}
              className="h-9 sm:h-10 w-auto object-contain"
              onError={() => setLogoError(true)}
              priority
            />
          ) : (
            <span className="font-anton text-xl uppercase text-white tracking-wide">
              Resellife
            </span>
          )}
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-6 text-sm text-white/70">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={QUIZ_URL}
            {...quizExternalProps}
            onClick={() => trackEvent("quiz_click_nav")}
            className="min-h-[40px] py-2 px-4 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins font-bold text-xs uppercase tracking-wide inline-flex items-center justify-center transition-colors"
          >
            FAI IL QUIZ
          </Link>
        </div>

        {/* Mobile: FAI IL QUIZ + Menu (>= 44x44px) */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href={QUIZ_URL}
            {...quizExternalProps}
            onClick={() => {
              setMenuOpen(false);
              trackEvent("quiz_click_nav_mobile");
            }}
            className="min-h-[40px] py-2 px-3.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins font-bold text-xs uppercase tracking-wide inline-flex items-center justify-center"
          >
            FAI IL QUIZ
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl border border-white/12 bg-[#14131C] text-white flex items-center justify-center"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#0D0C13] border-b border-white/12 px-4 pt-2 pb-4"
        >
          <ul className="flex flex-col divide-y divide-white/[0.08]">
            {MOBILE_MENU_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between min-h-[48px] py-2.5 font-poppins font-medium text-base text-white/90 hover:text-white"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-white/40" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

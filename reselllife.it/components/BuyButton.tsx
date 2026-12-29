"use client";

import { ArrowUpRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface BuyButtonProps {
  url: string;
  productId: string;
  price: number;
  label: string;
  ariaLabel: string;
}

export default function BuyButton({
  url,
  productId,
  price,
  label,
  ariaLabel,
}: BuyButtonProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() =>
        trackEvent("fornitore_click", { product: productId, price })
      }
      className="w-full min-h-[48px] py-3 px-5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins font-semibold text-sm uppercase tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4" />
    </a>
  );
}

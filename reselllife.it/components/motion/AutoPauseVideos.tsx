"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AutoPauseVideos() {
  const pathname = usePathname();

  useEffect(() => {
    const vids = Array.from(
      document.querySelectorAll<HTMLVideoElement>(
        "video[autoplay][loop], video[loop][muted], video[data-autoplay-on-view]"
      )
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (!v.muted) return;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      },
      { threshold: 0.1, rootMargin: "200px 0px" }
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}

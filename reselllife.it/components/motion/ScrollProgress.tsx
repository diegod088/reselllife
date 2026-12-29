"use client";

import { usePathname } from "next/navigation";
import { useScroll, useSpring, motion } from "motion/react";

/** Fixed 3px scroll progress bar (hidden on /quiz where the 6-question bar lives). */
export default function ScrollProgress() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (pathname?.startsWith("/quiz")) {
    return null;
  }

  return (
    <motion.div
      aria-hidden
      style={{
        scaleX,
        transformOrigin: "0%",
        background: "linear-gradient(to right, #A855F7, #7B2FD6, #A855F7)",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        zIndex: 60,
        pointerEvents: "none",
      }}
    />
  );
}

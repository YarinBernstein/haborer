"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BoxerMascot from "./BoxerMascot";
import { LOADING_PHRASES, EVIDENCE_LOADING_PHRASES } from "@/lib/prompt";

interface LoadingOverlayProps {
  hasEvidence: boolean;
}

export default function LoadingOverlay({ hasEvidence }: LoadingOverlayProps) {
  const phrases = useMemo(
    () => (hasEvidence ? [...LOADING_PHRASES, ...EVIDENCE_LOADING_PHRASES] : LOADING_PHRASES),
    [hasEvidence]
  );
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    setPhraseIndex(0);
    const interval = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [phrases]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-ink/95 px-4 backdrop-blur-sm sm:gap-8">
      <div className="relative flex items-center justify-center gap-1 sm:gap-2">
        <div className="absolute h-36 w-56 animate-pulse-glow rounded-full bg-gradient-to-br from-red-side/40 to-blue-side/40 blur-2xl sm:h-44 sm:w-64" />
        <div style={{ transform: "rotate(-6deg)" }}>
          <BoxerMascot size={95} animated mask="red" className="sm:hidden" />
          <BoxerMascot size={130} animated mask="red" className="hidden sm:inline-block" />
        </div>
        <div style={{ transform: "rotate(6deg)" }}>
          <BoxerMascot size={95} animated mask="blue" className="sm:hidden" />
          <BoxerMascot size={130} animated mask="blue" className="hidden sm:inline-block" />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={phraseIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="max-w-xs text-center text-base font-semibold tracking-wide text-white/80 sm:max-w-none sm:text-lg"
        >
          {phrases[phraseIndex]}
        </motion.p>
      </AnimatePresence>

      <div className="flex gap-1.5">
        {phrases.slice(0, 5).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              i === phraseIndex % 5 ? "bg-white" : "bg-white/20"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}

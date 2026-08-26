"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { toBlob } from "html-to-image";
import confetti from "canvas-confetti";
import BoxerMascot from "./BoxerMascot";
import ShareVerdictButton, { type ShareStatus } from "./ShareVerdictButton";
import { playVictoryCheer } from "@/lib/sound";
import type { JudgeVerdict } from "@/lib/types";

interface ResultsScreenProps {
  verdict: JudgeVerdict;
  redName: string;
  blueName: string;
  onReset: () => void;
}

export default function ResultsScreen({ verdict, redName, blueName, onReset }: ResultsScreenProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [shareStatus, setShareStatus] = useState<ShareStatus>("idle");

  const isNone = verdict.winner === "none";
  const isRed = verdict.winner === "red";
  const winnerName = isRed ? redName : blueName;
  const loserName = isRed ? blueName : redName;
  const accent = isRed ? "text-red-glow" : "text-blue-glow";
  const chipWinner = isRed ? "bg-red-side" : "bg-blue-side";
  const chipLoser = isRed ? "bg-blue-side" : "bg-red-side";

  const backgroundClass = isNone
    ? "from-ink via-[#2a2a35] to-ink"
    : isRed
      ? "from-red-dark via-red-side to-red-dark"
      : "from-blue-dark via-blue-side to-blue-dark";

  useEffect(() => {
    if (isNone) return;
    const timer = setTimeout(() => {
      playVictoryCheer();
      confetti({
        particleCount: 80,
        spread: 65,
        startVelocity: 32,
        origin: { y: 0.35 },
        ticks: 220,
        scalar: 0.9,
        colors: isRed ? ["#e11d2e", "#ff6b6b", "#ffffff"] : ["#1d4fe1", "#5b8bff", "#ffffff"],
        disableForReducedMotion: true,
      });
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleShare = async () => {
    if (!cardRef.current || shareStatus === "working") return;
    setShareStatus("working");

    try {
      const blob = await toBlob(cardRef.current, { pixelRatio: 2 });
      if (!blob) throw new Error("Image generation returned nothing");

      const file = new File([blob], "haborer-verdict.png", { type: "image/png" });
      const nav = navigator as Navigator & { canShare?: (data?: ShareData) => boolean };

      let shared = false;
      if (nav.canShare && nav.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: "הבורר פסק!", text: verdict.headline });
          shared = true;
        } catch (shareErr) {
          if (shareErr instanceof DOMException && shareErr.name === "AbortError") {
            setShareStatus("idle");
            return;
          }
          // Sharing failed for some other reason (unsupported edge case, gesture
          // timing, etc.) - fall through to a plain download instead of erroring out.
        }
      }

      if (!shared) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "haborer-verdict.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }
      setShareStatus("done");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setShareStatus("idle");
        return;
      }
      console.error("Share failed:", err);
      setShareStatus("error");
    } finally {
      setTimeout(() => setShareStatus("idle"), 2500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto bg-ink"
    >
      <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center px-4 py-10 sm:px-6 sm:py-12">
        <div
          ref={cardRef}
          className={`w-full rounded-[2rem] bg-gradient-to-br ${backgroundClass} px-4 py-10 text-center shadow-2xl sm:px-8 sm:py-12`}
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.15 }}
            className="flex justify-center"
          >
            <BoxerMascot size={110} />
          </motion.div>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-outline mt-6 break-words font-display text-4xl font-black tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] sm:text-6xl md:text-7xl"
          >
            {isNone ? "אין כאן ויכוח" : `הניצחון של ${winnerName}!`}
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="mt-3 break-words px-2 text-lg font-bold uppercase tracking-widest text-white/90 sm:text-xl"
          >
            {verdict.headline}
          </motion.p>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="mx-auto mt-4 max-w-xl text-base text-white/85"
          >
            {verdict.summary}
          </motion.p>

          {!isNone && (
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="mt-10 grid w-full gap-4 text-right sm:grid-cols-2"
            >
              <div className="rounded-2xl bg-black/25 p-5">
                <span className={`inline-block rounded-full ${chipWinner} px-3 py-1 text-xs font-bold uppercase tracking-wider text-white`}>
                  הנימוקים של {winnerName}
                </span>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {verdict.winnerPoints.map((point, i) => (
                    <li key={i} className="flex gap-2">
                      <span className={accent}>✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-black/25 p-5">
                <span className={`inline-block rounded-full ${chipLoser} px-3 py-1 text-xs font-bold uppercase tracking-wider text-white`}>
                  הטעויות של {loserName}
                </span>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {verdict.loserFlaws.map((point, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-white/50">✗</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {verdict.closingRemark && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mx-auto mt-8 max-w-xl italic text-white/70"
            >
              "{verdict.closingRemark}"
            </motion.p>
          )}

          <p className="mt-8 text-[11px] font-semibold uppercase tracking-widest text-white/40">הבורר · הבינה המלאכותית שפוסקת בלי פשרות</p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95, duration: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <ShareVerdictButton onClick={handleShare} status={shareStatus} />
          <button
            type="button"
            onClick={onReset}
            className="rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-wider text-ink shadow-xl transition hover:scale-105 active:scale-95"
          >
            התחילו ויכוח חדש
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import BoxerMascot from "./BoxerMascot";

/** Brief full-screen intro shown once when the app first loads. */
export default function IntroSplash() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 overflow-hidden bg-ink"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-red-side/10 via-transparent to-blue-side/10" />
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-red-side/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-blue-side/20 blur-3xl" />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 14 }}
        className="relative z-10"
      >
        <BoxerMascot size={110} animated />
      </motion.div>

      <motion.h1
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="relative z-10 font-display text-4xl font-black tracking-tight text-white sm:text-5xl"
      >
        הבורר
      </motion.h1>

      <motion.p
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        className="relative z-10 max-w-xs text-center text-sm text-white/60"
      >
        תנו לבורר להכריע את הויכוח שלכם
      </motion.p>
    </motion.div>
  );
}

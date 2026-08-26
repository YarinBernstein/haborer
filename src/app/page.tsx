"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import BoxerMascot from "@/components/BoxerMascot";
import ArgumentSide from "@/components/ArgumentSide";
import QuestionInput from "@/components/QuestionInput";
import EvidenceUpload from "@/components/EvidenceUpload";
import SettleButton from "@/components/SettleButton";
import LoadingOverlay from "@/components/LoadingOverlay";
import ResultsScreen from "@/components/ResultsScreen";
import IntroSplash from "@/components/IntroSplash";
import { playBell } from "@/lib/sound";
import type { EvidenceImage, JudgeVerdict } from "@/lib/types";

type Stage = "form" | "loading" | "results";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [stage, setStage] = useState<Stage>("form");
  const [question, setQuestion] = useState("");
  const [redName, setRedName] = useState("");
  const [blueName, setBlueName] = useState("");
  const [redArgument, setRedArgument] = useState("");
  const [blueArgument, setBlueArgument] = useState("");
  const [images, setImages] = useState<EvidenceImage[]>([]);
  const [verdict, setVerdict] = useState<JudgeVerdict | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = redArgument.trim().length > 0 || blueArgument.trim().length > 0;

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  const handleSettle = async () => {
    if (!canSubmit) return;
    playBell();
    setError(null);
    setStage("loading");

    try {
      const res = await fetch("/api/judge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, redName, blueName, redArgument, blueArgument, images }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "הבורר סירב לפסוק.");
      }

      setVerdict(data as JudgeVerdict);
      setStage("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "משהו השתבש.");
      setStage("form");
    }
  };

  const handleReset = () => {
    setStage("form");
    setVerdict(null);
    setQuestion("");
    setRedName("");
    setBlueName("");
    setRedArgument("");
    setBlueArgument("");
    setImages([]);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-red-side/10 via-transparent to-blue-side/10" />
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-red-side/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-blue-side/20 blur-3xl" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-10 sm:py-14">
        <header className="mb-8 flex flex-col items-center gap-3 text-center">
          <BoxerMascot size={80} />
          <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl">
            הבורר
          </h1>
          <div className="h-1 w-24 rounded-full bg-gradient-to-r from-red-side to-blue-side" />
          <p className="max-w-md text-sm text-white/50">
            אל תהיה חכם - תהיה צודק
          </p>
        </header>

        {error && (
          <div className="mb-6 w-full max-w-2xl rounded-xl border border-red-side/40 bg-red-side/10 px-4 py-3 text-center text-sm text-red-glow">
            {error}
          </div>
        )}

        <div className="grid w-full grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-6">
          <ArgumentSide
            side="red"
            name={redName}
            onNameChange={setRedName}
            value={redArgument}
            onChange={setRedArgument}
            placeholder="כתבו כאן את הצד שלכם בסיפור..."
          />
          <QuestionInput value={question} onChange={setQuestion} />
          <ArgumentSide
            side="blue"
            name={blueName}
            onNameChange={setBlueName}
            value={blueArgument}
            onChange={setBlueArgument}
            placeholder="כתבו כאן את הצד שלכם בסיפור..."
          />
        </div>

        <div className="mt-8 w-full max-w-2xl">
          <h2 className="mb-2 text-center text-xs font-semibold uppercase tracking-widest text-white/40">
            ראיות
          </h2>
          <EvidenceUpload images={images} onChange={setImages} />
        </div>

        <div className="mt-10">
          <SettleButton onClick={handleSettle} disabled={!canSubmit} />
        </div>

        <p className="mt-6 max-w-xs text-center text-[11px] leading-relaxed text-white/25">
          פועל בעזרת בינה מלאכותית (Gemini) — הטענות והתמונות שאתם מזינים נשלחות אליה רק לצורך מתן הפסיקה.
        </p>
      </div>

      <AnimatePresence>
        {showIntro && <IntroSplash key="intro" />}
        {stage === "loading" && <LoadingOverlay key="loading" hasEvidence={images.length > 0} />}
        {stage === "results" && verdict && (
          <ResultsScreen
            key="results"
            verdict={verdict}
            redName={redName.trim() || "הצד האדום"}
            blueName={blueName.trim() || "הצד הכחול"}
            onReset={handleReset}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

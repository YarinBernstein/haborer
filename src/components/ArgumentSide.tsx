"use client";

import { useSpeechToText } from "@/hooks/useSpeechToText";
import MicButton from "./MicButton";
import type { Side } from "@/lib/types";

interface ArgumentSideProps {
  side: Side;
  name: string;
  onNameChange: (value: string) => void;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

const SIDE_STYLES: Record<Side, { border: string; ring: string; label: string; nameInput: string; glow: string }> = {
  red: {
    border: "border-red-side/40 focus-within:border-red-side",
    ring: "focus-within:shadow-[0_0_0_4px_rgba(225,29,46,0.15)]",
    label: "text-red-glow",
    nameInput: "border-red-side/50 focus:border-red-side focus:ring-red-side/20",
    glow: "from-red-side/20",
  },
  blue: {
    border: "border-blue-side/40 focus-within:border-blue-side",
    ring: "focus-within:shadow-[0_0_0_4px_rgba(29,79,225,0.15)]",
    label: "text-blue-glow",
    nameInput: "border-blue-side/50 focus:border-blue-side focus:ring-blue-side/20",
    glow: "from-blue-side/20",
  },
};

export default function ArgumentSide({ side, name, onNameChange, value, onChange, placeholder }: ArgumentSideProps) {
  const styles = SIDE_STYLES[side];

  const { isSupported, isListening, toggle, error } = useSpeechToText({
    lang: "he-IL",
    onTranscript: (chunk) => {
      onChange(value ? `${value} ${chunk}` : chunk);
    },
  });

  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl border-2 bg-gradient-to-b ${styles.glow} to-white/5 p-4 backdrop-blur-sm transition-shadow ${styles.border} ${styles.ring}`}
    >
      <div className="mb-4 flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <label className={`mb-1 block text-[11px] font-bold uppercase tracking-wide ${styles.label}`}>
            השם שלך
          </label>
          <input
            type="text"
            dir="rtl"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            className={`w-full rounded-lg border-2 bg-black/25 px-3 py-1.5 text-sm font-semibold text-white placeholder:text-white/30 outline-none focus:ring-2 ${styles.nameInput}`}
          />
        </div>
        <MicButton isListening={isListening} isSupported={isSupported} onClick={toggle} side={side} />
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={8}
        dir="rtl"
        className="duel-scrollbar w-full flex-1 resize-none rounded-xl bg-black/20 p-3 text-sm text-white placeholder:text-white/30 outline-none"
      />

      {error && <p className="mt-2 text-xs text-red-glow">{error}</p>}
    </div>
  );
}

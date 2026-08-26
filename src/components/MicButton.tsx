"use client";

interface MicButtonProps {
  isListening: boolean;
  isSupported: boolean;
  onClick: () => void;
  side: "red" | "blue";
}

export default function MicButton({ isListening, isSupported, onClick, side }: MicButtonProps) {
  const ring = side === "red" ? "focus-visible:ring-red-glow" : "focus-visible:ring-blue-glow";
  const active = side === "red" ? "bg-red-side" : "bg-blue-side";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!isSupported}
      title={
        isSupported
          ? isListening
            ? "עצירת ההקלטה"
            : "הכתבת הטענה שלך"
          : "זיהוי דיבור אינו נתמך בדפדפן הזה"
      }
      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition
        outline-none focus-visible:ring-2 ${ring}
        ${isListening ? `${active} text-white shadow-lg animate-pulse-glow` : "bg-white/10 text-white/70 hover:bg-white/20"}
        ${!isSupported ? "cursor-not-allowed opacity-40" : "cursor-pointer"}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Z"
          fill="currentColor"
        />
        <path
          d="M19 11a1 1 0 1 0-2 0 5 5 0 0 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.92V20H9a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-2v-2.08A7 7 0 0 0 19 11Z"
          fill="currentColor"
        />
      </svg>
      {isListening ? "מקליט..." : "דברו"}
    </button>
  );
}

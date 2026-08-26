"use client";

export type ShareStatus = "idle" | "working" | "done" | "error";

interface ShareVerdictButtonProps {
  onClick: () => void;
  status: ShareStatus;
}

const LABELS: Record<ShareStatus, string> = {
  idle: "שתפו כתמונה",
  working: "מכינים תמונה...",
  done: "בוצע!",
  error: "לא הצלחנו, נסו שוב",
};

export default function ShareVerdictButton({ onClick, status }: ShareVerdictButtonProps) {
  const disabled = status === "working";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`group relative overflow-hidden rounded-full px-6 py-3 text-sm font-black uppercase tracking-wider text-white shadow-2xl transition-transform
        ${disabled ? "cursor-wait opacity-90" : "hover:scale-105 active:scale-95"}`}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-red-side via-purple-600 to-blue-side" />
      <span className="absolute inset-0 bg-gradient-to-r from-red-side via-purple-600 to-blue-side opacity-0 blur-xl transition-opacity group-hover:opacity-70" />
      <span className="relative flex items-center gap-2">
        {status === "working" ? (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.3" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        ) : status === "done" ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12l5 5 9-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 4v12m0-12 4 4m-4-4-4 4M5 16v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {LABELS[status]}
      </span>
    </button>
  );
}

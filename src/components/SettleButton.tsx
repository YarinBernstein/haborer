"use client";

interface SettleButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function SettleButton({ onClick, disabled }: SettleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`group relative overflow-hidden rounded-full px-10 py-4 text-lg font-black uppercase tracking-widest text-white shadow-2xl transition-transform
        ${disabled ? "cursor-not-allowed opacity-40" : "hover:scale-105 active:scale-95"}`}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-red-side via-purple-600 to-blue-side" />
      <span className="absolute inset-0 bg-gradient-to-r from-red-side via-purple-600 to-blue-side opacity-0 blur-xl transition-opacity group-hover:opacity-70" />
      <span className="relative">⚔ תנו לבורר להכריע</span>
    </button>
  );
}

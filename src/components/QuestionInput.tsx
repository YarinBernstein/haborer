"use client";

interface QuestionInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function QuestionInput({ value, onChange }: QuestionInputProps) {
  return (
    <div className="flex w-full items-center justify-center self-center md:h-full md:w-56 lg:w-64">
      <div className="w-full rounded-2xl border border-white/15 bg-ink/90 p-1 shadow-2xl backdrop-blur-md">
        <div className="rounded-xl bg-gradient-to-b from-red-side/20 via-white/5 to-blue-side/20 p-4">
          <label className="block text-center text-[11px] font-semibold uppercase tracking-widest text-white/50">
            על מה אתם מתווכחים?
          </label>
          <input
            type="text"
            dir="rtl"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="mt-2 w-full rounded-lg bg-black/30 px-3 py-2 text-center text-sm font-medium text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-white/30"
          />
        </div>
      </div>
    </div>
  );
}

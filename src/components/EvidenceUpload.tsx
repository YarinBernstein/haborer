"use client";

import { useCallback, useRef, useState } from "react";
import type { EvidenceImage } from "@/lib/types";

interface EvidenceUploadProps {
  images: EvidenceImage[];
  onChange: (images: EvidenceImage[]) => void;
  maxImages?: number;
}

function fileToEvidence(file: File): Promise<EvidenceImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1] ?? "";
      resolve({ name: file.name, mimeType: file.type, data: base64 });
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export default function EvidenceUpload({ images, onChange, maxImages = 6 }: EvidenceUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback(
    async (fileList: FileList | null) => {
      if (!fileList) return;
      const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
      const room = Math.max(0, maxImages - images.length);
      const accepted = files.slice(0, room);
      const evidences = await Promise.all(accepted.map(fileToEvidence));
      onChange([...images, ...evidences]);
    },
    [images, maxImages, onChange]
  );

  const removeAt = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          void addFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition-colors
          ${isDragOver ? "border-white bg-white/10" : "border-white/20 bg-white/[0.03] hover:border-white/40"}`}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-white/50">
          <path
            d="M12 16V4m0 0L7 9m5-5 5 5M5 20h14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="text-sm text-white/60">
          גררו לכאן ראיות — צילומי מסך מוואטסאפ, קבלות, כל דבר
        </p>
        <p className="text-xs text-white/30">או לחצו לבחירת קבצים ({images.length}/{maxImages})</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => void addFiles(e.target.files)}
        />
      </div>

      {images.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((img, i) => (
            <div key={`${img.name}-${i}`} className="group relative h-20 w-20 overflow-hidden rounded-lg border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`data:${img.mimeType};base64,${img.data}`}
                alt={img.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeAt(i);
                }}
                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                title="הסרה"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

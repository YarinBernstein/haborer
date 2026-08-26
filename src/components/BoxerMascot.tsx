"use client";

import { useId } from "react";

type MaskStyle = "split" | "red" | "blue";

interface BoxerMascotProps {
  size?: number;
  animated?: boolean;
  /** "split" (default) is the half-red/half-blue judge used as the app logo. "red"/"blue" render a solid-color fighter for head-to-head scenes. */
  mask?: MaskStyle;
  className?: string;
}

const PALETTE: Record<MaskStyle, { left: string; right: string; leftGloveDark: string; rightGloveDark: string; shortsLeft: string; shortsRight: string }> = {
  split: {
    left: "#e11d2e",
    right: "#1d4fe1",
    leftGloveDark: "#7a0f18",
    rightGloveDark: "#0f1f7a",
    shortsLeft: "#e11d2e",
    shortsRight: "#1d4fe1",
  },
  red: {
    left: "#e11d2e",
    right: "#e11d2e",
    leftGloveDark: "#7a0f18",
    rightGloveDark: "#7a0f18",
    shortsLeft: "#e11d2e",
    shortsRight: "#e11d2e",
  },
  blue: {
    left: "#1d4fe1",
    right: "#1d4fe1",
    leftGloveDark: "#0f1f7a",
    rightGloveDark: "#0f1f7a",
    shortsLeft: "#1d4fe1",
    shortsRight: "#1d4fe1",
  },
};

/**
 * Placeholder mascot: a full-body cartoon boxer in a guard stance. Pure inline
 * SVG so it needs no image assets and can be recolored/animated via CSS.
 * `animated` swaps the calm idle sway for a fast, aggressive punching flurry
 * (used on the loading screen, alongside a solid "red"/"blue" mask for the
 * two dueling fighters there).
 */
export default function BoxerMascot({ size = 96, animated = false, mask = "split", className = "" }: BoxerMascotProps) {
  const uid = useId();
  const headClip = `head-clip-${uid}`;
  const shortsClip = `shorts-clip-${uid}`;
  const width = size;
  const height = Math.round(size * 1.5);
  const palette = PALETTE[mask];

  return (
    <div className={`relative inline-block ${className}`} style={{ width, height }}>
      <svg viewBox="0 0 200 300" width={width} height={height} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id={headClip}>
            <circle cx="100" cy="55" r="36" />
          </clipPath>
          <clipPath id={shortsClip}>
            <rect x="64" y="178" width="72" height="36" rx="14" />
          </clipPath>
        </defs>

        <g
          className={animated ? "animate-stance-fight" : "animate-stance-idle"}
          style={{ transformOrigin: "100px 225px" }}
        >
          {/* legs */}
          <rect x="72" y="214" width="20" height="50" rx="9" fill="#f0b98a" stroke="#0b0b10" strokeWidth="3" />
          <rect x="108" y="214" width="20" height="50" rx="9" fill="#f0b98a" stroke="#0b0b10" strokeWidth="3" />
          <ellipse cx="82" cy="268" rx="15" ry="9" fill="#151318" stroke="#0b0b10" strokeWidth="2" />
          <ellipse cx="118" cy="268" rx="15" ry="9" fill="#151318" stroke="#0b0b10" strokeWidth="2" />

          {/* torso */}
          <rect x="66" y="92" width="68" height="88" rx="30" fill="#f0b98a" stroke="#0b0b10" strokeWidth="3" />
          <path d="M78 108 Q100 118 122 108" stroke="#0b0b10" strokeWidth="2" fill="none" opacity="0.15" />
          <line x1="100" y1="110" x2="100" y2="174" stroke="#0b0b10" strokeWidth="2" opacity="0.15" />
          <line x1="86" y1="150" x2="114" y2="150" stroke="#0b0b10" strokeWidth="2" opacity="0.15" />
          <line x1="86" y1="165" x2="114" y2="165" stroke="#0b0b10" strokeWidth="2" opacity="0.15" />

          {/* shorts */}
          <rect x="62" y="170" width="76" height="10" rx="4" fill="#151318" opacity="0.55" />
          <g clipPath={`url(#${shortsClip})`}>
            <rect x="64" y="178" width="36" height="36" fill={palette.shortsLeft} />
            <rect x="100" y="178" width="36" height="36" fill={palette.shortsRight} />
          </g>
          <rect x="64" y="178" width="72" height="36" rx="14" fill="none" stroke="#0b0b10" strokeWidth="3" />

          {/* head */}
          <circle cx="66" cy="57" r="7" fill="#f0b98a" stroke="#0b0b10" strokeWidth="2.5" />
          <circle cx="134" cy="57" r="7" fill="#f0b98a" stroke="#0b0b10" strokeWidth="2.5" />
          <circle cx="100" cy="55" r="36" fill="#f0b98a" stroke="#0b0b10" strokeWidth="3.5" />

          <g clipPath={`url(#${headClip})`}>
            <rect x="64" y="30" width="36" height="34" fill={palette.left} />
            <rect x="100" y="30" width="36" height="34" fill={palette.right} />
          </g>
          <rect x="98" y="30" width="4" height="34" fill="#0b0b10" opacity="0.35" />
          <circle cx="100" cy="55" r="36" fill="none" stroke="#0b0b10" strokeWidth="3.5" />

          {/* angry furrowed brows */}
          <path d="M70 34 L88 43" stroke="#0b0b10" strokeWidth="5" strokeLinecap="round" />
          <path d="M130 34 L112 43" stroke="#0b0b10" strokeWidth="5" strokeLinecap="round" />

          {/* eyes */}
          <ellipse cx="82" cy="51" rx="7" ry="5.5" fill="#0b0b10" />
          <ellipse cx="118" cy="51" rx="7" ry="5.5" fill="#0b0b10" />

          {/* headgear straps */}
          <path d="M64 50 Q54 57 64 66" stroke="#0b0b10" strokeWidth="3" fill="none" opacity="0.4" />
          <path d="M136 50 Q146 57 136 66" stroke="#0b0b10" strokeWidth="3" fill="none" opacity="0.4" />

          {/* clenched, gritted-teeth mouth */}
          <path
            d="M80 76 Q100 71 120 76 L118 87 Q100 91 82 87 Z"
            fill="#ffffff"
            stroke="#0b0b10"
            strokeWidth="2"
          />
          <line x1="93" y1="75" x2="93" y2="88" stroke="#0b0b10" strokeWidth="1.5" />
          <line x1="107" y1="75" x2="107" y2="88" stroke="#0b0b10" strokeWidth="1.5" />

          {/* both arms are drawn after the head/torso so they always sit cleanly
              in front of the body, with fists held up beside the jaw where
              there's open space - not lost against the torso or head */}

          {/* right arm */}
          <g className={animated ? "animate-punch-right" : ""} style={{ transformOrigin: "130px 102px" }}>
            <polyline
              points="130,102 150,132 138,92"
              fill="none"
              stroke="#0b0b10"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="130,102 150,132 138,92"
              fill="none"
              stroke="#f0b98a"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="129" cy="99" r="9" fill={palette.right} stroke={palette.rightGloveDark} strokeWidth="4" />
            <ellipse cx="138" cy="92" rx="18" ry="16" fill={palette.right} stroke={palette.rightGloveDark} strokeWidth="4" />
            <ellipse cx="142" cy="97" rx="7" ry="6" fill={palette.rightGloveDark} opacity="0.5" />
          </g>

          {/* left arm, drawn last so its glove is frontmost in the guard */}
          <g className={animated ? "animate-punch-left" : ""} style={{ transformOrigin: "70px 102px" }}>
            <polyline
              points="70,102 50,132 62,92"
              fill="none"
              stroke="#0b0b10"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="70,102 50,132 62,92"
              fill="none"
              stroke="#f0b98a"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="71" cy="99" r="9" fill={palette.left} stroke={palette.leftGloveDark} strokeWidth="4" />
            <ellipse cx="62" cy="92" rx="18" ry="16" fill={palette.left} stroke={palette.leftGloveDark} strokeWidth="4" />
            <ellipse cx="58" cy="97" rx="7" ry="6" fill={palette.leftGloveDark} opacity="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

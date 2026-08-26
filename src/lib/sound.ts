"use client";

// Real recorded sound effects (public/sounds), played via HTMLAudioElement.
// Must only be triggered from inside a real user gesture (a click handler)
// since browsers block audio playback that isn't tied to user interaction.

function play(src: string, volume = 1) {
  if (typeof window === "undefined") return;
  const audio = new Audio(src);
  audio.volume = volume;
  audio.play().catch(() => {
    // Autoplay was blocked or playback failed for some other reason - not
    // worth surfacing to the user over a sound effect.
  });
}

/** Boxing-bell "ding-ding", played when a duel starts. */
export function playBell() {
  play("/sounds/bell.mp3");
  setTimeout(() => play("/sounds/bell.mp3"), 500);
}

/** Crowd cheer, played when a winner is revealed. */
export function playVictoryCheer() {
  play("/sounds/cheer.mp3", 0.85);
}

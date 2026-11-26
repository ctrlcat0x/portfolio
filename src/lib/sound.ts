"use client";

let context: AudioContext | undefined;

export function enableSectionSound() {
  if (!window.AudioContext) return undefined;
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume().catch(() => {});
    return context;
  } catch {
    return undefined;
  }
}

function playTone(
  frequencies: readonly [number, ...number[]],
  duration: number,
  volume: number,
) {
  const audio =
    context ??
    (navigator.userActivation?.hasBeenActive
      ? enableSectionSound()
      : undefined);
  if (!audio || audio.state !== "running") return;

  const start = audio.currentTime;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequencies[0], start);
  frequencies.slice(1).forEach((frequency, index) => {
    oscillator.frequency.exponentialRampToValueAtTime(
      frequency,
      start + duration * ((index + 1) / (frequencies.length - 1)) ** 2,
    );
  });
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
  oscillator.start(start);
  oscillator.stop(start + duration);
}

export function playHoverSound() {
  playTone([1400, 350], 0.016, 0.035);
}

export function playBounceSound() {
  playTone([260, 650, 190], 0.14, 0.075);
}

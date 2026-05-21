import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => setMounted(true), []);

  // Karplus-Strong plucked-string synthesis — physical modeling of a nylon
  // guitar string. Produces a real plucked sound (attack transient + harmonic
  // decay via feedback delay + body resonance), not a synthetic chime.
  const playSwitchSound = (target: "light" | "dark") => {
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctor();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      const sampleRate = ctx.sampleRate;

      // Flamenco Phrygian root notes: E5 (light = bright open string),
      // E4 (dark = warm low E — the tonic of flamenco mode)
      const frequency = target === "light" ? 659.25 : 329.63;
      const duration = 1.2;
      const bufferSize = Math.floor(sampleRate * duration);
      const period = Math.floor(sampleRate / frequency);

      // Build the plucked-string buffer via Karplus-Strong
      const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
      const data = buffer.getChannelData(0);

      // Seed: shaped noise burst (the moment of contact)
      for (let i = 0; i < period; i++) {
        const shape = 1 - (i / period) * 0.35;
        data[i] = (Math.random() * 2 - 1) * shape * 0.7;
      }

      // Recursion: 2-tap moving-average lowpass in feedback loop produces
      // the natural overtone decay of a real string
      const decay = 0.996;
      for (let i = period; i < bufferSize; i++) {
        data[i] = (data[i - period] + data[i - period + 1]) * 0.5 * decay;
      }

      // Soft release at the very end to avoid a tail click
      const releaseSamples = Math.floor(sampleRate * 0.08);
      for (let i = 0; i < releaseSamples; i++) {
        const idx = bufferSize - releaseSamples + i;
        data[idx] *= 1 - i / releaseSamples;
      }

      // Body resonance — peaking EQ around 600 Hz to mimic guitar soundbox
      const body = ctx.createBiquadFilter();
      body.type = "peaking";
      body.frequency.value = 620;
      body.Q.value = 1.4;
      body.gain.value = 4.5;

      // Slight high-end tame to read as nylon (warm) rather than steel (bright)
      const tame = ctx.createBiquadFilter();
      tame.type = "lowpass";
      tame.frequency.value = 3400;
      tame.Q.value = 0.7;

      // Master gain — calibrated to sit at roughly -7 dB peak
      const gain = ctx.createGain();
      gain.gain.value = 0.42;

      // Synthesized small-hall reverb (no external impulse-response file).
      // Exponentially decaying white noise = clean, neutral hall.
      const reverbSeconds = 0.7;
      const reverbLen = Math.floor(sampleRate * reverbSeconds);
      const impulse = ctx.createBuffer(2, reverbLen, sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const ir = impulse.getChannelData(ch);
        for (let i = 0; i < reverbLen; i++) {
          ir[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / reverbLen, 2.6) * 0.3;
        }
      }
      const reverb = ctx.createConvolver();
      reverb.buffer = impulse;
      const reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.20;

      // Source
      const source = ctx.createBufferSource();
      source.buffer = buffer;

      // Routing: source → body → tame → [dry + reverb send] → destination
      source.connect(body);
      body.connect(tame);
      tame.connect(gain);
      gain.connect(ctx.destination);

      // Parallel reverb path
      tame.connect(reverb);
      reverb.connect(reverbSend);
      reverbSend.connect(ctx.destination);

      source.start(now);
    } catch {
      /* audio unavailable — silently skip */
    }
  };

  // Render a placeholder of the exact same size to avoid layout shift / hydration mismatch
  if (!mounted) {
    return (
      <div
        className="w-14 h-8 rounded-full border border-border bg-secondary/40"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  const handleToggle = () => {
    const next = isDark ? "light" : "dark";
    playSwitchSound(next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={handleToggle}
      className="
        group relative inline-flex items-center w-14 h-8 shrink-0
        rounded-full border border-border bg-secondary/70
        transition-all duration-300 ease-out
        hover:border-primary/60 hover:shadow-[0_0_18px_-6px_hsl(var(--glow-color)/0.5)]
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-ring focus-visible:ring-offset-2
        focus-visible:ring-offset-background
      "
    >
      {/* Track icons — both visible at low opacity, knob covers the active one */}
      <Sun
        className="absolute left-1.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-foreground/45 pointer-events-none"
        strokeWidth={2}
        aria-hidden="true"
      />
      <Moon
        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-foreground/45 pointer-events-none"
        strokeWidth={2}
        aria-hidden="true"
      />

      {/* Sliding knob */}
      <span
        className={`
          absolute top-1 w-6 h-6 rounded-full bg-foreground
          flex items-center justify-center
          shadow-[0_2px_8px_-1px_rgba(0,0,0,0.35)]
          transition-[left,transform,background-color] duration-300 ease-out
          group-active:scale-95
          ${isDark ? "left-[1.75rem]" : "left-1"}
        `}
        aria-hidden="true"
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5 text-background" strokeWidth={2.5} />
        ) : (
          <Sun className="w-3.5 h-3.5 text-background" strokeWidth={2.5} />
        )}
      </span>
    </button>
  );
};

export default ThemeToggle;

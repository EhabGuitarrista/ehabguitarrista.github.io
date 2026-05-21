import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => setMounted(true), []);

  const playSwitchSound = (target: "light" | "dark") => {
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctor();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;

      // Soft filtered "tink" — short sine sweep with a touch of harmonic body
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const overtoneGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = "lowpass";
      filter.frequency.value = 4200;
      filter.Q.value = 0.7;

      // Light = airy rising chime; Dark = soft falling tone
      const startFreq = target === "light" ? 880 : 660;
      const endFreq = target === "light" ? 1320 : 440;

      osc.type = "sine";
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.11);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(startFreq * 2, now);
      overtone.frequency.exponentialRampToValueAtTime(endFreq * 2, now + 0.11);

      // Volume envelope — subtle, around -18 dB peak
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      overtoneGain.gain.setValueAtTime(0, now);
      overtoneGain.gain.linearRampToValueAtTime(0.04, now + 0.008);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 0.18);
      overtone.stop(now + 0.18);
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

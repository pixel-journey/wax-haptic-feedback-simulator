/**
 * Pulse timings for a local event. This file does not call navigator.vibrate.
 */

export type Kind = "confirm" | "warn" | "fail";

export type Pulse = { onMs: number; offMs: number };

const PATTERNS: Record<Kind, Pulse[]> = {
  confirm: [{ onMs: 40, offMs: 0 }],
  warn: [
    { onMs: 30, offMs: 40 },
    { onMs: 30, offMs: 0 },
  ],
  fail: [
    { onMs: 20, offMs: 30 },
    { onMs: 20, offMs: 30 },
    { onMs: 20, offMs: 0 },
  ],
};

export function pattern(kind: Kind, enabled: boolean): Pulse[] {
  if (!enabled) return [];
  return PATTERNS[kind].map((pulse) => ({ ...pulse }));
}

/**
 * Prefer the host reduced-motion / no-haptics preference.
 * When reduced is true, returns [] even if enabled would otherwise play.
 */
export function patternRespectingMotion(
  kind: Kind,
  enabled: boolean,
  reducedMotion: boolean
): Pulse[] {
  if (reducedMotion) return [];
  return pattern(kind, enabled);
}

export function onTime(pulses: readonly Pulse[]): number {
  return pulses.reduce((sum, pulse) => sum + pulse.onMs, 0);
}

/** Full timeline length including off gaps (last off still counted). */
export function totalSpanMs(pulses: readonly Pulse[]): number {
  return pulses.reduce((sum, pulse) => sum + pulse.onMs + pulse.offMs, 0);
}

/**
 * Start offsets (ms) for each pulse relative to t=0.
 * Useful for educational timelines — still not a device call.
 */
export function scheduleOffsets(pulses: readonly Pulse[]): number[] {
  const offsets: number[] = [];
  let t = 0;
  for (const pulse of pulses) {
    offsets.push(t);
    t += pulse.onMs + pulse.offMs;
  }
  return offsets;
}

export const KINDS: Kind[] = ["confirm", "warn", "fail"];

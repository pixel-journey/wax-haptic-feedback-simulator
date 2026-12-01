"use client";

import { useMemo, useState } from "react";
import {
  KINDS,
  onTime,
  patternRespectingMotion,
  scheduleOffsets,
  totalSpanMs,
  type Kind,
} from "./haptic";
import { HAPTIC_MYTHS } from "./myths";

export function Demo() {
  const [kind, setKind] = useState<Kind>("confirm");
  const [enabled, setEnabled] = useState(true);
  const [reduced, setReduced] = useState(false);

  const pulses = useMemo(
    () => patternRespectingMotion(kind, enabled, reduced),
    [kind, enabled, reduced]
  );
  const offsets = useMemo(() => scheduleOffsets(pulses), [pulses]);

  return (
    <main className="wrap">
      <p className="kicker">Educational reference · Pixel Journey</p>
      <h1>A pulse list, not a vibration</h1>
      <p className="lede">
        The browser is not asked to vibrate. Reduced motion forces an empty list. Timings stay
        under 200 ms of on-time.
      </p>

      <section
        style={{
          marginBottom: "1.5rem",
          padding: "1rem",
          border: "1px solid #a855f744",
          borderRadius: "12px",
        }}
      >
        <h2 style={{ fontSize: "1rem", marginTop: 0 }}>Myths vs reality</h2>
        {HAPTIC_MYTHS.map((m) => (
          <div key={m.myth} style={{ marginBottom: "0.75rem", fontSize: "0.9rem" }}>
            <p style={{ margin: 0 }}>
              <strong>Myth:</strong> {m.myth}
            </p>
            <p style={{ margin: "0.25rem 0 0" }}>
              <strong>Reality:</strong> {m.reality}
            </p>
          </div>
        ))}
      </section>

      <div className="actions">
        {KINDS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={kind === item}
            onClick={() => setKind(item)}
          >
            {item}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={enabled}
          onClick={() => setEnabled((value) => !value)}
        >
          {enabled ? "on" : "off"}
        </button>
        <button
          type="button"
          aria-pressed={reduced}
          onClick={() => setReduced((value) => !value)}
        >
          reduced {reduced ? "on" : "off"}
        </button>
      </div>
      <p>
        {pulses.length} pulse{pulses.length === 1 ? "" : "s"}. On-time {onTime(pulses)} ms ·
        span {totalSpanMs(pulses)} ms.
      </p>
      {pulses.length > 0 && (
        <ul style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.85rem" }}>
          {pulses.map((p, i) => (
            <li key={i}>
              t={offsets[i]} · on {p.onMs} ms · off {p.offMs} ms
            </li>
          ))}
        </ul>
      )}

      <p style={{ marginTop: "2rem", fontSize: "0.85rem", opacity: 0.75 }}>
        See POLICY.md · companions: reduced-motion-dashboard, seizure-safe-animations.
      </p>
    </main>
  );
}

# Local pulse timings for confirm / warn / fail — without calling vibrate

> **Trust:** `educational-reference`  
> **Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)

**One-sentence goal:** Teach fixed short pulse lists for three event kinds, with a disabled-empty path and a reduced-motion empty path, without claiming a device vibration or a live feed.

**Real code:** `npm test`. **Does not** call `navigator.vibrate`, sign, or broadcast.

The course is [EDUCATION.md](EDUCATION.md) (beginner, intermediate, masterclass).

## What is true (executed)

| Rule | Result |
| --- | --- |
| `pattern("confirm", true)` | `[{ onMs: 40, offMs: 0 }]` |
| `onTime(...)` for confirm | 40 |
| `pattern("fail", true)` | length 3, on-time 60 |
| `scheduleOffsets(fail)` | `[0, 50, 100]` |
| `patternRespectingMotion(..., true)` | `[]` |
| any kind + `false` | `[]` |

## What is in the repo

| Piece | Role |
| --- | --- |
| `src/haptic.ts` | `pattern`, reduced-motion gate, span, schedule |
| `src/haptic.test.ts` | locked timings |
| `src/Demo.tsx` | kind / enabled / reduced toggles |
| [docs/API-USAGE.md](docs/API-USAGE.md) | No device call |

## Run

```bash
npm install
npm test
npm run dev
```

## Related

- `wax-reduced-motion-dashboard`
- `wax-seizure-safe-animations`
- `wax-seizure-safe-pack-opening-canvas`

MIT — Pixel Journey

# API usage

`pattern` / `patternRespectingMotion` / `scheduleOffsets` are pure pulse lists. They do **not** call `navigator.vibrate`.

Host apps should:

1. Read the user’s reduced-motion preference (or a product toggle).
2. Pass it into `patternRespectingMotion`.
3. Only then, if the list is non-empty and the platform supports it, optionally map to a real vibration API outside this educational tree.

Related: [wax-reduced-motion-dashboard](https://github.com/pixel-journey/wax-reduced-motion-dashboard).

# Instructions for coding agents

Small rules: Give thousands of dots a few likes and dislikes. They start to look alive. For any agent (Claude, Gemini, Codex or other) or person picking this up.

- Live: https://priyanshu-mishra.github.io/small-rules/
- Start by reading this file, then the newest entries in `LOG.md`.
- At every stage of work, add an entry to `LOG.md` before you commit. That file is how the next agent knows where things stand.

## Which copy is the real one

The portfolio. The code in `src/room` is written in `components/rooms/small-rules` of the portfolio repository and copied here by its `scripts/export-rooms.mjs`. If you change `src/room` here, make the same change there, or the next export will undo it. If that folder is not on GitHub yet, ask the owner for it. To develop this on its own instead, set `own: true` for it in the portfolio's `scripts/rooms-info.mjs` and say so in `LOG.md`.

## Commands

```bash
npm install
npm run dev      # local server
npm test         # the checks in src/room/check.mts
npm run build    # types, then a static site in dist/
```

Pushing to `main` runs the checks, builds and publishes (`.github/workflows/pages.yml`). If the checks fail, nothing is published.

## Where things are

| File | What it does |
| --- | --- |
| `src/room/Room.tsx` | The page: React state, controls and text. |
| `src/room/backend.ts` | See the code. |
| `src/room/check.mts` | The checks behind `npm test`. |
| `src/room/cpu.ts` | See the code. |
| `src/room/engine.ts` | See the code. |
| `src/room/gpu.ts` | See the code. |
| `src/room/sim.ts` | The rules, with no browser in them. |
| `src/room/small-rules.css` | The look. |
| `src/main.tsx`, `src/base.css` | The thin frame around the room. |
| `src/prefs.ts` | Reduced motion and sound settings. Stands in for the portfolio's `@/lib/prefs`. |
| `src/fonts.ts` | Loads the Google Fonts linked in `index.html`. Stands in for `next/font/google`. |

## How it works

Every dot looks only at dots within a short reach. Very close, it always pushes away. Further out, the table says whether it is drawn to the other kind or avoids it, and the two directions need not agree. That mismatch is what makes things chase. It runs on the graphics card through WebGPU where the browser has it, and on the processor where it does not.

## Rules

- Sound stays off until the visitor turns it on or presses play. Nothing leaves the browser.
- Reduced motion must keep working: a still or much calmer picture, with every control usable.
- Everything must work by touch and by keyboard as well as by mouse, and fit a 390 px wide phone.
- The site is served from `/small-rules/`, so fetch files in `public` through `import.meta.env.BASE_URL`, never from `/`.
- In GLSL, write `smoothstep(a, b, x)` with `a < b`, and never `normalize` a vector that may be zero.
- Plain British English on screen. No invented numbers, and no claims the code does not back up.
- Keep dependencies few. Ask the owner before adding one, or before adding a licence.

## Not checked so far

- Real phones, Safari, Firefox and screen readers. Tested in Chromium at desktop and phone sizes only.

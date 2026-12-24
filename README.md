# Small rules

Thousands of dots, a small table of likes and dislikes, and something that starts to look alive.

**[Open it in your browser](https://priyanshu-mishra.github.io/small-rules/)**

![Small rules](docs/screenshot.jpg)

## How to use it

- Drag a square in the table up or down to change what one kind feels for another.
- Start from one of five tables, or drop more dots in.
- The link remembers your table.

## How it works

Every dot looks only at dots within a short reach. Very close, it always pushes away. Further out, the table says whether it is drawn to the other kind or avoids it, and the two directions need not agree. That mismatch is what makes things chase. It runs on the graphics card through WebGPU where the browser has it, and on the processor where it does not.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- The idea is usually called particle life. GPU code uses [vgpu](https://www.npmjs.com/package/vgpu).
- Set in STIX Two Text, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).

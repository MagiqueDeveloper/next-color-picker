# Next Color Picker

A modern color picker built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## Features

- Full-screen background tinted by your selected color, with a smooth transition
- HSV picker (via [react-colorful](https://github.com/omgovich/react-colorful))
- Copy the color as **HEX**, **RGB**, or **HSL** with one tap
- Shareable URL built from the live origin: `/?color=HEX`
- Restores your last color from `localStorage`, and keeps a small history of recent colors
- Auto-contrast text (white or black depending on the color's luminance)
- Keyboard accessible and responsive

## Getting started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Branches

- `main` — the 2026 rewrite (this codebase)
- `legacy` — the original 2024 version (Next.js 14 + NextUI + Sentry)

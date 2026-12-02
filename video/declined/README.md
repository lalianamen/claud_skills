# LICENA "Declined" ad (Remotion)

All on a phone screen, no actors. Source: `src/Composition.tsx` (timeline + end card), `src/scenes.tsx`, `src/ui.tsx`, `src/theme.ts` (brand tokens from licena.us landing CSS). Fonts are local in `public/fonts` (Archivo, IBM Plex Sans/Mono, SIL OFL) so renders need no network. Ad text and test plan: `AD_COPY.md`.

```bash
npm i
npx remotion studio                                   # preview
npx remotion render Declined-9x16 out/declined-9x16.mp4 --crf=18
npx remotion render Declined-4x5  out/declined-4x5.mp4  --crf=18
npx remotion render Declined-9x16 out/declined-9x16-hook-zero.mp4 --crf=18 --props='{"hook":"zero"}'   # typing | zero | confession
```

Safe band for Reels/TikTok UI: text stays in x 180–900, y 220–1420 of 1080×1920. The 4:5 cut is the same master cropped at y 200–1550.

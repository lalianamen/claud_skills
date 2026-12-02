import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fonts are bundled locally (SIL OFL, from Google Fonts) so renders need no network.
const F = (family: string, file: string, weight: string) =>
  loadFont({ family, url: staticFile(`fonts/${file}`), weight });
F("Archivo", "Archivo.woff2", "100 900");
F("IBM Plex Sans", "IBMPlexSans.woff2", "100 700");
F("IBM Plex Mono", "IBMPlexMono-500.woff2", "500");
F("IBM Plex Mono", "IBMPlexMono-600.woff2", "600");

export const C = {
  bg: "#090C27",
  navy: "#0E1233",
  card: "#14193B",
  card2: "#202750",
  gold: "#FFC100",
  amber: "#FFB300",
  bad: "#FF4E51",
  ok: "#4AEA7D",
  steel: "#B2B9D5",
  white: "#FFFFFF",
  screen: "#05060F",
  heat: "linear-gradient(115deg,#FCDF00,#FFB300 45%,#FF4E51)",
};

export const HEAD = "Archivo, sans-serif";
export const BODY = "'IBM Plex Sans', sans-serif";
export const MONO = "'IBM Plex Mono', monospace";

export const FPS = 30;

// Phone geometry on the 1080x1920 canvas. Cross-platform safe band is
// x 180-900, y 220-1420: captions sit in y 230-420, load-bearing screen
// content stays above screen-y ~970 (canvas y ~1420).
export const PHONE = { x: 150, y: 430, w: 780, h: 1600, bezel: 16 };
export const SCREEN_W = PHONE.w - PHONE.bezel * 2;

export const typed = (text: string, f: number, start: number, cps: number) => {
  const n = Math.max(0, Math.min(text.length, Math.floor(((f - start) * cps) / FPS)));
  return text.slice(0, n);
};

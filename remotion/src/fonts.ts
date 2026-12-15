import { continueRender, delayRender, staticFile } from "remotion";

/** Local font files (public/fonts): no network needed in headless Chrome. */
const FACES: [string, string, string][] = [
  ["Inter Tight", "InterTight-normal.woff2", "100 900"],
  ["JetBrains Mono", "JetBrainsMono-normal.woff2", "100 800"],
];
export const SANS = "'Inter Tight', sans-serif", MONO = "'JetBrains Mono', monospace";
if (typeof document !== "undefined") {
  const h = delayRender("fonts");
  Promise.all(FACES.map(([fam, file, weight]) => {
    const f = new FontFace(fam, `url(${staticFile(`fonts/${file}`)}) format('woff2')`, { weight });
    return f.load().then((x) => { (document.fonts as unknown as { add: (f: FontFace) => void }).add(x); });
  })).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}

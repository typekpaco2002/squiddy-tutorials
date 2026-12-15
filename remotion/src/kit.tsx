import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile } from "remotion";
import { MONO, SANS } from "./fonts";

/* Squiddy kit: the dark "sleeko" look (docs/style_guide.md). Pure functions of t (seconds). */
export const FPS = 60, W = 1920, H = 1080; // 13.12 cinema pass: 60 fps (motion blur is added in the ffmpeg post, docs/zabery.md)
export const C = {
  bg: "#050713", elev: "#0b0f24", surface: "#0e1228", text: "#f5f7ff", text2: "#a5b0d4", mute: "#727ea8",
  violet: "#8b5cf6", violetSoft: "#a78bfa", indigo: "#6366f1", blue: "#3b82f6", sky: "#60a5fa", green: "#4ade80",
  border: "rgba(148,163,255,0.14)",
};
export const GRAD = "linear-gradient(135deg,#8b5cf6 0%,#5b6cff 52%,#3b82f6 100%)";
export const GRAD_TEXT = "linear-gradient(110deg,#ddd6fe 0%,#93c5fd 48%,#60a5fa 100%)";
export { SANS, MONO };

const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const lin = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], cl);
export const eo = (t: number, a: number, b: number, from = 0, to = 1) => from + (to - from) * (1 - Math.pow(1 - lin(t, a, b), 3));
export const eio = (t: number, a: number, b: number, from = 0, to = 1) => { const x = lin(t, a, b); return from + (to - from) * (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); };
/** quintic ease-out: fast start, long soft settle (the Apple-launch feel) */
export const qo = (t: number, a: number, b: number, from = 0, to = 1) => from + (to - from) * (1 - Math.pow(1 - lin(t, a, b), 5));
/** spring step at `at`: soft (slightly over-damped: glides in, no bounce; 12.12 the user found the old overshoot "slopy"), firm (critically damped, quick) or bouncy (the pin) */
export const pop = (t: number, at: number, kind: "soft" | "firm" | "bouncy" = "soft") =>
  t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: kind === "bouncy" ? { damping: 12, stiffness: 220, mass: 0.6 } : kind === "soft" ? { damping: 24, stiffness: 120, mass: 0.9 } : { damping: 200, stiffness: 240, mass: 0.6 } });
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** log-space zoom: reads as a constant-rate dolly */
export const dolly = (t: number, a: number, b: number, from: number, to: number) => from * Math.pow(to / from, lin(t, a, b));
/** 0 → 1 → 0: an eased rise over `up` s and an eased fall over `down` s (a camera nudge, a glow pulse, a phone tilt) */
export const bump = (t: number, at: number, up = 0.3, down = 0.8) => (t < at + up ? eo(t, at, at + up) : 1 - eio(t, at + up, at + up + down));
/** a violet flash: a radial glow that peaks `up` s after `at` and fades over `down` s (block handovers, "it's a different iPhone", every new layer on the stage) */
export const Bloom: React.FC<{ t: number; at: number; x?: number; y?: number; size?: number; o?: number; color?: string; up?: number; down?: number }> = ({ t, at, x = W / 2, y = H / 2, size = 1400, o = 0.5, color = "139,92,246", up = 0.25, down = 0.9 }) => {
  const b = bump(t, at, up, down);
  if (b <= 0.001) return null;
  return <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(${color},${o * b}), rgba(${color},0))`, filter: "blur(30px)", transform: `scale(${0.7 + 0.5 * b})`, mixBlendMode: "screen", pointerEvents: "none" }} />;
};

/* ---------- background: near-black field with violet glow blobs that drift ---------- */
export const Field: React.FC<{ t: number; children?: React.ReactNode; glow?: number; cam?: { x: number; y: number } }> = ({ t, children, glow = 1, cam }) => (
  <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 960 - 700 + 60 * Math.sin(t * 0.21), top: 720 + 30 * Math.sin(t * 0.17), width: 1400, height: 700, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(139,92,246,${0.34 * glow}), rgba(139,92,246,0))`, filter: "blur(40px)" }} />
    <div style={{ position: "absolute", left: 1200 + 40 * Math.sin(t * 0.13 + 2), top: 560 + 40 * Math.cos(t * 0.11), width: 900, height: 600, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(59,130,246,${0.22 * glow}), rgba(59,130,246,0))`, filter: "blur(40px)" }} />
    <div style={{ position: "absolute", left: -200 + 30 * Math.cos(t * 0.15), top: -300, width: 900, height: 700, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(99,102,241,${0.14 * glow}), rgba(99,102,241,0))`, filter: "blur(50px)" }} />
    <Beam t={t} />
    <Dust t={t} cam={cam} />
    {children}
  </AbsoluteFill>
);
/** one soft volumetric shaft from the top left, very faint, drifting (13.12 cinema pass: depth in the air, never a "cyberpunk" beam) */
export const Beam: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", left: 120 + 90 * Math.sin(t * 0.07), top: -900, width: 760, height: 2800, transformOrigin: "50% 0", transform: `rotate(${27 + 2.5 * Math.sin(t * 0.09)}deg)`, background: "linear-gradient(90deg, rgba(196,181,253,0) 0%, rgba(196,181,253,0.075) 50%, rgba(196,181,253,0) 100%)", filter: "blur(46px)", mixBlendMode: "screen", pointerEvents: "none" }} />
);
/** floating dust: 150 soft motes at three depths; the far ones blur and move less with the camera, so the air has parallax */
const DUST = Array.from({ length: 150 }, (_, i) => ({ x: rnd(i * 7 + 1), y: rnd(i * 7 + 2), z: rnd(i * 7 + 3), sp: 0.5 + rnd(i * 7 + 4), ph: rnd(i * 7 + 5) * 6.283 }));
export const Dust: React.FC<{ t: number; cam?: { x: number; y: number } }> = ({ t, cam }) => (
  <>
    {DUST.map((d, i) => {
      const z = d.z, size = 2 + 5 * z, par = 0.25 + 0.75 * z;
      const x = ((d.x * (W + 120) + 16 * t * d.sp * (0.3 + z)) % (W + 120)) - 60 + (cam?.x ?? 0) * par;
      const y = d.y * H + 16 * Math.sin(t * 0.5 * d.sp + d.ph) - 6 * t * (0.2 + z) * d.sp + (cam?.y ?? 0) * par;
      const yy = ((y % (H + 80)) + H + 80) % (H + 80) - 40;
      return <div key={i} style={{ position: "absolute", left: x, top: yy, width: size, height: size, borderRadius: "50%", background: "#c4b5fd", opacity: (0.06 + 0.3 * z) * (0.7 + 0.3 * Math.sin(t * 0.8 * d.sp + d.ph)), filter: z < 0.5 ? `blur(${(0.5 - z) * 5}px)` : undefined, pointerEvents: "none" }} />;
    })}
  </>
);
/** lens vignette, over everything but the grain */
export const Vignette: React.FC<{ o?: number }> = ({ o = 0.45 }) => (
  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 52%, rgba(0,0,0,${o}) 100%)`, pointerEvents: "none" }} />
);
/** chromatic aberration: the red and blue channels slide apart by `k` px (only on the fast handovers; `k` ≤ 0 = no filter at all) */
export const Aberration: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => (
  <>
    {k > 0.05 ? <svg width={0} height={0} style={{ position: "absolute" }}><filter id="ca" x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="R" /><feOffset in="R" dx={k} dy={0} result="Ro" />
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="G" />
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="B" /><feOffset in="B" dx={-k} dy={0} result="Bo" />
      <feBlend in="Ro" in2="G" mode="screen" result="RG" /><feBlend in="RG" in2="Bo" mode="screen" />
    </filter></svg> : null}
    <div style={{ position: "absolute", inset: 0, filter: k > 0.05 ? "url(#ca)" : undefined }}>{children}</div>
  </>
);
export const Grain: React.FC<{ seed: number; o?: number }> = ({ seed, o = 0.05 }) => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: o, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <filter id={`g${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width="100%" height="100%" filter={`url(#g${seed})`} />
  </svg>
);

/* ---------- type ---------- */
export const Grad: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <span style={{ background: GRAD_TEXT, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", ...style }}>{children}</span>
);
export type Word = { w: string; s: number; e: number };
/** kinetic sentence (12.12 rewrite, the user: the old word-by-word pop read as "slopy subtitles").
 *  The whole sentence is laid out from the first frame (hidden words keep their space, so nothing re-flows or jumps),
 *  then the words dissolve in as one unit with a short stagger: quintic ease-out, rise of ~0.25 em, blur 10 → 0 px.
 *  Leaves as one block: eased fade, a small drift up and a blur. `lead` = how long before the first spoken word the sentence starts. */
export const Kinetic: React.FC<{ t: number; words: Word[]; size?: number; top?: number; accent?: (i: number, w: string) => boolean; weight?: number; width?: number; lead?: number; left?: number; align?: "center" | "left"; out?: number; stagger?: number; dur?: number }> =
  ({ t, words, size = 84, top = 470, accent, weight = 500, width = 1500, lead = 0.3, left, align = "center", out, stagger = 0.05, dur = 0.62 }) => {
    if (words.length === 0) return null;
    const start = words[0].s - lead;
    if (t < start) return null;
    const ko = out !== undefined ? eio(t, out, out + 0.45) : 0;
    if (ko >= 1) return null;
    return (
      <div style={{ position: "absolute", left: left ?? (W - width) / 2, top, width, display: "flex", flexWrap: "wrap", justifyContent: align === "center" ? "center" : "flex-start", columnGap: size * 0.26, rowGap: size * 0.18, opacity: 1 - ko, transform: `translateY(${-0.2 * size * ko}px) scale(${1 + 0.03 * ko})`, transformOrigin: align === "center" ? "50% 50%" : "0% 50%", filter: ko > 0.001 ? `blur(${8 * ko}px)` : undefined }}>
        {words.map((w, i) => {
          const a = start + i * stagger;
          const p = qo(t, a, a + dur);
          const acc = accent?.(i, w.w);
          const dir = (i % 2 === 0 ? -1 : 1) * (0.4 + 0.6 * rnd(i + 3)); // 13.12: each word arrives from its own side (the reference's "from a slightly different direction"), still no overshoot
          return (
            <span key={i} style={{ fontFamily: SANS, fontWeight: acc ? 700 : weight, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.02, color: C.text, display: "inline-block", visibility: p <= 0 ? "hidden" : "visible", opacity: p, transform: `translate(${(1 - p) * 0.2 * size * dir}px, ${(1 - p) * 0.25 * size}px) scale(${0.96 + 0.04 * p})`, filter: p < 0.999 ? `blur(${(1 - p) * 10}px)` : undefined, willChange: "transform, opacity, filter" }}>
              {acc ? <Grad>{w.w}</Grad> : w.w}
            </span>
          );
        })}
      </div>
    );
  };
/** one big line (a headline, a punch word) that dissolves in the same way: returns style props for an absolutely positioned block */
export const riseIn = (t: number, at: number, out?: number, dur = 0.7, size = 100): React.CSSProperties => {
  const p = qo(t, at, at + dur);
  const ko = out !== undefined ? eio(t, out, out + 0.4) : 0;
  return { opacity: p * (1 - ko), transform: `translateY(${(1 - p) * 0.25 * size - 0.15 * size * ko}px) scale(${0.96 + 0.04 * p + 0.03 * ko})`, filter: p < 0.999 || ko > 0.001 ? `blur(${(1 - p) * 10 + 8 * ko}px)` : undefined, visibility: p <= 0 || ko >= 1 ? "hidden" : "visible" };
};
/** the spaced key word with layout guides ("S im pl e" in the reference) */
export const Spaced: React.FC<{ t: number; at: number; word: string; size?: number; top?: number; hold?: number }> = ({ t, at, word, size = 230, top = 400, hold = 2.2 }) => {
  const k = pop(t, at, "firm");
  if (k <= 0) return null;
  const sp = eio(t, at + 0.2, at + hold, 0.62, 0.02) * size;
  const g = lin(t, at + 0.1, at + 0.4) * (1 - lin(t, at + hold - 0.3, at + hold));
  const o = 1 - lin(t, at + hold + 0.8, at + hold + 1.1);
  const letters = [...word];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: o * Math.min(1, k * 2), transform: `scale(${0.96 + 0.04 * k})` }}>
      {letters.map((ch, i) => (
        <span key={i} style={{ position: "relative", fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1, color: C.text, margin: `0 ${sp / 2}px`, display: "inline-block" }}>
          {ch}
          <div style={{ position: "absolute", left: -sp / 2 - 1, top: -size * 0.3, width: 1, height: size * 1.6, background: C.violetSoft, opacity: 0.5 * g }} />
          {i === letters.length - 1 ? <div style={{ position: "absolute", right: -sp / 2 - 1, top: -size * 0.3, width: 1, height: size * 1.6, background: C.violetSoft, opacity: 0.5 * g }} /> : null}
        </span>
      ))}
      <div style={{ position: "absolute", left: 300, right: 300, top: size * 1.08, height: 1, background: C.violetSoft, opacity: 0.4 * g }} />
      <div style={{ position: "absolute", left: 300, right: 300, top: -size * 0.1, height: 1, background: C.violetSoft, opacity: 0.4 * g }} />
    </div>
  );
};
/** typed line with a blinking cursor */
export const Typed: React.FC<{ t: number; at: number; text: string; size?: number; top?: number; cps?: number; out?: number }> = ({ t, at, text, size = 96, top = 490, cps = 16, out }) => {
  if (t < at) return null;
  const n = Math.min(text.length, Math.floor((t - at) * cps));
  const blink = Math.floor(t * 2.4) % 2 === 0;
  const o = out !== undefined ? 1 - lin(t, out, out + 0.4) : 1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: size, color: C.text, letterSpacing: -size * 0.02, opacity: o, transform: `translateY(${out !== undefined ? -60 * lin(t, out, out + 0.4) : 0}px)` }}>
      {text.slice(0, n)}<span style={{ display: "inline-block", width: size * 0.06, height: size * 0.9, background: C.violetSoft, marginLeft: 6, verticalAlign: "-10%", opacity: blink ? 1 : 0.15 }} />
    </div>
  );
};
/** the one glass surface every card, chip and panel uses (13.12 cinema pass: one material language) */
export const GLASS: React.CSSProperties = { background: "linear-gradient(160deg, rgba(22,26,52,0.72), rgba(8,10,24,0.66))", border: "1px solid rgba(255,255,255,0.09)", boxShadow: "0 30px 70px -30px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.09)", backdropFilter: "blur(18px)" };
/** mono chip with a typed value. `inline`: a flex-row member (14.12, the "A real city" row overlapped): it keeps its box from the
 *  first frame (hidden until `at`) and reserves the full value width in `ch`, so a centred row never shifts or overlaps while typing. */
export const Chip: React.FC<{ t: number; at: number; label: string; value: string; x: number; y: number; size?: number; out?: number; inline?: boolean }> = ({ t, at, label, value, x, y, size = 30, out, inline = false }) => {
  const k = pop(t, at, "soft");
  if (k <= 0 && !inline) return null;
  const n = Math.min(value.length, Math.floor((t - at - 0.05) * 22));
  const o = (out !== undefined ? 1 - lin(t, out, out + 0.3) : 1) * Math.min(1, k * 2);
  return (
    <div style={{ position: inline ? "relative" : "absolute", left: inline ? undefined : x, top: inline ? undefined : y, opacity: Math.max(0, o), visibility: k <= 0 ? "hidden" : "visible", transform: `translateY(${(1 - k) * 24}px) scale(${0.92 + 0.08 * k})`, ...GLASS, borderRadius: size * 0.5, padding: `${size * 0.38}px ${size * 0.7}px`, display: "flex", gap: size * 0.5, alignItems: "baseline" }}>
      <span style={{ fontFamily: MONO, fontSize: size * 0.62, letterSpacing: size * 0.08, color: C.mute, textTransform: "uppercase" }}>{label}</span>
      <span style={{ fontFamily: MONO, fontSize: size, color: C.text, fontWeight: 600, whiteSpace: "pre", display: inline ? "inline-block" : undefined, width: inline ? `${value.length}ch` : undefined }}>{value.slice(0, Math.max(0, n))}</span>
    </div>
  );
};
/** one glass panel per layer (13.12, the user: "the UI is bad"): the layer's values are rows of ONE card that grows as each row
 *  arrives (label in mono, value typed in), instead of five chips scattered down the column. A row with `sub` is a title + subtitle. */
export type Row = { k: string; v: string; sub?: string; at: number };
export const Panel: React.FC<{ t: number; rows: Row[]; x: number; y: number; w?: number; out?: number }> = ({ t, rows, x, y, w = 780, out }) => {
  const first = Math.min(...rows.map((r) => r.at));
  const k = pop(t, first - 0.15, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.35) : 0;
  if (ko >= 1) return null;
  const rh = (r: Row) => (r.sub ? 98 : 68);
  let acc = 0;
  const tops = rows.map((r) => { const v = acc; acc += rh(r) * eo(t, r.at - 0.05, r.at + 0.4); return v; });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 24 + acc, overflow: "hidden", borderRadius: 26, ...GLASS, opacity: Math.min(1, k * 2) * (1 - ko), transform: `translateY(${(1 - k) * 30 - 24 * ko}px)`, filter: ko > 0.001 ? `blur(${8 * ko}px)` : undefined }}>
      {rows.map((r, i) => {
        const p = qo(t, r.at, r.at + 0.5);
        if (p <= 0) return null;
        const n = Math.min(r.v.length, Math.floor((t - r.at) * 26));
        return (
          <div key={i} style={{ position: "absolute", left: 30, right: 30, top: 12 + tops[i], height: rh(r), display: "flex", alignItems: "center", gap: 26, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, borderTop: i > 0 ? "1px solid rgba(255,255,255,0.07)" : undefined }}>
            {r.sub ? (
              <div><div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 33, color: C.text, letterSpacing: -0.3 }}>{r.k}</div><div style={{ fontFamily: MONO, fontSize: 20, color: C.mute, letterSpacing: 1, marginTop: 5 }}>{r.sub}</div></div>
            ) : (
              <><span style={{ fontFamily: MONO, fontSize: 19, letterSpacing: 3, color: C.mute, textTransform: "uppercase", width: 140, flex: "none" }}>{r.k}</span><span style={{ fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text, whiteSpace: "pre" }}>{r.v.slice(0, Math.max(0, n))}</span></>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ---------- icons (own line drawings) ---------- */
export const P: Record<string, string> = {
  pin: "M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11zM12 12a2 2 0 1 0 0-4a2 2 0 0 0 0 4z",
  sim: "M7 3h7l4 4v14H7zM10 12h4M10 15h4M10 18h4",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  key: "M14 4a5 5 0 1 0 2.5 9.3L21 18v3h-3v-2h-2v-2h-2l-1.5-1.5A5 5 0 0 0 14 4z",
  clock: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16zM12 8v4l3 2",
  person: "M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM4 20c1.5-4 4.5-5 8-5s6.5 1 8 5",
  bubble: "M4 5h16v11H10l-5 4v-4H4z",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
  phone: "M7 2h10v20H7zM11 19h2",
  chip: "M8 8h8v8H8zM5 10h3M5 14h3M16 10h3M16 14h3M10 5v3M14 5v3M10 16v3M14 16v3",
  wifi: "M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19h.01",
  db: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  camera: "M4 8h4l2-3h4l2 3h4v11H4zM12 11a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
  eyeoff: "M3 3l18 18M10.6 6.2A9 9 0 0 1 12 6c5 0 9 6 9 6a15 15 0 0 1-3 3.5M6.5 7.5C4.3 9.1 3 12 3 12s4 6 9 6a8 8 0 0 0 3.5-.8",
  check: "M5 12l5 5 9-10",
  x: "M6 6l12 12M18 6L6 18",
  tap: "M9 11V6a2 2 0 0 1 4 0v5M13 10V8a2 2 0 0 1 4 0v3M17 11a2 2 0 0 1 3 1.7V16a6 6 0 0 1-6 6h-2a6 6 0 0 1-5-2.7L4 15.5a2 2 0 0 1 3-2.6L9 15v-4",
  laptop: "M5 5h14v10H5zM2 18h20l-1.5-3h-17z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
};
export const Ico: React.FC<{ n: string; s?: number; c?: string; w?: number; style?: React.CSSProperties }> = ({ n, s = 48, c = C.violetSoft, w = 1.8, style }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", ...style }}>
    <path d={P[n]} />
  </svg>
);
/** a floating glass tile with an icon: the reference's 3-D-ish particles around the hero phone */
export const Tile: React.FC<{ t: number; at: number; n: string; x: number; y: number; z?: number; size?: number; seed?: number; out?: number }> = ({ t, at, n, x, y, z = 1, size = 110, seed = 1, out }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const dx = 14 * Math.sin(t * 0.7 + seed * 1.7), dy = 18 * Math.sin(t * 0.55 + seed * 2.3), rot = 6 * Math.sin(t * 0.4 + seed);
  const o = (out !== undefined ? 1 - lin(t, out, out + 0.4) : 1) * Math.min(1, k * 2) * (0.45 + 0.55 * z);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size, opacity: o, filter: z < 0.8 ? `blur(${(0.8 - z) * 8}px)` : undefined, transform: `translate(${dx}px, ${dy + (1 - k) * 80}px) rotate(${rot}deg) scale(${(0.7 + 0.3 * z) * (0.8 + 0.2 * k)})`, borderRadius: size * 0.28, ...GLASS, background: "linear-gradient(160deg, rgba(167,139,250,0.24), rgba(10,13,30,0.62))", border: "1px solid rgba(196,181,253,0.32)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Ico n={n} s={size * 0.5} c={C.text} w={1.6} />
    </div>
  );
};

/* ---------- the phone: graphite iPhone mockup, screen = a real image (the user's recording later) ---------- */
export const PHONE_W = 420, PHONE_H = 860; // 1 : 2.05, screen radius 58
/** the screen: a still, or a clip of the user's app recording (public/rec/<clip>.mp4) that starts playing at `from` seconds of the film, `start` seconds into the clip */
export type Rec = { clip: string; from: number; start?: number; len?: number };
export const Clip: React.FC<{ rec: Rec; screenStyle?: React.CSSProperties }> = ({ rec, screenStyle }) => (
  <Sequence from={Math.round(rec.from * FPS)} durationInFrames={rec.len ? Math.round(rec.len * FPS) : undefined} layout="none">
    <OffthreadVideo src={staticFile(`rec/${rec.clip}.mp4`)} muted startFrom={Math.round((rec.start ?? 0) * FPS)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block", ...screenStyle }} />
  </Sequence>
);
/** `rec`: one clip. `recs` + `t`: a stack of clips, each dissolving in over 0.45 s at its `from` (the one phone keeps its screen alive across scenes, v7) */
export const Phone: React.FC<{ t?: number; screen?: string; rec?: Rec; recs?: Rec[]; style?: React.CSSProperties; dim?: number; screenStyle?: React.CSSProperties; children?: React.ReactNode; shadow?: boolean; sweeps?: number[] }> = ({ t = 0, screen = "assets/screen_containers.png", rec, recs, style, dim = 0, screenStyle, children, shadow = true, sweeps }) => (
  <div style={{ position: "absolute", width: PHONE_W, height: PHONE_H, borderRadius: 72, background: "linear-gradient(160deg,#2a2f4a 0%,#131729 45%,#0a0d1c 100%)", boxShadow: shadow ? "0 60px 120px -30px rgba(0,0,0,0.9), 0 0 0 1.5px rgba(167,139,250,0.35), inset 0 0 0 2px rgba(255,255,255,0.05)" : "none", ...style }}>
    <div style={{ position: "absolute", inset: 14, borderRadius: 60, overflow: "hidden", background: "#0b0d1a" }}>
      {recs ? recs.map((r, i) => {
        const o = i === 0 ? 1 : lin(t, r.from, r.from + 0.45);
        if (o <= 0 || t < r.from - 0.02) return null;
        const nxt = recs[i + 1];
        if (nxt && t > nxt.from + 0.6) return null; // fully covered by the next clip
        return <div key={i} style={{ position: "absolute", inset: 0, opacity: o }}><Clip rec={r} screenStyle={screenStyle} /></div>;
      }) : rec ? (
        <Clip rec={rec} screenStyle={screenStyle} />
      ) : (
        <Img src={staticFile(screen)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block", ...screenStyle }} />
      )}
      {/* status-bar time: the recordings had iOS's red "recording" pill there (removed with ffmpeg delogo), so the clock is drawn back */}
      {rec || recs ? <div style={{ position: "absolute", left: 33, top: 11, fontFamily: SANS, fontWeight: 600, fontSize: 15, letterSpacing: -0.2, color: "#fff", lineHeight: 1.2 }}>9:41</div> : null}
      {/* glass: a soft diagonal glare so the screen reads as a real panel, not a flat video */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 28%, rgba(255,255,255,0) 50%)", pointerEvents: "none" }} />
      {/* light sweeps (13.12): a soft highlight band crosses the glass at each `sweeps` time, 0.75 s, so a screen change reads as the phone catching light */}
      {sweeps?.map((at, i) => { const p = lin(t, at, at + 0.75); if (p <= 0 || p >= 1) return null; return <div key={i} style={{ position: "absolute", left: -260 + (PHONE_W + 520) * p, top: -200, width: 220, height: PHONE_H + 400, transform: "rotate(22deg)", background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,${0.22 * Math.sin(Math.PI * p)}) 50%, rgba(255,255,255,0) 100%)`, pointerEvents: "none" }} />; })}
      {children}
      {dim > 0 ? <div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim }} /> : null}
    </div>
    <div style={{ position: "absolute", left: "50%", top: 26, width: 110, height: 30, marginLeft: -55, borderRadius: 15, background: "#000" }} />
    <div style={{ position: "absolute", left: 4, right: 4, top: 4, height: 1, background: "rgba(255,255,255,0.18)", borderRadius: 1 }} />
  </div>
);
/** the requirements chip (the critics, 12.12: this audience asks "which iOS, jailbroken?" first; on screen only, never in the voice) */
export const REQ = "Jailbroken iPhone · iOS 17–18";
export const Req: React.FC<{ t: number; at: number; top: number; out?: number; size?: number }> = ({ t, at, top, out, size = 24 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", ...riseIn(t, at, out, 0.6, size * 2) }}>
    <span style={{ fontFamily: MONO, fontSize: size, letterSpacing: size * 0.1, color: C.text2, textTransform: "uppercase", padding: `${size * 0.4}px ${size * 0.9}px`, border: `1px solid ${C.border}`, borderRadius: 999, background: "rgba(14,18,40,0.6)" }}>{REQ}</span>
  </div>
);
/** phone outline (the "many phones" of the problem): a stroke-only rounded rect with a faint screen */
export const Outline: React.FC<{ x: number; y: number; s: number; o?: number; lit?: number }> = ({ x, y, s, o = 1, lit = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: PHONE_W * s, height: PHONE_H * s, borderRadius: 72 * s, border: `${Math.max(1, 2 * s)}px solid rgba(165,176,212,${0.55 * o})`, background: `rgba(139,92,246,${0.22 * lit * o})`, boxShadow: lit > 0 ? `0 0 ${40 * s}px rgba(139,92,246,${0.5 * lit * o})` : undefined }} />
);

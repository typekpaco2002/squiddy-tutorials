import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, GLASS, SANS, MONO, W, H, lin, eo, eio, qo, pop, riseIn, Ico, Field, Vignette, Grain, Grad, Bloom } from "../kit";

/* SC Tweaks tutorials (14.12): the Squiddy look (kit.tsx) plus what a step-by-step needs: a terminal that types the commands,
 * keycaps for what to press, a phone diagram for the DFU buttons, breadcrumb chips for Settings paths, a browser window with a
 * real screenshot of the download page, a step counter and the spoken sentence as a caption. Pure functions of t (seconds). */

export type TWord = { w: string; s: number; e: number };
export type Sent = { i: number; text: string; at: number; end: number; words: TWord[] };
export type Timeline = { duration: number; sentences: Sent[] };
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
/** start time of the nth word of a sentence that matches `w` (prefix match on the normalised word), else the sentence start */
export const wordAt = (s: Sent, w: string, nth = 0) => {
  const k = norm(w); let n = 0;
  for (const x of s.words) { if (norm(x.w).startsWith(k)) { if (n === nth) return x.s; n++; } }
  return s.at;
};

/* ---------- scene wrapper: fade + tiny scale, so blocks hand over softly ---------- */
export const Scene: React.FC<{ t: number; a: number; b: number; children: React.ReactNode; inDur?: number; outDur?: number }> = ({ t, a, b, children, inDur = 0.45, outDur = 0.35 }) => {
  if (t < a - 0.02 || t > b + outDur) return null;
  const ki = eo(t, a, a + inDur), ko = lin(t, b, b + outDur);
  return <AbsoluteFill style={{ opacity: ki * (1 - ko), transform: `scale(${0.985 + 0.015 * ki + 0.02 * ko})`, transformOrigin: "50% 50%" }}>{children}</AbsoluteFill>;
};

/* ---------- chrome: brand, step counter, caption ---------- */
export const Brand: React.FC<{ sub?: string }> = ({ sub = "free tutorials" }) => (
  <div style={{ position: "absolute", left: 64, top: 44, display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 38, height: 38, borderRadius: 11, background: "linear-gradient(135deg,#8b5cf6,#3b82f6)", boxShadow: "0 8px 24px -8px rgba(139,92,246,0.8)" }} />
    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.text, letterSpacing: -0.6 }}>SC tweaks<span style={{ color: C.violetSoft }}>.</span></div>
    <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 2.5, color: C.mute, textTransform: "uppercase", marginLeft: 6, paddingLeft: 18, borderLeft: `1px solid ${C.border}` }}>{sub}</div>
  </div>
);
export type Step = { at: number; n: number; name: string };
/** top-right step counter: the number flips, the name crossfades */
export const StepBar: React.FC<{ t: number; steps: Step[]; total: number }> = ({ t, steps, total }) => {
  const cur = [...steps].reverse().find((s) => t >= s.at);
  if (!cur) return null;
  const k = qo(t, cur.at, cur.at + 0.5);
  return (
    <div style={{ position: "absolute", right: 64, top: 44, display: "flex", alignItems: "center", gap: 18, ...GLASS, borderRadius: 999, padding: "10px 22px 10px 12px" }}>
      <div style={{ minWidth: 92, height: 40, borderRadius: 999, background: "rgba(139,92,246,0.22)", border: "1px solid rgba(167,139,250,0.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 700, fontSize: 21, letterSpacing: 1.5, color: C.violetSoft }}>
        <span style={{ display: "inline-block", opacity: k, transform: `translateY(${(1 - k) * -10}px)` }}>STEP {cur.n}</span><span style={{ color: C.mute, margin: "0 6px" }}>/</span>{total}
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, color: C.text, opacity: k, transform: `translateY(${(1 - k) * 8}px)`, letterSpacing: -0.3, paddingRight: 4 }}>{cur.name}</div>
    </div>
  );
};
/** the spoken sentence at the bottom (small, so the picture stays the teacher); crossfades between sentences */
export const Caption: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => (
  <>
    {tl.sentences.map((s) => {
      const a = s.at - 0.15, b = s.end + 0.25;
      if (t < a || t > b + 0.3) return null;
      const o = qo(t, a, a + 0.35) * (1 - lin(t, b, b + 0.3));
      return (
        <div key={s.i} style={{ position: "absolute", left: 0, right: 0, bottom: 56, display: "flex", justifyContent: "center", opacity: o }}>
          <div style={{ maxWidth: 1500, textAlign: "center", fontFamily: SANS, fontWeight: 500, fontSize: 30, lineHeight: 1.35, color: C.text2, letterSpacing: -0.2, padding: "12px 28px", borderRadius: 18, background: "rgba(5,7,19,0.55)", backdropFilter: "blur(8px)" }}>{s.text}</div>
        </div>
      );
    })}
  </>
);

/* ---------- type ---------- */
/** a section headline with an optional small tag above it */
export const Head: React.FC<{ t: number; at: number; out?: number; text: React.ReactNode; tag?: string; size?: number; top?: number; left?: number; align?: "center" | "left" }> = ({ t, at, out, text, tag, size = 92, top = 300, left, align = "center" }) => (
  <div style={{ position: "absolute", left: left ?? 0, right: left !== undefined ? undefined : 0, top, textAlign: align, ...riseIn(t, at, out, 0.7, size) }}>
    {tag ? <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: 4, color: C.violetSoft, textTransform: "uppercase", marginBottom: 18 }}>{tag}</div> : null}
    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.05, letterSpacing: -size * 0.03, color: C.text }}>{text}</div>
  </div>
);
/** a small pill: an OS tag, a note ("varies by PC"), a sticky reminder ("don't update iOS") */
export const Pill: React.FC<{ t: number; at: number; out?: number; text: string; icon?: string; x: number; y: number; tone?: "violet" | "green" | "amber" | "red" | "plain"; size?: number }> = ({ t, at, out, text, icon, x, y, tone = "plain", size = 24 }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const o = (out !== undefined ? 1 - lin(t, out, out + 0.3) : 1) * Math.min(1, k * 2);
  const col = { violet: "167,139,250", green: "74,222,128", amber: "251,191,36", red: "248,113,113", plain: "165,176,212" }[tone];
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: size * 0.45, padding: `${size * 0.42}px ${size * 0.8}px`, borderRadius: 999, ...GLASS, border: `1px solid rgba(${col},0.45)`, background: `linear-gradient(160deg, rgba(${col},0.16), rgba(8,10,24,0.7))`, opacity: Math.max(0, o), transform: `translateY(${(1 - k) * 18}px) scale(${0.94 + 0.06 * k})` }}>
      {icon ? <Ico n={icon} s={size * 1.1} c={`rgb(${col})`} w={1.9} /> : null}
      <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: size, color: C.text, letterSpacing: -0.2, whiteSpace: "nowrap" }}>{text}</span>
    </div>
  );
};
/** a keycap: "⌘ Space", "⏎ Enter", "Y", "Ctrl + C"; `press` = the moment it is pressed (it dips and glows) */
export const Key: React.FC<{ t: number; at: number; out?: number; label: string; x: number; y: number; press?: number; size?: number; accent?: boolean }> = ({ t, at, out, label, x, y, press, size = 30, accent = false }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const pr = press !== undefined ? (t > press && t < press + 0.16 ? 1 : t >= press + 0.16 && t < press + 0.5 ? 1 - lin(t, press + 0.16, press + 0.5) : 0) : 0;
  const o = (out !== undefined ? 1 - lin(t, out, out + 0.3) : 1) * Math.min(1, k * 2);
  const lit = accent || (press !== undefined && t >= press);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: Math.max(0, o), transform: `translateY(${(1 - k) * 16 + pr * 4}px) scale(${0.94 + 0.06 * k - 0.04 * pr})` }}>
      <div style={{ padding: `${size * 0.42}px ${size * 0.8}px`, borderRadius: size * 0.42, background: lit ? "linear-gradient(180deg, rgba(139,92,246,0.55), rgba(91,108,255,0.35))" : "linear-gradient(180deg, rgba(40,46,80,0.95), rgba(18,22,44,0.95))", border: `1px solid ${lit ? "rgba(196,181,253,0.7)" : "rgba(255,255,255,0.14)"}`, boxShadow: `0 ${6 - 4 * pr}px 0 rgba(0,0,0,0.55), 0 18px 40px -16px rgba(0,0,0,0.9)${lit ? ", 0 0 30px rgba(139,92,246,0.45)" : ""}`, fontFamily: SANS, fontWeight: 700, fontSize: size, color: C.text, letterSpacing: 0.2, whiteSpace: "nowrap" }}>{label}</div>
    </div>
  );
};
/** keys in a row with "+" or "then" between them */
export const Keys: React.FC<{ t: number; at: number; out?: number; keys: string[]; join?: "+" | "then"; x: number; y: number; press?: number; size?: number }> = ({ t, at, out, keys, join = "+", x, y, press, size = 30 }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const o = (out !== undefined ? 1 - lin(t, out, out + 0.3) : 1) * Math.min(1, k * 2);
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: size * 0.6, opacity: Math.max(0, o), transform: `translateY(${(1 - k) * 16}px)` }}>
      {keys.map((kk, i) => (
        <React.Fragment key={i}>
          {i > 0 ? <span style={{ fontFamily: MONO, fontSize: size * 0.8, color: C.mute }}>{join === "+" ? "+" : "then"}</span> : null}
          <div style={{ position: "relative", width: "auto" }}><Key t={t} at={at} label={kk} x={0} y={0} press={press !== undefined ? press + i * 0.35 : undefined} size={size} /><div style={{ visibility: "hidden", padding: `${size * 0.42}px ${size * 0.8}px`, fontFamily: SANS, fontWeight: 700, fontSize: size, whiteSpace: "nowrap" }}>{kk}</div></div>
        </React.Fragment>
      ))}
    </div>
  );
};

/* ---------- terminal ---------- */
export type TLine = { at: number; text: string; kind?: "cmd" | "out" | "ok" | "warn" | "dim" | "info"; cps?: number; prompt?: string; paste?: boolean };
/** a terminal window: commands type in (or paste in at once), output prints, the view scrolls up one line at a time once full */
export const Term: React.FC<{ t: number; at: number; out?: number; x?: number; y?: number; w?: number; h?: number; title?: string; os?: "mac" | "linux"; lines: TLine[]; size?: number; prompt?: string }> =
  ({ t, at, out, x = 360, y = 150, w = 1200, h = 640, title = "Terminal — zsh", os = "mac", lines, size = 26, prompt = "➜  ~" }) => {
    const k = pop(t, at, "soft");
    if (k <= 0) return null;
    const ko = out !== undefined ? eio(t, out, out + 0.4) : 0;
    if (ko >= 1) return null;
    const bar = 46, pad = 30, lh = size * 1.55, bodyH = h - bar - pad * 2, maxLines = Math.floor(bodyH / lh);
    const vis = lines.filter((l) => t >= l.at);
    const typedLen = (l: TLine) => (l.kind === "cmd" && !l.paste ? Math.min(l.text.length, Math.floor((t - l.at) * (l.cps ?? 22))) : l.text.length);
    const last = vis[vis.length - 1];
    const typing = last && last.kind === "cmd" && !last.paste && typedLen(last) < last.text.length;
    const idle = last && last.kind !== "cmd" && !lines.some((l) => l.at > t && l.at - t < 0.05); // show an empty prompt with the cursor after output
    const nShown = vis.length + (idle ? 1 : 0);
    let off = 0;
    for (let i = maxLines; i < nShown; i++) { const li = lines[Math.min(i, lines.length - 1)]; off += lh * eo(t, li.at, li.at + 0.3); }
    const blink = Math.floor(t * 2.2) % 2 === 0;
    const color = (kd?: TLine["kind"]) => (kd === "ok" ? C.green : kd === "warn" ? "#fbbf24" : kd === "dim" ? C.mute : kd === "info" ? C.sky : kd === "cmd" ? C.text : C.text2);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 22, overflow: "hidden", ...GLASS, background: "linear-gradient(160deg, rgba(12,15,32,0.94), rgba(6,8,20,0.96))", opacity: Math.min(1, k * 2) * (1 - ko), transform: `translateY(${(1 - k) * 30 - 20 * ko}px) scale(${0.97 + 0.03 * k})`, filter: ko > 0.001 ? `blur(${8 * ko}px)` : undefined }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: bar, background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", padding: "0 18px", gap: 9 }}>
          {os === "mac" ? ["#ff5f57", "#febc2e", "#28c840"].map((c, i) => <div key={i} style={{ width: 13, height: 13, borderRadius: "50%", background: c, opacity: 0.85 }} />) : <div style={{ width: 13, height: 13, borderRadius: 3, background: C.violetSoft, opacity: 0.8 }} />}
          <div style={{ position: "absolute", left: 0, right: 0, textAlign: os === "mac" ? "center" : "left", paddingLeft: os === "mac" ? 0 : 44, fontFamily: SANS, fontWeight: 500, fontSize: 18, color: C.mute, pointerEvents: "none" }}>{title}</div>
        </div>
        <div style={{ position: "absolute", left: pad, right: pad, top: bar + pad, bottom: pad, overflow: "hidden" }}>
          <div style={{ transform: `translateY(${-off}px)`, fontFamily: MONO, fontSize: size, lineHeight: `${lh}px`, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
            {vis.map((l, i) => {
              const n = typedLen(l), isLast = i === vis.length - 1;
              const o = l.kind === "cmd" ? 1 : lin(t, l.at, l.at + 0.12);
              return (
                <div key={i} style={{ color: color(l.kind), opacity: o }}>
                  {l.kind === "cmd" ? <span style={{ color: C.violetSoft, fontWeight: 700 }}>{(l.prompt ?? prompt) + " "}</span> : null}
                  {l.text.slice(0, n)}
                  {isLast && typing ? <span style={{ display: "inline-block", width: size * 0.55, height: size * 1.05, background: C.violetSoft, verticalAlign: "-18%", marginLeft: 2, opacity: 0.9 }} /> : null}
                </div>
              );
            })}
            {idle ? <div><span style={{ color: C.violetSoft, fontWeight: 700 }}>{prompt + " "}</span><span style={{ display: "inline-block", width: size * 0.55, height: size * 1.05, background: C.violetSoft, verticalAlign: "-18%", opacity: blink ? 0.9 : 0.15 }} /></div> : null}
          </div>
        </div>
      </div>
    );
  };

/* ---------- phone diagram for the DFU buttons ---------- */
/** a schematic iPhone (no screen content): side button right, volume buttons left, optional home button; `lit` lights a button, `screen` 0 = black */
export const PhoneButtons: React.FC<{ t: number; at: number; out?: number; x: number; y: number; s?: number; lit?: { side?: number; vol?: number; home?: number }; home?: boolean; screen?: number; spin?: boolean; label?: string; labelTone?: "violet" | "green" | "amber"; children?: React.ReactNode }> =
  ({ t, at, out, x, y, s = 1, lit = {}, home = false, screen = 0, spin = true, label, labelTone = "violet", children }) => {
    const k = pop(t, at, "soft");
    if (k <= 0) return null;
    const o = (out !== undefined ? 1 - lin(t, out, out + 0.35) : 1) * Math.min(1, k * 2);
    const PW = 320 * s, PH = 660 * s, r = 60 * s;
    const glow = (v = 0) => `0 0 ${26 * v}px ${8 * v}px rgba(167,139,250,${0.75 * v})`;
    const col = { violet: "167,139,250", green: "74,222,128", amber: "251,191,36" }[labelTone];
    const pulse = 0.5 + 0.5 * Math.sin(t * 6);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: PW, height: PH, opacity: Math.max(0, o), transform: `translateY(${(1 - k) * 30}px) scale(${0.96 + 0.04 * k})` }}>
        {/* body */}
        <div style={{ position: "absolute", inset: 0, borderRadius: r, background: "linear-gradient(160deg,#2a2f4a 0%,#131729 45%,#0a0d1c 100%)", boxShadow: "0 50px 100px -30px rgba(0,0,0,0.9), 0 0 0 1.5px rgba(167,139,250,0.35), inset 0 0 0 2px rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", left: 12 * s, right: 12 * s, top: 12 * s, bottom: 12 * s, borderRadius: r - 10 * s, background: `rgb(${Math.round(8 + 20 * screen)},${Math.round(10 + 22 * screen)},${Math.round(22 + 40 * screen)})`, overflow: "hidden" }}>
          {screen > 0.5 && spin ? <div style={{ position: "absolute", left: "50%", top: "46%", width: 70 * s, height: 70 * s, marginLeft: -35 * s, borderRadius: "50%", border: `${3 * s}px solid rgba(255,255,255,0.8)`, borderTopColor: "transparent", transform: `rotate(${t * 240}deg)` }} /> : null}
          {children}
        </div>
        {home ? <div style={{ position: "absolute", left: "50%", bottom: 22 * s, width: 56 * s, height: 56 * s, marginLeft: -28 * s, borderRadius: "50%", border: `${3 * s}px solid rgba(255,255,255,0.35)`, boxShadow: glow(lit.home ?? 0), background: `rgba(167,139,250,${0.35 * (lit.home ?? 0)})` }} /> : null}
        {/* side button */}
        <div style={{ position: "absolute", right: -9 * s, top: 190 * s, width: 10 * s, height: 110 * s, borderRadius: 5 * s, background: lit.side ? `rgba(196,181,253,${0.6 + 0.4 * pulse})` : "#2e3352", boxShadow: glow(lit.side ?? 0) }} />
        {/* volume up / down */}
        <div style={{ position: "absolute", left: -9 * s, top: 150 * s, width: 10 * s, height: 64 * s, borderRadius: 5 * s, background: "#2e3352" }} />
        <div style={{ position: "absolute", left: -9 * s, top: 232 * s, width: 10 * s, height: 64 * s, borderRadius: 5 * s, background: lit.vol ? `rgba(196,181,253,${0.6 + 0.4 * pulse})` : "#2e3352", boxShadow: glow(lit.vol ?? 0) }} />
        {/* button names */}
        {lit.side ? <div style={{ position: "absolute", left: PW + 28 * s, top: 226 * s, fontFamily: SANS, fontWeight: 600, fontSize: 24 * s, color: C.violetSoft, whiteSpace: "nowrap" }}>Side button</div> : null}
        {lit.vol ? <div style={{ position: "absolute", right: PW + 28 * s, top: 250 * s, fontFamily: SANS, fontWeight: 600, fontSize: 24 * s, color: C.violetSoft, whiteSpace: "nowrap" }}>Volume Down</div> : null}
        {lit.home ? <div style={{ position: "absolute", left: PW + 28 * s, bottom: 32 * s, fontFamily: SANS, fontWeight: 600, fontSize: 24 * s, color: C.violetSoft, whiteSpace: "nowrap" }}>Home button</div> : null}
        {label ? <div style={{ position: "absolute", left: "50%", top: PH + 30 * s, transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: SANS, fontWeight: 600, fontSize: 28 * s, color: `rgb(${col})`, padding: `${10 * s}px ${22 * s}px`, borderRadius: 999, border: `1px solid rgba(${col},0.45)`, background: `rgba(${col},0.12)` }}>{label}</div> : null}
      </div>
    );
  };
/** a hold ring: fills from `from` over `dur` s (the sentence, not real time), the seconds to hold in the middle; a check when full */
export const Timer: React.FC<{ t: number; from: number; dur: number; secs: number; x: number; y: number; r?: number; label?: string; out?: number }> = ({ t, from, dur, secs, x, y, r = 92, label, out }) => {
  if (t < from - 0.3) return null;
  const p = lin(t, from, from + dur), left = `${secs} s`;
  const k = pop(t, from - 0.3, "firm");
  const o = (out !== undefined ? 1 - lin(t, out, out + 0.3) : 1) * Math.min(1, k * 2);
  const circ = 2 * Math.PI * (r - 8);
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: Math.max(0, o), transform: `scale(${0.9 + 0.1 * k})` }}>
      <svg width={2 * r} height={2 * r} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
        <circle cx={r} cy={r} r={r - 8} fill="rgba(10,13,30,0.7)" stroke="rgba(255,255,255,0.1)" strokeWidth={10} />
        <circle cx={r} cy={r} r={r - 8} fill="none" stroke={p >= 1 ? C.green : C.violetSoft} strokeWidth={10} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - p)} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 700, fontSize: r * 0.5, color: C.text, lineHeight: 1 }}>
        {p >= 1 ? <Ico n="check" s={r * 0.7} c={C.green} w={2.4} /> : left}
        {label ? <div style={{ fontFamily: MONO, fontSize: r * 0.17, letterSpacing: 2, color: C.mute, textTransform: "uppercase", marginTop: 8 }}>{label}</div> : null}
      </div>
    </div>
  );
};

/* ---------- breadcrumbs, cards, tables ---------- */
/** "Settings › General › VPN & Device Management": each segment pops in `step` s after the previous; the last one is the accent */
export const Crumb: React.FC<{ t: number; at: number; out?: number; path: string[]; x: number; y: number; step?: number; size?: number; icon?: string }> = ({ t, at, out, path, x, y, step = 0.45, size = 28, icon }) => {
  const k0 = pop(t, at, "soft");
  if (k0 <= 0) return null;
  const o = out !== undefined ? 1 - lin(t, out, out + 0.3) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", flexWrap: "wrap", gap: size * 0.4, opacity: Math.max(0, o), maxWidth: W - x - 80 }}>
      {icon ? <Ico n={icon} s={size * 1.3} c={C.violetSoft} w={1.8} style={{ marginRight: size * 0.2 }} /> : null}
      {path.map((p, i) => {
        const k = pop(t, at + i * step, "soft");
        const last = i === path.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 ? <span style={{ fontFamily: SANS, fontSize: size * 1.1, color: C.mute, opacity: Math.min(1, k * 2) }}>›</span> : null}
            <span style={{ display: "inline-block", visibility: k <= 0 ? "hidden" : "visible", opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 14}px)`, padding: `${size * 0.36}px ${size * 0.7}px`, borderRadius: size * 0.5, ...GLASS, border: last ? "1px solid rgba(196,181,253,0.6)" : GLASS.border, background: last ? "linear-gradient(160deg, rgba(139,92,246,0.3), rgba(8,10,24,0.7))" : GLASS.background, fontFamily: SANS, fontWeight: 600, fontSize: size, color: C.text, letterSpacing: -0.2, whiteSpace: "nowrap" }}>{p}</span>
          </React.Fragment>
        );
      })}
    </div>
  );
};
export type CardRow = { at: number; text: React.ReactNode; icon?: string; tone?: "ok" | "warn" | "plain" | "no" };
/** a glass card: title + rows that pop in one by one (a checklist, requirements, troubleshooting) */
export const Card: React.FC<{ t: number; at: number; out?: number; title?: string; rows: CardRow[]; x: number; y: number; w?: number; size?: number }> = ({ t, at, out, title, rows, x, y, w = 760, size = 30 }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.35) : 0;
  if (ko >= 1) return null;
  const rh = size * 2.3;
  let acc = title ? size * 2.2 : 0;
  const tops = rows.map((r) => { const v = acc; acc += rh * eo(t, r.at - 0.05, r.at + 0.4); return v; });
  const col = (tone?: CardRow["tone"]) => (tone === "ok" ? C.green : tone === "warn" ? "#fbbf24" : tone === "no" ? "#f87171" : C.violetSoft);
  const ico = (r: CardRow) => r.icon ?? (r.tone === "ok" ? "check" : r.tone === "no" ? "x" : r.tone === "warn" ? "shield" : "check");
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: size * 1.2 + acc, overflow: "hidden", borderRadius: 28, ...GLASS, opacity: Math.min(1, k * 2) * (1 - ko), transform: `translateY(${(1 - k) * 30 - 20 * ko}px)`, filter: ko > 0.001 ? `blur(${8 * ko}px)` : undefined }}>
      {title ? <div style={{ position: "absolute", left: size * 1.1, top: size * 0.75, fontFamily: MONO, fontSize: size * 0.68, letterSpacing: size * 0.12, color: C.mute, textTransform: "uppercase" }}>{title}</div> : null}
      {rows.map((r, i) => {
        const p = qo(t, r.at, r.at + 0.5);
        if (p <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: size * 1.1, right: size * 1.1, top: size * 0.6 + tops[i], height: rh, display: "flex", alignItems: "center", gap: size * 0.7, opacity: p, transform: `translateY(${(1 - p) * 14}px)`, borderTop: i > 0 ? "1px solid rgba(255,255,255,0.07)" : undefined }}>
            <div style={{ width: size * 1.5, height: size * 1.5, borderRadius: size * 0.5, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", background: `${col(r.tone)}22`, border: `1px solid ${col(r.tone)}55` }}><Ico n={ico(r)} s={size * 0.95} c={col(r.tone)} w={2.2} /></div>
            <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: size, color: C.text, letterSpacing: -0.3, lineHeight: 1.2 }}>{r.text}</div>
          </div>
        );
      })}
    </div>
  );
};
export type TRow = { at: number; a: React.ReactNode; b: React.ReactNode; tone?: "ok" | "no" | "plain" };
/** two-column table (model | iOS): rows pop in; the second column is mono */
export const Table: React.FC<{ t: number; at: number; out?: number; head?: [string, string]; rows: TRow[]; x: number; y: number; w?: number; size?: number; split?: number }> = ({ t, at, out, head, rows, x, y, w = 900, size = 30, split = 0.5 }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.35) : 0;
  if (ko >= 1) return null;
  const rh = size * 2.2, hh = head ? size * 1.9 : size * 0.6;
  let acc = hh;
  const tops = rows.map((r) => { const v = acc; acc += rh * eo(t, r.at - 0.05, r.at + 0.4); return v; });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: acc + size * 0.6, overflow: "hidden", borderRadius: 28, ...GLASS, opacity: Math.min(1, k * 2) * (1 - ko), transform: `translateY(${(1 - k) * 30 - 20 * ko}px)`, filter: ko > 0.001 ? `blur(${8 * ko}px)` : undefined }}>
      {head ? <div style={{ position: "absolute", left: size * 1.1, right: size * 1.1, top: size * 0.7, display: "flex", fontFamily: MONO, fontSize: size * 0.66, letterSpacing: size * 0.12, color: C.mute, textTransform: "uppercase" }}><span style={{ width: `${split * 100}%` }}>{head[0]}</span><span>{head[1]}</span></div> : null}
      {rows.map((r, i) => {
        const p = qo(t, r.at, r.at + 0.5);
        if (p <= 0) return null;
        const c = r.tone === "ok" ? C.green : r.tone === "no" ? "#f87171" : C.text;
        return (
          <div key={i} style={{ position: "absolute", left: size * 1.1, right: size * 1.1, top: tops[i], height: rh, display: "flex", alignItems: "center", opacity: p, transform: `translateY(${(1 - p) * 14}px)`, borderTop: i > 0 || head ? "1px solid rgba(255,255,255,0.07)" : undefined }}>
            <span style={{ width: `${split * 100}%`, fontFamily: SANS, fontWeight: 600, fontSize: size, color: C.text, letterSpacing: -0.3 }}>{r.a}</span>
            <span style={{ fontFamily: MONO, fontWeight: 600, fontSize: size * 0.95, color: c }}>{r.b}</span>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- browser window with a real screenshot ---------- */
export type Hl = { x: number; y: number; w: number; h: number }; // fractions of the image
/** a browser window showing a page screenshot (public/tut/shots/<img>.png, 1440 px wide pages at 1.5x); `hl` draws a violet frame on the page
 *  at `hlAt`; `scroll` moves the page up (fraction of its height); `zoom` scales the window around the highlight */
export const Shot: React.FC<{ t: number; at: number; out?: number; img: string; url: string; x?: number; y?: number; w?: number; h?: number; hl?: Hl; hlAt?: number; scroll?: number; zoom?: number; zoomAt?: number; imgW?: number; imgH?: number }> =
  ({ t, at, out, img, url, x = 300, y = 140, w = 1320, h = 760, hl, hlAt, scroll = 0, zoom = 1, zoomAt, imgW = 2160, imgH = 1350 }) => {
    const k = pop(t, at, "soft");
    if (k <= 0) return null;
    const ko = out !== undefined ? eio(t, out, out + 0.4) : 0;
    if (ko >= 1) return null;
    const bar = 54, sc = w / imgW, pageH = imgH * sc;
    const z = zoomAt !== undefined ? 1 + (zoom - 1) * eio(t, zoomAt, zoomAt + 0.8) : 1;
    const hk = hl && hlAt !== undefined ? pop(t, hlAt, "firm") : 0;
    const ox = hl ? (hl.x + hl.w / 2) * w : w / 2, oy = hl ? bar + (hl.y + hl.h / 2) * pageH - scroll * pageH : h / 2;
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 22, overflow: "hidden", ...GLASS, background: "rgba(10,13,28,0.96)", opacity: Math.min(1, k * 2) * (1 - ko), transform: `translateY(${(1 - k) * 30 - 20 * ko}px) scale(${0.97 + 0.03 * k})`, filter: ko > 0.001 ? `blur(${8 * ko}px)` : undefined }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: bar, background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", padding: "0 18px", gap: 9, zIndex: 2 }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => <div key={i} style={{ width: 13, height: 13, borderRadius: "50%", background: c, opacity: 0.85 }} />)}
          <div style={{ marginLeft: 16, flex: 1, height: 32, borderRadius: 10, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", padding: "0 14px", gap: 10, fontFamily: MONO, fontSize: 18, color: C.text2 }}><Ico n="lock" s={16} c={C.mute} w={2} />{url}</div>
        </div>
        <div style={{ position: "absolute", left: 0, top: bar, width: w, height: h - bar, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: w, transform: `translateY(${-scroll * pageH}px) scale(${z})`, transformOrigin: `${ox}px ${oy - bar + scroll * pageH}px` }}>
            <Img src={staticFile(`tut/shots/${img}.png`)} style={{ width: w, height: pageH, display: "block" }} />
            {hl && hk > 0 ? <div style={{ position: "absolute", left: hl.x * w - 10, top: hl.y * pageH - 10, width: hl.w * w + 20, height: hl.h * pageH + 20, borderRadius: 14, border: "3px solid rgba(196,181,253,0.95)", boxShadow: "0 0 0 6px rgba(139,92,246,0.25), 0 0 40px rgba(139,92,246,0.5)", opacity: Math.min(1, hk * 2), transform: `scale(${1.15 - 0.15 * hk})` }} /> : null}
          </div>
          {hl && hk > 0 ? <div style={{ position: "absolute", inset: 0, background: `rgba(5,7,19,${0.35 * Math.min(1, hk)})`, pointerEvents: "none", WebkitMaskImage: `radial-gradient(ellipse ${hl.w * w * z * 0.75 + 80}px ${hl.h * pageH * z * 0.75 + 70}px at ${ox}px ${oy - bar}px, transparent 60%, black 100%)` }} /> : null}
        </div>
      </div>
    );
  };

/* ---------- cursor + click ring (for the schematic GUI steps) ---------- */
export const Cursor: React.FC<{ t: number; at: number; out?: number; path: [number, number, number][]; clicks?: number[] }> = ({ t, at, out, path, clicks = [] }) => {
  if (t < at) return null;
  const o = out !== undefined ? 1 - lin(t, out, out + 0.3) : 1;
  let x = path[0][1], y = path[0][2];
  for (let i = 1; i < path.length; i++) { const p = eio(t, path[i - 1][0], path[i][0]); x = path[i - 1][1] + (path[i][1] - path[i - 1][1]) * p; y = path[i - 1][2] + (path[i][2] - path[i - 1][2]) * p; if (t < path[i][0]) break; }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: Math.max(0, o) }}>
      {clicks.map((c, i) => { const p = lin(t, c, c + 0.55); if (p <= 0 || p >= 1) return null; return <div key={i} style={{ position: "absolute", left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: "50%", border: "3px solid rgba(196,181,253,0.9)", transform: `scale(${0.3 + 1.4 * p})`, opacity: 1 - p }} />; })}
      <svg width={34} height={40} viewBox="0 0 24 28" style={{ position: "absolute", left: x - 4, top: y - 3, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.7))" }}><path d="M4 2l15 12-6.5 1.2 4 8-3.2 1.5-4-8L4 21z" fill="#fff" stroke="#111" strokeWidth={1.5} /></svg>
    </div>
  );
};

/* ---------- end card ---------- */
export const EndCard: React.FC<{ t: number; at: number; title: React.ReactNode; sub?: string }> = ({ t, at, title, sub = "Message @sctweaksinfo on Telegram · sctweaks.com" }) => (
  <>
    <Bloom t={t} at={at} o={0.35} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", ...riseIn(t, at, undefined, 0.8, 110) }}>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 110, letterSpacing: -4, lineHeight: 1.02, color: C.text }}>{title}</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", ...riseIn(t, at + 0.35, undefined, 0.7, 40) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 36px", borderRadius: 999, ...GLASS, border: "1px solid rgba(196,181,253,0.5)", fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.text }}><Ico n="bubble" s={38} c={C.violetSoft} w={1.8} />{sub}</div>
    </div>
  </>
);

/* ---------- shell: background, chrome, caption, lens ---------- */
export const Shell: React.FC<{ t: number; tl: Timeline; steps: Step[]; total: number; children: React.ReactNode; sub?: string }> = ({ t, tl, steps, total, children, sub }) => (
  <Field t={t} glow={0.8}>
    {children}
    <Brand sub={sub} />
    <StepBar t={t} steps={steps} total={total} />
    <Caption t={t} tl={tl} />
    <Vignette o={0.5} />
    <Grain seed={3} o={0.035} />
  </Field>
);
export { Grad, C, W, H };

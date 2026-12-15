import React from "react";
import { C, GLASS, SANS, MONO, lin, eo, eio, qo, pop, Ico } from "../kit";

/* ============================================================================
 * TutSim.tsx — Visual UI Simulators for SC Tweaks Tutorials
 * Draws & animates how every step actually looks on screen:
 * - iPhone Home Screen, iOS Settings (toggles, scrolling, alerts, Setup Assistant)
 * - palera1n Loader app, Dopamine 3.0 app, Sileo package manager
 * - macOS Spotlight search, Windows Ventoy2Disk + File Explorer drag & drop
 * - UEFI BIOS Secure Boot, Ventoy boot menu, palen1x curses TUI
 * - Sideloadly desktop app (drag IPA, Apple ID, 2FA code, install progress)
 * ========================================================================== */

/** Animated finger tap dot + expanding ripple ring */
export const Tap: React.FC<{ t: number; at: number; x: number; y: number; color?: string }> = ({
  t,
  at,
  x,
  y,
  color = "255,255,255",
}) => {
  if (t < at - 0.22 || t > at + 0.65) return null;
  const pre = eo(t, at - 0.22, at);
  const post = lin(t, at, at + 0.6);
  const press = t < at ? 1.18 - 0.28 * pre : 0.9 + 0.25 * eo(t, at, at + 0.25);
  const dotO = t < at ? pre : 1 - lin(t, at + 0.15, at + 0.55);
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 60 }}>
      {t >= at && (
        <div
          style={{
            position: "absolute",
            left: -34,
            top: -34,
            width: 68,
            height: 68,
            borderRadius: "50%",
            border: `2.5px solid rgba(${color},${0.9 * (1 - post)})`,
            transform: `scale(${0.45 + 1.55 * eo(t, at, at + 0.6)})`,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: -17,
          top: -17,
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: `rgba(${color},${0.35 * dotO})`,
          border: `2px solid rgba(${color},${0.95 * dotO})`,
          boxShadow: `0 0 18px rgba(167,139,250,${0.7 * dotO})`,
          transform: `scale(${press})`,
        }}
      />
    </div>
  );
};

/** Animated desktop mouse pointer + click ripple */
export const Mouse: React.FC<{
  t: number;
  at: number;
  out?: number;
  pts: [number, number, number][];
  clicks?: number[];
}> = ({ t, at, out, pts, clicks = [] }) => {
  if (t < at || (out !== undefined && t > out + 0.35)) return null;
  const o = eo(t, at, at + 0.2) * (out !== undefined ? 1 - lin(t, out, out + 0.3) : 1);
  let x = pts[0][1];
  let y = pts[0][2];
  for (let i = 1; i < pts.length; i++) {
    const [t0, x0, y0] = pts[i - 1];
    const [t1, x1, y1] = pts[i];
    if (t <= t0) break;
    const p = eio(t, t0, t1);
    x = x0 + (x1 - x0) * p;
    y = y0 + (y1 - y0) * p;
    if (t < t1) break;
  }
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: o, pointerEvents: "none", zIndex: 80 }}>
      {clicks.map((c, i) => {
        const p = lin(t, c, c + 0.5);
        if (p <= 0 || p >= 1) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 26,
              top: y - 26,
              width: 52,
              height: 52,
              borderRadius: "50%",
              border: "2.5px solid rgba(196,181,253,0.95)",
              transform: `scale(${0.35 + 1.35 * p})`,
              opacity: 1 - p,
            }}
          />
        );
      })}
      <svg
        width={30}
        height={36}
        viewBox="0 0 24 28"
        style={{ position: "absolute", left: x - 3, top: y - 2, filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.75))" }}
      >
        <path d="M4 2l15 12-6.5 1.2 4 8-3.2 1.5-4-8L4 21z" fill="#fff" stroke="#0f172a" strokeWidth={1.6} />
      </svg>
    </div>
  );
};

/* ---------- iPhone Hardware Shell (fixed 318x678 internal logical canvas) ---------- */
export const SimPhone: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  s?: number;
  bg?: string;
  lightStatus?: boolean;
  children: React.ReactNode;
  badge?: string;
  badgeTone?: "violet" | "green" | "amber" | "red";
}> = ({ t, at, out, x, y, s = 1, bg = "#000000", lightStatus = false, children, badge, badgeTone = "violet" }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.35) : 0;
  if (ko >= 1) return null;
  const PW = 340 * s;
  const PH = 700 * s;
  const fg = lightStatus ? "#111" : "#fff";
  const bCol = { violet: "167,139,250", green: "74,222,128", amber: "251,191,36", red: "248,113,113" }[badgeTone];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: PW,
        height: PH,
        opacity: Math.min(1, k * 2) * (1 - ko),
        transform: `translateY(${(1 - k) * 28 - 18 * ko}px) scale(${0.96 + 0.04 * k})`,
      }}
    >
      {/* Titanium outer frame */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 56 * s,
          background: "linear-gradient(155deg,#353b5e 0%,#161a30 45%,#0b0e1c 100%)",
          boxShadow:
            "0 45px 95px -28px rgba(0,0,0,0.92), 0 0 0 1.5px rgba(167,139,250,0.38), inset 0 0 0 2px rgba(255,255,255,0.07)",
        }}
      />
      {/* Side buttons */}
      <div style={{ position: "absolute", right: -3 * s, top: 175 * s, width: 3.5 * s, height: 78 * s, borderRadius: 2 * s, background: "#3a4166" }} />
      <div style={{ position: "absolute", left: -3 * s, top: 140 * s, width: 3.5 * s, height: 48 * s, borderRadius: 2 * s, background: "#3a4166" }} />
      <div style={{ position: "absolute", left: -3 * s, top: 200 * s, width: 3.5 * s, height: 48 * s, borderRadius: 2 * s, background: "#3a4166" }} />

      {/* Scaled 318x678 logical OLED screen */}
      <div
        style={{
          position: "absolute",
          left: 11 * s,
          top: 11 * s,
          width: 318,
          height: 678,
          transform: `scale(${s})`,
          transformOrigin: "0 0",
          borderRadius: 46,
          overflow: "hidden",
          background: bg,
          fontFamily: SANS,
        }}
      >
        {children}

        {/* Status bar + Dynamic Island */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            pointerEvents: "none",
            zIndex: 45,
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 13.5, color: fg, letterSpacing: -0.2 }}>9:41</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 1.5, height: 10 }}>
              {[4, 6, 8, 10].map((h, i) => (
                <div key={i} style={{ width: 2.3, height: h, borderRadius: 1, background: fg }} />
              ))}
            </div>
            <div style={{ width: 20, height: 10, borderRadius: 3, border: `1.3px solid ${fg}`, padding: 1.3, display: "flex" }}>
              <div style={{ flex: 1, borderRadius: 1.2, background: fg }} />
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 113,
            top: 10,
            width: 92,
            height: 24,
            borderRadius: 99,
            background: "#000",
            zIndex: 46,
            pointerEvents: "none",
          }}
        />
        {/* Home bar */}
        <div
          style={{
            position: "absolute",
            left: 103,
            bottom: 7,
            width: 112,
            height: 4.5,
            borderRadius: 3,
            background: lightStatus ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.42)",
            zIndex: 46,
            pointerEvents: "none",
          }}
        />
        {/* Subtle glass sheen */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(120deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 42%)",
            pointerEvents: "none",
            zIndex: 47,
          }}
        />
      </div>

      {badge && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: PH + 16 * s,
            transform: "translateX(-50%)",
            whiteSpace: "nowrap",
            padding: `${7 * s}px ${18 * s}px`,
            borderRadius: 999,
            border: `1px solid rgba(${bCol},0.5)`,
            background: `rgba(${bCol},0.14)`,
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 21 * s,
            color: C.text,
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
};

/* ---------- iOS Primitives ---------- */
export const IOSToggle: React.FC<{ on: boolean }> = ({ on }) => (
  <div
    style={{
      width: 46,
      height: 28,
      borderRadius: 99,
      background: on ? "#30d158" : "#39393d",
      padding: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: on ? "flex-end" : "flex-start",
    }}
  >
    <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.35)" }} />
  </div>
);

export const AppIcon: React.FC<{
  kind: "settings" | "safari" | "files" | "photos" | "appstore" | "messages" | "palera1n" | "dopamine" | "sileo";
  label?: string;
  size?: number;
  scale?: number;
  glow?: boolean;
}> = ({ kind, label, size = 56, scale = 1, glow = false }) => {
  const bg: Record<string, string> = {
    settings: "linear-gradient(180deg,#8e8e93,#48484a)",
    safari: "linear-gradient(180deg,#38bdf8,#2563eb)",
    files: "linear-gradient(180deg,#60a5fa,#1d4ed8)",
    photos: "linear-gradient(135deg,#f472b6,#fb923c,#facc15,#4ade80,#60a5fa)",
    appstore: "linear-gradient(180deg,#38bdf8,#1d4ed8)",
    messages: "linear-gradient(180deg,#4ade80,#16a34a)",
    palera1n: "linear-gradient(155deg,#2e2a4a,#121324)",
    dopamine: "linear-gradient(150deg,#10b981,#0f766e)",
    sileo: "linear-gradient(150deg,#2cb1be,#1b7f8e)",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, transform: `scale(${scale})` }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.23,
          background: bg[kind],
          boxShadow: glow
            ? "0 0 0 2px rgba(255,255,255,0.85), 0 0 26px rgba(167,139,250,0.85)"
            : "0 6px 14px rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {kind === "settings" && (
          <div style={{ width: size * 0.56, height: size * 0.56, borderRadius: "50%", border: "4px dashed #e5e5ea", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: size * 0.22, height: size * 0.22, borderRadius: "50%", background: "#d1d1d6" }} />
          </div>
        )}
        {kind === "palera1n" && (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="#f5f3ff">
            <path d="M12 2.5C12 2.5 5.5 10.2 5.5 14.8a6.5 6.5 0 0 0 13 0C18.5 10.2 12 2.5 12 2.5z" />
          </svg>
        )}
        {kind === "dopamine" && (
          <div style={{ width: size * 0.52, height: size * 0.52, borderRadius: "50%", border: `${size * 0.1}px solid #fff` }} />
        )}
        {kind === "sileo" && (
          <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.3}>
            <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
            <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
          </svg>
        )}
        {kind === "safari" && (
          <div style={{ width: size * 0.62, height: size * 0.62, borderRadius: "50%", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 4, height: size * 0.4, background: "linear-gradient(180deg,#ef4444 50%,#fff 50%)", transform: "rotate(42deg)" }} />
          </div>
        )}
        {kind === "files" && <div style={{ width: size * 0.56, height: size * 0.42, borderRadius: 4, background: "#fff" }} />}
        {kind === "photos" && <div style={{ width: size * 0.48, height: size * 0.48, borderRadius: "50%", background: "rgba(255,255,255,0.85)" }} />}
        {kind === "appstore" && <span style={{ color: "#fff", fontWeight: 800, fontSize: size * 0.48 }}>A</span>}
        {kind === "messages" && <div style={{ width: size * 0.52, height: size * 0.4, borderRadius: "50%", background: "#fff" }} />}
      </div>
      {label && <span style={{ fontSize: 11.5, fontWeight: 500, color: "#fff", textShadow: "0 1px 3px rgba(0,0,0,0.7)" }}>{label}</span>}
    </div>
  );
};

export const IOSAlert: React.FC<{
  t: number;
  at: number;
  out?: number;
  title: string;
  body?: React.ReactNode;
  buttons: { label: string; color?: string; bold?: boolean; active?: boolean }[];
  horizontal?: boolean;
}> = ({ t, at, out, title, body, buttons, horizontal = true }) => {
  if (t < at || (out !== undefined && t > out + 0.25)) return null;
  const k = pop(t, at, "firm");
  const o = Math.min(1, k * 2) * (out !== undefined ? 1 - lin(t, out, out + 0.22) : 1);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `rgba(0,0,0,${0.48 * o})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 24px",
        zIndex: 40,
      }}
    >
      <div
        style={{
          width: "100%",
          borderRadius: 16,
          background: "rgba(38,40,48,0.96)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.12)",
          overflow: "hidden",
          opacity: o,
          transform: `scale(${0.92 + 0.08 * k})`,
          boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
        }}
      >
        <div style={{ padding: "18px 16px 14px", textAlign: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: "#fff", lineHeight: 1.25 }}>{title}</div>
          {body && <div style={{ fontSize: 12.5, color: "#d1d1d6", lineHeight: 1.35, marginTop: 6 }}>{body}</div>}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: horizontal ? "row" : "column",
            borderTop: "1px solid rgba(255,255,255,0.13)",
          }}
        >
          {buttons.map((b, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 42,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderLeft: horizontal && i > 0 ? "1px solid rgba(255,255,255,0.13)" : undefined,
                borderTop: !horizontal && i > 0 ? "1px solid rgba(255,255,255,0.13)" : undefined,
                background: b.active ? "rgba(255,255,255,0.14)" : "transparent",
                color: b.color ?? "#0a84ff",
                fontWeight: b.bold ? 700 : 500,
                fontSize: 15.5,
              }}
            >
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SettingsHeader: React.FC<{ back?: string; title: string }> = ({ back = "Settings", title }) => (
  <div style={{ paddingTop: 54, paddingBottom: 10, paddingLeft: 12, paddingRight: 12, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
    <span style={{ color: "#0a84ff", fontSize: 13.5, fontWeight: 500, whiteSpace: "nowrap" }}>‹ {back}</span>
    <span style={{ color: "#fff", fontSize: 14.5, fontWeight: 700, textAlign: "center", whiteSpace: "nowrap" }}>{title}</span>
    <span style={{ minWidth: 42 }} />
  </div>
);

const SettingsGroup: React.FC<{ header?: string; footer?: string; children: React.ReactNode }> = ({ header, footer, children }) => (
  <div style={{ margin: "10px 14px" }}>
    {header && (
      <div style={{ fontSize: 11.5, color: "#8e8e93", textTransform: "uppercase", letterSpacing: 0.5, padding: "0 12px 5px" }}>
        {header}
      </div>
    )}
    <div style={{ borderRadius: 12, background: "#1c1c1e", overflow: "hidden" }}>{children}</div>
    {footer && <div style={{ fontSize: 11.5, color: "#8e8e93", lineHeight: 1.35, padding: "6px 12px 0" }}>{footer}</div>}
  </div>
);

const SettingsRow: React.FC<{
  label: string;
  value?: string;
  chevron?: boolean;
  color?: string;
  toggle?: boolean;
  iconBg?: string;
  icon?: string;
  highlight?: boolean;
  first?: boolean;
}> = ({ label, value, chevron, color = "#fff", toggle, iconBg, icon, highlight, first }) => (
  <div
    style={{
      minHeight: 42,
      padding: "8px 14px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderTop: first ? undefined : "1px solid rgba(255,255,255,0.08)",
      background: highlight ? "rgba(139,92,246,0.25)" : undefined,
      boxShadow: highlight ? "inset 0 0 0 1.5px rgba(196,181,253,0.8)" : undefined,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {iconBg && (
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: 6,
            background: iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon && <Ico n={icon} s={15} c="#fff" w={2.2} />}
        </div>
      )}
      <span style={{ fontSize: 14.5, color, fontWeight: highlight ? 700 : 400 }}>{label}</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {value && <span style={{ fontSize: 14, color: highlight ? "#c4b5fd" : "#8e8e93", fontWeight: highlight ? 700 : 400 }}>{value}</span>}
      {toggle !== undefined && <IOSToggle on={toggle} />}
      {chevron && <span style={{ fontSize: 17, color: "#636366", lineHeight: 1 }}>›</span>}
    </div>
  </div>
);

/* ============================================================================
 * 1. iOS Settings Flows (Backup, Passcode, Erase/Setup, Auto-Updates, About)
 * ========================================================================== */

/** S9: iCloud / Finder Backup visual */
export const IOSBackupScreen: React.FC<{ t: number; at: number; out?: number; x: number; y: number; s?: number }> = ({
  t,
  at,
  out,
  x,
  y,
  s = 0.94,
}) => {
  const tapAt = at + 1.1;
  const doneAt = at + 2.5;
  const p = lin(t, tapAt + 0.1, doneAt);
  return (
    <SimPhone t={t} at={at} out={out} x={x} y={y} s={s} badge="1 · Back up first (iCloud or Finder)">
      <SettingsHeader back="iCloud" title="iCloud Backup" />
      <SettingsGroup footer="Automatically back up apps and data so you can restore after erasing.">
        <SettingsRow first label="Back Up This iPhone" toggle={true} />
        <SettingsRow
          label={t >= doneAt ? "Backup Complete ✓" : t >= tapAt ? "Backing Up..." : "Back Up Now"}
          color={t >= doneAt ? "#30d158" : "#0a84ff"}
          highlight={t >= tapAt && t < doneAt}
        />
      </SettingsGroup>
      {t >= tapAt && t < doneAt && (
        <div style={{ margin: "14px 26px" }}>
          <div style={{ height: 6, borderRadius: 99, background: "#2c2c2e", overflow: "hidden" }}>
            <div style={{ width: `${Math.round(p * 100)}%`, height: "100%", background: "#0a84ff" }} />
          </div>
          <div style={{ fontSize: 11.5, color: "#8e8e93", marginTop: 6 }}>Estimating time remaining...</div>
        </div>
      )}
      {t >= doneAt && (
        <div style={{ margin: "10px 26px", fontSize: 12, color: "#30d158", fontWeight: 600 }}>
          ✓ Last Successful Backup: Just Now
        </div>
      )}
      <Tap t={t} at={tapAt} x={130} y={168} />
    </SimPhone>
  );
};

/** S10–S13: Touch ID / Face ID & Passcode -> Turn Passcode Off */
export const IOSPasscodeScreen: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  s?: number;
  faceIdAt: number;
  turnOffAt: number;
  noLockAt: number;
}> = ({ t, at, out, x, y, s = 0.94, faceIdAt, turnOffAt, noLockAt }) => {
  const isX = t >= faceIdAt && t < turnOffAt + 1.2;
  const offDone = t >= turnOffAt + 1.1;
  const showPin = t >= turnOffAt + 0.15 && t < turnOffAt + 1.1;
  const dots = Math.min(6, Math.floor(lin(t, turnOffAt + 0.2, turnOffAt + 0.95) * 7));

  return (
    <SimPhone
      t={t}
      at={at}
      out={out}
      x={x}
      y={y}
      s={s}
      badge={offDone ? "Passcode: OFF (stays off while jailbroken)" : isX ? "iPhone X: Face ID & Passcode" : "8 / 8 Plus: Touch ID & Passcode"}
      badgeTone={offDone ? "amber" : "violet"}
    >
      <SettingsHeader title={isX ? "Face ID & Passcode" : "Touch ID & Passcode"} />
      <SettingsGroup header="USE PASSCODE FOR">
        <SettingsRow first label="iPhone Unlock" toggle={!offDone} />
        <SettingsRow label={isX ? "Face ID" : "Touch ID"} toggle={!offDone} />
        <SettingsRow label="Wallet & Apple Pay" toggle={!offDone} />
      </SettingsGroup>
      <SettingsGroup>
        <SettingsRow
          first
          label={offDone ? "Turn Passcode On" : "Turn Passcode Off"}
          color={offDone ? "#0a84ff" : "#ff453a"}
          highlight={!offDone && t >= turnOffAt - 0.3}
        />
        <SettingsRow label="Change Passcode" color="#636366" />
      </SettingsGroup>

      {t >= noLockAt && (
        <div
          style={{
            margin: "14px 14px",
            padding: "12px 14px",
            borderRadius: 12,
            background: "rgba(248,113,113,0.16)",
            border: "1px solid rgba(248,113,113,0.45)",
          }}
        >
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#fca5a5", marginBottom: 4 }}>WHILE JAILBROKEN (A11)</div>
          <div style={{ fontSize: 12.5, color: "#fff", lineHeight: 1.4 }}>
            • No Lock Screen
            <br />• No Touch ID / Face ID
            <br />• No Apple Pay
          </div>
        </div>
      )}

      {/* Passcode entry sheet */}
      {showPin && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(18,18,22,0.96)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 140,
            zIndex: 35,
          }}
        >
          <div style={{ fontSize: 17, fontWeight: 700, color: "#fff" }}>Turn Off Passcode</div>
          <div style={{ fontSize: 12.5, color: "#8e8e93", marginTop: 6 }}>Enter your current passcode</div>
          <div style={{ display: "flex", gap: 14, marginTop: 26 }}>
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                style={{
                  width: 13,
                  height: 13,
                  borderRadius: "50%",
                  border: "1.5px solid #fff",
                  background: i < dots ? "#fff" : "transparent",
                }}
              />
            ))}
          </div>
        </div>
      )}

      <Tap t={t} at={turnOffAt} x={150} y={266} />
    </SimPhone>
  );
};

/** S14–S17: Erase All Content and Settings -> Restore -> Don't Use Passcode */
export const IOSEraseAndSetupScreen: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  s?: number;
  eraseTapAt: number;
  setupAt: number;
  dontUseTapAt: number;
}> = ({ t, at, out, x, y, s = 0.94, eraseTapAt, setupAt, dontUseTapAt }) => {
  const inSetup = t >= setupAt;
  return (
    <SimPhone
      t={t}
      at={at}
      out={out}
      x={x}
      y={y}
      s={s}
      bg={inSetup ? "#f2f2f7" : "#000"}
      lightStatus={inSetup}
      badge={inSetup ? "During Setup: Don't Use Passcode" : "iOS 16 + old passcode → Erase iPhone"}
      badgeTone={inSetup ? "green" : "amber"}
    >
      {!inSetup ? (
        <>
          <SettingsHeader back="General" title="Transfer or Reset" />
          <div style={{ padding: "18px 18px 8px", textAlign: "center" }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>Prepare for New iPhone</div>
            <div style={{ fontSize: 12, color: "#8e8e93", marginTop: 4 }}>Make sure your backup is up to date first.</div>
          </div>
          <div style={{ marginTop: 180 }}>
            <SettingsGroup>
              <SettingsRow first label="Reset" color="#0a84ff" />
              <SettingsRow
                label="Erase All Content and Settings"
                color="#ff453a"
                highlight={t >= eraseTapAt - 0.35}
              />
            </SettingsGroup>
          </div>
          <IOSAlert
            t={t}
            at={eraseTapAt + 0.35}
            title="Erase This iPhone?"
            body="All media, data, and passcode history will be erased. Restore from your backup afterwards."
            horizontal={false}
            buttons={[
              { label: "Erase iPhone", color: "#ff453a", bold: true, active: t >= eraseTapAt + 1.2 },
              { label: "Cancel", color: "#0a84ff" },
            ]}
          />
          <Tap t={t} at={eraseTapAt} x={160} y={405} />
          <Tap t={t} at={eraseTapAt + 1.25} x={160} y={362} />
        </>
      ) : (
        /* Authentic iOS Setup Assistant screen */
        <div style={{ position: "absolute", inset: 0, padding: "64px 20px 28px", color: "#111", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: "#007aff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ico n="lock" s={24} c="#fff" w={2.2} />
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111", marginTop: 14 }}>Create a Passcode</div>
          <div style={{ fontSize: 12.5, color: "#636366", textAlign: "center", marginTop: 6 }}>
            After restoring your backup, skip creating a passcode.
          </div>

          {/* Passcode Options Action Sheet */}
          <div
            style={{
              marginTop: 42,
              width: "100%",
              borderRadius: 14,
              background: "#fff",
              boxShadow: "0 14px 36px rgba(0,0,0,0.14)",
              overflow: "hidden",
              border: "1px solid rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ padding: "10px 14px", fontSize: 11.5, fontWeight: 600, color: "#8e8e93", textAlign: "center", borderBottom: "1px solid #e5e5ea" }}>
              Passcode Options
            </div>
            <div style={{ padding: "12px 14px", fontSize: 14, color: "#007aff", textAlign: "center", borderBottom: "1px solid #e5e5ea" }}>
              Custom Alphanumeric Code
            </div>
            <div style={{ padding: "12px 14px", fontSize: 14, color: "#007aff", textAlign: "center", borderBottom: "1px solid #e5e5ea" }}>
              4-Digit Numeric Code
            </div>
            <div
              style={{
                padding: "13px 14px",
                fontSize: 14.5,
                fontWeight: 700,
                color: "#ff3b30",
                textAlign: "center",
                background: t >= dontUseTapAt - 0.15 ? "rgba(255,59,48,0.14)" : "#fff",
              }}
            >
              Don't Use Passcode
            </div>
          </div>
          <Tap t={t} at={dontUseTapAt} x={159} y={358} color="255,59,48" />
        </div>
      )}
    </SimPhone>
  );
};

/** S18–S19: Drawn Cable & Adapter Diagram */
export const CableDiagram: React.FC<{ t: number; at: number; out?: number; x: number; y: number; adapterAt: number }> = ({
  t,
  at,
  out,
  x,
  y,
  adapterAt,
}) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.3) : 0;
  const k2 = pop(t, at + 1.5, "soft");
  const k3 = pop(t, adapterAt, "soft");

  const Row = ({
    top,
    op,
    leftLabel,
    leftW,
    leftRound,
    midAdapter,
    status,
    ok,
  }: {
    top: number;
    op: number;
    leftLabel: string;
    leftW: number;
    leftRound: number;
    midAdapter?: boolean;
    status: string;
    ok: boolean;
  }) => (
    <div
      style={{
        position: "absolute",
        left: 0,
        top,
        width: 900,
        height: 124,
        borderRadius: 22,
        ...GLASS,
        border: `1px solid ${ok ? "rgba(74,222,128,0.45)" : "rgba(248,113,113,0.45)"}`,
        display: "flex",
        alignItems: "center",
        padding: "0 28px",
        justifyContent: "space-between",
        opacity: Math.min(1, op * 2),
        transform: `translateY(${(1 - op) * 18}px)`,
      }}
    >
      {/* Visual cable illustration */}
      <div style={{ display: "flex", alignItems: "center" }}>
        {/* Left USB plug */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 18, height: leftRound > 8 ? 14 : 24, borderRadius: leftRound > 8 ? 6 : 2, background: "#cbd5e1", border: "2px solid #94a3b8" }} />
          <div
            style={{
              width: leftW,
              height: 40,
              borderRadius: 6,
              background: "linear-gradient(180deg,#475569,#1e293b)",
              border: "1px solid rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: MONO,
              fontSize: 15,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            {leftLabel}
          </div>
        </div>

        {midAdapter && (
          <>
            <div style={{ width: 22, height: 6, background: "#94a3b8" }} />
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                background: "linear-gradient(135deg,#8b5cf6,#4f46e5)",
                border: "1px solid rgba(221,214,254,0.7)",
                fontFamily: MONO,
                fontSize: 14,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              USB-C → USB-A Adapter
            </div>
          </>
        )}

        {/* Cord */}
        <div style={{ width: midAdapter ? 70 : 165, height: 6, background: "linear-gradient(90deg,#94a3b8,#e2e8f0)" }} />

        {/* Right Lightning plug */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 96,
              height: 36,
              borderRadius: 6,
              background: "linear-gradient(180deg,#475569,#1e293b)",
              border: "1px solid rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: MONO,
              fontSize: 14,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            Lightning
          </div>
          <div style={{ width: 16, height: 14, borderRadius: 3, background: "#e2e8f0", border: "1.5px solid #94a3b8" }} />
        </div>
      </div>

      {/* Verdict badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 18px",
          borderRadius: 999,
          background: ok ? "rgba(74,222,128,0.16)" : "rgba(248,113,113,0.16)",
          color: ok ? C.green : "#f87171",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 20,
        }}
      >
        <Ico n={ok ? "check" : "x"} s={22} c={ok ? C.green : "#f87171"} w={2.4} />
        {status}
      </div>
    </div>
  );

  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: 1 - ko }}>
      <Row top={0} op={k} leftLabel="USB-A" leftW={78} leftRound={2} status="Works in DFU" ok={true} />
      {k2 > 0 && <Row top={148} op={k2} leftLabel="USB-C" leftW={78} leftRound={12} status="Can fail at DFU" ok={false} />}
      {k3 > 0 && <Row top={296} op={k3} leftLabel="USB-C" leftW={72} leftRound={12} midAdapter status="USB-C Mac fix" ok={true} />}
    </div>
  );
};

/** Automatic Updates OFF simulator (used in both palera1n S20 and Dopamine S9) */
export const IOSAutoUpdateScreen: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  s?: number;
  subPageAt: number;
  off1At: number;
  off2At: number;
}> = ({ t, at, out, x, y, s = 0.94, subPageAt, off1At, off2At }) => {
  const onSub = t >= subPageAt;
  return (
    <SimPhone
      t={t}
      at={at}
      out={out}
      x={x}
      y={y}
      s={s}
      badge={t >= off2At ? "Automatic Updates: OFF ✓" : "Settings › General › Software Update"}
      badgeTone={t >= off2At ? "green" : "violet"}
    >
      {!onSub ? (
        <>
          <SettingsHeader back="Settings" title="General" />
          <SettingsGroup>
            <SettingsRow first label="About" chevron />
            <SettingsRow label="Software Update" value="On" chevron highlight />
          </SettingsGroup>
          <Tap t={t} at={subPageAt - 0.2} x={180} y={168} />
        </>
      ) : (
        <>
          <SettingsHeader back="Software Update" title="Automatic Updates" />
          <SettingsGroup header="AUTOMATICALLY INSTALL">
            <SettingsRow first label="iOS Updates" toggle={t < off1At} />
          </SettingsGroup>
          <SettingsGroup header="AUTOMATICALLY DOWNLOAD" footer="Never update iOS on a jailbroken iPhone.">
            <SettingsRow first label="iOS Updates" toggle={t < off2At} />
          </SettingsGroup>
          <Tap t={t} at={off1At} x={272} y={142} />
          <Tap t={t} at={off2At} x={272} y={232} />
        </>
      )}
    </SimPhone>
  );
};

/** Dopamine Step 1 (S4–S7): Settings › General › About */
export const IOSAboutScreen: React.FC<{ t: number; at: number; out?: number; x: number; y: number; s?: number; aboutAt: number }> = ({
  t,
  at,
  out,
  x,
  y,
  s = 0.88,
  aboutAt,
}) => {
  const inAbout = t >= aboutAt;
  return (
    <SimPhone t={t} at={at} out={out} x={x} y={y} s={s} badge="Settings › General › About">
      {!inAbout ? (
        <>
          <SettingsHeader back="Settings" title="General" />
          <SettingsGroup>
            <SettingsRow first label="About" chevron highlight />
            <SettingsRow label="Software Update" chevron />
            <SettingsRow label="AirDrop" chevron />
            <SettingsRow label="AirPlay & Continuity" chevron />
          </SettingsGroup>
          <Tap t={t} at={aboutAt - 0.18} x={165} y={126} />
        </>
      ) : (
        <>
          <SettingsHeader back="General" title="About" />
          <SettingsGroup>
            <SettingsRow first label="Name" value="iPhone" chevron />
            <SettingsRow label="iOS Version" value="17.2.1" highlight />
            <SettingsRow label="Model Name" value="iPhone 14 Pro" />
            <SettingsRow label="Model Number" value="MQ0E3LL/A" />
            <SettingsRow label="Serial Number" value="F2L•••••Q8" />
          </SettingsGroup>
          <div
            style={{
              margin: "16px 14px",
              padding: "12px 14px",
              borderRadius: 12,
              background: "rgba(139,92,246,0.16)",
              border: "1px solid rgba(196,181,253,0.45)",
              fontSize: 12.5,
              color: "#e9d5ff",
              lineHeight: 1.4,
            }}
          >
            Compare your <b>iOS Version</b> and <b>Model Name</b> with the table on the right →
          </div>
        </>
      )}
    </SimPhone>
  );
};

/* ============================================================================
 * 2. macOS Spotlight + Trust iPhone popup (palera1n Step 3)
 * ========================================================================== */
export const MacSpotlightBar: React.FC<{ t: number; at: number; out: number; typeAt: number }> = ({ t, at, out, typeAt }) => {
  if (t < at || t > out + 0.35) return null;
  const k = pop(t, at, "firm");
  const o = Math.min(1, k * 2) * (1 - lin(t, out, out + 0.3));
  const word = "Terminal";
  const n = Math.min(word.length, Math.max(0, Math.floor((t - typeAt) * 18)));
  return (
    <div
      style={{
        position: "absolute",
        left: 610,
        top: 320,
        width: 700,
        borderRadius: 20,
        background: "rgba(24,28,48,0.96)",
        border: "1px solid rgba(196,181,253,0.45)",
        boxShadow: "0 40px 90px rgba(0,0,0,0.85)",
        overflow: "hidden",
        opacity: o,
        transform: `scale(${0.94 + 0.06 * k})`,
        zIndex: 50,
      }}
    >
      <div style={{ height: 68, padding: "0 24px", display: "flex", alignItems: "center", gap: 16 }}>
        <Ico n="globe" s={26} c={C.violetSoft} w={2} />
        <span style={{ fontFamily: SANS, fontSize: 30, fontWeight: 500, color: "#fff" }}>
          {word.slice(0, n)}
          <span style={{ display: "inline-block", width: 2.5, height: 30, background: C.violetSoft, marginLeft: 2, verticalAlign: "-12%" }} />
        </span>
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 16, color: C.mute }}>⌘ Space</span>
      </div>
      {n >= 3 && (
        <div
          style={{
            padding: "12px 24px",
            background: "rgba(139,92,246,0.28)",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: "#111827", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 15, color: "#fff", fontWeight: 700 }}>
              {">_"}
            </div>
            <div>
              <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 19, color: "#fff" }}>Terminal.app</div>
              <div style={{ fontFamily: SANS, fontSize: 13, color: C.text2 }}>Applications › Utilities</div>
            </div>
          </div>
          <span style={{ fontFamily: MONO, fontSize: 16, color: "#e9d5ff", padding: "4px 10px", borderRadius: 6, background: "rgba(255,255,255,0.12)" }}>
            ⏎ Open
          </span>
        </div>
      )}
    </div>
  );
};

export const IOSTrustComputerPhone: React.FC<{ t: number; at: number; out?: number; x: number; y: number; s?: number; trustTapAt: number }> = ({
  t,
  at,
  out,
  x,
  y,
  s = 0.78,
  trustTapAt,
}) => {
  const trusted = t >= trustTapAt + 0.3;
  return (
    <SimPhone
      t={t}
      at={at}
      out={out}
      x={x}
      y={y}
      s={s}
      bg="linear-gradient(165deg,#1e1b4b 0%,#0f172a 55%,#020617 100%)"
      badge={trusted ? "iPhone Trusted ✓" : "Unlock · Tap Trust"}
      badgeTone={trusted ? "green" : "violet"}
    >
      <div style={{ padding: "68px 20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        <AppIcon kind="settings" label="Settings" size={52} />
        <AppIcon kind="safari" label="Safari" size={52} />
        <AppIcon kind="photos" label="Photos" size={52} />
        <AppIcon kind="files" label="Files" size={52} />
      </div>
      <IOSAlert
        t={t}
        at={at + 0.35}
        out={trustTapAt + 0.35}
        title="Trust This Computer?"
        body="Your settings and data will be accessible from this computer when connected."
        buttons={[
          { label: "Don't Trust", color: "#0a84ff" },
          { label: "Trust", color: "#0a84ff", bold: true, active: t >= trustTapAt - 0.05 },
        ]}
      />
      <Tap t={t} at={trustTapAt} x={215} y={392} />
    </SimPhone>
  );
};

/* ============================================================================
 * 3. Windows Ventoy2Disk + File Explorer Drag & Drop (palera1n Step 4c)
 * ========================================================================== */
export const VentoyDesktopSim: React.FC<{
  t: number;
  at: number;
  out?: number;
  pickAt: number;
  wipeAt: number;
  installAt: number;
  dragAt: number;
}> = ({ t, at, out, pickAt, wipeAt, installAt, dragAt }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.35) : 0;
  const showWarn = t >= wipeAt - 0.15 && t < installAt + 0.25;
  const installing = t >= installAt + 0.25;
  const instProg = lin(t, installAt + 0.25, dragAt - 0.35);
  const instDone = instProg >= 0.99;
  const dragP = eio(t, dragAt, dragAt + 1.35);

  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k * 2) * (1 - ko) }}>
      {/* Left Window: Ventoy2Disk.exe */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 165,
          width: 810,
          height: 550,
          borderRadius: 18,
          overflow: "hidden",
          ...GLASS,
          background: "linear-gradient(180deg,#181c32,#0f1324)",
          border: "1px solid rgba(255,255,255,0.14)",
        }}
      >
        {/* Windows title bar */}
        <div style={{ height: 42, background: "rgba(255,255,255,0.06)", padding: "0 18px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 16, color: C.text }}>Ventoy2Disk 1.1.19</span>
          <div style={{ display: "flex", gap: 14, fontFamily: MONO, fontSize: 15, color: C.mute }}>
            <span>—</span>
            <span>□</span>
            <span>✕</span>
          </div>
        </div>

        <div style={{ padding: 28, fontFamily: SANS }}>
          <div style={{ fontSize: 15, color: C.mute, marginBottom: 8 }}>Device (USB Stick)</div>
          <div
            style={{
              height: 52,
              borderRadius: 10,
              background: "#0a0d1c",
              border: `1.5px solid ${t >= pickAt && t < installAt ? C.violetSoft : "rgba(255,255,255,0.16)"}`,
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 19,
              fontWeight: 600,
              color: "#fff",
            }}
          >
            <span>[E:] 32 GB USB Flash Drive (Kingston)</span>
            <span style={{ color: C.mute }}>▾</span>
          </div>

          {/* Two version panels */}
          <div style={{ display: "flex", gap: 20, marginTop: 24 }}>
            <div style={{ flex: 1, padding: "20px", borderRadius: 14, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", textAlign: "center" }}>
              <div style={{ fontSize: 14, color: C.mute }}>Ventoy In Package</div>
              <div style={{ fontSize: 34, fontWeight: 700, color: C.sky, marginTop: 8 }}>1.1.19</div>
            </div>
            <div style={{ flex: 1, padding: "20px", borderRadius: 14, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", textAlign: "center" }}>
              <div style={{ fontSize: 14, color: C.mute }}>Ventoy In Device</div>
              <div style={{ fontSize: 34, fontWeight: 700, color: instDone ? C.green : C.mute, marginTop: 8 }}>
                {instDone ? "1.1.19 ✓" : "—"}
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ marginTop: 26 }}>
            <div style={{ height: 14, borderRadius: 99, background: "#090c18", border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden" }}>
              <div
                style={{
                  width: `${installing ? Math.round(instProg * 100) : 0}%`,
                  height: "100%",
                  background: instDone ? C.green : "linear-gradient(90deg,#8b5cf6,#3b82f6)",
                }}
              />
            </div>
            <div style={{ fontSize: 14, color: instDone ? C.green : C.text2, marginTop: 8, fontWeight: 600 }}>
              {instDone ? "✓ Ventoy installed to USB stick!" : installing ? `Formatting & installing Ventoy... ${Math.round(instProg * 100)}%` : "Ready — USB stick will be wiped during Install."}
            </div>
          </div>

          {/* Install / Update buttons */}
          <div style={{ display: "flex", gap: 20, marginTop: 28 }}>
            <div
              style={{
                flex: 1,
                height: 54,
                borderRadius: 12,
                background: !instDone ? "linear-gradient(135deg,#8b5cf6,#4f46e5)" : "rgba(255,255,255,0.08)",
                border: "1px solid rgba(196,181,253,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 21,
                color: "#fff",
              }}
            >
              Install
            </div>
            <div
              style={{
                flex: 1,
                height: 54,
                borderRadius: 12,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 600,
                fontSize: 20,
                color: C.mute,
              }}
            >
              Update
            </div>
          </div>
        </div>

        {/* Wipe warning dialog */}
        {showWarn && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 460, borderRadius: 16, background: "#1e2440", border: "1px solid rgba(251,191,36,0.6)", padding: 24, boxShadow: "0 24px 60px rgba(0,0,0,0.8)" }}>
              <div style={{ fontSize: 19, fontWeight: 700, color: "#fbbf24" }}>⚠ Disk Will Be Formatted</div>
              <div style={{ fontSize: 15, color: C.text, marginTop: 8, lineHeight: 1.4 }}>
                All data on <b>[E:] 32 GB USB</b> will be wiped. Continue?
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 20 }}>
                <div style={{ padding: "8px 22px", borderRadius: 8, background: "#8b5cf6", color: "#fff", fontWeight: 700, fontSize: 16 }}>
                  Yes
                </div>
                <div style={{ padding: "8px 18px", borderRadius: 8, background: "rgba(255,255,255,0.1)", color: C.text2, fontSize: 16 }}>
                  No
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Window: File Explorer — Drag ISO onto Ventoy (E:) */}
      <div
        style={{
          position: "absolute",
          left: 945,
          top: 165,
          width: 880,
          height: 550,
          borderRadius: 18,
          overflow: "hidden",
          ...GLASS,
          background: "linear-gradient(180deg,#161a2e,#0d1020)",
          border: "1px solid rgba(255,255,255,0.14)",
        }}
      >
        <div style={{ height: 42, background: "rgba(255,255,255,0.06)", padding: "0 18px", display: "flex", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.08)", fontFamily: SANS, fontWeight: 600, fontSize: 16, color: C.text }}>
          File Explorer — Copy ISO to Ventoy USB
        </div>
        <div style={{ display: "flex", height: 508 }}>
          {/* Downloads pane */}
          <div style={{ flex: 1, padding: 24, borderRight: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontFamily: MONO, fontSize: 14, color: C.mute, textTransform: "uppercase", marginBottom: 16 }}>
              Downloads
            </div>
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 14,
                background: "rgba(139,92,246,0.16)",
                border: "1px solid rgba(196,181,253,0.45)",
                opacity: t >= dragAt ? 0.38 : 1,
              }}
            >
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 17, color: "#fff" }}>palen1x-v2.4-x86_64.iso</div>
              <div style={{ fontFamily: SANS, fontSize: 14, color: C.text2, marginTop: 4 }}>Disk Image File · 31.1 MB</div>
            </div>
          </div>

          {/* Ventoy (E:) pane */}
          <div style={{ flex: 1, padding: 24, background: dragP > 0.2 ? "rgba(74,222,128,0.05)" : undefined }}>
            <div style={{ fontFamily: MONO, fontSize: 14, color: C.violetSoft, textTransform: "uppercase", marginBottom: 16 }}>
              USB Drive — Ventoy (E:)
            </div>
            <div
              style={{
                height: 360,
                borderRadius: 16,
                border: `2px dashed ${dragP >= 0.98 ? "rgba(74,222,128,0.7)" : "rgba(196,181,253,0.35)"}`,
                padding: 18,
                display: "flex",
                flexDirection: "column",
                justifyContent: dragP >= 0.98 ? "flex-start" : "center",
                alignItems: dragP >= 0.98 ? "stretch" : "center",
              }}
            >
              {dragP >= 0.98 ? (
                <div style={{ padding: "16px 18px", borderRadius: 14, background: "rgba(74,222,128,0.16)", border: "1px solid rgba(74,222,128,0.6)" }}>
                  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 17, color: "#fff" }}>✓ palen1x-v2.4-x86_64.iso</div>
                  <div style={{ fontFamily: SANS, fontSize: 14, color: C.green, marginTop: 4 }}>Copied to Ventoy (E:) · Ready to boot</div>
                </div>
              ) : (
                <div style={{ fontFamily: SANS, fontSize: 17, color: C.mute, textAlign: "center" }}>
                  Drag <b>palen1x .iso</b> here
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating dragged ISO card */}
      {t >= dragAt && dragP < 0.98 && (
        <div
          style={{
            position: "absolute",
            left: 980 + 430 * dragP,
            top: 265 + 45 * Math.sin(Math.PI * dragP),
            padding: "14px 20px",
            borderRadius: 14,
            background: "linear-gradient(135deg,rgba(139,92,246,0.92),rgba(59,130,246,0.92))",
            border: "1px solid #fff",
            boxShadow: "0 24px 50px rgba(0,0,0,0.8)",
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 17,
            color: "#fff",
            zIndex: 70,
          }}
        >
          palen1x-v2.4-x86_64.iso
        </div>
      )}

      <Mouse
        t={t}
        at={pickAt - 0.3}
        pts={[
          [pickAt - 0.3, 450, 290],
          [pickAt, 450, 290],
          [wipeAt - 0.2, 300, 625],
          [installAt - 0.05, 535, 488],
          [dragAt - 0.1, 1130, 295],
          [dragAt + 1.35, 1560, 360],
        ]}
        clicks={[pickAt, wipeAt - 0.15, installAt, dragAt]}
      />
    </div>
  );
};

/* ============================================================================
 * 4. UEFI BIOS Secure Boot + Ventoy / palen1x Boot Menu (palera1n Step 4d–4e)
 * ========================================================================== */
export const BiosScreenSim: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  offAt: number;
  backOnAt: number;
}> = ({ t, at, out, x, y, offAt, backOnAt }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.35) : 0;
  const secOff = t >= offAt;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 900,
        height: 575,
        borderRadius: 18,
        overflow: "hidden",
        border: "2px solid rgba(148,163,255,0.28)",
        boxShadow: "0 40px 90px rgba(0,0,0,0.85)",
        background: "#0b1938",
        fontFamily: MONO,
        opacity: Math.min(1, k * 2) * (1 - ko),
      }}
    >
      {/* Classic UEFI BIOS top header */}
      <div style={{ background: "#162d63", padding: "12px 24px", textAlign: "center", color: "#fff", fontWeight: 700, fontSize: 19, borderBottom: "2px solid #60a5fa" }}>
        UEFI BIOS Setup Utility
      </div>
      {/* Tabs */}
      <div style={{ display: "flex", background: "#10234d", padding: "0 18px", gap: 8, borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
        {["Main", "Advanced", "Security", "Boot", "Save & Exit"].map((tab) => {
          const act = tab === "Security";
          return (
            <div
              key={tab}
              style={{
                padding: "10px 20px",
                background: act ? "#e2e8f0" : "transparent",
                color: act ? "#0b1938" : "#93c5fd",
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              {tab}
            </div>
          );
        })}
      </div>

      {/* BIOS Body */}
      <div style={{ display: "flex", height: 425 }}>
        <div style={{ flex: 1.5, padding: 26, borderRight: "1px solid rgba(255,255,255,0.2)", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: 17, padding: "8px 12px" }}>
            <span>Supervisor Password</span>
            <span>[Not Installed]</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: 17, padding: "8px 12px" }}>
            <span>TPM 2.0 Device</span>
            <span>[Enabled]</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#e2e8f0",
              color: "#0b1938",
              fontWeight: 700,
              fontSize: 19,
              padding: "12px 14px",
              borderRadius: 4,
            }}
          >
            <span>► Secure Boot</span>
            <span style={{ color: secOff ? "#b91c1c" : "#1d4ed8" }}>{secOff ? "[Disabled]" : "[Enabled]"}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: 17, padding: "8px 12px" }}>
            <span>Secure Boot Mode</span>
            <span>[Standard]</span>
          </div>

          {t >= backOnAt && (
            <div style={{ marginTop: "auto", padding: "12px 14px", borderRadius: 8, background: "rgba(74,222,128,0.16)", border: "1px solid rgba(74,222,128,0.5)", color: "#86efac", fontSize: 15 }}>
              ✓ Note: Turn Secure Boot back to [Enabled] after jailbreaking.
            </div>
          )}
        </div>

        {/* Help column */}
        <div style={{ flex: 0.9, padding: 24, color: "#cbd5e1", fontSize: 15, lineHeight: 1.55 }}>
          <div style={{ fontWeight: 700, color: "#fff", marginBottom: 10 }}>Item Specific Help</div>
          palen1x USB needs <b>Secure Boot [Disabled]</b> to boot from Ventoy.
          <div style={{ marginTop: 28, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.2)", color: "#93c5fd", fontSize: 14 }}>
            ↑↓ : Select Item
            <br />
            Enter : Change
            <br />
            <b>F10 : Save & Exit</b>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ height: 48, background: "#162d63", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 14, color: "#cbd5e1" }}>
        <span>v2.22 UEFI</span>
        <span style={{ color: "#fde047", fontWeight: 700 }}>F10: Save & Reset</span>
      </div>
    </div>
  );
};

/** 3-stage Boot Monitor: Ventoy Boot Screen -> palen1x blue TUI -> Linux root shell */
export const Palen1xBootSim: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  tuiAt: number;
  shellPickedAt: number;
  typeCmdAt: number;
  enter1At: number;
  enter2At: number;
}> = ({ t, at, out, x, y, tuiAt, shellPickedAt, typeCmdAt, enter1At, enter2At }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.35) : 0;
  const stage = t < tuiAt ? "ventoy" : t < shellPickedAt + 0.35 ? "tui" : "shell";
  const cmd = "palera1n -l";
  const typed = t >= typeCmdAt ? Math.min(cmd.length, Math.floor((t - typeCmdAt) * 9)) : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 1210,
        height: 590,
        borderRadius: 20,
        overflow: "hidden",
        border: "2px solid rgba(196,181,253,0.35)",
        boxShadow: "0 45px 95px rgba(0,0,0,0.9)",
        fontFamily: MONO,
        opacity: Math.min(1, k * 2) * (1 - ko),
      }}
    >
      {stage === "ventoy" && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 25%,#1e293b,#090d16)", padding: "44px 70px", display: "flex", flexDirection: "column" }}>
          <div style={{ textAlign: "center", fontSize: 42, fontWeight: 800, color: "#38bdf8", letterSpacing: 2 }}>
            Ventoy <span style={{ fontSize: 20, color: "#94a3b8" }}>1.1.19 UEFI</span>
          </div>
          <div style={{ marginTop: 36, border: "1px solid rgba(148,163,255,0.3)", borderRadius: 10, height: 340, padding: 14, background: "rgba(0,0,0,0.35)" }}>
            <div
              style={{
                padding: "14px 20px",
                borderRadius: 6,
                background: "linear-gradient(90deg,#2563eb,#4f46e5)",
                color: "#fff",
                fontWeight: 700,
                fontSize: 22,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>► palen1x-v2.4-x86_64.iso</span>
              <span>31.1 MB</span>
            </div>
          </div>
          <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: 16 }}>
            <span>⏎ Enter: Boot Selected ISO</span>
            <span>UEFI x86_64</span>
          </div>
        </div>
      )}

      {stage === "tui" && (
        /* Authentic palen1x blue Linux dialog TUI */
        <div style={{ position: "absolute", inset: 0, background: "#0000a8", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              width: 720,
              background: "#c0c0c0",
              border: "4px solid #ffffff",
              boxShadow: "14px 14px 0 #000000",
              padding: "22px 30px",
              color: "#000",
            }}
          >
            <div style={{ textAlign: "center", fontWeight: 700, fontSize: 22, color: "#0000a8", borderBottom: "2px solid #808080", paddingBottom: 10 }}>
              palen1x v2.4 — Main Menu
            </div>
            <div style={{ marginTop: 18, fontSize: 17, color: "#111" }}>Select an option using arrow keys and Enter:</div>
            <div style={{ marginTop: 16, border: "2px inset #808080", background: "#d4d4d4", padding: 10 }}>
              <div style={{ padding: "8px 14px", fontSize: 19, color: "#222" }}>1   Palera1n (menu)</div>
              <div style={{ padding: "8px 14px", fontSize: 19, background: "#0000a8", color: "#fff", fontWeight: 700 }}>
                2   Shell (drop to root command line)   ◄
              </div>
              <div style={{ padding: "8px 14px", fontSize: 19, color: "#222" }}>3   Reboot</div>
              <div style={{ padding: "8px 14px", fontSize: 19, color: "#222" }}>4   Exit</div>
            </div>
            <div style={{ marginTop: 20, display: "flex", justifyContent: "center", gap: 36 }}>
              <span style={{ padding: "6px 24px", background: "#0000a8", color: "#ffff55", fontWeight: 700, fontSize: 18 }}>
                {"<  OK  >"}
              </span>
              <span style={{ padding: "6px 24px", color: "#333", fontSize: 18 }}>{"<Cancel>"}</span>
            </div>
          </div>
        </div>
      )}

      {stage === "shell" && (
        <div style={{ position: "absolute", inset: 0, background: "#080a12", padding: "32px 36px", color: "#e2e8f0", fontSize: 23, lineHeight: 1.65 }}>
          <div style={{ color: "#64748b" }}>Welcome to palen1x v2.4 (Linux 6.6 x86_64)</div>
          <div style={{ color: "#64748b", marginBottom: 14 }}>Type &apos;palera1n -l&apos; to start rootless jailbreak.</div>
          <div>
            <span style={{ color: "#4ade80", fontWeight: 700 }}>palen1x:~# </span>
            <span style={{ color: "#fff", fontWeight: 700 }}>{cmd.slice(0, typed)}</span>
            {t < enter1At && (
              <span style={{ display: "inline-block", width: 12, height: 24, background: "#a78bfa", marginLeft: 3, verticalAlign: "-15%" }} />
            )}
          </div>
          {t >= enter1At && (
            <>
              <div style={{ color: "#94a3b8" }}> - [palera1n]: Waiting for devices...</div>
              <div style={{ color: "#94a3b8" }}> - [palera1n]: Connected iPhone (normal mode)</div>
              <div style={{ color: "#38bdf8", fontWeight: 700 }}> - [palera1n]: Press Enter when ready for DFU mode</div>
            </>
          )}
          {t >= enter2At && <div style={{ color: "#4ade80", fontWeight: 700, marginTop: 8 }}> → Starting DFU countdown...</div>}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 5. palera1n Loader on iPhone + Sileo Install (palera1n Step 6: S56–S60)
 * ========================================================================== */
export const Palera1nPhoneFlow: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  s?: number;
  openTapAt: number;
  sileoTapAt: number;
  passAt: number;
  homeSileoAt: number;
}> = ({ t, at, out, x, y, s = 0.98, openTapAt, sileoTapAt, passAt, homeSileoAt }) => {
  const inLoader = t >= openTapAt + 0.25 && t < homeSileoAt;
  const downloading = t >= sileoTapAt + 0.15 && t < passAt;
  const dlProg = lin(t, sileoTapAt + 0.2, passAt - 0.25);
  const showPass = t >= passAt && t < homeSileoAt;
  const passDots = Math.min(8, Math.floor(lin(t, passAt + 0.5, homeSileoAt - 0.9) * 9));
  const hasSileo = t >= homeSileoAt;
  const sileoScale = hasSileo ? Math.min(1, pop(t, homeSileoAt + 0.1, "bouncy")) : 0;

  return (
    <SimPhone
      t={t}
      at={at}
      out={out}
      x={x}
      y={y}
      s={s}
      bg={inLoader ? "#0b0c14" : "linear-gradient(165deg,#2e1065 0%,#172554 55%,#090d1c 100%)"}
      badge={hasSileo ? "Sileo installed on Home Screen ✓" : inLoader ? "palera1n Loader · Wi-Fi required" : "New app: palera1n"}
      badgeTone={hasSileo ? "green" : "violet"}
    >
      {!inLoader ? (
        /* iOS Home Screen */
        <div style={{ padding: "70px 20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 22, columnGap: 12 }}>
          <AppIcon kind="settings" label="Settings" size={54} />
          <AppIcon kind="safari" label="Safari" size={54} />
          <AppIcon kind="photos" label="Photos" size={54} />
          <AppIcon kind="files" label="Files" size={54} />
          <AppIcon kind="appstore" label="App Store" size={54} />
          <AppIcon kind="messages" label="Messages" size={54} />
          <AppIcon kind="palera1n" label="palera1n" size={54} glow={!hasSileo} />
          {hasSileo && <AppIcon kind="sileo" label="Sileo" size={54} scale={sileoScale} glow />}
          <Tap t={t} at={openTapAt} x={198} y={190} />
        </div>
      ) : (
        /* Authentic palera1n Loader UI */
        <div style={{ paddingTop: 54 }}>
          <div style={{ padding: "6px 18px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#fff", letterSpacing: -0.6 }}>palera1n</div>
              <div style={{ fontSize: 12, color: "#94a3b8" }}>Rootless · iOS 16.7 · Wi-Fi Connected</div>
            </div>
            <AppIcon kind="palera1n" size={38} />
          </div>

          <SettingsGroup header="PACKAGE MANAGERS">
            <div
              style={{
                padding: "12px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: t >= sileoTapAt - 0.15 ? "rgba(44,177,190,0.2)" : undefined,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <AppIcon kind="sileo" size={34} />
                <div>
                  <div style={{ fontSize: 15.5, fontWeight: 700, color: "#fff" }}>Sileo</div>
                  <div style={{ fontSize: 11.5, color: "#94a3b8" }}>Modern package manager</div>
                </div>
              </div>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: "#2cb1be", padding: "5px 12px", borderRadius: 99, background: "rgba(44,177,190,0.16)" }}>
                Install
              </span>
            </div>
          </SettingsGroup>

          {downloading && (
            <div style={{ margin: "20px 14px", padding: "16px", borderRadius: 14, background: "#1c1c24", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "#fff" }}>
                {dlProg < 0.6 ? "Downloading Base System..." : "Installing Sileo..."}
              </div>
              <div style={{ height: 7, borderRadius: 99, background: "#2c2c38", marginTop: 10, overflow: "hidden" }}>
                <div style={{ width: `${Math.round(dlProg * 100)}%`, height: "100%", background: "#2cb1be" }} />
              </div>
            </div>
          )}

          {/* Set sudo password sheet */}
          {showPass && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 20px", zIndex: 40 }}>
              <div style={{ width: "100%", borderRadius: 16, background: "#252630", border: "1px solid rgba(255,255,255,0.14)", padding: "18px 16px" }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", textAlign: "center" }}>Set Password</div>
                <div style={{ fontSize: 12, color: "#a1a1aa", textAlign: "center", marginTop: 4 }}>
                  Used for terminal / sudo access. Remember it.
                </div>
                <div style={{ marginTop: 12, padding: "9px 12px", borderRadius: 8, background: "#14151c", color: "#fff", fontSize: 15, letterSpacing: 3 }}>
                  {"•".repeat(passDots) || "Password"}
                </div>
                <div style={{ marginTop: 8, padding: "9px 12px", borderRadius: 8, background: "#14151c", color: "#fff", fontSize: 15, letterSpacing: 3 }}>
                  {"•".repeat(passDots) || "Repeat"}
                </div>
                <div
                  style={{
                    marginTop: 14,
                    height: 38,
                    borderRadius: 10,
                    background: "#0a84ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 15,
                    color: "#fff",
                  }}
                >
                  Set
                </div>
              </div>
            </div>
          )}

          <Tap t={t} at={sileoTapAt} x={256} y={162} />
          <Tap t={t} at={homeSileoAt - 0.35} x={159} y={432} />
        </div>
      )}
    </SimPhone>
  );
};

/* ============================================================================
 * 6. Sideloadly Desktop + iPhone 2FA & Home Screen (Dopamine Step 3b: S16–S22)
 * ========================================================================== */
export const SideloadlyDesktopSim: React.FC<{
  t: number;
  at: number;
  out?: number;
  trustAt: number;
  dragIpaAt: number;
  appleIdAt: number;
  startTapAt: number;
  passAt: number;
  codeAt: number;
  doneAt: number;
}> = ({ t, at, out, trustAt, dragIpaAt, appleIdAt, startTapAt, passAt, codeAt, doneAt }) => {
  const k = pop(t, at, "soft");
  if (k <= 0) return null;
  const ko = out !== undefined ? eio(t, out, out + 0.35) : 0;

  const connected = t >= trustAt + 0.3;
  const dragP = eio(t, dragIpaAt, dragIpaAt + 1.1);
  const hasIpa = dragP >= 0.98;
  const email = "alex.second@icloud.com";
  const emailLen = t >= appleIdAt ? Math.min(email.length, Math.floor((t - appleIdAt) * 18)) : 0;
  const showAuth = t >= passAt && t < codeAt + 1.4;
  const show2FA = t >= codeAt - 0.3 && t < codeAt + 1.4;
  const prog = lin(t, codeAt + 1.4, doneAt);
  const isDone = t >= doneAt;

  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, k * 2) * (1 - ko) }}>
      {/* Left: Authentic Sideloadly Window */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 165,
          width: 1120,
          height: 560,
          borderRadius: 20,
          overflow: "hidden",
          ...GLASS,
          background: "linear-gradient(175deg,#181b30,#0e1122)",
          border: "1px solid rgba(255,255,255,0.14)",
        }}
      >
        <div style={{ height: 44, background: "rgba(255,255,255,0.05)", padding: "0 18px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, color: "#052e16" }}>
            S
          </div>
          <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 16, color: C.text }}>Sideloadly! v0.80.0</span>
        </div>

        <div style={{ padding: "32px 36px", display: "flex", gap: 32 }}>
          {/* IPA Drop Slot */}
          <div
            style={{
              width: 220,
              height: 255,
              borderRadius: 18,
              border: `2px dashed ${hasIpa ? "#10b981" : "rgba(196,181,253,0.4)"}`,
              background: hasIpa ? "rgba(16,185,129,0.1)" : "rgba(255,255,255,0.03)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              padding: 16,
              textAlign: "center",
            }}
          >
            {hasIpa ? (
              <>
                <AppIcon kind="dopamine" size={76} glow />
                <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 15, color: "#fff" }}>Dopamine.ipa</div>
                <div style={{ fontFamily: SANS, fontSize: 13, color: "#34d399" }}>v3.0.13 · Ready</div>
              </>
            ) : (
              <>
                <div style={{ width: 72, height: 86, borderRadius: 12, border: "2px solid #94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 20, color: "#fff" }}>
                  IPA
                </div>
                <div style={{ fontFamily: SANS, fontSize: 14, color: C.mute }}>Drag Dopamine.ipa here</div>
              </>
            )}
          </div>

          {/* Fields */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <div style={{ fontFamily: SANS, fontSize: 14, color: C.mute, marginBottom: 6 }}>iDevice:</div>
              <div
                style={{
                  height: 50,
                  borderRadius: 10,
                  background: "#090c18",
                  border: `1.5px solid ${connected ? "rgba(74,222,128,0.5)" : "rgba(255,255,255,0.12)"}`,
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: MONO,
                  fontSize: 17,
                  color: connected ? "#fff" : C.mute,
                }}
              >
                <span>{connected ? "iPhone 14 Pro (iOS 17.2.1) — @USB" : "Waiting for iPhone..."}</span>
                <span>▾</span>
              </div>
            </div>

            <div>
              <div style={{ fontFamily: SANS, fontSize: 14, color: C.mute, marginBottom: 6 }}>Apple account (main or free 2nd Apple ID):</div>
              <div
                style={{
                  height: 50,
                  borderRadius: 10,
                  background: "#090c18",
                  border: `1.5px solid ${emailLen > 0 ? C.violetSoft : "rgba(255,255,255,0.12)"}`,
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  fontFamily: MONO,
                  fontSize: 18,
                  color: "#fff",
                }}
              >
                {email.slice(0, emailLen)}
                {t >= appleIdAt && emailLen < email.length && (
                  <span style={{ display: "inline-block", width: 2, height: 20, background: C.violetSoft, marginLeft: 2 }} />
                )}
              </div>
            </div>

            <div
              style={{
                marginTop: 8,
                height: 58,
                borderRadius: 12,
                background: isDone
                  ? "linear-gradient(135deg,#10b981,#059669)"
                  : hasIpa && emailLen >= email.length
                  ? "linear-gradient(135deg,#8b5cf6,#4f46e5)"
                  : "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: SANS,
                fontWeight: 700,
                fontSize: 22,
                color: "#fff",
              }}
            >
              {isDone ? "✓ Done — Installed!" : t >= startTapAt ? "Installing..." : "Start"}
            </div>
          </div>
        </div>

        {/* Status footer bar */}
        <div style={{ margin: "0 36px", padding: "16px 20px", borderRadius: 12, background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 15, color: isDone ? C.green : C.text2, marginBottom: 8 }}>
            <span>
              {isDone
                ? "Done. Dopamine is now on your iPhone (valid 7 days on free Apple ID)."
                : t >= codeAt + 1.4
                ? prog < 0.45
                  ? "Signing Dopamine.ipa with Apple ID..."
                  : "Uploading & installing to iPhone..."
                : "Idle."}
            </span>
            <span>{t >= codeAt + 1.4 ? `${Math.round(prog * 100)}%` : ""}</span>
          </div>
          <div style={{ height: 8, borderRadius: 99, background: "#090c18", overflow: "hidden" }}>
            <div style={{ width: `${t >= codeAt + 1.4 ? Math.round(prog * 100) : 0}%`, height: "100%", background: isDone ? C.green : "#8b5cf6" }} />
          </div>
        </div>

        {/* Password & 2FA modal inside Sideloadly */}
        {showAuth && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(5,7,18,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 460, borderRadius: 18, background: "#1e223d", border: "1px solid rgba(196,181,253,0.5)", padding: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.85)", textAlign: "center" }}>
              <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 20, color: "#fff" }}>
                {show2FA ? "Two-Factor Authentication" : "Apple ID Password"}
              </div>
              <div style={{ fontFamily: SANS, fontSize: 14, color: C.text2, marginTop: 6 }}>
                {show2FA ? "Enter the 6-digit code shown on your iPhone:" : "Sign in to sign Dopamine.ipa:"}
              </div>
              {show2FA ? (
                <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 18 }}>
                  {["4", "8", "2", "9", "1", "7"].map((d, i) => {
                    const shown = t >= codeAt + 0.15 + i * 0.14;
                    return (
                      <div
                        key={i}
                        style={{
                          width: 46,
                          height: 54,
                          borderRadius: 10,
                          background: "#0d1021",
                          border: `1.5px solid ${shown ? C.violetSoft : "rgba(255,255,255,0.16)"}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: MONO,
                          fontWeight: 700,
                          fontSize: 24,
                          color: "#fff",
                        }}
                      >
                        {shown ? d : ""}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ marginTop: 16, height: 46, borderRadius: 10, background: "#0d1021", border: "1.5px solid rgba(196,181,253,0.5)", display: "flex", alignItems: "center", padding: "0 16px", fontFamily: MONO, fontSize: 20, color: "#fff", letterSpacing: 4 }}>
                  {"•".repeat(Math.min(10, Math.max(1, Math.floor((t - passAt) * 12))))}
                </div>
              )}
              <div style={{ marginTop: 18, height: 42, borderRadius: 10, background: "#8b5cf6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 700, fontSize: 16, color: "#fff" }}>
                OK
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dragging Dopamine.ipa pill */}
      {t >= dragIpaAt && dragP < 0.98 && (
        <div
          style={{
            position: "absolute",
            left: 30 + 175 * dragP,
            top: 520 - 190 * dragP,
            padding: "12px 18px",
            borderRadius: 14,
            background: "linear-gradient(135deg,#10b981,#0f766e)",
            border: "1.5px solid #fff",
            boxShadow: "0 20px 50px rgba(0,0,0,0.8)",
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 17,
            color: "#fff",
            zIndex: 70,
          }}
        >
          Dopamine.ipa
        </div>
      )}

      {/* Right: Connected iPhone showing Trust -> 2FA code -> Dopamine icon */}
      <SimPhone
        t={t}
        at={at + 0.15}
        x={1265}
        y={150}
        s={0.86}
        bg="linear-gradient(165deg,#1e1b4b 0%,#0f172a 55%,#020617 100%)"
        badge={isDone ? "Valid 7 days (free Apple ID)" : "Connected iPhone"}
        badgeTone={isDone ? "amber" : "violet"}
      >
        <div style={{ padding: "70px 20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 22, columnGap: 12 }}>
          <AppIcon kind="settings" label="Settings" size={52} />
          <AppIcon kind="safari" label="Safari" size={52} />
          <AppIcon kind="photos" label="Photos" size={52} />
          <AppIcon kind="files" label="Files" size={52} />
          <AppIcon kind="appstore" label="App Store" size={52} />
          <AppIcon kind="messages" label="Messages" size={52} />
          {isDone && <AppIcon kind="dopamine" label="Dopamine" size={52} scale={Math.min(1, pop(t, doneAt + 0.05, "bouncy"))} glow />}
        </div>

        {/* Trust alert */}
        <IOSAlert
          t={t}
          at={trustAt - 0.6}
          out={trustAt + 0.25}
          title="Trust This Computer?"
          body="Allow this computer to install apps on your iPhone."
          buttons={[
            { label: "Don't Trust" },
            { label: "Trust", bold: true, active: t >= trustAt - 0.05 },
          ]}
        />
        <Tap t={t} at={trustAt} x={215} y={388} />

        {/* 2FA Code alert */}
        <IOSAlert
          t={t}
          at={codeAt - 0.4}
          out={codeAt + 1.35}
          title="Apple ID Verification Code"
          body={
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, color: "#fff", letterSpacing: 4, marginTop: 8 }}>
              482 917
            </div>
          }
          buttons={[{ label: "OK", bold: true }]}
        />
      </SimPhone>

      <Mouse
        t={t}
        at={dragIpaAt - 0.2}
        out={startTapAt + 0.5}
        pts={[
          [dragIpaAt - 0.2, 80, 540],
          [dragIpaAt + 1.1, 240, 350],
          [appleIdAt, 640, 385],
          [startTapAt - 0.1, 690, 485],
        ]}
        clicks={[dragIpaAt, appleIdAt, startTapAt]}
      />
    </div>
  );
};

/* ============================================================================
 * 7. Developer Mode & Trust Apple ID Flow (Dopamine Step 4: S23–S27)
 * ========================================================================== */
export const IOSDevModeAndTrustFlow: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  s?: number;
  tap1At: number;
  devReqAt: number;
  settingsDevAt: number;
  toggleDevAt: number;
  restartAt: number;
  turnOnAt: number;
  tap2At: number;
  vpnSettingsAt: number;
  trustTapAt: number;
}> = ({
  t,
  at,
  out,
  x,
  y,
  s = 1,
  tap1At,
  devReqAt,
  settingsDevAt,
  toggleDevAt,
  restartAt,
  turnOnAt,
  tap2At,
  vpnSettingsAt,
  trustTapAt,
}) => {
  const stage =
    t < settingsDevAt
      ? "home1"
      : t < restartAt
      ? "priv"
      : t < restartAt + 0.9
      ? "reboot"
      : t < tap2At - 0.15
      ? "postboot"
      : t < vpnSettingsAt
      ? "home2"
      : "vpn";

  const scrollY = stage === "priv" ? -85 * eio(t, settingsDevAt + 0.4, toggleDevAt - 0.4) : 0;
  const trusted = t >= trustTapAt + 0.8;

  return (
    <SimPhone
      t={t}
      at={at}
      out={out}
      x={x}
      y={y}
      s={s}
      bg={stage === "home1" || stage === "home2" || stage === "postboot" ? "linear-gradient(165deg,#1e1b4b 0%,#0f172a 55%,#020617 100%)" : "#000"}
    >
      {(stage === "home1" || stage === "home2" || stage === "postboot") && (
        <>
          <div style={{ padding: "70px 20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 22, columnGap: 12 }}>
            <AppIcon kind="settings" label="Settings" size={54} />
            <AppIcon kind="safari" label="Safari" size={54} />
            <AppIcon kind="photos" label="Photos" size={54} />
            <AppIcon kind="files" label="Files" size={54} />
            <AppIcon kind="appstore" label="App Store" size={54} />
            <AppIcon kind="messages" label="Messages" size={54} />
            <AppIcon kind="dopamine" label="Dopamine" size={54} glow />
          </div>

          {stage === "home1" && (
            <>
              <Tap t={t} at={tap1At} x={198} y={190} />
              <IOSAlert
                t={t}
                at={devReqAt}
                title="Developer Mode Required"
                body="“Dopamine” requires Developer Mode to run. Enable it in Settings › Privacy & Security."
                buttons={[{ label: "Cancel", bold: true }]}
              />
            </>
          )}

          {stage === "postboot" && (
            <>
              <IOSAlert
                t={t}
                at={restartAt + 0.95}
                title="Turn On Developer Mode?"
                body="App security will be reduced so sideloaded developer apps can run."
                buttons={[
                  { label: "Not Now" },
                  { label: "Turn On", color: "#ff453a", bold: true, active: t >= turnOnAt - 0.1 },
                ]}
              />
              <Tap t={t} at={turnOnAt} x={216} y={392} />
            </>
          )}

          {stage === "home2" && (
            <>
              <Tap t={t} at={tap2At} x={198} y={190} />
              <IOSAlert
                t={t}
                at={tap2At + 0.55}
                title="Untrusted Developer"
                body="Your device management settings do not allow using apps from “Apple Development: alex.second@icloud.com”."
                buttons={[{ label: "Cancel", bold: true }]}
              />
            </>
          )}
        </>
      )}

      {stage === "priv" && (
        <>
          <SettingsHeader title="Privacy & Security" />
          <div style={{ transform: `translateY(${scrollY}px)` }}>
            <SettingsGroup>
              <SettingsRow first label="Location Services" value="On" chevron iconBg="#0a84ff" icon="pin" />
              <SettingsRow label="Tracking" chevron iconBg="#ff9f0a" />
              <SettingsRow label="Photos" chevron iconBg="#30d158" />
              <SettingsRow label="Camera" chevron iconBg="#636366" icon="camera" />
            </SettingsGroup>
            <SettingsGroup header="SECURITY">
              <SettingsRow first label="Safety Check" chevron />
              <SettingsRow label="Developer Mode" toggle={t >= toggleDevAt} highlight />
              <SettingsRow label="Lockdown Mode" value="Off" chevron />
            </SettingsGroup>
          </div>
          <Tap t={t} at={toggleDevAt} x={272} y={288} />
          <IOSAlert
            t={t}
            at={toggleDevAt + 0.35}
            title="Restart Required"
            body="Restart your iPhone to turn on Developer Mode."
            buttons={[
              { label: "Cancel" },
              { label: "Restart", color: "#ff453a", bold: true, active: t >= restartAt - 0.3 },
            ]}
          />
        </>
      )}

      {stage === "reboot" && (
        <div style={{ position: "absolute", inset: 0, background: "#000", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", border: "3px solid rgba(255,255,255,0.85)", borderTopColor: "transparent", transform: `rotate(${t * 320}deg)` }} />
          <div style={{ fontSize: 13, color: "#8e8e93" }}>Restarting iPhone...</div>
        </div>
      )}

      {stage === "vpn" && (
        <>
          <SettingsHeader back="General" title="Device Management" />
          <SettingsGroup header="DEVELOPER APP">
            <SettingsRow first label="alex.second@icloud.com" value={trusted ? "Verified ✓" : "Not Trusted"} chevron />
          </SettingsGroup>
          <SettingsGroup>
            <SettingsRow
              first
              label={trusted ? "Delete App" : 'Trust "alex.second@icloud.com"'}
              color={trusted ? "#ff453a" : "#0a84ff"}
              highlight={!trusted}
            />
          </SettingsGroup>
          {trusted && (
            <div style={{ margin: "14px 16px", padding: "12px", borderRadius: 12, background: "rgba(48,209,88,0.16)", border: "1px solid rgba(48,209,88,0.5)", color: "#30d158", fontSize: 13.5, fontWeight: 700, textAlign: "center" }}>
              ✓ Dopamine is now Trusted & Verified
            </div>
          )}
          <IOSAlert
            t={t}
            at={trustTapAt + 0.15}
            out={trustTapAt + 0.7}
            title='Trust "Apple Development: alex.second@icloud.com"?'
            body="Trusting will allow any app from this developer to be used on this iPhone."
            buttons={[
              { label: "Cancel" },
              { label: "Trust", color: "#ff453a", bold: true, active: true },
            ]}
          />
          <Tap t={t} at={trustTapAt} x={159} y={208} />
          <Tap t={t} at={trustTapAt + 0.55} x={216} y={392} />
        </>
      )}
    </SimPhone>
  );
};

/* ============================================================================
 * 8. Dopamine 3.0 App Jailbreak Flow (Dopamine Step 5: S28–S32)
 * ========================================================================== */
export const DopamineAppFlow: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  s?: number;
  jbTapAt: number;
  blackAt: number;
  homeAt: number;
}> = ({ t, at, out, x, y, s = 1, jbTapAt, blackAt, homeAt }) => {
  const stage = t < blackAt ? "app" : t < homeAt ? "respring" : "home";
  const running = t >= jbTapAt;
  const sileoScale = stage === "home" ? Math.min(1, pop(t, homeAt + 0.25, "bouncy")) : 0;

  return (
    <SimPhone
      t={t}
      at={at}
      out={out}
      x={x}
      y={y}
      s={s}
      bg={
        stage === "app"
          ? "radial-gradient(circle at 50% 25%,#0d3b33 0%,#051614 60%,#020807 100%)"
          : stage === "respring"
          ? "#000"
          : "linear-gradient(165deg,#1e1b4b 0%,#0f172a 55%,#020617 100%)"
      }
      badge={stage === "home" ? "Sileo on Home Screen ✓" : stage === "respring" ? "Respringing (~30 s) — normal" : "Dopamine 3.0.13"}
      badgeTone={stage === "home" ? "green" : "violet"}
    >
      {stage === "app" && (
        <div style={{ position: "absolute", inset: 0, padding: "76px 22px 34px", display: "flex", flexDirection: "column" }}>
          {/* Dopamine header */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 52, height: 52, borderRadius: 15, background: "linear-gradient(145deg,#10b981,#0f766e)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 28px rgba(16,185,129,0.4)" }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", border: "5px solid #fff" }} />
            </div>
            <div>
              <div style={{ fontSize: 27, fontWeight: 800, color: "#fff", letterSpacing: -0.6 }}>Dopamine</div>
              <div style={{ fontSize: 12, color: "#6ee7b7" }}>iOS 17.2.1 · A16 · v3.0.13</div>
            </div>
          </div>

          {/* Menu tiles */}
          <div style={{ marginTop: 32, borderRadius: 16, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", overflow: "hidden" }}>
            <div style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", color: "#fff", fontSize: 15, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <span>Settings</span>
              <span style={{ color: "#6ee7b7" }}>Sileo ›</span>
            </div>
            <div style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", color: "#fff", fontSize: 15 }}>
              <span>Credits</span>
              <span style={{ color: "#94a3b8" }}>›</span>
            </div>
          </div>

          {/* Live exploit log */}
          {running && (
            <div style={{ marginTop: 22, padding: 14, borderRadius: 14, background: "rgba(0,0,0,0.45)", border: "1px solid rgba(16,185,129,0.3)", fontFamily: MONO, fontSize: 11.5, color: "#a7f3d0", lineHeight: 1.55 }}>
              <div>[*] Exploiting kernel...</div>
              {t >= jbTapAt + 0.3 && <div>[*] Bypassing PAC / PPL...</div>}
              {t >= jbTapAt + 0.6 && <div>[*] Extracting bootstrap & Sileo...</div>}
            </div>
          )}

          {/* Bottom Jailbreak button */}
          <div
            style={{
              marginTop: "auto",
              height: 54,
              borderRadius: 16,
              background: running ? "rgba(16,185,129,0.28)" : "linear-gradient(135deg,#10b981,#059669)",
              boxShadow: "0 12px 30px rgba(16,185,129,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontWeight: 700,
              fontSize: 18,
              color: "#fff",
            }}
          >
            {running ? "Jailbreaking..." : "Jailbreak"}
          </div>
          <Tap t={t} at={jbTapAt} x={159} y={616} />
        </div>
      )}

      {stage === "respring" && (
        <div style={{ position: "absolute", inset: 0, background: "#000", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(255,255,255,0.85)", borderTopColor: "transparent", transform: `rotate(${t * 300}deg)` }} />
        </div>
      )}

      {stage === "home" && (
        <div style={{ padding: "70px 20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 22, columnGap: 12 }}>
          <AppIcon kind="settings" label="Settings" size={54} />
          <AppIcon kind="safari" label="Safari" size={54} />
          <AppIcon kind="photos" label="Photos" size={54} />
          <AppIcon kind="files" label="Files" size={54} />
          <AppIcon kind="appstore" label="App Store" size={54} />
          <AppIcon kind="messages" label="Messages" size={54} />
          <AppIcon kind="dopamine" label="Dopamine" size={54} />
          <AppIcon kind="sileo" label="Sileo" size={54} scale={sileoScale} glow />
        </div>
      )}
    </SimPhone>
  );
};

/* ============================================================================
 * 9. Sileo Package Manager UI (Dopamine Step 6: S33–S38)
 * ========================================================================== */
export const SileoPackagesFlow: React.FC<{
  t: number;
  at: number;
  out?: number;
  x: number;
  y: number;
  s?: number;
  sourcesAt: number;
  elleRepoAt: number;
  allCatAt: number;
  get1At: number;
  searchTabAt: number;
  get2At: number;
  queueTapAt: number;
  confirmTapAt: number;
  rebootTapAt: number;
}> = ({
  t,
  at,
  out,
  x,
  y,
  s = 1,
  sourcesAt,
  elleRepoAt,
  allCatAt,
  get1At,
  searchTabAt,
  get2At,
  queueTapAt,
  confirmTapAt,
  rebootTapAt,
}) => {
  const inSearch = t >= searchTabAt && t < queueTapAt + 0.15;
  const inQueue = t >= queueTapAt + 0.15 && t < confirmTapAt + 0.15;
  const inInstall = t >= confirmTapAt + 0.15 && t < rebootTapAt + 0.4;
  const rebooting = t >= rebootTapAt + 0.4;
  const q1 = t >= get1At;
  const q2 = t >= get2At;
  const qCount = (q1 ? 1 : 0) + (q2 ? 1 : 0);
  const query = "PreferenceLoader";
  const qLen = inSearch ? Math.min(query.length, Math.max(0, Math.floor((t - (searchTabAt + 0.2)) * 20))) : 0;
  const instDone = t >= rebootTapAt - 0.65;

  return (
    <SimPhone
      t={t}
      at={at}
      out={out}
      x={x}
      y={y}
      s={s}
      bg={rebooting ? "#000" : "#0e1015"}
      badge={rebooting ? "Userspace reboot — stays jailbroken ✓" : "Sileo — ElleKit + PreferenceLoader"}
      badgeTone={rebooting ? "green" : "violet"}
    >
      {rebooting ? (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", border: "3px solid #2cb1be", borderTopColor: "transparent", transform: `rotate(${t * 320}deg)` }} />
          <div style={{ fontSize: 13.5, color: "#67e8f9", fontWeight: 600 }}>Userspace Reboot...</div>
        </div>
      ) : (
        <>
          {/* Sileo Screen Content */}
          {!inSearch && !inQueue && !inInstall && (
            <div style={{ paddingTop: 50 }}>
              {t < elleRepoAt ? (
                /* Sources list */
                <>
                  <div style={{ padding: "4px 16px 10px", fontSize: 25, fontWeight: 800, color: "#fff" }}>Sources</div>
                  <SettingsGroup header="REPOSITORIES">
                    <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(44,177,190,0.18)" }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>ElleKit</div>
                        <div style={{ fontSize: 11.5, color: "#94a3b8" }}>https://ellekit.space/</div>
                      </div>
                      <span style={{ color: "#636366", fontSize: 18 }}>›</span>
                    </div>
                    <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>Procursus</div>
                        <div style={{ fontSize: 11.5, color: "#94a3b8" }}>apt.procurs.us</div>
                      </div>
                      <span style={{ color: "#636366", fontSize: 18 }}>›</span>
                    </div>
                  </SettingsGroup>
                  <Tap t={t} at={elleRepoAt - 0.15} x={165} y={134} />
                </>
              ) : t < allCatAt ? (
                /* Categories */
                <>
                  <SettingsHeader back="Sources" title="ElleKit" />
                  <SettingsGroup>
                    <SettingsRow first label="All Categories" value="1" chevron highlight />
                    <SettingsRow label="Tweaks" value="1" chevron />
                  </SettingsGroup>
                  <Tap t={t} at={allCatAt - 0.15} x={165} y={126} />
                </>
              ) : (
                /* ElleKit package row */
                <>
                  <SettingsHeader back="ElleKit" title="All Categories" />
                  <div style={{ margin: "12px 14px", padding: "14px", borderRadius: 14, background: "#1b1e26", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>ElleKit</div>
                      <div style={{ fontSize: 12, color: "#94a3b8" }}>Tweak injection library · 1.1.3</div>
                    </div>
                    <div
                      style={{
                        padding: "6px 16px",
                        borderRadius: 99,
                        background: q1 ? "rgba(44,177,190,0.22)" : "#2cb1be",
                        color: q1 ? "#67e8f9" : "#fff",
                        fontWeight: 800,
                        fontSize: 13,
                      }}
                    >
                      {q1 ? "QUEUED" : "GET"}
                    </div>
                  </div>
                  <Tap t={t} at={get1At} x={265} y={136} />
                </>
              )}
            </div>
          )}

          {inSearch && (
            <div style={{ paddingTop: 52, paddingLeft: 14, paddingRight: 14 }}>
              <div style={{ fontSize: 25, fontWeight: 800, color: "#fff", marginBottom: 10 }}>Search</div>
              <div style={{ height: 36, borderRadius: 10, background: "#1e222b", padding: "0 12px", display: "flex", alignItems: "center", fontSize: 14, color: "#fff" }}>
                🔍 <span style={{ marginLeft: 8 }}>{query.slice(0, qLen)}</span>
              </div>
              {qLen >= 4 && (
                <div style={{ marginTop: 14, padding: "14px", borderRadius: 14, background: "#1b1e26", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: 15.5, fontWeight: 700, color: "#fff" }}>PreferenceLoader</div>
                    <div style={{ fontSize: 11.5, color: "#94a3b8" }}>Settings pane loader · Dustin Howett</div>
                  </div>
                  <div
                    style={{
                      padding: "6px 16px",
                      borderRadius: 99,
                      background: q2 ? "rgba(44,177,190,0.22)" : "#2cb1be",
                      color: q2 ? "#67e8f9" : "#fff",
                      fontWeight: 800,
                      fontSize: 13,
                    }}
                  >
                    {q2 ? "QUEUED" : "GET"}
                  </div>
                </div>
              )}
              <Tap t={t} at={searchTabAt} x={278} y={635} />
              <Tap t={t} at={get2At} x={265} y={175} />
            </div>
          )}

          {/* Queue confirmation sheet */}
          {inQueue && (
            <div style={{ position: "absolute", inset: 0, paddingTop: 54, background: "#14171f", zIndex: 32 }}>
              <div style={{ padding: "8px 16px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>Queue</span>
                <span style={{ padding: "6px 16px", borderRadius: 99, background: "#2cb1be", color: "#fff", fontWeight: 700, fontSize: 14 }}>
                  Confirm
                </span>
              </div>
              <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ padding: 12, borderRadius: 12, background: "#1e222d", color: "#fff", fontWeight: 600, fontSize: 14.5 }}>
                  ✓ ElleKit <span style={{ color: "#94a3b8", fontWeight: 400 }}>· Install</span>
                </div>
                <div style={{ padding: 12, borderRadius: 12, background: "#1e222d", color: "#fff", fontWeight: 600, fontSize: 14.5 }}>
                  ✓ PreferenceLoader <span style={{ color: "#94a3b8", fontWeight: 400 }}>· Install</span>
                </div>
              </div>
              <Tap t={t} at={confirmTapAt} x={266} y={76} />
            </div>
          )}

          {/* Installation log & Reboot Device button */}
          {inInstall && (
            <div style={{ position: "absolute", inset: 0, padding: "58px 16px 32px", background: "#0b0d12", display: "flex", flexDirection: "column", zIndex: 35 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", marginBottom: 12 }}>
                {instDone ? "Installation Complete" : "Installing Packages..."}
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: "#141821", fontFamily: MONO, fontSize: 11.5, color: "#cbd5e1", lineHeight: 1.6 }}>
                <div>Downloading ElleKit...</div>
                <div>Downloading PreferenceLoader...</div>
                <div>Unpacking & configuring...</div>
                {instDone && <div style={{ color: "#4ade80", fontWeight: 700 }}>Done!</div>}
              </div>
              {instDone && (
                <div
                  style={{
                    marginTop: "auto",
                    height: 50,
                    borderRadius: 14,
                    background: "#2cb1be",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 16.5,
                    color: "#fff",
                    boxShadow: "0 10px 28px rgba(44,177,190,0.4)",
                  }}
                >
                  Reboot Device
                </div>
              )}
              <Tap t={t} at={rebootTapAt} x={159} y={616} />
            </div>
          )}

          {/* Floating Queued bar above Sileo tab bar */}
          {qCount > 0 && !inQueue && !inInstall && (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  right: 12,
                  bottom: 66,
                  height: 44,
                  borderRadius: 12,
                  background: "linear-gradient(90deg,#2cb1be,#1b8a99)",
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#fff",
                  boxShadow: "0 10px 24px rgba(0,0,0,0.5)",
                  zIndex: 28,
                }}
              >
                <span>{qCount} {qCount === 1 ? "Package" : "Packages"} Queued</span>
                <span>Open ›</span>
              </div>
              <Tap t={t} at={queueTapAt} x={165} y={590} />
            </>
          )}

          {/* Sileo Bottom Tab Bar */}
          {!inInstall && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 58,
                paddingBottom: 12,
                background: "rgba(22,25,34,0.96)",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
                fontSize: 10.5,
                zIndex: 25,
              }}
            >
              {["Featured", "News", "Sources", "New", "Search"].map((tab) => {
                const act = (inSearch && tab === "Search") || (!inSearch && tab === "Sources");
                return (
                  <div key={tab} style={{ color: act ? "#2cb1be" : "#8e8e93", fontWeight: act ? 700 : 500, textAlign: "center" }}>
                    <div style={{ fontSize: 15, marginBottom: 1 }}>•</div>
                    {tab}
                  </div>
                );
              })}
            </div>
          )}
          <Tap t={t} at={sourcesAt} x={159} y={635} />
        </>
      )}
    </SimPhone>
  );
};

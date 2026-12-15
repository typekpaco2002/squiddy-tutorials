import React from "react";
import { Audio, staticFile, useCurrentFrame } from "remotion";
import tlPalera1nJson from "../../public/tut/palera1n/timeline.json";
import tlDopamineJson from "../../public/tut/dopamine/timeline.json";
import { Bloom } from "../kit";
import {
  Grad,
  Timeline,
  Step,
  wordAt,
  Shell,
  Scene,
  Head,
  Pill,
  Key,
  Keys,
  Term,
  PhoneButtons,
  Timer,
  Crumb,
  Card,
  Table,
  Shot,
  EndCard,
} from "./TutKit";
import {
  SimPhone,
  AppIcon,
  Mouse,
  IOSBackupScreen,
  IOSPasscodeScreen,
  IOSEraseAndSetupScreen,
  CableDiagram,
  IOSAutoUpdateScreen,
  IOSAboutScreen,
  MacSpotlightBar,
  IOSTrustComputerPhone,
  VentoyDesktopSim,
  BiosScreenSim,
  Palen1xBootSim,
  Palera1nPhoneFlow,
  SideloadlyDesktopSim,
  IOSDevModeAndTrustFlow,
  DopamineAppFlow,
  SileoPackagesFlow,
} from "./TutSim";

export const TFPS = 30;
const tlP = tlPalera1nJson as Timeline;
const tlD = tlDopamineJson as Timeline;
export const DUR_P = tlP.duration;
export const DUR_D = tlD.duration;

const makeMusicVol = (tl: Timeline) => (f: number) => {
  const t = f / TFPS;
  let speaking = false;
  for (const s of tl.sentences) {
    for (const w of s.words) {
      if (t >= w.s - 0.1 && t <= w.e + 0.1) {
        speaking = true;
        break;
      }
    }
    if (speaking) break;
  }
  const base = t < 0.8 || t > tl.duration - 3 ? 0.22 : 0.2;
  const fade = Math.min(1, t / 0.3, Math.max(0, (tl.duration - t) / 2.5));
  return (speaking ? 0.09 : base) * fade;
};

const musicVolP = makeMusicVol(tlP);
const musicVolD = makeMusicVol(tlD);

const INSTALL_CMD = 'sudo /bin/sh -c "$(curl -fsSL https://static.palera.in/scripts/install.sh)"';

/* ============================================================================
 * Composition A: TutPalera1n (iPhone 8 / 8 Plus / X — Mac + Windows)
 * ========================================================================== */
const SP = (i: number) => tlP.sentences[i];
const STEPS_P: Step[] = [
  { n: 1, name: "Which iPhone", at: SP(5).at - 0.3 },
  { n: 2, name: "Before you start", at: SP(8).at - 0.3 },
  { n: 3, name: "Mac: install palera1n", at: SP(22).at - 0.3 },
  { n: 4, name: "Windows: palen1x", at: SP(31).at - 0.3 },
  { n: 5, name: "DFU mode", at: SP(43).at - 0.3 },
  { n: 6, name: "On the iPhone", at: SP(56).at - 0.3 },
  { n: 7, name: "Good to know", at: SP(61).at - 0.3 },
];

export const TutPalera1n: React.FC = () => {
  const t = useCurrentFrame() / TFPS;

  // Dynamic highlight for palen1x v2.4 screenshot (S34)
  const isoWordT = wordAt(SP(34), "x86") - 0.3;
  const showIsoHl = t >= isoWordT;
  const palen1xHl = showIsoHl
    ? { x: 0.095, y: 0.765, w: 0.15, h: 0.04 }
    : { x: 0.085, y: 0.295, w: 0.1, h: 0.05 };
  const palen1xHlAt = showIsoHl ? isoWordT : wordAt(SP(34), "latest") - 0.35;

  // DFU schematic state (S43–S50)
  const holdBothStart = wordAt(SP(45), "hold") - 0.1;
  const releaseSideAt = wordAt(SP(46), "let") + 0.05;
  const releaseAllAt = wordAt(SP(47), "let");
  const bootShowAt = wordAt(SP(50), "shows") - 0.2;

  const dfuLit =
    t >= holdBothStart && t < releaseSideAt
      ? { side: 1, vol: 1 }
      : t >= releaseSideAt && t < releaseAllAt
      ? { side: 0, vol: 1 }
      : {};

  const dfuLabel =
    t < SP(44).at - 0.15
      ? undefined
      : t < holdBothStart
      ? "Get ready"
      : t < releaseSideAt
      ? "Hold Side + Volume Down · 4 s"
      : t < releaseAllAt
      ? "Release Side · Keep Volume Down · 10 s"
      : t < SP(49).at - 0.1
      ? "Black screen = DFU ✓"
      : t < bootShowAt
      ? "Checkmate — device is in"
      : "Booting palera1n · ~1 min";

  const dfuTone: "violet" | "amber" | "green" =
    t >= releaseSideAt && t < releaseAllAt
      ? "amber"
      : t >= releaseAllAt && t < bootShowAt
      ? "green"
      : "violet";

  return (
    <Shell t={t} tl={tlP} steps={STEPS_P} total={7}>
      {/* S0–S4: Hook & visual hero iPhone */}
      <Scene t={t} a={0} b={SP(4).end + 0.18} inDur={0.35}>
        <Bloom t={t} at={0.08} o={0.35} />
        <Head
          t={t}
          at={0.05}
          top={225}
          left={120}
          align="left"
          size={80}
          tag="palera1n · Mac + Windows"
          text={
            <>
              Jailbreak iPhone 8,
              <br />8 Plus & <Grad>iPhone X</Grad>
            </>
          }
        />
        <Pill t={t} at={wordAt(SP(1), "jailbreak") - 0.2} x={120} y={485} tone="violet" icon="phone" size={25} text="palera1n · rootless" />
        <Pill t={t} at={wordAt(SP(2), "mac") - 0.2} x={435} y={485} tone="violet" icon="laptop" size={25} text="Mac" />
        <Pill t={t} at={wordAt(SP(2), "windows") - 0.2} x={590} y={485} tone="violet" icon="laptop" size={25} text="Windows PC" />
        <Pill
          t={t}
          at={SP(3).at - 0.15}
          x={120}
          y={585}
          tone="plain"
          icon="check"
          size={24}
          text="Every command: on screen + in the description"
        />

        <SimPhone
          t={t}
          at={0.25}
          x={1360}
          y={155}
          s={0.88}
          bg="linear-gradient(165deg,#2e1065 0%,#172554 55%,#090d1c 100%)"
          badge="iPhone 8 · 8 Plus · X"
        >
          <div style={{ padding: "70px 20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 22, columnGap: 12 }}>
            <AppIcon kind="settings" label="Settings" size={52} />
            <AppIcon kind="safari" label="Safari" size={52} />
            <AppIcon kind="photos" label="Photos" size={52} />
            <AppIcon kind="files" label="Files" size={52} />
            <AppIcon kind="appstore" label="App Store" size={52} />
            <AppIcon kind="messages" label="Messages" size={52} />
            <AppIcon kind="palera1n" label="palera1n" size={52} glow />
            <AppIcon kind="sileo" label="Sileo" size={52} glow />
          </div>
        </SimPhone>
      </Scene>

      {/* S5–S7: Step 1 — Which iPhone */}
      <Scene t={t} a={SP(5).at - 0.18} b={SP(7).end + 0.2}>
        <Table
          t={t}
          at={SP(5).at - 0.1}
          x={410}
          y={195}
          w={1100}
          size={29}
          split={0.48}
          head={["iPhone", "palera1n"]}
          rows={[
            { at: wordAt(SP(5), "iphone") - 0.2, a: "iPhone 8 · 8 Plus", b: "✓  Works · Squiddy", tone: "ok" },
            { at: wordAt(SP(5), "x") - 0.15, a: "iPhone X", b: "✓  Works · Squiddy", tone: "ok" },
            { at: SP(6).at - 0.15, a: "iPhone 6s · SE · 7 · 7 Plus", b: "✓  Works (same steps)", tone: "ok" },
            { at: SP(7).at - 0.15, a: "iPhone XS and newer", b: "✕   → Dopamine video", tone: "no" },
          ]}
        />
        <Pill t={t} at={wordAt(SP(5), "ios") - 0.2} x={410} y={560} tone="violet" icon="check" size={25} text="iOS 15 or newer" />
        <Pill
          t={t}
          at={wordAt(SP(7), "watch") - 0.2}
          x={740}
          y={560}
          tone="amber"
          icon="phone"
          size={25}
          text="XS – 15 Pro Max → Dopamine video (linked below)"
        />
      </Scene>

      {/* S8–S21: Step 2 — Before you start (Checklist left + LIVE iOS screens & Cable diagram right) */}
      <Scene t={t} a={SP(8).at - 0.18} b={SP(21).end - 0.12}>
        <Card
          t={t}
          at={SP(8).at - 0.1}
          x={96}
          y={180}
          w={710}
          size={27}
          title="Before you start"
          rows={[
            { at: SP(9).at - 0.1, text: "1. Back up (iCloud or Finder)", tone: "ok", icon: "db" },
            { at: SP(10).at - 0.1, text: "2. Turn Passcode Off (stays off)", tone: "warn", icon: "lock" },
            { at: SP(14).at - 0.1, text: "3. iOS 16 + old passcode → Erase", tone: "warn", icon: "shield" },
            { at: SP(18).at - 0.1, text: "4. USB-A to Lightning cable", tone: "ok", icon: "chip" },
            { at: SP(20).at - 0.1, text: "5. Automatic Updates Off", tone: "no", icon: "x" },
          ]}
        />

        {/* Item 1: Real iOS iCloud Backup screen (S9) */}
        <IOSBackupScreen t={t} at={SP(9).at - 0.1} out={SP(10).at - 0.2} x={1150} y={145} s={0.9} />

        {/* Item 2: Real iOS Touch ID / Face ID & Passcode screen (S10–S13) */}
        <IOSPasscodeScreen
          t={t}
          at={SP(10).at - 0.05}
          out={SP(14).at - 0.2}
          x={1150}
          y={145}
          s={0.9}
          faceIdAt={wordAt(SP(11), "face") - 0.2}
          turnOffAt={wordAt(SP(11), "turn") - 0.05}
          noLockAt={wordAt(SP(12), "lock") - 0.3}
        />

        {/* Item 3: Real iOS Erase All Content -> Setup Assistant "Don't Use Passcode" (S14–S17) */}
        <IOSEraseAndSetupScreen
          t={t}
          at={SP(14).at - 0.05}
          out={SP(18).at - 0.2}
          x={1150}
          y={145}
          s={0.9}
          eraseTapAt={wordAt(SP(15), "erase") - 0.1}
          setupAt={SP(17).at - 0.15}
          dontUseTapAt={wordAt(SP(17), "pick") + 0.1}
        />

        {/* Item 4: Drawn USB-A vs USB-C + Adapter cable diagram (S18–S19) */}
        <CableDiagram
          t={t}
          at={SP(18).at - 0.05}
          out={SP(20).at - 0.2}
          x={865}
          y={205}
          adapterAt={wordAt(SP(19), "put") - 0.2}
        />

        {/* Item 5: Real iOS Automatic Updates toggles flipping OFF (S20–S21) */}
        <IOSAutoUpdateScreen
          t={t}
          at={SP(20).at - 0.05}
          x={1150}
          y={145}
          s={0.9}
          subPageAt={wordAt(SP(20), "automatic", 1) - 0.25}
          off1At={wordAt(SP(20), "both") - 0.3}
          off2At={wordAt(SP(20), "off", 1) - 0.1}
        />
      </Scene>

      {/* S22–S30: Step 3 — Mac: Spotlight Search -> Terminal -> iPhone Trust popup */}
      <Scene t={t} a={SP(22).at - 0.08} b={SP(30).end + 0.25}>
        <MacSpotlightBar
          t={t}
          at={SP(23).at - 0.1}
          out={SP(24).at - 0.15}
          typeAt={SP(23).at + 0.35}
        />

        <Term
          t={t}
          at={SP(24).at - 0.1}
          x={90}
          y={155}
          w={1275}
          h={575}
          size={22}
          os="mac"
          title="Terminal — zsh"
          lines={[
            { at: wordAt(SP(24), "paste") - 0.1, text: INSTALL_CMD, kind: "cmd", paste: true },
            { at: SP(25).at + 0.2, text: "Password:", kind: "dim" },
            { at: SP(26).at + 0.1, text: "[?] Which version of palera1n? [latest]:", kind: "info" },
            { at: wordAt(SP(26), "path") - 0.15, text: "[?] Add palera1n to PATH? [y/N]: y", kind: "info" },
            { at: SP(27).at - 0.1, text: "✓ palera1n v2.4 installed", kind: "ok" },
            { at: wordAt(SP(28), "type") - 0.05, text: "palera1n -l", kind: "cmd", cps: 9 },
            { at: SP(29).at + 0.1, text: " - <Info>: Waiting for devices...", kind: "dim" },
            { at: SP(30).at + 0.1, text: " - <Info>: Press Enter when ready for DFU mode", kind: "info" },
          ]}
        />

        {/* S24–S26 keycaps & password note */}
        <Pill
          t={t}
          at={SP(24).at - 0.1}
          out={SP(25).at - 0.15}
          x={90}
          y={765}
          tone="violet"
          icon="check"
          size={24}
          text="Copy install command from description → Paste"
        />
        <Key
          t={t}
          at={wordAt(SP(24), "paste") - 0.1}
          out={SP(25).at - 0.15}
          x={1420}
          y={230}
          label="⏎ Enter"
          press={wordAt(SP(24), "enter") - 0.05}
          size={30}
        />

        <Pill
          t={t}
          at={wordAt(SP(25), "nothing") - 0.3}
          out={SP(26).at - 0.15}
          x={90}
          y={765}
          tone="amber"
          icon="lock"
          size={24}
          text="Mac password: nothing shows while you type"
        />
        <Key
          t={t}
          at={wordAt(SP(25), "type") - 0.1}
          out={SP(26).at - 0.15}
          x={1420}
          y={230}
          label="⏎ Enter"
          press={SP(25).end - 0.35}
          size={30}
        />

        <Key
          t={t}
          at={wordAt(SP(26), "press") - 0.15}
          out={SP(27).at - 0.1}
          x={1420}
          y={230}
          label="⏎ Enter (latest)"
          press={wordAt(SP(26), "enter", 0)}
          size={27}
        />
        <Keys
          t={t}
          at={wordAt(SP(26), "path") - 0.15}
          out={SP(27).at - 0.1}
          x={1420}
          y={345}
          keys={["Y", "⏎"]}
          join="then"
          press={wordAt(SP(26), "y")}
          size={28}
        />

        {/* S28–S30: Real iPhone "Trust This Computer?" screen next to Terminal! */}
        <IOSTrustComputerPhone
          t={t}
          at={SP(28).at - 0.1}
          x={1425}
          y={155}
          s={0.78}
          trustTapAt={wordAt(SP(28), "trust") + 0.05}
        />
        <Pill
          t={t}
          at={wordAt(SP(28), "dash") - 0.3}
          x={90}
          y={765}
          tone="violet"
          icon="key"
          size={24}
          text="palera1n -l  (lowercase L)"
        />
        <Key
          t={t}
          at={SP(29).at - 0.25}
          x={520}
          y={765}
          label="⏎ Enter"
          press={SP(29).at}
          size={26}
        />
        <Key
          t={t}
          at={wordAt(SP(30), "so") - 0.1}
          x={725}
          y={765}
          label="⏎ Enter (ready)"
          press={wordAt(SP(30), "enter", 1)}
          size={26}
        />
        <Pill
          t={t}
          at={wordAt(SP(30), "jump") - 0.2}
          x={1020}
          y={765}
          tone="green"
          icon="clock"
          size={24}
          text="→ Jump to Step 5 (DFU)"
        />
      </Scene>

      {/* S31–S33: Step 4a — Windows overview */}
      <Scene t={t} a={SP(31).at - 0.2} b={SP(33).end + 0.18}>
        <Head
          t={t}
          at={SP(31).at - 0.1}
          top={200}
          size={68}
          tag="Windows · USB boot"
          text={
            <>
              No Windows app — boot <Grad>palen1x</Grad> from a USB stick
            </>
          }
        />
        <Card
          t={t}
          at={SP(32).at - 0.2}
          x={520}
          y={395}
          w={880}
          size={28}
          title="Important"
          rows={[
            { at: SP(32).at - 0.1, text: "Real PC only — boots directly from USB stick", tone: "ok", icon: "laptop" },
            { at: wordAt(SP(32), "virtual") - 0.25, text: "No Virtual Machine · No WSL", tone: "no", icon: "x" },
          ]}
        />
        <Pill t={t} at={SP(33).at - 0.15} x={865} y={670} tone="violet" size={26} text="4 Steps" />
      </Scene>

      {/* S34: Step 4b — 1. Download palen1x ISO (with animated cursor click) */}
      <Scene t={t} a={SP(34).at - 0.18} b={SP(34).end + 0.15}>
        <Shot
          t={t}
          at={SP(34).at - 0.1}
          img="palen1x_v24"
          url="github.com/palera1n/palen1x/releases"
          x={100}
          y={145}
          w={1220}
          h={720}
          scroll={0.05}
          hl={palen1xHl}
          hlAt={palen1xHlAt}
        />
        <Mouse
          t={t}
          at={wordAt(SP(34), "latest") - 0.3}
          pts={[
            [wordAt(SP(34), "latest") - 0.3, 420, 380],
            [wordAt(SP(34), "latest") + 0.2, 260, 395],
            [wordAt(SP(34), "x86") + 0.1, 290, 742],
          ]}
          clicks={[wordAt(SP(34), "x86") + 0.2]}
        />
        <Pill t={t} at={SP(34).at - 0.05} x={1365} y={205} tone="violet" size={25} text="1 · Download palen1x ISO" />
        <Pill t={t} at={wordAt(SP(34), "latest") - 0.25} x={1365} y={295} tone="green" icon="check" size={24} text="Latest release (v2.4)" />
        <Pill t={t} at={wordAt(SP(34), "not") - 0.15} x={1365} y={380} tone="red" icon="x" size={24} text="Not Pre-release" />
        <Pill t={t} at={wordAt(SP(34), "x86") - 0.25} x={1365} y={465} tone="violet" icon="chip" size={24} text="palen1x-v2.4-x86_64.iso" />
      </Scene>

      {/* S35: Step 4c — 2. Ventoy GitHub -> LIVE Ventoy2Disk GUI + File Explorer ISO Drag */}
      <Scene t={t} a={SP(35).at - 0.18} b={SP(35).end + 0.2}>
        <Shot
          t={t}
          at={SP(35).at - 0.1}
          out={wordAt(SP(35), "open") - 0.3}
          img="ventoy_releases"
          url="github.com/ventoy/Ventoy/releases"
          x={310}
          y={145}
          w={1300}
          h={720}
          scroll={0.1}
          hl={{ x: 0.58, y: 0.808, w: 0.155, h: 0.022 }}
          hlAt={wordAt(SP(35), "download") - 0.2}
        />
        <VentoyDesktopSim
          t={t}
          at={wordAt(SP(35), "open") - 0.15}
          pickAt={wordAt(SP(35), "pick")}
          wipeAt={wordAt(SP(35), "wiped") - 0.15}
          installAt={wordAt(SP(35), "install")}
          dragAt={wordAt(SP(35), "drag") - 0.05}
        />
      </Scene>

      {/* S36–S39: Step 4d — 3. LIVE UEFI BIOS Screen (Secure Boot OFF) + BIOS Keys & BitLocker */}
      <Scene t={t} a={SP(36).at - 0.18} b={SP(39).end + 0.3}>
        <BiosScreenSim
          t={t}
          at={SP(36).at - 0.1}
          x={96}
          y={160}
          offAt={wordAt(SP(36), "off") - 0.15}
          backOnAt={SP(39).at + 0.2}
        />
        <Pill t={t} at={SP(37).at - 0.1} x={1045} y={195} tone="plain" size={23} text="Common BIOS / Boot keys" />
        <Key t={t} at={wordAt(SP(37), "common") - 0.3} x={1045} y={270} label="Del" size={28} />
        <Key t={t} at={wordAt(SP(37), "common") - 0.22} x={1160} y={270} label="F2" size={28} />
        <Key t={t} at={wordAt(SP(37), "common") - 0.14} x={1260} y={270} label="F10" size={28} />
        <Key t={t} at={wordAt(SP(37), "common") - 0.06} x={1375} y={270} label="F12" size={28} />
        <Key t={t} at={wordAt(SP(37), "common") + 0.02} x={1490} y={270} label="Esc" size={28} />
        <Pill
          t={t}
          at={wordAt(SP(38), "aka") - 0.3}
          x={1045}
          y={405}
          tone="amber"
          icon="key"
          size={25}
          text="BitLocker key: aka.ms/myrecoverykey"
        />
        <Pill
          t={t}
          at={SP(39).at - 0.1}
          x={1045}
          y={505}
          tone="green"
          icon="shield"
          size={25}
          text="Done with jailbreak → Secure Boot ON"
        />
      </Scene>

      {/* S40–S42: Step 4e — 4. LIVE Ventoy Boot Menu -> palen1x blue TUI -> Root Shell */}
      <Scene t={t} a={SP(40).at - 0.2} b={SP(42).end + 0.3}>
        <Palen1xBootSim
          t={t}
          at={SP(40).at - 0.1}
          x={110}
          y={155}
          tuiAt={wordAt(SP(40), "loads") - 0.4}
          shellPickedAt={wordAt(SP(40), "shell") + 0.15}
          typeCmdAt={wordAt(SP(41), "type") - 0.05}
          enter1At={wordAt(SP(41), "enter", 0)}
          enter2At={wordAt(SP(41), "enter", 1)}
        />
        <Key
          t={t}
          at={wordAt(SP(40), "enter") - 0.25}
          out={wordAt(SP(40), "loads") - 0.35}
          x={1380}
          y={220}
          label="⏎ Enter (Ventoy)"
          press={wordAt(SP(40), "enter")}
          size={27}
        />
        <Pill
          t={t}
          at={wordAt(SP(40), "loads") - 0.15}
          out={SP(41).at - 0.1}
          x={1380}
          y={220}
          tone="violet"
          size={25}
          text="Select 2 · Shell"
        />
        <Keys
          t={t}
          at={wordAt(SP(40), "pick") - 0.25}
          out={SP(41).at - 0.1}
          x={1380}
          y={315}
          keys={["↓", "⏎"]}
          join="then"
          press={wordAt(SP(40), "pick")}
          size={27}
        />
        <Pill t={t} at={SP(41).at - 0.1} x={1380} y={220} tone="violet" icon="key" size={24} text="palera1n -l  (lowercase L)" />
        <Key
          t={t}
          at={wordAt(SP(41), "enter", 0) - 0.25}
          x={1380}
          y={315}
          label="⏎ Enter"
          press={wordAt(SP(41), "enter", 0)}
          size={28}
        />
        <Key
          t={t}
          at={wordAt(SP(41), "press") - 0.15}
          x={1380}
          y={420}
          label="⏎ Enter (ready)"
          press={wordAt(SP(41), "enter", 1)}
          size={27}
        />
        <Pill t={t} at={SP(42).at - 0.15} x={1380} y={540} tone="green" icon="clock" size={26} text="→ DFU Mode" />
      </Scene>

      {/* S43–S50: Step 5a — DFU physical button countdown */}
      <Scene t={t} a={SP(43).at - 0.2} b={SP(50).end + 0.18}>
        <Pill t={t} at={SP(43).at - 0.1} x={96} y={195} tone="violet" size={23} text="Same on Mac & Windows" />
        <Pill
          t={t}
          at={SP(43).at + 0.8}
          x={96}
          y={275}
          tone="plain"
          icon="phone"
          size={22}
          text="6s / 7 / SE: Home instead of Vol Down"
        />
        <PhoneButtons
          t={t}
          at={SP(43).at - 0.1}
          x={770}
          y={155}
          s={0.86}
          home={false}
          lit={dfuLit}
          screen={t >= bootShowAt ? 1 : 0}
          spin={true}
          label={dfuLabel}
          labelTone={dfuTone}
        />
        <Timer
          t={t}
          from={wordAt(SP(45), "hold")}
          dur={SP(45).end - wordAt(SP(45), "hold")}
          secs={4}
          x={1480}
          y={370}
          r={96}
          label="Side + Vol"
          out={SP(46).at - 0.05}
        />
        <Timer
          t={t}
          from={wordAt(SP(46), "keep")}
          dur={SP(46).end - wordAt(SP(46), "keep")}
          secs={10}
          x={1480}
          y={370}
          r={96}
          label="Vol Down"
          out={SP(48).at - 0.05}
        />
        <Pill
          t={t}
          at={wordAt(SP(48), "black") - 0.25}
          out={SP(50).at - 0.1}
          x={1170}
          y={235}
          tone="green"
          icon="check"
          size={26}
          text="Black screen = DFU mode ✓"
        />
        <Term
          t={t}
          at={SP(49).at - 0.15}
          x={1170}
          y={340}
          w={640}
          h={230}
          size={23}
          os="mac"
          title="palera1n"
          lines={[
            { at: SP(49).at - 0.1, text: "Device entered DFU mode", kind: "info" },
            { at: wordAt(SP(49), "checkmate") - 0.15, text: "# Checkmate!", kind: "ok" },
            { at: wordAt(SP(50), "boots") - 0.3, text: "Booting palera1n...", kind: "dim" },
          ]}
        />
        <Pill
          t={t}
          at={SP(50).at - 0.1}
          x={1170}
          y={605}
          tone="amber"
          icon="clock"
          size={25}
          text="Don't touch · boots in ~1 min"
        />
      </Scene>

      {/* S51–S55: Step 5b — Didn't take? */}
      <Scene t={t} a={SP(51).at - 0.15} b={SP(55).end + 0.2}>
        <Card
          t={t}
          at={SP(51).at - 0.1}
          x={320}
          y={215}
          w={1280}
          size={28}
          title="Didn't take? Three quick fixes"
          rows={[
            { at: SP(53).at - 0.15, text: "Apple logo → held Side too long: run palera1n -l again", tone: "warn", icon: "phone" },
            { at: SP(54).at - 0.15, text: "M1 or newer Mac stuck at Checkmate → unplug & replug cable", tone: "warn", icon: "laptop" },
            { at: SP(55).at - 0.15, text: "On a PC → try another USB port directly (no USB hub)", tone: "plain", icon: "chip" },
          ]}
        />
      </Scene>

      {/* S56–S60: Step 6 — LIVE palera1n Loader on iPhone -> Sileo install -> Set Password -> Home Screen */}
      <Scene t={t} a={SP(56).at - 0.15} b={SP(60).end + 0.25}>
        <Palera1nPhoneFlow
          t={t}
          at={SP(56).at - 0.1}
          x={260}
          y={145}
          s={0.92}
          openTapAt={SP(57).at + 0.05}
          sileoTapAt={wordAt(SP(57), "tap") + 0.15}
          passAt={wordAt(SP(58), "set") - 0.15}
          homeSileoAt={SP(59).at - 0.05}
        />

        <Card
          t={t}
          at={SP(56).at + 0.1}
          out={SP(60).at - 0.15}
          x={680}
          y={195}
          w={1040}
          size={27}
          title="On the iPhone"
          rows={[
            { at: SP(56).at + 0.1, text: "1. Open the new palera1n app on your home screen", tone: "plain", icon: "phone" },
            { at: wordAt(SP(57), "tap") - 0.1, text: "2. Tap Sileo (needs Wi-Fi / internet to download)", tone: "warn", icon: "wifi" },
            { at: wordAt(SP(58), "set") - 0.15, text: "3. Set a terminal password & remember it", tone: "plain", icon: "key" },
            { at: SP(59).at - 0.1, text: "4. Sileo appears on your home screen ✓", tone: "ok", icon: "check" },
          ]}
        />

        <Bloom t={t} at={SP(60).at - 0.1} x={1200} y={420} o={0.5} />
        <Head
          t={t}
          at={SP(60).at - 0.15}
          top={375}
          left={720}
          align="left"
          size={92}
          tag="palera1n · Sileo"
          text={
            <>
              You're <Grad>jailbroken.</Grad>
            </>
          }
        />
      </Scene>

      {/* S61–S62: Step 7 — Good to know */}
      <Scene t={t} a={SP(61).at - 0.15} b={SP(62).end + 0.15}>
        <Card
          t={t}
          at={SP(61).at - 0.1}
          x={300}
          y={255}
          w={1320}
          size={28}
          title="Good to know"
          rows={[
            {
              at: wordAt(SP(61), "semi") - 0.3,
              text: "Semi-tethered: after restart, run palera1n -l again (~1 min)",
              tone: "warn",
              icon: "laptop",
            },
            { at: SP(62).at - 0.15, text: "Never update iOS on a jailbroken iPhone", tone: "no", icon: "shield" },
          ]}
        />
      </Scene>

      {/* S63–S66: Outro */}
      <Scene t={t} a={SP(63).at - 0.15} b={DUR_P + 1}>
        <EndCard
          t={t}
          at={SP(63).at - 0.1}
          title={
            <>
              Ready for <Grad>Squiddy.</Grad>
            </>
          }
        />
        <Pill
          t={t}
          at={SP(65).at - 0.15}
          x={595}
          y={695}
          tone="plain"
          icon="phone"
          size={24}
          text="iPhone XS or newer → Dopamine video (linked below)"
        />
      </Scene>

      <Audio src={staticFile("tut/palera1n/vo.mp3")} />
      <Audio src={staticFile("audio/music.mp3")} loop volume={musicVolP} />
    </Shell>
  );
};

/* ============================================================================
 * Composition B: TutDopamine (iPhone XS – 15 Pro Max — Mac + Windows)
 * ========================================================================== */
const SD = (i: number) => tlD.sentences[i];
const STEPS_D: Step[] = [
  { n: 1, name: "Check your iOS", at: SD(4).at - 0.3 },
  { n: 2, name: "Download", at: SD(10).at - 0.3 },
  { n: 3, name: "Sideloadly", at: SD(13).at - 0.3 },
  { n: 4, name: "Trust the app", at: SD(23).at - 0.3 },
  { n: 5, name: "Jailbreak", at: SD(28).at - 0.3 },
  { n: 6, name: "Two packages", at: SD(33).at - 0.3 },
  { n: 7, name: "Good to know", at: SD(39).at - 0.3 },
];

export const TutDopamine: React.FC = () => {
  const t = useCurrentFrame() / TFPS;

  return (
    <Shell t={t} tl={tlD} steps={STEPS_D} total={7}>
      {/* S0–S3: Hook & visual hero Dopamine iPhone */}
      <Scene t={t} a={0} b={SD(3).end + 0.35} inDur={0.35}>
        <Bloom t={t} at={0.08} o={0.35} />
        <Head
          t={t}
          at={0.05}
          top={225}
          left={120}
          align="left"
          size={78}
          tag="Dopamine · Mac + Windows"
          text={
            <>
              Jailbreak iPhone XS
              <br />
              up to <Grad>15 Pro Max</Grad>
            </>
          }
        />
        <Pill t={t} at={wordAt(SD(2), "mac") - 0.2} x={120} y={485} tone="violet" icon="laptop" size={25} text="Mac" />
        <Pill t={t} at={wordAt(SD(2), "windows") - 0.2} x={280} y={485} tone="violet" icon="laptop" size={25} text="Windows PC" />
        <Pill t={t} at={wordAt(SD(2), "one") - 0.2} x={545} y={485} tone="green" icon="tap" size={25} text="One tap on the phone" />
        <Pill
          t={t}
          at={SD(3).at - 0.15}
          x={120}
          y={585}
          tone="plain"
          icon="check"
          size={24}
          text="Every step is on screen — let's start"
        />

        <SimPhone
          t={t}
          at={0.25}
          x={1360}
          y={155}
          s={0.88}
          bg="radial-gradient(circle at 50% 25%,#0d3b33 0%,#051614 60%,#020807 100%)"
          badge="Dopamine · 1-Tap App"
          badgeTone="green"
        >
          <div style={{ position: "absolute", inset: 0, padding: "76px 22px 34px", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <AppIcon kind="dopamine" size={50} glow />
              <div>
                <div style={{ fontSize: 26, fontWeight: 800, color: "#fff" }}>Dopamine</div>
                <div style={{ fontSize: 12, color: "#6ee7b7" }}>XS → 15 Pro Max</div>
              </div>
            </div>
            <div style={{ marginTop: "auto", height: 52, borderRadius: 16, background: "linear-gradient(135deg,#10b981,#059669)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18, color: "#fff" }}>
              Jailbreak
            </div>
          </div>
        </SimPhone>
      </Scene>

      {/* S4–S9: Step 1 — LIVE iOS About & Automatic Updates on left + Compatibility Table on right */}
      <Scene t={t} a={SD(4).at - 0.2} b={SD(9).end + 0.25}>
        <IOSAboutScreen
          t={t}
          at={SD(4).at - 0.1}
          out={SD(9).at - 0.2}
          x={96}
          y={150}
          s={0.88}
          aboutAt={wordAt(SD(4), "about") - 0.15}
        />
        <IOSAutoUpdateScreen
          t={t}
          at={SD(9).at - 0.05}
          x={96}
          y={150}
          s={0.88}
          subPageAt={wordAt(SD(9), "automatic", 1) - 0.25}
          off1At={wordAt(SD(9), "both") - 0.3}
          off2At={wordAt(SD(9), "off", 1) - 0.1}
        />

        <Table
          t={t}
          at={wordAt(SD(4), "table") - 0.5}
          x={445}
          y={185}
          w={1380}
          size={26}
          split={0.56}
          head={["iPhone", "Dopamine Support"]}
          rows={[
            { at: wordAt(SD(5), "ios") - 0.2, a: "iPhone XS → 15 Pro Max (all A12–A17)", b: "✓  iOS 15.0 – 17.3.1", tone: "ok" },
            {
              at: SD(6).at - 0.1,
              a: "XS · XR · 11 · 11 Pro · 11 Pro Max · SE 2020",
              b: "✓  + iOS 17.4 – 18.7.1",
              tone: "ok",
            },
            {
              at: wordAt(SD(6), "11s") - 0.2,
              a: "11 · 11 Pro · 11 Pro Max · SE 2020",
              b: "✓  + iOS 26.0 – 26.0.1",
              tone: "ok",
            },
            { at: SD(7).at - 0.1, a: "Newer iOS versions", b: "✕  no jailbreak right now", tone: "no" },
            { at: wordAt(SD(7), "16") - 0.35, a: "iPhone 16 and newer", b: "✕  no jailbreak at all", tone: "no" },
          ]}
        />
        <Pill
          t={t}
          at={SD(8).at - 0.15}
          x={445}
          y={585}
          tone="red"
          icon="shield"
          size={25}
          text="Don't update — stay on your current iOS"
        />
        <Crumb
          t={t}
          at={wordAt(SD(9), "settings") - 0.2}
          x={445}
          y={675}
          size={23}
          step={0.7}
          path={["Settings", "General", "Software Update", "Automatic Updates", "Both Off"]}
        />
      </Scene>

      {/* S10–S12: Step 2 — Back up + Download Dopamine (.ipa) with live cursor click */}
      <Scene t={t} a={SD(10).at - 0.18} b={SD(12).end + 0.25}>
        <Shot
          t={t}
          at={SD(10).at + 0.3}
          img="dopamine_site"
          url="ellekit.space/dopamine"
          x={110}
          y={150}
          w={1180}
          h={720}
          hl={{ x: 0.44, y: 0.536, w: 0.12, h: 0.064 }}
          hlAt={wordAt(SD(11), "click") - 0.25}
        />
        <Mouse
          t={t}
          at={wordAt(SD(11), "go")}
          pts={[
            [wordAt(SD(11), "go"), 980, 320],
            [wordAt(SD(11), "click"), 700, 608],
          ]}
          clicks={[wordAt(SD(11), "download")]}
        />
        <Pill t={t} at={SD(10).at - 0.15} x={1330} y={220} tone="violet" icon="db" size={25} text="1 · Back up iPhone first" />
        <Pill
          t={t}
          at={wordAt(SD(11), "click") - 0.2}
          x={1330}
          y={320}
          tone="green"
          icon="check"
          size={25}
          text="2 · Click Download .ipa"
        />
        <Pill
          t={t}
          at={SD(12).at - 0.15}
          x={1330}
          y={420}
          tone="amber"
          icon="lock"
          size={24}
          text="Official: ellekit.space/dopamine"
        />
      </Scene>

      {/* S13–S15: Step 3a — Sideloadly download & Windows classic iTunes/iCloud */}
      <Scene t={t} a={SD(13).at - 0.18} b={SD(15).end + 0.25}>
        <Shot
          t={t}
          at={SD(13).at - 0.1}
          img="sideloadly"
          url="sideloadly.io"
          x={100}
          y={150}
          w={1110}
          h={720}
          hl={{ x: 0.34, y: 0.402, w: 0.32, h: 0.062 }}
          hlAt={SD(14).at + 0.25}
        />
        <Pill
          t={t}
          at={wordAt(SD(13), "apple") - 0.4}
          x={1245}
          y={185}
          tone="violet"
          icon="key"
          size={24}
          text="Signs Dopamine.ipa with Apple ID"
        />
        <Card
          t={t}
          at={SD(14).at - 0.1}
          x={1245}
          y={280}
          w={595}
          size={24}
          title="Windows requirement"
          rows={[
            { at: wordAt(SD(14), "itunes") - 0.2, text: "Classic iTunes + iCloud installers", tone: "ok", icon: "check" },
            { at: wordAt(SD(14), "links") - 0.2, text: "Direct links on sideloadly.io", tone: "plain", icon: "globe" },
            { at: wordAt(SD(14), "not") - 0.2, text: "NOT Microsoft Store versions", tone: "no", icon: "x" },
            { at: SD(15).at - 0.1, text: "Uninstall Store version first", tone: "warn", icon: "shield" },
          ]}
        />
      </Scene>

      {/* S16–S22: Step 3b — LIVE Sideloadly Desktop App + Connected iPhone (Drag IPA, Apple ID, 2FA, Done!) */}
      <Scene t={t} a={SD(16).at - 0.2} b={SD(22).end + 0.25}>
        <SideloadlyDesktopSim
          t={t}
          at={SD(16).at - 0.1}
          trustAt={wordAt(SD(17), "trust") + 0.05}
          dragIpaAt={SD(18).at}
          appleIdAt={wordAt(SD(18), "type")}
          startTapAt={wordAt(SD(18), "click") + 0.15}
          passAt={SD(19).at + 0.2}
          codeAt={wordAt(SD(19), "code") - 0.1}
          doneAt={wordAt(SD(21), "done") - 0.15}
        />
      </Scene>

      {/* S23–S27: Step 4 — LIVE Developer Mode & Trust Apple ID on iPhone + path tracker */}
      <Scene t={t} a={SD(23).at - 0.2} b={SD(27).end + 0.25}>
        <IOSDevModeAndTrustFlow
          t={t}
          at={SD(23).at - 0.1}
          x={135}
          y={145}
          s={0.93}
          tap1At={wordAt(SD(23), "tap") + 0.15}
          devReqAt={wordAt(SD(24), "says") - 0.05}
          settingsDevAt={SD(25).at}
          toggleDevAt={wordAt(SD(25), "turn", 0)}
          restartAt={wordAt(SD(25), "restarts") - 0.1}
          turnOnAt={wordAt(SD(25), "turn", 1)}
          tap2At={SD(26).at + 0.1}
          vpnSettingsAt={SD(27).at}
          trustTapAt={wordAt(SD(27), "trust") - 0.25}
        />

        <Pill
          t={t}
          at={SD(24).at - 0.1}
          x={525}
          y={180}
          tone="amber"
          icon="shield"
          size={24}
          text="1 · Developer Mode Required (iOS 16+)"
        />
        <Crumb
          t={t}
          at={SD(25).at - 0.15}
          x={525}
          y={255}
          size={25}
          step={0.85}
          path={["Settings", "Privacy & Security", "Developer Mode", "ON"]}
        />
        <Pill
          t={t}
          at={wordAt(SD(25), "restarts") - 0.35}
          x={525}
          y={345}
          tone="violet"
          icon="phone"
          size={24}
          text="Phone restarts → tap Turn On → enter passcode"
        />

        <Pill
          t={t}
          at={SD(26).at - 0.1}
          x={525}
          y={465}
          tone="amber"
          icon="person"
          size={24}
          text="2 · Tap Dopamine again → Untrusted Developer"
        />
        <Crumb
          t={t}
          at={SD(27).at - 0.15}
          x={525}
          y={540}
          size={24}
          step={0.85}
          path={["Settings", "General", "VPN & Device Management", "Your Apple ID", "Trust"]}
        />
      </Scene>

      {/* S28–S32: Step 5 — LIVE Dopamine 3.0 App -> Tap Jailbreak -> Respring -> Sileo on Home Screen */}
      <Scene t={t} a={SD(28).at - 0.2} b={SD(32).end + 0.25}>
        <DopamineAppFlow
          t={t}
          at={SD(28).at - 0.1}
          x={185}
          y={145}
          s={0.93}
          jbTapAt={wordAt(SD(28), "tap") + 0.15}
          blackAt={wordAt(SD(29), "black") - 0.15}
          homeAt={wordAt(SD(30), "resprings") + 0.15}
        />

        <Crumb
          t={t}
          at={SD(28).at - 0.1}
          out={SD(31).at - 0.2}
          x={600}
          y={240}
          size={30}
          step={0.7}
          icon="tap"
          path={["Open Dopamine", "Tap Jailbreak"]}
        />
        <Pill
          t={t}
          at={SD(29).at - 0.15}
          out={SD(31).at - 0.2}
          x={600}
          y={365}
          tone="plain"
          icon="phone"
          size={25}
          text="Screen may go black and come back — normal"
        />
        <Pill
          t={t}
          at={SD(30).at - 0.15}
          out={SD(31).at - 0.2}
          x={600}
          y={460}
          tone="green"
          icon="check"
          size={26}
          text="~30 seconds → respring → Sileo on home screen ✓"
        />

        <Bloom t={t} at={SD(31).at - 0.1} x={1150} y={320} o={0.5} />
        <Head
          t={t}
          at={SD(31).at - 0.15}
          top={205}
          left={600}
          align="left"
          size={88}
          tag="Dopamine · Sileo"
          text={
            <>
              You're <Grad>jailbroken.</Grad>
            </>
          }
        />
        <Card
          t={t}
          at={SD(32).at - 0.1}
          x={600}
          y={435}
          w={1140}
          size={26}
          title="If it fails"
          rows={[
            {
              at: wordAt(SD(32), "restart") - 0.2,
              text: "Restart iPhone → open Dopamine right away → tap Jailbreak",
              tone: "warn",
              icon: "tap",
            },
          ]}
        />
      </Scene>

      {/* S33–S38: Step 6 — LIVE Sileo App installing ElleKit + PreferenceLoader on left + Tap recipe on right */}
      <Scene t={t} a={SD(33).at - 0.18} b={SD(38).end + 0.25}>
        <SileoPackagesFlow
          t={t}
          at={SD(33).at + 0.1}
          x={135}
          y={145}
          s={0.93}
          sourcesAt={wordAt(SD(34), "sources") - 0.2}
          elleRepoAt={wordAt(SD(34), "sources") + 0.45}
          allCatAt={wordAt(SD(34), "all") - 0.15}
          get1At={wordAt(SD(34), "get") - 0.2}
          searchTabAt={wordAt(SD(35), "search") - 0.15}
          get2At={wordAt(SD(35), "get") - 0.25}
          queueTapAt={wordAt(SD(36), "queued") - 0.1}
          confirmTapAt={wordAt(SD(36), "confirm") - 0.15}
          rebootTapAt={wordAt(SD(37), "reboot", 0) - 0.05}
        />

        <Crumb
          t={t}
          at={SD(34).at - 0.1}
          x={535}
          y={185}
          size={25}
          step={0.75}
          icon="tap"
          path={["Sileo", "Sources", "ElleKit", "All Categories", "ElleKit", "Get"]}
        />
        <Crumb
          t={t}
          at={SD(35).at - 0.1}
          x={535}
          y={305}
          size={25}
          step={0.65}
          icon="tap"
          path={["Search", "PreferenceLoader", "Get"]}
        />
        <Crumb
          t={t}
          at={SD(36).at - 0.1}
          x={535}
          y={425}
          size={25}
          step={0.75}
          icon="tap"
          path={["Queued bar (bottom)", "Confirm"]}
        />
        <Crumb
          t={t}
          at={wordAt(SD(37), "tap") - 0.15}
          x={535}
          y={545}
          size={25}
          step={0.5}
          icon="tap"
          path={["Reboot Device"]}
        />
        <Pill
          t={t}
          at={wordAt(SD(37), "userspace") - 0.3}
          x={855}
          y={545}
          tone="green"
          icon="check"
          size={24}
          text="Userspace reboot — you stay jailbroken ✓"
        />
      </Scene>

      {/* S39–S44: Step 7 — Good to know */}
      <Scene t={t} a={SD(39).at - 0.15} b={SD(44).end + 0.25}>
        <Card
          t={t}
          at={SD(39).at - 0.1}
          x={230}
          y={175}
          w={1460}
          size={27}
          title="Good to know"
          rows={[
            {
              at: SD(40).at - 0.1,
              text: "Semi-untethered: after restart → open Dopamine → tap Jailbreak (no PC)",
              tone: "ok",
              icon: "phone",
            },
            {
              at: SD(41).at - 0.1,
              text: "7-day Apple ID limit: after a week, the Dopamine app stops opening",
              tone: "warn",
              icon: "clock",
            },
            {
              at: wordAt(SD(42), "once") - 0.25,
              text: "Jailbreak stays active until restart — after restart: Sideloadly on PC first",
              tone: "warn",
              icon: "laptop",
            },
            {
              at: SD(43).at - 0.1,
              text: "iOS 15.0 – 16.6.1: permanent install via TrollStore (guide linked below)",
              tone: "ok",
              icon: "check",
            },
            { at: SD(44).at - 0.1, text: "Never update iOS", tone: "no", icon: "shield" },
          ]}
        />
      </Scene>

      {/* S45–S48: Outro */}
      <Scene t={t} a={SD(45).at - 0.18} b={DUR_D + 1}>
        <EndCard
          t={t}
          at={SD(45).at - 0.1}
          title={
            <>
              Ready for <Grad>Squiddy.</Grad>
            </>
          }
        />
        <Pill
          t={t}
          at={wordAt(SD(46), "iphone") - 0.15}
          x={595}
          y={695}
          tone="plain"
          icon="phone"
          size={24}
          text="iPhone 8 / 8 Plus / X → palera1n video (linked below)"
        />
      </Scene>

      <Audio src={staticFile("tut/dopamine/vo.mp3")} />
      <Audio src={staticFile("audio/music.mp3")} loop volume={musicVolD} />
    </Shell>
  );
};

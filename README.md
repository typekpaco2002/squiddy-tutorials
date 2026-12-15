# SC Tweaks — Squiddy 4.0 Free Jailbreak Tutorials & Media Pack

Complete video, documentation, metadata, and Remotion source package for **SC Tweaks (`sctweaks.com`)** — **Squiddy 4.0** (*"One iPhone. Infinite virtual iPhones."*).

Clone this repository on any machine to get **both the finished tutorial videos (`videos/`) and all structured metadata, transcripts, descriptions, poster thumbnails, and Remotion source code**:

```bash
git clone https://github.com/typekpaco2002/squiddy-tutorials.git
```

Machine-readable manifest for automated website / CMS integration: **[`tutorials.json`](./tutorials.json)**.

---

## 1. Included Videos & Assets

All tutorial MP4s are committed directly in [`videos/`](./videos) (each file is `< 50 MB`, so standard `git clone` downloads them immediately with no Git LFS required) and are also attached to **[GitHub Release `v1.0`](https://github.com/typekpaco2002/squiddy-tutorials/releases/tag/v1.0)** alongside the main **Squiddy 4.0 Commercial (`squiddy-promo.mp4`, 1080p60)**.

| Asset | Resolution / FPS | Audio | Duration | Repo Path | Direct Release URL (`v1.0`) |
|---|---|---|---|---|---|
| **palera1n Tutorial (Master)** | 1920×1080 · 30 fps | −14 LUFS | 5:08 (`308.7 s`) | `videos/tut_palera1n.mp4` | `https://github.com/typekpaco2002/squiddy-tutorials/releases/download/v1.0/tut_palera1n.mp4` |
| **palera1n Tutorial (Web / Mobile)** | 1280×720 · 30 fps | −14 LUFS | 5:08 (`308.7 s`) | `videos/tut_palera1n_720p.mp4` | `https://github.com/typekpaco2002/squiddy-tutorials/releases/download/v1.0/tut_palera1n_720p.mp4` |
| **Dopamine Tutorial (Master)** | 1920×1080 · 30 fps | −14 LUFS | 3:50 (`230.7 s`) | `videos/tut_dopamine.mp4` | `https://github.com/typekpaco2002/squiddy-tutorials/releases/download/v1.0/tut_dopamine.mp4` |
| **Dopamine Tutorial (Web / Mobile)** | 1280×720 · 30 fps | −14 LUFS | 3:50 (`230.7 s`) | `videos/tut_dopamine_720p.mp4` | `https://github.com/typekpaco2002/squiddy-tutorials/releases/download/v1.0/tut_dopamine_720p.mp4` |
| **Squiddy 4.0 Commercial (Master)** | 1920×1080 · 60 fps | −14 LUFS | ~2:00 | *(Release `v1.0` — 97.8 MB)* | `https://github.com/typekpaco2002/squiddy-tutorials/releases/download/v1.0/squiddy-promo.mp4` |
| **Squiddy 4.0 Commercial (720p)** | 1280×720 · 60 fps | −14 LUFS | ~2:00 | *(Release `v1.0` — 24.4 MB)* | `https://github.com/typekpaco2002/squiddy-tutorials/releases/download/v1.0/squiddy-promo-720p.mp4` |

Poster thumbnails (1920×1080):
- `posters/tut_palera1n_poster.jpg`
- `posters/tut_dopamine_poster.jpg`

Descriptions & verbatim transcripts:
- [`docs/palera1n_description.md`](./docs/palera1n_description.md) · [`docs/palera1n_transcript.txt`](./docs/palera1n_transcript.txt)
- [`docs/dopamine_description.md`](./docs/dopamine_description.md) · [`docs/dopamine_transcript.txt`](./docs/dopamine_transcript.txt)

---

## 2. Which Tutorial Goes With Which iPhone?

Squiddy runs on a jailbroken iPhone. There are two jailbreak paths depending on the hardware generation:

### A. `palera1n` (Rootless) — iPhone 8, 8 Plus, iPhone X
- **Target Squiddy devices:** iPhone 8, iPhone 8 Plus, iPhone X on **iOS 15.0 or newer** (also works with the exact same steps on iPhone 6s, 6s Plus, SE 1st gen, 7, 7 Plus).
- **Does NOT work on:** iPhone XS or newer (direct users to the **Dopamine** tutorial).
- **Type:** Semi-tethered (`palera1n -l`). After a full phone reboot, the phone boots stock until `palera1n -l` is run again (~1 minute).
- **Key prerequisites covered in video:**
  1. Back up first (iCloud or Finder).
  2. Turn Passcode Off (`Settings > Touch ID & Passcode`, or `Face ID & Passcode` on iPhone X). While jailbroken on A11 (8 / 8 Plus / X), lock screen, Touch ID, Face ID, and Apple Pay stay off.
  3. On **iOS 16**, if the iPhone *ever* had a passcode set in the past, turning it off is not enough — you must `Settings > General > Transfer or Reset iPhone > Erase All Content and Settings`, restore your backup, and select **"Don't Use Passcode"** during setup.
  4. Use a **USB-A to Lightning** cable (USB-C to Lightning cables can fail during DFU; on a USB-C-only Mac, put a USB-C to USB-A adapter in between).
  5. Turn Automatic Updates off (`Settings > General > Software Update > Automatic Updates`) and never update iOS.
- **Commands shown in video & description:**
  - macOS install (Terminal):
    ```sh
    sudo /bin/sh -c "$(curl -fsSL https://static.palera.in/scripts/install.sh)"
    ```
  - Run rootless jailbreak (macOS Terminal or Windows `palen1x` USB Shell):
    ```sh
    palera1n -l
    ```
- **Windows flow:** No native Windows app — boot **palen1x v2.4** (`palen1x-v2.4-x86_64.iso`, release marked **Latest**, not Pre-release) from a USB stick flashed with **Ventoy** (`Ventoy2Disk.exe`), with **Secure Boot** temporarily turned off in UEFI/BIOS (check BitLocker key at `https://aka.ms/myrecoverykey` first; turn Secure Boot back on afterwards). Real PC boot only (no VM / WSL).

### B. `Dopamine` — iPhone XS up to iPhone 15 Pro Max
- **Supported iOS matrix:**
  - **iPhone XS → 15 Pro Max (all A12–A17):** iOS `15.0 – 17.3.1`
  - **iPhone XS, XR, 11, 11 Pro, 11 Pro Max, SE (2020):** also iOS `17.4 – 18.7.1`
  - **iPhone 11, 11 Pro, 11 Pro Max, SE (2020):** also iOS `26.0 – 26.0.1`
  - **Newer iOS versions or iPhone 16 and newer:** no jailbreak available.
- **Type:** Semi-untethered on-device app (`ellekit.space/dopamine`). After a phone restart, open Dopamine and tap **Jailbreak** directly on the phone (no computer needed).
- **Installation & setup flow covered in video:**
  1. Check iOS version (`Settings > General > About`), turn Automatic Updates off, back up first.
  2. Download `Dopamine.ipa` from `https://ellekit.space/dopamine`.
  3. Sideload with **Sideloadly** (`https://sideloadly.io`) on Mac or Windows using an Apple ID (a free second Apple ID works identically).
     - *Windows note:* Sideloadly requires Apple's **classic** Windows iTunes + iCloud installers (direct links on `sideloadly.io`), **not** the Microsoft Store versions (uninstall Store versions first).
  4. Tap Dopamine on iPhone → *"Developer Mode Required"* (iOS 16+) → `Settings > Privacy & Security > Developer Mode` → Restart → tap **Turn On** + passcode → tap Dopamine again → *"Untrusted Developer"* → `Settings > General > VPN & Device Management > [Your Apple ID] > Trust`.
  5. Open Dopamine → tap **Jailbreak** (~30 s respring → **Sileo** appears on home screen).
  6. In **Sileo**, install the two base packages every tweak requires:
     - `Sources > ElleKit > All Categories > ElleKit > Get`
     - `Search > PreferenceLoader > Get`
     - Tap `Queued` bar → `Confirm` → tap **`Reboot Device`** (userspace reboot — keeps jailbreak active).
  7. *7-day free Apple ID rule:* After 7 days the Dopamine app stops opening (the active jailbreak continues running until the phone restarts; if it restarts after day 7, re-sideload with Sideloadly on PC first, then tap Jailbreak — or install permanently via TrollStore on iOS `15.0 – 16.6.1`).

---

## 3. Integrating Into `sctweaks.com` (`typekpaco2002/squiddy-web`)

The landing page repo (`https://github.com/typekpaco2002/squiddy-web`) is a static site (`index.html`, `marketing.css`, `landing.js`) with zero external runtime dependencies.

1. **Main Commercial (`squiddy-promo.mp4`):**
   Download `squiddy-promo.mp4` (or `squiddy-promo-720p.mp4` renamed to `squiddy-promo.mp4` for faster initial load) from Release `v1.0` and place it at the web root `/squiddy-promo.mp4`.
2. **Free Tutorials Section:**
   - Copy `videos/tut_palera1n_720p.mp4` (or 1080p `tut_palera1n.mp4`), `videos/tut_dopamine_720p.mp4` (or 1080p `tut_dopamine.mp4`), and `posters/*.jpg` into the web root (e.g. `/tutorials/`).
   - Use [`tutorials.json`](./tutorials.json) for exact titles, chapters, copyable terminal commands (`palera1n`), compatibility tables, and official download links.
   - **Important CSP Note:** `squiddy-web` recommends `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:`.
     - If you host the MP4 files directly on `sctweaks.com` (`src="/tutorials/tut_palera1n_720p.mp4"`), `default-src 'self'` (or explicit `media-src 'self'`) allows playback natively with `<video controls preload="metadata" poster="...">`.
     - If you embed YouTube iframes or stream directly from GitHub Releases (`github.com` / `objects.githubusercontent.com`), add `frame-src https://www.youtube.com https://www.youtube-nocookie.com;` or `media-src 'self' https://github.com https://*.githubusercontent.com;` to the CSP header.
3. **CTA / Licensing:**
   - All tutorial end-cards point viewers to **Telegram `@sctweaksinfo`** (`https://t.me/sctweaksinfo`) and **`sctweaks.com`** for their Squiddy license and setup.

---

## 4. Rebuilding or Editing the Videos (Remotion 4)

The full standalone Remotion project is inside [`remotion/`](./remotion) (React 19 + TypeScript + Remotion `4.0.533`, offline fonts in `public/fonts/`, voiceovers and word-level timelines in `public/tut/<name>/`, background music in `public/audio/music.mp3`, and animated UI simulators in `src/tut/TutSim.tsx` + `src/tut/Tut.tsx`).

```bash
cd remotion
npm install
npx tsc --noEmit

# Interactive preview in browser
npx remotion studio

# Render raw 1080p30 MP4s
npx remotion render TutPalera1n out/tut_palera1n_raw.mp4 --crf 16
npx remotion render TutDopamine out/tut_dopamine_raw.mp4 --crf 16

# Loudness normalization (-14 LUFS) + lightweight 720p web/mobile copies
ffmpeg -y -i out/tut_palera1n_raw.mp4 -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -movflags +faststart ../videos/tut_palera1n.mp4
ffmpeg -y -i ../videos/tut_palera1n.mp4 -vf scale=1280:720 -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart ../videos/tut_palera1n_720p.mp4

ffmpeg -y -i out/tut_dopamine_raw.mp4 -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -movflags +faststart ../videos/tut_dopamine.mp4
ffmpeg -y -i ../videos/tut_dopamine.mp4 -vf scale=1280:720 -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart ../videos/tut_dopamine_720p.mp4
```

import { Config } from "@remotion/cli/config";
import { existsSync } from "fs";

// Cloud sessions: use the pre-installed Chromium headless shell instead of downloading one.
// On the PC (Windows) that path doesn't exist, so Remotion uses its own downloaded headless shell.
const CLOUD_CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
if (existsSync(CLOUD_CHROME)) Config.setBrowserExecutable(CLOUD_CHROME);
// PC (Windows, RTX 3080): hardware WebGL for the three.js phone (13.12); the cloud has no GPU and keeps SwiftShader.
if (process.platform === "win32") Config.setChromiumOpenGlRenderer("angle");

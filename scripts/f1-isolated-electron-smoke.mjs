#!/usr/bin/env node
/**
 * Isolated F1 Electron window smoke.
 * Scratch HOME + PORACODE_BASE_DIR. Screenshot via local CDP, not the X root.
 */
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const scratch = join(root, ".f1-isolated");
const home = join(scratch, "home");
const baseDir = join(scratch, "app-data");
const evidenceDir =
  process.env.F1_EVIDENCE_DIR || join(root, "docs/harness/reports/F1A01-isolated-app-evidence");
const screenshotPath = join(evidenceDir, "window.png");
const receiptPath = join(evidenceDir, "launcher-receipt.json");
const cdpPort = Number(process.env.PORACODE_CDP_PORT || 9333);

rmSync(scratch, { recursive: true, force: true });
mkdirSync(home, { recursive: true });
mkdirSync(baseDir, { recursive: true });
mkdirSync(evidenceDir, { recursive: true });

writeFileSync(
  join(baseDir, "settings.json"),
  `${JSON.stringify(
    {
      themeMode: "light",
      themePreset: "default",
      startMinimized: false,
      launchAtStartup: false,
      remoteAccessEnabled: false,
      notificationsEnabled: false,
      notificationSound: false,
      remotePushEnabled: false,
      homeScopeEnabled: false,
    },
    null,
    2,
  )}\n`,
);

const electronBin = join(root, "node_modules/electron/dist/electron");
if (!existsSync(electronBin)) {
  console.error("electron binary missing");
  process.exit(2);
}

const env = {
  ...process.env,
  HOME: home,
  XDG_CONFIG_HOME: join(home, ".config"),
  XDG_DATA_HOME: join(home, ".local/share"),
  XDG_CACHE_HOME: join(home, ".cache"),
  PORACODE_BASE_DIR: baseDir,
  PORACODE_CDP_PORT: String(cdpPort),
  POSTHOG_ENABLED: "0",
  SENTRY_DSN: "",
};

const child = spawn(electronBin, [root], {
  cwd: root,
  env,
  stdio: ["ignore", "pipe", "pipe"],
});

let stdout = "";
let stderr = "";
child.stdout.on("data", (chunk) => {
  stdout += chunk.toString();
  process.stdout.write(chunk);
});
child.stderr.on("data", (chunk) => {
  stderr += chunk.toString();
  process.stderr.write(chunk);
});

const startedAt = Date.now();
const waitMs = Number(process.env.F1_WINDOW_WAIT_MS || 20000);

async function listTargets() {
  const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
  if (!res.ok) throw new Error(`cdp list ${res.status}`);
  return res.json();
}

async function waitForPage() {
  const deadline = Date.now() + waitMs;
  let lastErr = "not-tried";
  while (Date.now() < deadline) {
    try {
      const targets = await listTargets();
      const page = targets.find(
        (t) => t.type === "page" && typeof t.webSocketDebuggerUrl === "string" && t.url,
      );
      if (page) return { targets, page };
      lastErr = `no page yet: ${JSON.stringify(targets.map((t) => t.type))}`;
    } catch (error) {
      lastErr = error instanceof Error ? error.message : String(error);
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`cdp page not ready: ${lastErr}`);
}

function captureScreenshot(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const timer = setTimeout(() => {
      ws.close();
      reject(new Error("cdp screenshot timeout"));
    }, 10000);
    ws.addEventListener("open", () => {
      ws.send(JSON.stringify({ id: 1, method: "Page.enable" }));
      ws.send(
        JSON.stringify({
          id: 2,
          method: "Page.captureScreenshot",
          params: { format: "png", fromSurface: true },
        }),
      );
    });
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id === 2) {
        clearTimeout(timer);
        ws.close();
        if (!msg.result?.data) {
          reject(new Error(`cdp screenshot empty: ${JSON.stringify(msg).slice(0, 400)}`));
          return;
        }
        resolve(Buffer.from(msg.result.data, "base64"));
      }
    });
    ws.addEventListener("error", (event) => {
      clearTimeout(timer);
      reject(event.error || new Error("cdp websocket error"));
    });
  });
}

let cdp = null;
let shotError = null;
try {
  cdp = await waitForPage();
  // First CDP target appears before React paints. Hold so welcome/home can render.
  await new Promise((r) => setTimeout(r, Number(process.env.F1_PAINT_WAIT_MS || 5000)));
  const png = await captureScreenshot(cdp.page.webSocketDebuggerUrl);
  writeFileSync(screenshotPath, png);
} catch (error) {
  shotError = error instanceof Error ? error.message : String(error);
}

child.kill("SIGTERM");
const exit = await new Promise((resolve) => {
  const timer = setTimeout(() => {
    child.kill("SIGKILL");
    resolve("sigkill");
  }, 5000);
  child.on("exit", (code, signal) => {
    clearTimeout(timer);
    resolve(signal || String(code));
  });
});

const receipt = {
  ok: existsSync(screenshotPath) && !shotError,
  pid: child.pid,
  waitMs,
  elapsedMs: Date.now() - startedAt,
  cdpPort,
  cdpPage: cdp?.page ? { title: cdp.page.title, url: cdp.page.url, type: cdp.page.type } : null,
  screenshotPath,
  shotError,
  childExit: exit,
  isolated: { home, baseDir },
  env: {
    PORACODE_BASE_DIR: baseDir,
    POSTHOG_ENABLED: "0",
    SENTRY_DSN: "",
    PORACODE_CDP_PORT: String(cdpPort),
  },
};
writeFileSync(receiptPath, `${JSON.stringify(receipt, null, 2)}\n`);
console.log(JSON.stringify(receipt, null, 2));
process.exit(receipt.ok ? 0 : 1);

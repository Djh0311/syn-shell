#!/usr/bin/env node
/**
 * Isolated F2 Electron + Syn-core bridge evidence.
 * Two generations: write once, kill the shell (not a core-SIGKILL test),
 * restart against the same core app-data root, replay and compare identity.
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const scratch = join(root, ".f2-isolated");
const evidenceDir =
  process.env.F2_EVIDENCE_DIR || join(root, "docs/harness/reports/F2A01-isolated-app-evidence");
const coreBinary = process.env.SYN_CORE_BINARY?.trim();
if (!coreBinary) {
  console.error("SYN_CORE_BINARY must be an explicit absolute path to the newly built core");
  process.exit(2);
}
if (!existsSync(coreBinary)) {
  console.error(`SYN_CORE_BINARY does not exist: ${coreBinary}`);
  process.exit(2);
}

const cdpPortBase = Number(process.env.PORACODE_CDP_PORT || 9334);
const waitMs = Number(process.env.F2_WINDOW_WAIT_MS || 45000);
const paintMs = Number(process.env.F2_PAINT_WAIT_MS || 4000);
const cdpFetchTimeoutMs = positiveInteger(process.env.F2_CDP_FETCH_TIMEOUT_MS, 3000);
const cdpFetchRetryLimit = positiveInteger(process.env.F2_CDP_FETCH_RETRY_LIMIT, 5);
const electronBin = join(root, "node_modules/electron/dist/electron");
if (!existsSync(electronBin)) {
  console.error("electron binary missing");
  process.exit(2);
}

const coreParent = join(scratch, "core-root");
const appDataRoot = join(coreParent, "local.codex.governance.workbench");
const workflowStatePath = join(
  coreParent,
  "CodexGovernanceWorkbench/workflow-state/workflow-state.v0.json",
);
const seedsDir = join(scratch, "seeds");
const indexSeedPath = join(seedsDir, "index-seed.json");
const tasksSeedPath = join(seedsDir, "tasks-seed.md");
const planPath = join(scratch, "probe-plan.json");
const timeline = [];

process.on("uncaughtException", (error) => {
  writeFailure("uncaught smoke exception", { error: errorDetails(error) });
  process.exit(1);
});
process.on("unhandledRejection", (reason) => {
  writeFailure("unhandled smoke rejection", { error: errorDetails(reason) });
  process.exit(1);
});

function mark(event, extra = {}) {
  timeline.push({ at: new Date().toISOString(), ms: Date.now(), event, ...extra });
}

function sha256File(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function sha256Json(value) {
  return createHash("sha256").update(stableStringify(value)).digest("hex");
}

function stableStringify(value) {
  return JSON.stringify(sortKeys(value));
}

function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, sortKeys(v)]),
    );
  }
  return value;
}

function writeShellSettings(baseDir) {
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
}

function prepareShellScratch() {
  const home = join(scratch, "home");
  const baseDir = join(scratch, "app-data");
  rmSync(home, { recursive: true, force: true });
  rmSync(baseDir, { recursive: true, force: true });
  mkdirSync(home, { recursive: true });
  mkdirSync(baseDir, { recursive: true });
  writeShellSettings(baseDir);
  return { home, baseDir };
}

function writeProbePlan(generation, register, externalRefs) {
  writeFileSync(
    planPath,
    `${JSON.stringify({ generation, register, external_refs: externalRefs }, null, 2)}\n`,
  );
}

async function listTargets(cdpPort) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), cdpFetchTimeoutMs);
  try {
    const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`, {
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`cdp list ${res.status}`);
    return res.json();
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(`cdp list timeout after ${cdpFetchTimeoutMs}ms`, { cause: error });
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

async function waitForPage(cdpPort) {
  const deadline = Date.now() + waitMs;
  let lastErr = "not-tried";
  let fetchFailures = 0;
  while (Date.now() < deadline) {
    try {
      const targets = await listTargets(cdpPort);
      fetchFailures = 0;
      const page = targets.find(
        (t) => t.type === "page" && typeof t.webSocketDebuggerUrl === "string" && t.url,
      );
      if (page) return { targets, page };
      lastErr = `no page yet: ${JSON.stringify(targets.map((t) => t.type))}`;
    } catch (error) {
      fetchFailures += 1;
      lastErr = error instanceof Error ? error.message : String(error);
      if (fetchFailures >= cdpFetchRetryLimit) {
        throw new Error(`cdp page fetch retry limit ${cdpFetchRetryLimit} exceeded: ${lastErr}`, {
          cause: error,
        });
      }
    }
    await new Promise((r) => setTimeout(r, Math.min(400, Math.max(1, deadline - Date.now()))));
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

function skipWelcomeForEvidence(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const timer = setTimeout(() => {
      ws.close();
      reject(new Error("cdp welcome-state setup timeout"));
    }, 10000);
    ws.addEventListener("open", () => {
      ws.send(
        JSON.stringify({
          id: 1,
          method: "Runtime.evaluate",
          params: {
            expression: 'localStorage.setItem("poracode-welcome-seen-v16", "true");',
          },
        }),
      );
      ws.send(JSON.stringify({ id: 2, method: "Page.reload", params: { ignoreCache: true } }));
    });
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id !== 2) return;
      setTimeout(() => {
        clearTimeout(timer);
        ws.close();
        resolve();
      }, 750);
    });
    ws.addEventListener("error", (event) => {
      clearTimeout(timer);
      reject(event.error || new Error("cdp welcome-state setup error"));
    });
  });
}

async function waitForReady(generation) {
  const readyPath = join(evidenceDir, `gen${generation}-ready.json`);
  const deadline = Date.now() + waitMs;
  while (Date.now() < deadline) {
    if (existsSync(readyPath)) {
      return JSON.parse(readFileSync(readyPath, "utf8"));
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`generation ${generation} ready file not written`);
}

async function killShell(child) {
  const pid = child.pid;
  mark("kill-shell", { pid, note: "SIGTERM the Electron shell; not a core-SIGKILL test" });
  child.kill("SIGTERM");
  const exit = await new Promise((resolve) => {
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      resolve("sigkill-after-term");
    }, 8000);
    child.on("exit", (code, signal) => {
      clearTimeout(timer);
      resolve(signal || String(code));
    });
  });
  mark("shell-exited", { pid, exit });
  return exit;
}

async function runGeneration(generation, register, externalRefs) {
  const { home, baseDir } = prepareShellScratch();
  writeProbePlan(generation, register, externalRefs);
  const cdpPort = cdpPortBase + (generation - 1);
  mark(`generation-${generation}-start`, { home, baseDir, cdpPort });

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
    SYN_CORE_BINARY: coreBinary,
    SYN_CORE_APP_DATA_ROOT: appDataRoot,
    SYN_CORE_INDEX_SEED: indexSeedPath,
    SYN_CORE_TASKS_SEED: tasksSeedPath,
    SYN_CORE_ROLE_SESSION_PROJECT_LOCATOR: "project:f2-core-provisioned",
    SYN_CORE_MAX_REQUEST_TIMEOUT_MS: "30000",
    SYN_F2_EVIDENCE_DIR: evidenceDir,
    SYN_F2_PROBE_PLAN: planPath,
    SYN_F3_S02_ATTENTION: process.env.F3_S02_ATTENTION === "1" ? "1" : "0",
    SYN_F3_S03_PROJECTS: process.env.F3_S03_PROJECTS === "1" ? "1" : "0",
    SYN_F3_S04_SECRETARY: process.env.F3_S04_SECRETARY === "1" ? "1" : "0",
    SYN_F3_S05_AUDIT: process.env.F3_S05_AUDIT === "1" ? "1" : "0",
  };

  const child = spawn(electronBin, [root], {
    cwd: root,
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  mark(`generation-${generation}-spawn-shell`, { pid: child.pid });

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

  let cdp = null;
  let shotError = null;
  const screenshotPath = join(evidenceDir, `window-gen${generation}.png`);
  const readyPromise = waitForReady(generation);
  try {
    cdp = await waitForPage(cdpPort);
    if (process.env.F2_SKIP_WELCOME === "1") {
      await skipWelcomeForEvidence(cdp.page.webSocketDebuggerUrl);
    }
    await new Promise((r) => setTimeout(r, paintMs));
    const png = await captureScreenshot(cdp.page.webSocketDebuggerUrl);
    writeFileSync(screenshotPath, png);
  } catch (error) {
    shotError = error instanceof Error ? error.message : String(error);
  }

  const ready = await readyPromise;
  const childExit = await killShell(child);
  await new Promise((r) => setTimeout(r, 2000));
  return {
    generation,
    pid: child.pid,
    ready,
    shotError,
    screenshotPath,
    screenshotSha256: existsSync(screenshotPath) ? sha256File(screenshotPath) : null,
    cdpPage: cdp?.page ? { title: cdp.page.title, url: cdp.page.url, type: cdp.page.type } : null,
    childExit,
    isolated: { home, baseDir },
    stdoutTail: stdout.slice(-4000),
    stderrTail: stderr.slice(-4000),
  };
}

rmSync(scratch, { recursive: true, force: true });
rmSync(evidenceDir, { recursive: true, force: true });
mkdirSync(appDataRoot, { recursive: true });
mkdirSync(seedsDir, { recursive: true });
mkdirSync(evidenceDir, { recursive: true });
mkdirSync(dirname(workflowStatePath), { recursive: true });
writeFileSync(
  workflowStatePath,
  `${JSON.stringify(
    {
      schema_version: "workflow_state_v0",
      workflow_version: 1,
      revision: 0,
      projects: [],
      agent_adapters: [],
      workflows: [],
      nodes: [],
      edges: [],
      work_items: [],
      artifacts: [],
      reviews: [],
      workflow_node_session_bindings: [],
      workflow_node_dispatches: [],
      capabilities: [],
      harness_resources: [],
      audit_events: [
        {
          event_id: "audit:knowledge-vault:notes-private-secret-plan-md:cb1337fa55fd:1787180104594",
          event_type: "knowledge_workspace_markdown_created",
          target_ref: "notes/private/secret-plan.md",
          created_at: "1787180104594",
        },
      ],
    },
    null,
    2,
  )}\n`,
);

if (process.env.F3_S03_PROJECTS === "1") {
  writeFileSync(
    join(appDataRoot, "m1-ordinary-project-identity-source-v1.json"),
    `${JSON.stringify(
      {
        schema_version: "m1.ordinary-project-identity-source.v1",
        source_id: "syn-f3s03-isolated-source",
        source_revision: 1,
        projects: [
          {
            entry_id: "syn-f3s03-project-entry",
            mode: "create",
            source_ref: "syn-f3s03-project-source",
            exact_alias: "syn-f3s03-project",
          },
        ],
      },
      null,
      2,
    )}\n`,
  );
}

// Exact leftover F2C01R01 probe seed bytes (not a search, not a client default).
writeFileSync(indexSeedPath, '{"projects":[]}');
writeFileSync(tasksSeedPath, "# F2C01R01 probe tasks\n");

const observedAt = Date.now() - 5000;
const register = {
  member_id: "member_f2a01_shell",
  display_name_ref: "display-name:member_f2a01_shell",
  identity_evidence: {
    kind: "EXPLICIT_IDENTITY_CONTRACT",
    contract_kind: "syn.m6.org.stable-member-identity/v1",
    identity_contract_ref: "identity-contract:member_f2a01_shell",
    source_record_ref: "identity-source:member_f2a01_shell",
    source_revision: 1,
    observed_at: observedAt,
    explicit_human_command: true,
  },
  scope_assignments: [],
  role_assignments: [],
  capability_permission_refs: [],
  memory_refs: [],
  contact_bindings: [],
  idempotency_key: "register-member-f2a01-shell",
};
const externalRefs = [
  { kind: "thread_id", value: "shell-thread-f2a01" },
  { kind: "desktop_id", value: "shell-desktop-f2a01" },
  { kind: "pairing_id", value: "shell-pairing-f2a01" },
];

mark("scratch-prepared", {
  appDataRoot,
  indexSeedPath,
  tasksSeedPath,
  coreBinary,
  coreBinarySha256: sha256File(coreBinary),
});

const gen1 = await runGeneration(1, register, externalRefs);
if (gen1.shotError) {
  writeFailure("generation-1 page or screenshot probe failed", { gen1 });
  process.exit(1);
}
if (!gen1.ready?.ok) {
  writeFailure("generation-1 probe failed", { gen1 });
  process.exit(1);
}

const gen2 = await runGeneration(2, register, externalRefs);
if (gen2.shotError) {
  writeFailure("generation-2 page or screenshot probe failed", { gen1, gen2 });
  process.exit(1);
}
if (!gen2.ready?.ok) {
  writeFailure("generation-2 probe failed", { gen1, gen2 });
  process.exit(1);
}

const identity1 = JSON.parse(readFileSync(join(evidenceDir, "gen1-identity.json"), "utf8"));
const identity2 = JSON.parse(readFileSync(join(evidenceDir, "gen2-identity.json"), "utf8"));
const record1 = identity1.register_record;
const record2 = identity2.register_record;
const recordMatch = stableStringify(record1) === stableStringify(record2);
const secretaryMatch =
  stableStringify(identity1.secretary) === stableStringify(identity2.secretary);
const globalMatch =
  stableStringify(identity1.global_supervisor) === stableStringify(identity2.global_supervisor);
const replayed = identity2.register_receipt?.replayed === true;

const receipt = {
  ok:
    Boolean(gen1.ready?.ok) &&
    Boolean(gen2.ready?.ok) &&
    !gen1.shotError &&
    !gen2.shotError &&
    existsSync(gen1.screenshotPath) &&
    existsSync(gen2.screenshotPath) &&
    replayed &&
    recordMatch &&
    secretaryMatch &&
    globalMatch,
  coreBinary,
  coreBinarySha256: sha256File(coreBinary),
  appDataRoot,
  indexSeedSha256: sha256File(indexSeedPath),
  tasksSeedSha256: sha256File(tasksSeedPath),
  member_id: register.member_id,
  idempotency_key: register.idempotency_key,
  comparisons: {
    replayed,
    recordMatch,
    recordSha256: { gen1: sha256Json(record1), gen2: sha256Json(record2) },
    secretaryMatch,
    globalMatch,
  },
  generations: { 1: stripLogs(gen1), 2: stripLogs(gen2) },
  timeline,
};

writeFileSync(join(evidenceDir, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`);
writeFileSync(join(evidenceDir, "launcher-receipt.json"), `${JSON.stringify(receipt, null, 2)}\n`);
console.log(JSON.stringify(receipt, null, 2));
process.exit(receipt.ok ? 0 : 1);

function stripLogs(generation) {
  const { stdoutTail: _stdoutTail, stderrTail: _stderrTail, ...rest } = generation;
  return rest;
}

function writeFailure(message, extra) {
  const failureReceipt = {
    ok: false,
    receipt_kind: "failure",
    message,
    cdp_fetch_timeout_ms: cdpFetchTimeoutMs,
    cdp_fetch_retry_limit: cdpFetchRetryLimit,
    ...extra,
    timeline,
  };
  mkdirSync(evidenceDir, { recursive: true });
  writeFileSync(
    join(evidenceDir, "launcher-receipt.json"),
    `${JSON.stringify(failureReceipt, null, 2)}\n`,
  );
  writeFileSync(
    join(evidenceDir, "failure-receipt.json"),
    `${JSON.stringify(failureReceipt, null, 2)}\n`,
  );
  writeFileSync(join(evidenceDir, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`);
  console.error(message);
  console.log(JSON.stringify(failureReceipt, null, 2));
}

function errorDetails(error) {
  return error instanceof Error ? error.message : String(error);
}

function positiveInteger(value, fallback) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

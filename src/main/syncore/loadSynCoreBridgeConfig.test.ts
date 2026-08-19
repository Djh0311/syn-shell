import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { F2_APP_DATA_ROOT_LAST_COMPONENT } from "@/shared/contracts/f2-shell-core-bridge";
import { loadSynCoreBridgeConfigFromEnv } from "./loadSynCoreBridgeConfig";

function makeExplicitFiles() {
  const root = mkdtempSync(join(tmpdir(), "syn-core-config-"));
  const appDataRoot = join(root, F2_APP_DATA_ROOT_LAST_COMPONENT);
  mkdirSync(appDataRoot);
  const coreBinaryPath = join(root, "core-bin");
  const indexSeedPath = join(root, "index-seed.json");
  const tasksSeedPath = join(root, "tasks-seed.md");
  writeFileSync(coreBinaryPath, "x");
  writeFileSync(indexSeedPath, "{}\n");
  writeFileSync(tasksSeedPath, "# seed\n");
  return { coreBinaryPath, appDataRoot, indexSeedPath, tasksSeedPath };
}

describe("loadSynCoreBridgeConfigFromEnv", () => {
  it("returns null when no Syn-core env is set", () => {
    expect(loadSynCoreBridgeConfigFromEnv({})).toBeNull();
  });

  it("fails closed on a partial set", () => {
    expect(() =>
      loadSynCoreBridgeConfigFromEnv({
        SYN_CORE_BINARY: "/tmp/only-one",
      }),
    ).toThrow(/partial/);
  });

  it("accepts a complete explicit set and rejects a wrong last component", () => {
    const files = makeExplicitFiles();
    const env = {
      SYN_CORE_BINARY: files.coreBinaryPath,
      SYN_CORE_APP_DATA_ROOT: files.appDataRoot,
      SYN_CORE_INDEX_SEED: files.indexSeedPath,
      SYN_CORE_TASKS_SEED: files.tasksSeedPath,
      SYN_CORE_ROLE_SESSION_PROJECT_LOCATOR: "project:f2-core-provisioned",
    };
    const loaded = loadSynCoreBridgeConfigFromEnv(env);
    expect(loaded).toEqual({
      coreBinaryPath: files.coreBinaryPath,
      appDataRoot: files.appDataRoot,
      indexSeedPath: files.indexSeedPath,
      tasksSeedPath: files.tasksSeedPath,
      roleSessionProjectLocator: "project:f2-core-provisioned",
    });

    const wrongRoot = join(files.appDataRoot, "..", "wrong-name");
    mkdirSync(wrongRoot, { recursive: true });
    expect(() =>
      loadSynCoreBridgeConfigFromEnv({
        ...env,
        SYN_CORE_APP_DATA_ROOT: wrongRoot,
      }),
    ).toThrow(/last component/);
  });
});

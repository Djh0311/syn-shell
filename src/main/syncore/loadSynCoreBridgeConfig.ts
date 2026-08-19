import { existsSync, statSync } from "node:fs";
import { basename, isAbsolute } from "node:path";
import {
  F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS,
  F2_APP_DATA_ROOT_LAST_COMPONENT,
} from "@/shared/contracts/f2-shell-core-bridge";

export const SYN_CORE_BINARY_ENV = "SYN_CORE_BINARY";
export const SYN_CORE_APP_DATA_ROOT_ENV = "SYN_CORE_APP_DATA_ROOT";
export const SYN_CORE_INDEX_SEED_ENV = "SYN_CORE_INDEX_SEED";
export const SYN_CORE_TASKS_SEED_ENV = "SYN_CORE_TASKS_SEED";
export const SYN_CORE_ROLE_SESSION_PROJECT_LOCATOR_ENV = "SYN_CORE_ROLE_SESSION_PROJECT_LOCATOR";
export const SYN_CORE_MAX_REQUEST_TIMEOUT_MS_ENV = "SYN_CORE_MAX_REQUEST_TIMEOUT_MS";

export const SYN_CORE_REQUIRED_ENV_KEYS = [
  SYN_CORE_BINARY_ENV,
  SYN_CORE_APP_DATA_ROOT_ENV,
  SYN_CORE_INDEX_SEED_ENV,
  SYN_CORE_TASKS_SEED_ENV,
  SYN_CORE_ROLE_SESSION_PROJECT_LOCATOR_ENV,
] as const;

export interface SynCoreBridgeConfig {
  coreBinaryPath: string;
  appDataRoot: string;
  indexSeedPath: string;
  tasksSeedPath: string;
  roleSessionProjectLocator: string;
  maxRequestTimeoutMs?: number;
}

function readTrimmed(env: NodeJS.ProcessEnv, key: string): string | undefined {
  const raw = env[key];
  if (raw === undefined) return undefined;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function hasControlChars(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    if (value.charCodeAt(index) < 0x20) {
      return true;
    }
  }
  return false;
}

function requireAbsoluteExisting(label: string, value: string, kind: "file" | "directory"): string {
  if (!isAbsolute(value)) {
    throw new Error(`${label} must be an absolute path`);
  }
  if (!existsSync(value)) {
    throw new Error(`${label} does not exist`);
  }
  const stat = statSync(value);
  if (kind === "directory" && !stat.isDirectory()) {
    throw new Error(`${label} must be an existing directory`);
  }
  if (kind === "file" && !stat.isFile()) {
    throw new Error(`${label} must be an existing file`);
  }
  return value;
}

/**
 * Load explicit Syn-core bridge config from the process environment.
 * Missing the whole set returns null (ordinary launches do not start the bridge).
 * A partial set fails closed. There is no search and no built-in path default.
 */
export function loadSynCoreBridgeConfigFromEnv(
  env: NodeJS.ProcessEnv = process.env,
): SynCoreBridgeConfig | null {
  const present = SYN_CORE_REQUIRED_ENV_KEYS.filter((key) => readTrimmed(env, key) !== undefined);
  if (present.length === 0) {
    return null;
  }
  if (present.length !== SYN_CORE_REQUIRED_ENV_KEYS.length) {
    const missing = SYN_CORE_REQUIRED_ENV_KEYS.filter((key) => !present.includes(key));
    throw new Error(
      `Syn-core bridge config is partial; missing ${missing.join(", ")}. All five required values must be explicit.`,
    );
  }

  const coreBinaryPath = requireAbsoluteExisting(
    SYN_CORE_BINARY_ENV,
    readTrimmed(env, SYN_CORE_BINARY_ENV)!,
    "file",
  );
  const appDataRoot = requireAbsoluteExisting(
    SYN_CORE_APP_DATA_ROOT_ENV,
    readTrimmed(env, SYN_CORE_APP_DATA_ROOT_ENV)!,
    "directory",
  );
  if (basename(appDataRoot) !== F2_APP_DATA_ROOT_LAST_COMPONENT) {
    throw new Error(
      `${SYN_CORE_APP_DATA_ROOT_ENV} last component must be ${F2_APP_DATA_ROOT_LAST_COMPONENT}`,
    );
  }
  const indexSeedPath = requireAbsoluteExisting(
    SYN_CORE_INDEX_SEED_ENV,
    readTrimmed(env, SYN_CORE_INDEX_SEED_ENV)!,
    "file",
  );
  const tasksSeedPath = requireAbsoluteExisting(
    SYN_CORE_TASKS_SEED_ENV,
    readTrimmed(env, SYN_CORE_TASKS_SEED_ENV)!,
    "file",
  );
  const roleSessionProjectLocator = readTrimmed(env, SYN_CORE_ROLE_SESSION_PROJECT_LOCATOR_ENV)!;
  if (hasControlChars(roleSessionProjectLocator)) {
    throw new Error(`${SYN_CORE_ROLE_SESSION_PROJECT_LOCATOR_ENV} must be control-free`);
  }

  const timeoutRaw = readTrimmed(env, SYN_CORE_MAX_REQUEST_TIMEOUT_MS_ENV);
  if (timeoutRaw === undefined) {
    return {
      coreBinaryPath,
      appDataRoot,
      indexSeedPath,
      tasksSeedPath,
      roleSessionProjectLocator,
    };
  }
  const maxRequestTimeoutMs = Number(timeoutRaw);
  if (
    !Number.isInteger(maxRequestTimeoutMs) ||
    maxRequestTimeoutMs < 1 ||
    maxRequestTimeoutMs > F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS
  ) {
    throw new Error(
      `${SYN_CORE_MAX_REQUEST_TIMEOUT_MS_ENV} must be an integer in 1..${F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS}`,
    );
  }
  return {
    coreBinaryPath,
    appDataRoot,
    indexSeedPath,
    tasksSeedPath,
    roleSessionProjectLocator,
    maxRequestTimeoutMs,
  };
}

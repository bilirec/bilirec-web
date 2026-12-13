import { isAxiosError } from "axios";
import type { LoginResponse, ServerVersionResult } from "./types";

/** Response was HTTP 2xx but is not a working bilirec API. */
export class BackendUnreachableError extends Error {
  constructor(message = "Not a bilirec backend") {
    super(message);
    this.name = "BackendUnreachableError";
  }
}

export function isLoginResponse(data: unknown): data is LoginResponse {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }
  const body = data as Record<string, unknown>;
  return typeof body.user === "string" && typeof body.role === "string";
}

export function isServerVersionResult(data: unknown): data is ServerVersionResult {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }
  const body = data as Record<string, unknown>;
  return (
    typeof body.current === "string" &&
    typeof body.url === "string" &&
    typeof body.checked === "boolean"
  );
}

export function isRoomIdList(data: unknown): data is number[] {
  return (
    Array.isArray(data) &&
    data.every((id) => typeof id === "number" && Number.isFinite(id))
  );
}

/** Oldest backend that can still start, stop, and list recordings with this web app. */
const MIN_RECORDING_BACKEND = [0, 3, 0] as const

/**
 * True when current is a semver strictly below v0.3.0.
 * Empty or non-semver strings (local dev builds) are allowed.
 */
export function isBackendBelowMinRecording(current: string | undefined): boolean {
  const match = (current ?? "").trim().replace(/^v/i, "").match(/^(\d+)\.(\d+)\.(\d+)/)
  if (!match) return false
  const parts = [Number(match[1]), Number(match[2]), Number(match[3])]
  for (let i = 0; i < 3; i++) {
    if (parts[i] !== MIN_RECORDING_BACKEND[i]) {
      return parts[i] < MIN_RECORDING_BACKEND[i]
    }
  }
  return false
}

/** Connected backend cannot perform basic recording with this web app. */
export class BackendTooOldError extends Error {
  readonly current: string
  readonly missingVersion: boolean
  readonly releaseUrl: string

  constructor(current: string, missingVersion: boolean, releaseUrl = "") {
    super("backend below minimum recording version")
    this.name = "BackendTooOldError"
    this.current = current
    this.missingVersion = missingVersion
    this.releaseUrl = releaseUrl
  }
}

export function getHttpStatus(error: unknown): number | undefined {
  if (isAxiosError(error)) {
    return error.response?.status;
  }
  return undefined;
}

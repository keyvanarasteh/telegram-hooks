/**
 * Shared, rune-free helpers for the hooks package.
 */
import { getWebApp, type TelegramWebApp } from "@tgstack/telegram-client/types";
import { isMethodSupported, type VersionGatedMethod } from "@tgstack/telegram-client/version";

/**
 * Capability probe: client version gate + WebApp presence + optional
 * object-level presence (e.g. `app.CloudStorage`). Outside Telegram the
 * version falls back to "6.0", so version gating alone already fails closed.
 */
export function hookSupported(
  method: VersionGatedMethod,
  present?: (app: TelegramWebApp) => unknown
): boolean {
  if (!isMethodSupported(method)) return false;
  const app = getWebApp();
  if (!app) return false;
  return present ? Boolean(present(app)) : true;
}

/** Telegram callbacks hand over strings where typings promise `Error`. */
export function toError(value: unknown): Error {
  if (value instanceof Error) return value;
  if (typeof value === "string") return new Error(value);
  return new Error(String(value));
}

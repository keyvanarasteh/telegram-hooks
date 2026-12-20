// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useQRScanner } from "../src/qr-scanner.svelte.ts";
import { disposeHooks, installFakeWebApp, removeFakeWebApp, spawnHook, type FakeWebApp } from "./helpers";

interface QRRecorder {
  lastText: string | null;
  closeCalls: number;
  scan(text: string): boolean | void;
  install(app: Record<string, unknown>): void;
}

function installRecorder(): { app: FakeWebApp; qr: QRRecorder } {
  const qr: QRRecorder = {
    lastText: null,
    closeCalls: 0,
    scan(text) {
      throw new Error("no popup shown");
    },
    install(app: Record<string, unknown>) {
      app.showScanQrPopup = (_params: unknown, cb?: (text: string) => boolean | void) => {
        qr.scan = (text) => cb?.(text);
      };
      app.closeScanQrPopup = () => {
        qr.closeCalls++;
      };
    },
  };
  const overrides: Record<string, unknown> = {};
  qr.install(overrides);
  const app = installFakeWebApp(overrides);
  return { app, qr };
}

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useQRScanner", () => {
  it("opens the popup and closes when onScan returns true", async () => {
    const { qr } = installRecorder();
    const hook = await spawnHook(() => useQRScanner());
    expect(hook.supported).toBe(true);

    hook.showScanQrPopup({ text: "Scan the code" }, () => true);
    expect(hook.open).toBe(true);

    expect(qr.scan("CODE-1")).toBe(true); // Telegram contract: true closes
    expect(hook.open).toBe(false);
  });

  it("keeps the popup open unless onScan returns exactly true", async () => {
    const { qr } = installRecorder();
    const hook = await spawnHook(() => useQRScanner());
    hook.showScanQrPopup({}, (text) => {
      return text.startsWith("KEEP") ? undefined : true;
    });

    expect(qr.scan("KEEP-1")).toBeUndefined();
    expect(hook.open).toBe(true);
    expect(qr.scan("DONE-2")).toBe(true);
    expect(hook.open).toBe(false);
  });

  it("closeScanQrPopup closes via the WebApp", async () => {
    const { app, qr } = installRecorder();
    const hook = await spawnHook(() => useQRScanner());
    hook.showScanQrPopup();
    hook.closeScanQrPopup();
    expect(qr.closeCalls).toBe(1);
    expect(hook.open).toBe(false);
    expect(app.closeScanQrPopup).toBeDefined();
  });

  it("degrades outside Telegram", async () => {
    const hook = await spawnHook(() => useQRScanner());
    expect(hook.supported).toBe(false);
    expect(() => hook.showScanQrPopup({ text: "x" }, () => true)).not.toThrow();
    expect(() => hook.closeScanQrPopup()).not.toThrow();
    expect(hook.open).toBe(false);
  });
});

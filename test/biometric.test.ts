// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useBiometricManager } from "../src/biometric.svelte.ts";
import { disposeHooks, fakeBiometric, installFakeWebApp, removeFakeWebApp, spawnHook } from "./helpers";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useBiometricManager", () => {
  it("snapshots the manager state on mount", async () => {
    installFakeWebApp({ BiometricManager: fakeBiometric() });
    const bm = await spawnHook(() => useBiometricManager());
    expect(bm.supported).toBe(true);
    expect(bm.isInited).toBe(false);
    expect(bm.isBiometricAvailable).toBe(true);
    expect(bm.biometricType).toBe("face");
    expect(bm.isAccessGranted).toBe(false);
    expect(bm.isBiometricTokenSaved).toBe(false);
    expect(bm.deviceId).toBe("device-1");
  });

  it("init resolves true and refreshes the snapshot", async () => {
    installFakeWebApp({ BiometricManager: fakeBiometric() });
    const bm = await spawnHook(() => useBiometricManager());
    expect(await bm.init()).toBe(true);
    expect(bm.isInited).toBe(true);
  });

  it("requestAccess resolves granted and refreshes the snapshot", async () => {
    installFakeWebApp({ BiometricManager: fakeBiometric() });
    const bm = await spawnHook(() => useBiometricManager());
    expect(await bm.requestAccess("Sign transactions")).toBe(true);
    expect(bm.isAccessRequested).toBe(true);
    expect(bm.isAccessGranted).toBe(true);
  });

  it("authenticate resolves success + token", async () => {
    installFakeWebApp({ BiometricManager: fakeBiometric() });
    const bm = await spawnHook(() => useBiometricManager());
    expect(await bm.authenticate("Unlock")).toEqual({ success: true, token: "token-1" });
  });

  it("updateBiometricToken resolves updated and refreshes the snapshot", async () => {
    installFakeWebApp({ BiometricManager: fakeBiometric() });
    const bm = await spawnHook(() => useBiometricManager());
    expect(await bm.updateBiometricToken("secret-token")).toBe(true);
    expect(bm.isBiometricTokenSaved).toBe(true);
  });

  it("openSettings passes through", async () => {
    const fm = fakeBiometric();
    installFakeWebApp({ BiometricManager: fm });
    const bm = await spawnHook(() => useBiometricManager());
    bm.openSettings();
    expect(fm.openSettingsCalls).toBe(1);
  });

  it("degrades outside Telegram", async () => {
    const bm = await spawnHook(() => useBiometricManager());
    expect(bm.supported).toBe(false);
    expect(bm.isBiometricAvailable).toBe(false);
    expect(bm.biometricType).toBe("unknown");
    expect(bm.deviceId).toBe("");
    expect(await bm.init()).toBe(false);
    expect(await bm.requestAccess()).toBe(false);
    expect(await bm.authenticate()).toEqual({ success: false, token: undefined });
    expect(await bm.updateBiometricToken("t")).toBe(false);
    expect(() => bm.openSettings()).not.toThrow();
  });
});

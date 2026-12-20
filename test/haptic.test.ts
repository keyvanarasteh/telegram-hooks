// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useHapticFeedback } from "../src/haptic.svelte.ts";
import { disposeHooks, fakeHaptic, installFakeWebApp, removeFakeWebApp, spawnHook } from "./helpers";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useHapticFeedback", () => {
  it("maps every shortcut to the WebApp HapticFeedback calls", async () => {
    const app = installFakeWebApp();
    const haptic = await spawnHook(() => useHapticFeedback());
    haptic.impactLight();
    haptic.impactMedium();
    haptic.impactHeavy();
    haptic.impactRigid();
    haptic.impactSoft();
    haptic.notificationSuccess();
    haptic.notificationWarning();
    haptic.notificationError();
    haptic.selectionChanged();

    const calls = (app.HapticFeedback as unknown as { calls: string[] }).calls;
    expect(calls).toEqual([
      "impact:light",
      "impact:medium",
      "impact:heavy",
      "impact:rigid",
      "impact:soft",
      "notification:success",
      "notification:warning",
      "notification:error",
      "selection",
    ]);
  });

  it("no-ops outside Telegram", async () => {
    const haptic = await spawnHook(() => useHapticFeedback());
    expect(() => {
      haptic.impactLight();
      haptic.notificationError();
      haptic.selectionChanged();
    }).not.toThrow();
  });
});

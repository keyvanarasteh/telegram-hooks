// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useFullscreen } from "../src/fullscreen.svelte.ts";
import { disposeHooks, installFakeWebApp, removeFakeWebApp, spawnHook, type FakeWebApp } from "./helpers";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useFullscreen", () => {
  it("reflects the initial state and request/exit calls through", async () => {
    let requested = false;
    let exited = false;
    const app = installFakeWebApp({
      isFullscreen: true,
      requestFullscreen: () => {
        requested = true;
      },
      exitFullscreen: () => {
        exited = true;
      },
    });
    const hook = await spawnHook(() => useFullscreen());
    expect(hook.supported).toBe(true);
    expect(hook.isFullscreen).toBe(true);
    hook.requestFullscreen();
    hook.exitFullscreen();
    expect(requested).toBe(true);
    expect(exited).toBe(true);
    expect(app.__hub.count("fullscreenChanged")).toBe(1);
  });

  it("tracks the fullscreenChanged event", async () => {
    const app = installFakeWebApp({ isFullscreen: false }) as FakeWebApp & { isFullscreen: boolean };
    const hook = await spawnHook(() => useFullscreen());
    expect(hook.isFullscreen).toBe(false);

    app.isFullscreen = true;
    app.__hub.fire("fullscreenChanged");
    expect(hook.isFullscreen).toBe(true);
  });

  it("degrades outside Telegram", async () => {
    const hook = await spawnHook(() => useFullscreen());
    expect(hook.supported).toBe(false);
    expect(hook.isFullscreen).toBe(false);
    expect(() => hook.requestFullscreen()).not.toThrow();
    expect(() => hook.exitFullscreen()).not.toThrow();
  });
});

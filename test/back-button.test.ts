// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useBackButton } from "../src/back-button.svelte.ts";
import { useSettingsButton } from "../src/settings-button.svelte.ts";
import { disposeHooks, installFakeWebApp, removeFakeWebApp, spawnHook, tick } from "./helpers";
import { reactive } from "./reactive.svelte.ts";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useBackButton", () => {
  it("wires the click handler and shows the button while mounted", async () => {
    const app = installFakeWebApp();
    const hook = await spawnHook(() => useBackButton({ onClick: () => undefined }));
    expect(hook.supported).toBe(true);
    expect(app.BackButton.showCalls).toBe(1);
    expect(app.BackButton.handlers).toHaveLength(1);
    expect(hook.isVisible).toBe(true);
  });

  it("delivers clicks and unhides + unwires on dispose", async () => {
    const app = installFakeWebApp();
    let clicks = 0;
    const hook = await spawnHook(() => useBackButton({ onClick: () => clicks++ }));
    app.BackButton.click();
    expect(clicks).toBe(1);

    disposeHooks();
    app.BackButton.click();
    expect(clicks).toBe(1); // handler removed
    expect(app.BackButton.hideCalls).toBeGreaterThanOrEqual(1);
    expect(hook.isVisible).toBe(false);
  });

  it("hides on unmount like the React source", async () => {
    const app = installFakeWebApp();
    await spawnHook(() => useBackButton());
    const hidesBefore = app.BackButton.hideCalls;
    disposeHooks();
    expect(app.BackButton.hideCalls).toBeGreaterThan(hidesBefore);
  });

  it("honors visible: false", async () => {
    const app = installFakeWebApp();
    const hook = await spawnHook(() => useBackButton({ visible: false }));
    expect(app.BackButton.showCalls).toBe(0);
    expect(app.BackButton.hideCalls).toBe(1);
    expect(hook.isVisible).toBe(false);
  });

  it("re-wires when a reactive onClick changes", async () => {
    const app = installFakeWebApp();
    const seen: string[] = [];
    const options = reactive({ onClick: () => seen.push("first") });
    await spawnHook(() => useBackButton(options));
    expect(app.BackButton.handlers).toHaveLength(1);

    options.onClick = () => seen.push("second");
    await tick();
    expect(app.BackButton.handlers).toHaveLength(1); // old one replaced, not stacked

    app.BackButton.click();
    expect(seen).toEqual(["second"]);
  });

  it("degrades outside Telegram", async () => {
    const hook = await spawnHook(() => useBackButton({ onClick: () => undefined }));
    expect(hook.supported).toBe(false);
    expect(() => hook.show()).not.toThrow();
    expect(() => hook.hide()).not.toThrow();
    expect(hook.isVisible).toBe(false);
  });

  it("gates on the client version", async () => {
    installFakeWebApp({ version: "6.0" });
    const hook = await spawnHook(() => useBackButton());
    expect(hook.supported).toBe(false);
  });
});

describe("useSettingsButton", () => {
  it("wires and shows the settings button, hides on dispose", async () => {
    const app = installFakeWebApp();
    let clicks = 0;
    const hook = await spawnHook(() => useSettingsButton({ onClick: () => clicks++ }));
    expect(hook.supported).toBe(true);
    expect(app.SettingsButton.showCalls).toBe(1);
    app.SettingsButton.click();
    expect(clicks).toBe(1);
    disposeHooks();
    app.SettingsButton.click();
    expect(clicks).toBe(1);
    expect(hook.isVisible).toBe(false);
  });

  it("honors visible: false", async () => {
    const app = installFakeWebApp();
    await spawnHook(() => useSettingsButton({ visible: false }));
    expect(app.SettingsButton.showCalls).toBe(0);
    expect(app.SettingsButton.hideCalls).toBe(1);
  });

  it("degrades outside Telegram", async () => {
    const hook = await spawnHook(() => useSettingsButton());
    expect(hook.supported).toBe(false);
    expect(() => hook.show()).not.toThrow();
  });
});

// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useMainButton } from "../src/main-button.svelte.ts";
import { disposeHooks, installFakeWebApp, removeFakeWebApp, spawnHook, tick } from "./helpers";
import { reactive } from "./reactive.svelte.ts";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useMainButton", () => {
  it("applies text, colors, state and click handler on mount", async () => {
    const app = installFakeWebApp();
    let clicks = 0;
    const hook = await spawnHook(() =>
      useMainButton({
        text: "Pay",
        color: "#2d6df6",
        textColor: "#ffffff",
        isVisible: true,
        isActive: false,
        onClick: () => clicks++,
      }),
    );
    expect(hook.supported).toBe(true);
    const btn = app.MainButton;
    expect(btn.text).toBe("Pay");
    expect(btn.color).toBe("#2d6df6");
    expect(btn.textColor).toBe("#ffffff");
    expect(btn.isVisible).toBe(true);
    expect(btn.isActive).toBe(false);
    btn.click();
    expect(clicks).toBe(1);
  });

  it("re-applies options when a reactive object changes", async () => {
    const app = installFakeWebApp();
    const options = reactive({ text: "Save", isVisible: true });
    await spawnHook(() => useMainButton(options));
    expect(app.MainButton.text).toBe("Save");

    options.text = "Saving…";
    options.isVisible = false;
    await tick();
    expect(app.MainButton.text).toBe("Saving…");
    expect(app.MainButton.isVisible).toBe(false);
  });

  it("unwires the handler and hides on dispose", async () => {
    const app = installFakeWebApp();
    let clicks = 0;
    await spawnHook(() => useMainButton({ text: "Go", isVisible: true, onClick: () => clicks++ }));
    disposeHooks();
    app.MainButton.click();
    expect(clicks).toBe(0);
    expect(app.MainButton.isVisible).toBe(false);
  });

  it("passes progress calls through", async () => {
    const app = installFakeWebApp();
    const hook = await spawnHook(() => useMainButton({ text: "Go", isVisible: true }));
    hook.showProgress(true);
    expect(app.MainButton.isProgressVisible).toBe(true);
    expect(app.MainButton.lastLeaveActive).toBe(true);
    expect(hook.isProgressVisible).toBe(true);
    hook.hideProgress();
    expect(app.MainButton.isProgressVisible).toBe(false);
  });

  it("degrades outside Telegram", async () => {
    const hook = await spawnHook(() => useMainButton({ text: "Go", isVisible: true }));
    expect(hook.supported).toBe(false);
    expect(() => hook.showProgress()).not.toThrow();
    expect(() => hook.hideProgress()).not.toThrow();
    expect(hook.text).toBe("");
  });
});

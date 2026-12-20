// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useThemeParams } from "../src/theme-params.svelte.ts";
import { disposeHooks, installFakeWebApp, removeFakeWebApp, spawnHook } from "./helpers";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useThemeParams", () => {
  it("maps themeParams with the source's fallbacks", async () => {
    installFakeWebApp({
      themeParams: { bg_color: "#112233", hint_color: "" },
    });
    const theme = await spawnHook(() => useThemeParams());
    expect(theme.colorScheme).toBe("light");
    expect(theme.bgColor).toBe("#112233");
    expect(theme.hintColor).toBe("#999999"); // empty → default
    expect(theme.textColor).toBe("#000000"); // missing → default
    expect(theme.buttonColor).toBe("#2481cc");
    expect(theme.headerBgColor).toBe(""); // optional param absent → ""
    expect(theme.supported).toBe(true);
  });

  it("falls back outside Telegram", async () => {
    const theme = await spawnHook(() => useThemeParams());
    expect(theme.supported).toBe(false);
    expect(theme.colorScheme).toBe("light");
    expect(theme.bgColor).toBe("#ffffff");
    expect(theme.secondaryBgColor).toBe("#f4f4f5");
  });

  it("updates on the themeChanged event", async () => {
    const app = installFakeWebApp();
    const theme = await spawnHook(() => useThemeParams());
    expect(theme.bgColor).toBe("#112233");

    const params = app.themeParams as Record<string, string>;
    params.bg_color = "#ff0000";
    params.text_color = "#00ff00";
    app.__hub.fire("themeChanged");
    expect(theme.bgColor).toBe("#ff0000");
    expect(theme.textColor).toBe("#00ff00");
  });

  it("stops listening when disposed", async () => {
    const app = installFakeWebApp();
    await spawnHook(() => useThemeParams());
    expect(app.__hub.count("themeChanged")).toBe(1);
    disposeHooks();
    expect(app.__hub.count("themeChanged")).toBe(0);
  });
});

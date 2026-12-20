// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useCloudStorage } from "../src/cloud-storage.svelte.ts";
import { disposeHooks, fakeCloudStorage, installFakeWebApp, removeFakeWebApp, spawnHook } from "./helpers";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useCloudStorage", () => {
  it("round-trips set/get", async () => {
    installFakeWebApp({ CloudStorage: fakeCloudStorage() });
    const storage = await spawnHook(() => useCloudStorage());
    expect(storage.supported).toBe(true);
    expect(storage.loading).toBe(false);

    expect(await storage.setItem("tea", "oolong")).toBe(true);
    expect(storage.loading).toBe(false);
    expect(await storage.getItem("tea")).toBe("oolong");
    expect(await storage.getItem("missing")).toBeNull();
  });

  it("reports errors and resolves the source's fallbacks", async () => {
    const store = fakeCloudStorage();
    installFakeWebApp({ CloudStorage: store });
    const storage = await spawnHook(() => useCloudStorage());

    store.failNextGet("KV_STORE_OUT_OF_SPACE");
    expect(await storage.getItem("tea")).toBeNull();
    expect(storage.loading).toBe(false);
    expect(storage.error?.message).toBe("KV_STORE_OUT_OF_SPACE");

    store.failNextSet({ message: "boom" });
    expect(await storage.setItem("tea", "x")).toBe(false);
    expect(storage.error?.message).toBe("[object Object]"); // plain object → String()
  });

  it("falls back for getKeys/removeItems when the client lacks them", async () => {
    installFakeWebApp({
      CloudStorage: {
        setItem: () => undefined,
        getItem: (_k: string, cb: (e: unknown, v?: string) => void) => cb(undefined, ""),
        removeItem: (_k: string, cb?: (e?: unknown) => void) => cb?.(),
      },
    });
    const storage = await spawnHook(() => useCloudStorage());
    expect(await storage.getKeys()).toEqual([]);
    expect(await storage.removeItems(["a"])).toBe(true);
    expect(await storage.removeItem("a")).toBe(true);
  });

  it("getKeys lists stored keys and removeItems clears them", async () => {
    installFakeWebApp({ CloudStorage: fakeCloudStorage() });
    const storage = await spawnHook(() => useCloudStorage());
    await storage.setItem("a", "1");
    await storage.setItem("b", "2");
    expect((await storage.getKeys()).sort()).toEqual(["a", "b"]);
    expect(await storage.removeItems(["a", "b"])).toBe(true);
    expect(await storage.getKeys()).toEqual([]);
  });

  it("degrades outside Telegram", async () => {
    const storage = await spawnHook(() => useCloudStorage());
    expect(storage.supported).toBe(false);
    expect(await storage.getItem("k")).toBeNull();
    expect(await storage.setItem("k", "v")).toBe(false);
    expect(await storage.getKeys()).toEqual([]);
    expect(storage.error).toBeNull();
  });
});

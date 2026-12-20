// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { useInvoice } from "../src/invoice.svelte.ts";
import { disposeHooks, installFakeWebApp, removeFakeWebApp, spawnHook } from "./helpers";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
});

describe("useInvoice", () => {
  function installRecordingInvoice() {
    const calls: { url: string; cb?: (status: "paid" | "cancelled" | "failed") => void }[] = [];
    installFakeWebApp({
      openInvoice: (url: string, cb?: (status: "paid" | "cancelled" | "failed") => void) => {
        calls.push({ url, cb });
      },
    });
    return calls;
  }

  it("builds the t.me URL from a slug and resolves the status", async () => {
    const calls = installRecordingInvoice();
    const invoice = await spawnHook(() => useInvoice());
    expect(invoice.supported).toBe(true);

    const pending = invoice.openInvoice({ slug: "mybot paying" });
    await Promise.resolve();
    expect(calls[0]?.url).toBe("https://t.me/mybot paying");
    expect(invoice.open).toBe(true);
    calls[0]?.cb?.("paid");
    expect(await pending).toBe("paid");
    expect(invoice.open).toBe(false);
    expect(invoice.lastStatus).toBe("paid");
  });

  it("uses the url as-is when provided", async () => {
    const calls = installRecordingInvoice();
    const invoice = await spawnHook(() => useInvoice());
    const pending = invoice.openInvoice({ url: "https://t.me/$demo/inv1" });
    await Promise.resolve();
    expect(calls[0]?.url).toBe("https://t.me/$demo/inv1");
    calls[0]?.cb?.("failed");
    expect(await pending).toBe("failed");
  });

  it("resolves null without a url or slug", async () => {
    const calls = installRecordingInvoice();
    const invoice = await spawnHook(() => useInvoice());
    expect(await invoice.openInvoice({})).toBeNull();
    expect(calls).toHaveLength(0);
    expect(invoice.open).toBe(false);
  });

  it("degrades outside Telegram", async () => {
    const invoice = await spawnHook(() => useInvoice());
    expect(invoice.supported).toBe(false);
    expect(await invoice.openInvoice({ slug: "x" })).toBeNull();
    expect(invoice.open).toBe(false);
  });
});

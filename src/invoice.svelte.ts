/**
 * useInvoice — open a Telegram invoice by URL or slug.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/useInvoice.ts`;
 * the `onStatus` callback became the Promise's resolved value, and the
 * "URL or slug is required" console error became a `null` resolution
 * (packages don't log).
 */
import { getWebApp, type InvoiceStatus } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export function useInvoice() {
  const supported = hookSupported("openInvoice", (app) => app.openInvoice);
  const state = $state<{ open: boolean; lastStatus: InvoiceStatus | null }>({
    open: false,
    lastStatus: null,
  });

  /** Resolves the final status; null when there was no URL/slug or no WebApp. */
  function openInvoice(params: { url?: string; slug?: string }): Promise<InvoiceStatus | null> {
    const app = getWebApp();
    const url = params.url || (params.slug ? `https://t.me/${params.slug}` : "");
    if (!app?.openInvoice || !supported || !url) return Promise.resolve(null);
    state.open = true;
    return new Promise((resolve) => {
      app.openInvoice(url, (status) => {
        state.open = false;
        state.lastStatus = status;
        resolve(status);
      });
    });
  }

  return {
    supported,
    get open() {
      return state.open;
    },
    get lastStatus() {
      return state.lastStatus;
    },
    openInvoice,
  };
}

/**
 * useQRScanner — showScanQrPopup / closeScanQrPopup with an `open` flag.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/useQRScanner.ts`.
 * The source auto-closed the popup after every scan (its callback always
 * returned true); here the Telegram contract is explicit — `onScan` returning
 * exactly `true` closes the popup, anything else keeps it open for the next scan.
 */
import { getWebApp } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export interface UseQRScannerOptions {
  text?: string;
}

export function useQRScanner() {
  const supported = hookSupported("showScanQrPopup", (app) => app.showScanQrPopup);
  const state = $state({ open: false });

  function showScanQrPopup(
    params: UseQRScannerOptions = {},
    onScan?: (text: string) => boolean | void
  ): void {
    const app = getWebApp();
    if (!app?.showScanQrPopup || !supported) return;
    state.open = true;
    app.showScanQrPopup(params, (text) => {
      const shouldClose = onScan?.(text) === true;
      if (shouldClose) state.open = false;
      return shouldClose ? true : undefined;
    });
  }

  function closeScanQrPopup(): void {
    state.open = false;
    getWebApp()?.closeScanQrPopup();
  }

  return {
    supported,
    get open() {
      return state.open;
    },
    showScanQrPopup,
    closeScanQrPopup,
  };
}

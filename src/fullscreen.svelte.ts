/**
 * useFullscreen — reactive `isFullscreen` + request/exit (Bot API 8.0+).
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/useFullscreen.ts`
 * (useState + useEffect listener → `$state` + `$effect` on `fullscreenChanged`).
 */
import { getWebApp } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export function useFullscreen() {
  const supported = hookSupported("requestFullscreen", (app) => app.requestFullscreen);
  const state = $state({ isFullscreen: !!getWebApp()?.isFullscreen });

  $effect(() => {
    const app = getWebApp();
    if (!app) return;
    const sync = () => {
      state.isFullscreen = !!app.isFullscreen;
    };
    app.onEvent("fullscreenChanged", sync);
    return () => app.offEvent("fullscreenChanged", sync);
  });

  return {
    supported,
    get isFullscreen() {
      return state.isFullscreen;
    },
    requestFullscreen() {
      getWebApp()?.requestFullscreen?.();
    },
    exitFullscreen() {
      getWebApp()?.exitFullscreen?.();
    },
  };
}

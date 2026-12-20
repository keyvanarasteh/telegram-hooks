/**
 * useBackButton — wire the Telegram BackButton to a callback and control
 * visibility.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/useBackButton.ts`:
 * React `useEffect` → Svelte 5 `$effect`, `useTelegram()` provider context →
 * lazy `getWebApp()`. Like the source, the button hides again on unmount.
 */
import { getWebApp } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export interface UseBackButtonOptions {
  /** Click handler. Read inside the effect — pass a reactive options object for live re-wiring. */
  onClick?: () => void;
  /** Default true — the button shows while the hook is mounted. */
  visible?: boolean;
}

export function useBackButton(options: UseBackButtonOptions = {}) {
  const supported = hookSupported("backButton", (app) => app.BackButton);
  const state = $state({ isVisible: !!getWebApp()?.BackButton?.isVisible });

  $effect(() => {
    const btn = getWebApp()?.BackButton;
    if (!btn) return;
    const onClick = options.onClick;
    const visible = options.visible ?? true;
    if (onClick) btn.onClick(onClick);
    if (visible) {
      btn.show();
      state.isVisible = true;
    } else {
      btn.hide();
      state.isVisible = false;
    }
    return () => {
      if (onClick) btn.offClick(onClick);
      btn.hide();
      state.isVisible = false;
    };
  });

  return {
    supported,
    get isVisible() {
      return state.isVisible;
    },
    show() {
      getWebApp()?.BackButton?.show();
      state.isVisible = true;
    },
    hide() {
      getWebApp()?.BackButton?.hide();
      state.isVisible = false;
    },
  };
}

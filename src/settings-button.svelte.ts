/**
 * useSettingsButton — wire the Telegram SettingsButton to a callback and
 * control visibility (Bot API 7.10+).
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/useSettingsButton.ts`:
 * React `useEffect` → Svelte 5 `$effect`, provider context → lazy `getWebApp()`.
 * Like the source, the button hides again on unmount.
 */
import { getWebApp } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export interface UseSettingsButtonOptions {
  /** Click handler. Read inside the effect — pass a reactive options object for live re-wiring. */
  onClick?: () => void;
  /** Default true — the button shows while the hook is mounted. */
  visible?: boolean;
}

export function useSettingsButton(options: UseSettingsButtonOptions = {}) {
  const supported = hookSupported("settingsButton", (app) => app.SettingsButton);
  const state = $state({ isVisible: !!getWebApp()?.SettingsButton?.isVisible });

  $effect(() => {
    const btn = getWebApp()?.SettingsButton;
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
      getWebApp()?.SettingsButton?.show();
      state.isVisible = true;
    },
    hide() {
      getWebApp()?.SettingsButton?.hide();
      state.isVisible = false;
    },
  };
}

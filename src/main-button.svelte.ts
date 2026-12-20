/**
 * useMainButton — declarative Telegram MainButton wiring.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/useMainButton.ts`:
 * the React deps-array re-run became a tracked `$effect` — every option read
 * inside it is reactive, so passing a `$state` options object drives live
 * updates. Like the source, the button hides on unmount (and between
 * option-driven re-runs).
 */
import { getWebApp } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export interface UseMainButtonOptions {
  text?: string;
  color?: string;
  textColor?: string;
  isVisible?: boolean;
  isActive?: boolean;
  onClick?: () => void;
}

export function useMainButton(options: UseMainButtonOptions = {}) {
  const supported = hookSupported("mainButton", (app) => app.MainButton);

  $effect(() => {
    const btn = getWebApp()?.MainButton;
    if (!btn) return;
    if (options.text !== undefined) btn.setText(options.text);
    if (options.color !== undefined) btn.setParams({ color: options.color });
    if (options.textColor !== undefined) btn.setParams({ text_color: options.textColor });
    if (options.isActive !== undefined) {
      if (options.isActive) btn.enable();
      else btn.disable();
    }
    const onClick = options.onClick;
    if (onClick) btn.onClick(onClick);
    if (options.isVisible !== undefined) {
      if (options.isVisible) btn.show();
      else btn.hide();
    }
    return () => {
      if (onClick) btn.offClick(onClick);
      btn.hide();
    };
  });

  return {
    supported,
    get text() {
      return getWebApp()?.MainButton?.text ?? "";
    },
    get isVisible() {
      return !!getWebApp()?.MainButton?.isVisible;
    },
    get isProgressVisible() {
      return !!getWebApp()?.MainButton?.isProgressVisible;
    },
    get isActive() {
      return !!getWebApp()?.MainButton?.isActive;
    },
    showProgress(leaveActive = false) {
      getWebApp()?.MainButton?.showProgress(leaveActive);
    },
    hideProgress() {
      getWebApp()?.MainButton?.hideProgress();
    },
  };
}

/**
 * useHapticFeedback — the named haptic shortcuts over telegram-client's safe
 * `haptic` helpers (no-op outside Telegram, never throw).
 *
 * Ported from KadenWood/TelegramMiniApp
 * `src/telegram/hooks/useHapticFeedback.ts` (provider context → the shared
 * client helper, so fallback behavior lives in one place).
 */
import { haptic } from "@tgstack/telegram-client/alerts";

export function useHapticFeedback() {
  return {
    impactLight: () => haptic.impact("light"),
    impactMedium: () => haptic.impact("medium"),
    impactHeavy: () => haptic.impact("heavy"),
    impactRigid: () => haptic.impact("rigid"),
    impactSoft: () => haptic.impact("soft"),
    notificationSuccess: () => haptic.notification("success"),
    notificationWarning: () => haptic.notification("warning"),
    notificationError: () => haptic.notification("error"),
    selectionChanged: () => haptic.selection(),
  };
}

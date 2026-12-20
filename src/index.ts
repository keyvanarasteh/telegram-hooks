/**
 * @tgstack/telegram-hooks — the 11 TelegramMiniApp React hooks as Svelte 5
 * runes composables.
 *
 * Raw-source package: consumers compile these files (no build step).
 * Every composable is a `.svelte.ts` runes module: call it during Svelte 5
 * component setup, or wrap it in `createHookRoot()` outside components.
 * All composables degrade gracefully outside Telegram (`supported: false`,
 * no-op methods) and gate features on the client version via
 * `@tgstack/telegram-client`.
 *
 * Because the sources use runes, type checking runs through svelte-check
 * (per-package `npm run check`), not the repo's plain-tsc pass.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/*` — React
 * `useEffect`/`useState` became `$effect`/`$state`, and the TelegramProvider
 * context became lazy `getWebApp()` from `@tgstack/telegram-client`.
 */
export const NAME = "@tgstack/telegram-hooks";
export const VERSION = "0.1.0";

export { createHookRoot, type HookRoot } from "./effect-root.svelte.ts";
export { useBackButton, type UseBackButtonOptions } from "./back-button.svelte.ts";
export { useMainButton, type UseMainButtonOptions } from "./main-button.svelte.ts";
export { useSettingsButton, type UseSettingsButtonOptions } from "./settings-button.svelte.ts";
export { useThemeParams, type ThemeSnapshot } from "./theme-params.svelte.ts";
export { useCloudStorage } from "./cloud-storage.svelte.ts";
export { useBiometricManager, type BiometricSnapshot } from "./biometric.svelte.ts";
export { useHapticFeedback } from "./haptic.svelte.ts";
export { useInvoice } from "./invoice.svelte.ts";
export { useQRScanner, type UseQRScannerOptions } from "./qr-scanner.svelte.ts";
export { useFullscreen } from "./fullscreen.svelte.ts";
export { useInertialSensors, type InertialVector } from "./sensors.svelte.ts";

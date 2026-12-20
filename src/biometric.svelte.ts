/**
 * useBiometricManager — reactive snapshot of the Telegram BiometricManager
 * plus promisified actions.
 *
 * Ported from KadenWood/TelegramMiniApp
 * `src/telegram/hooks/useBiometricManager.ts`: the seven `useState` mirrors
 * became one `$state` snapshot refreshed after each action (React callback
 * style → Promises).
 */
import { getWebApp } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export interface BiometricSnapshot {
  isInited: boolean;
  isBiometricAvailable: boolean;
  biometricType: "finger" | "face" | "unknown";
  isAccessRequested: boolean;
  isAccessGranted: boolean;
  isBiometricTokenSaved: boolean;
  deviceId: string;
}

const DEFAULTS: BiometricSnapshot = {
  isInited: false,
  isBiometricAvailable: false,
  biometricType: "unknown",
  isAccessRequested: false,
  isAccessGranted: false,
  isBiometricTokenSaved: false,
  deviceId: "",
};

function snapshot(): BiometricSnapshot {
  const bm = getWebApp()?.BiometricManager;
  if (!bm) return { ...DEFAULTS };
  return {
    isInited: !!bm.isInited,
    isBiometricAvailable: !!bm.isBiometricAvailable,
    biometricType: bm.biometricType ?? "unknown",
    isAccessRequested: !!bm.isAccessRequested,
    isAccessGranted: !!bm.isAccessGranted,
    isBiometricTokenSaved: !!bm.isBiometricTokenSaved,
    deviceId: bm.deviceId ?? "",
  };
}

export function useBiometricManager() {
  const supported = hookSupported("biometricManager", (app) => app.BiometricManager);
  const state = $state<BiometricSnapshot>(snapshot());
  const refresh = () => Object.assign(state, snapshot());
  const manager = () => getWebApp()?.BiometricManager;

  return {
    supported,
    get isInited() {
      return state.isInited;
    },
    get isBiometricAvailable() {
      return state.isBiometricAvailable;
    },
    get biometricType() {
      return state.biometricType;
    },
    get isAccessRequested() {
      return state.isAccessRequested;
    },
    get isAccessGranted() {
      return state.isAccessGranted;
    },
    get isBiometricTokenSaved() {
      return state.isBiometricTokenSaved;
    },
    get deviceId() {
      return state.deviceId;
    },

    /** Resolves false when unsupported (the source called back immediately instead). */
    init(): Promise<boolean> {
      const bm = manager();
      if (!bm || !supported) return Promise.resolve(false);
      return new Promise((resolve) => {
        bm.init(() => {
          refresh();
          resolve(true);
        });
      });
    },

    requestAccess(reason?: string): Promise<boolean> {
      const bm = manager();
      if (!bm) return Promise.resolve(false);
      return new Promise((resolve) => {
        bm.requestAccess(reason ? { reason } : {}, (granted) => {
          refresh();
          resolve(!!granted);
        });
      });
    },

    authenticate(reason?: string): Promise<{ success: boolean; token?: string }> {
      const bm = manager();
      if (!bm) return Promise.resolve({ success: false, token: undefined });
      return new Promise((resolve) => {
        bm.authenticate(reason ? { reason } : {}, (success, token) => {
          resolve({ success: !!success, token });
        });
      });
    },

    updateBiometricToken(token: string): Promise<boolean> {
      const bm = manager();
      if (!bm) return Promise.resolve(false);
      return new Promise((resolve) => {
        bm.updateBiometricToken(token, (updated) => {
          refresh();
          resolve(!!updated);
        });
      });
    },

    openSettings() {
      manager()?.openSettings();
    },
  };
}

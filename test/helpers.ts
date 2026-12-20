/**
 * Test kit for the runes hooks: recording fake WebApp surfaces +
 * effect-root lifecycle. Plain .ts (no runes) — reactive helpers live in
 * `reactive.svelte.ts` because rune syntax needs a compiled module.
 */
import type { TelegramWebApp } from "@tgstack/telegram-client/types";
import { createHookRoot } from "../src/effect-root.svelte.ts";

// --- effect-root lifecycle -------------------------------------------------

const roots: { dispose: () => void }[] = [];

/**
 * Effects created inside a bare `$effect.root` run on the next macrotask
 * (svelte 5.6x scheduler) — `flushSync` does not flush them, so both the
 * initial run and reactive re-runs await this tick.
 */
export function tick(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/** Creates a hook inside a fresh effect root (ticked) and tracks it for cleanup. */
export async function spawnHook<T>(create: () => T): Promise<T> {
  const root = createHookRoot(create);
  roots.push(root);
  await tick();
  return root.result;
}

/** Disposes every effect root created by spawnHook (runs their cleanups). */
export function disposeHooks(): void {
  for (const root of roots) root.dispose();
  roots.length = 0;
}

// --- fake WebApp surfaces ---------------------------------------------------

export interface RecButton {
  isVisible: boolean;
  showCalls: number;
  hideCalls: number;
  handlers: (() => void)[];
  show(): void;
  hide(): void;
  onClick(cb: () => void): void;
  offClick(cb: () => void): void;
  click(): void;
}

export function recordingButton(): RecButton {
  const btn: RecButton = {
    isVisible: false,
    showCalls: 0,
    hideCalls: 0,
    handlers: [],
    show() {
      btn.showCalls++;
      btn.isVisible = true;
    },
    hide() {
      btn.hideCalls++;
      btn.isVisible = false;
    },
    onClick(cb) {
      btn.handlers.push(cb);
    },
    offClick(cb) {
      btn.handlers = btn.handlers.filter((h) => h !== cb);
    },
    click() {
      for (const h of [...btn.handlers]) h();
    },
  };
  return btn;
}

export interface RecMainButton extends RecButton {
  text: string;
  color: string;
  textColor: string;
  isActive: boolean;
  isProgressVisible: boolean;
  lastLeaveActive?: boolean;
  setText(text: string): RecMainButton;
  setParams(params: { color?: string; text_color?: string }): RecMainButton;
  enable(): void;
  disable(): void;
  showProgress(leaveActive?: boolean): void;
  hideProgress(): void;
}

export function recordingMainButton(): RecMainButton {
  const base = recordingButton() as RecMainButton;
  base.text = "";
  base.color = "";
  base.textColor = "";
  base.isActive = true;
  base.isProgressVisible = false;
  base.setText = (text) => {
    base.text = text;
    return base;
  };
  base.setParams = (params) => {
    if (params.color !== undefined) base.color = params.color;
    if (params.text_color !== undefined) base.textColor = params.text_color;
    return base;
  };
  base.enable = () => {
    base.isActive = true;
  };
  base.disable = () => {
    base.isActive = false;
  };
  base.showProgress = (leaveActive = false) => {
    base.isProgressVisible = true;
    base.lastLeaveActive = leaveActive;
  };
  base.hideProgress = () => {
    base.isProgressVisible = false;
  };
  return base;
}

export function createHub() {
  const map = new Map<string, Set<() => void>>();
  return {
    on(event: string, handler: () => void): void {
      let set = map.get(event);
      if (!set) map.set(event, (set = new Set()));
      set.add(handler);
    },
    off(event: string, handler: () => void): void {
      map.get(event)?.delete(handler);
    },
    fire(event: string): void {
      map.get(event)?.forEach((h) => h());
    },
    count(event: string): number {
      return map.get(event)?.size ?? 0;
    },
  };
}

export type Hub = ReturnType<typeof createHub>;

export function fakeHaptic() {
  const calls: string[] = [];
  return {
    calls,
    impactOccurred(style: string) {
      calls.push(`impact:${style}`);
      return {};
    },
    notificationOccurred(type: string) {
      calls.push(`notification:${type}`);
      return {};
    },
    selectionChanged() {
      calls.push("selection");
      return {};
    },
  };
}

export function fakeCloudStorage() {
  const data = new Map<string, string>();
  let getError: unknown = null;
  let setError: unknown = null;
  const store = {
    data,
    failNextGet(err: unknown): void {
      getError = err;
    },
    failNextSet(err: unknown): void {
      setError = err;
    },
    setItem(key: string, value: string, cb?: (err?: unknown) => void): void {
      if (setError) {
        cb?.(setError);
        setError = null;
        return;
      }
      data.set(key, value);
      cb?.(undefined);
    },
    getItem(key: string, cb: (err: unknown, value?: string) => void): void {
      if (getError) {
        cb(getError);
        getError = null;
        return;
      }
      cb(undefined, data.get(key));
    },
    removeItem(key: string, cb?: (err?: unknown) => void): void {
      data.delete(key);
      cb?.(undefined);
    },
    getKeys(cb: (err: unknown, keys?: string[]) => void): void {
      cb(undefined, [...data.keys()]);
    },
    removeItems(keys: string[], cb?: (err?: unknown) => void): void {
      keys.forEach((k) => data.delete(k));
      cb?.(undefined);
    },
  };
  return store;
}

export function fakeBiometric() {
  const bm = {
    isInited: false,
    isBiometricAvailable: true,
    biometricType: "face" as "finger" | "face" | "unknown",
    isAccessRequested: false,
    isAccessGranted: false,
    isBiometricTokenSaved: false,
    deviceId: "device-1",
    openSettingsCalls: 0,
    init(cb?: () => void): void {
      bm.isInited = true;
      cb?.();
    },
    requestAccess(
      paramsOrCallback?: { reason?: string } | ((granted: boolean) => void),
      cb?: (granted: boolean) => void
    ): void {
      const done = typeof paramsOrCallback === "function" ? paramsOrCallback : cb;
      bm.isAccessRequested = true;
      bm.isAccessGranted = true;
      done?.(true);
    },
    authenticate(
      paramsOrCallback?: { reason?: string } | ((ok: boolean, token?: string) => void),
      cb?: (ok: boolean, token?: string) => void
    ): void {
      const done = typeof paramsOrCallback === "function" ? paramsOrCallback : cb;
      done?.(true, "token-1");
    },
    updateBiometricToken(
      tokenOrCallback?: string | ((updated: boolean) => void),
      cb?: (updated: boolean) => void
    ): void {
      const done = typeof tokenOrCallback === "function" ? tokenOrCallback : cb;
      bm.isBiometricTokenSaved = true;
      done?.(true);
    },
    openSettings(): void {
      bm.openSettingsCalls++;
    },
  };
  return bm;
}

export function fakeSensor() {
  const s = {
    x: 0,
    y: 0,
    z: 0,
    isStarted: false,
    startCalls: [] as unknown[][],
    start(paramsOrCallback?: unknown, callback?: (ok: boolean) => void): void {
      s.startCalls.push([paramsOrCallback, callback]);
      s.isStarted = true;
      callback?.(true);
    },
    stop(callback?: (ok: boolean) => void): void {
      s.isStarted = false;
      callback?.(true);
    },
  };
  return s;
}

export interface FakeWebApp extends TelegramWebApp {
  __hub: Hub;
  BackButton: RecButton;
  MainButton: RecMainButton;
  SettingsButton: RecButton;
}

export function installFakeWebApp(overrides: Record<string, unknown> = {}): FakeWebApp {
  const hub = createHub();
  const fake = {
    initData: "user=%7B%22id%22%3A7%7D&auth_date=1700000000&hash=abcd",
    initDataUnsafe: {},
    version: "9.0",
    platform: "test",
    colorScheme: "light" as const,
    themeParams: { bg_color: "#112233", text_color: "#445566" } as Record<string, string>,
    viewportHeight: 600,
    viewportStableHeight: 600,
    isExpanded: true,
    isActive: true,
    BackButton: recordingButton(),
    MainButton: recordingMainButton(),
    SettingsButton: recordingButton(),
    HapticFeedback: fakeHaptic(),
    onEvent: (event: string, handler: () => void) => hub.on(event, handler),
    offEvent: (event: string, handler: () => void) => hub.off(event, handler),
    ready: () => undefined,
    expand: () => undefined,
    close: () => undefined,
    sendData: () => undefined,
    __hub: hub,
    ...overrides,
  };
  (window as { Telegram?: unknown }).Telegram = { WebApp: fake };
  return fake as unknown as FakeWebApp;
}

export function removeFakeWebApp(): void {
  delete (window as { Telegram?: unknown }).Telegram;
}

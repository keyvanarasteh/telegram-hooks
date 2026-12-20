/**
 * useCloudStorage — promisified Telegram CloudStorage with shared reactive
 * `loading`/`error` state.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/useCloudStorage.ts`
 * (React useState → `$state`; the callback-style WebApp API stays callback
 * based internally, surfaced as Promises). Unsupported clients resolve with
 * the same fallbacks the source used on error.
 */
import { getWebApp, type TelegramCloudStorage } from "@tgstack/telegram-client/types";
import { hookSupported, toError } from "./internal.ts";

type Done<T> = (error: unknown, result: T) => void;

export function useCloudStorage() {
  const supported = hookSupported("cloudStorage", (app) => app.CloudStorage);
  const status = $state<{ loading: boolean; error: Error | null }>({ loading: false, error: null });
  const storage = () => getWebApp()?.CloudStorage;

  function run<T>(fallback: T, execute: (api: TelegramCloudStorage, done: Done<T>) => void): Promise<T> {
    const api = storage();
    if (!supported || !api) return Promise.resolve(fallback);
    status.loading = true;
    status.error = null;
    return new Promise<T>((resolve) => {
      execute(api, (error, result) => {
        status.loading = false;
        if (error !== undefined && error !== null) {
          status.error = toError(error);
          resolve(fallback);
        } else {
          resolve(result);
        }
      });
    });
  }

  const setItem = (key: string, value: string): Promise<boolean> =>
    run(false, (api, done) => api.setItem(key, value, (err) => done(err, true)));

  const getItem = (key: string): Promise<string | null> =>
    run<string | null>(null, (api, done) => api.getItem(key, (err, value) => done(err, value || null)));

  const removeItem = (key: string): Promise<boolean> =>
    run(false, (api, done) => api.removeItem(key, (err) => done(err, true)));

  const getKeys = (): Promise<string[]> =>
    run<string[]>([], (api, done) =>
      api.getKeys ? api.getKeys((err, keys) => done(err, keys ?? [])) : done(undefined, []),
    );

  const removeItems = (keys: string[]): Promise<boolean> =>
    run(false, (api, done) =>
      api.removeItems ? api.removeItems(keys, (err) => done(err, true)) : done(undefined, true),
    );

  return {
    supported,
    get loading() {
      return status.loading;
    },
    get error() {
      return status.error;
    },
    setItem,
    getItem,
    removeItem,
    getKeys,
    removeItems,
  };
}

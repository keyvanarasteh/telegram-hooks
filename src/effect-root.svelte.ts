/**
 * Escape hatch for using the composables outside a Svelte component
 * (unit tests, plain scripts, other frameworks): run the hook creation
 * inside an `$effect.root` and dispose when done.
 *
 * The React hooks from KadenWood/TelegramMiniApp ran inside React's render
 * tree; Svelte 5 rune effects need an effect root instead, which components
 * provide implicitly — this helper covers every other context.
 */
export interface HookRoot<T> {
  result: T;
  dispose: () => void;
}

export function createHookRoot<T>(create: () => T): HookRoot<T> {
  let result!: T;
  const dispose = $effect.root(() => {
    result = create();
  });
  return { result, dispose };
}

/**
 * Test kit piece that needs a compiled runes module: wrap a plain object in a
 * `$state` proxy so tests can drive the reactive-options paths.
 * ($state is only valid as a declaration initializer, hence the local.)
 */
export function reactive<T extends object>(initial: T): T {
  const state = $state(initial);
  return state;
}

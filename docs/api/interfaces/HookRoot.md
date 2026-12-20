[**@tgstack/telegram-hooks**](../README.md)

***

[@tgstack/telegram-hooks](../README.md) / HookRoot

# Interface: HookRoot\<T\>

Defined in: [effect-root.svelte.ts:10](https://github.com/keyvanarasteh/telegram-hooks/blob/master/src/effect-root.svelte.ts#L10)

Escape hatch for using the composables outside a Svelte component
(unit tests, plain scripts, other frameworks): run the hook creation
inside an `$effect.root` and dispose when done.

The React hooks from KadenWood/TelegramMiniApp ran inside React's render
tree; Svelte 5 rune effects need an effect root instead, which components
provide implicitly — this helper covers every other context.

## Type Parameters

### T

`T`

## Properties

### dispose

> **dispose**: () => `void`

Defined in: [effect-root.svelte.ts:12](https://github.com/keyvanarasteh/telegram-hooks/blob/master/src/effect-root.svelte.ts#L12)

#### Returns

`void`

***

### result

> **result**: `T`

Defined in: [effect-root.svelte.ts:11](https://github.com/keyvanarasteh/telegram-hooks/blob/master/src/effect-root.svelte.ts#L11)

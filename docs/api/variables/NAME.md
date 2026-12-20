[**@tgstack/telegram-hooks**](../README.md)

***

[@tgstack/telegram-hooks](../README.md) / NAME

# Variable: NAME

> `const` **NAME**: `"@tgstack/telegram-hooks"` = `"@tgstack/telegram-hooks"`

Defined in: [index.ts:19](https://github.com/keyvanarasteh/telegram-hooks/blob/master/src/index.ts#L19)

@tgstack/telegram-hooks — the 11 TelegramMiniApp React hooks as Svelte 5
runes composables.

Raw-source package: consumers compile these files (no build step).
Every composable is a `.svelte.ts` runes module: call it during Svelte 5
component setup, or wrap it in `createHookRoot()` outside components.
All composables degrade gracefully outside Telegram (`supported: false`,
no-op methods) and gate features on the client version via
`@tgstack/telegram-client`.

Because the sources use runes, type checking runs through svelte-check
(per-package `npm run check`), not the repo's plain-tsc pass.

Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/*` — React
`useEffect`/`useState` became `$effect`/`$state`, and the TelegramProvider
context became lazy `getWebApp()` from `@tgstack/telegram-client`.

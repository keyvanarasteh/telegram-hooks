# Public npm / Bun Plan: `@tgstack/telegram-hooks`

- **Source**: `packages/telegram-hooks`
- **Tier**: 2 (Svelte 5 ecosystem)
- **Internal dependencies**: `@tgstack/telegram-client`
- **Peer dependencies**: `svelte` (`^5.0.0`)

## Why publish
11 Svelte 5 runes composables over `@tgstack/telegram-client` (MainButton, BackButton, theme, CloudStorage, biometrics, sensors, etc.).

## Publish checklist
- [ ] Publish `@tgstack/telegram-client` first and pin its semver range in `publish-prep.mjs`.
- [ ] Package `.svelte.ts` sources with `svelte-package` (or document SvelteKit/Vite/Bun raw `.svelte.ts` requirement).
- [ ] Add `license` (`MIT`), `keywords`, `homepage`, and `description` in `tools/publish-prep.mjs`.
- [ ] Copy `packages/telegram-hooks/README.md` into the staged package.
- [ ] Set `publishConfig: { "registry": "https://registry.npmjs.org", "access": "public" }`.

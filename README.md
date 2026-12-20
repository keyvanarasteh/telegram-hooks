<p align="center">
  <img src="assets/cover.png" alt="@tgstack/telegram-hooks" width="100%" />
</p>
<!-- COVER_IMAGE_PROMPT: Apple-style minimalist product hero cover (16:9, 1600x900) on a clean #F5F5F7 off-white background: centered bold tight-tracked SF Pro sans-serif title "@tgstack/telegram-hooks" in #1D1D1F with subtle #86868B subtitle "Svelte 5 runes for Telegram Mini Apps", and below it a minimalist vector pair of interlocking reactive rings in #0071E3 Apple blue and #D2D2D7 hairlines, generous whitespace -->

# @tgstack/telegram-hooks

[![PR checks](https://github.com/keyvanarasteh/telegram-hooks/actions/workflows/pr.yml/badge.svg)](https://github.com/keyvanarasteh/telegram-hooks/actions/workflows/pr.yml)
[![Publish](https://github.com/keyvanarasteh/telegram-hooks/actions/workflows/publish.yml/badge.svg)](https://github.com/keyvanarasteh/telegram-hooks/actions/workflows/publish.yml)
[![npm](https://img.shields.io/npm/v/@tgstack/telegram-hooks.svg)](https://www.npmjs.com/package/@tgstack/telegram-hooks)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub](https://img.shields.io/github/stars/keyvanarasteh/telegram-hooks?style=flat)](https://github.com/keyvanarasteh/telegram-hooks)

11 Svelte 5 runes composables over @tgstack/telegram-client (MainButton, BackButton, theme, CloudStorage, biometrics, sensors, and more).

## Why

Imperative WebApp listeners leak or desync with reactive UI state. @tgstack/telegram-hooks wraps @tgstack/telegram-client in clean Svelte 5 runes composables with automatic cleanup.

## Install

```bash
bun add @tgstack/telegram-hooks
# or
npm install @tgstack/telegram-hooks
```

## Abilities

| Module / Feature | Description |
| --- | --- |
| `Buttons & Chrome` | MainButton, SecondaryButton, BackButton, SettingsButton, Fullscreen |
| `Storage & Biometrics` | CloudStorage and BiometricManager reactive runes |
| `Device & Commerce` | Accelerometer/gyroscope sensors, QR scanner, and invoice flows |
| `Theme` | Reactive Telegram themeParams binding |

## Development

```bash
bun install
bun run typecheck
bun run test
bun run build
```

## Publishing

```bash
npm login
npm publish --access public
```

Or trigger the **Publish Package** GitHub Actions workflow (`.github/workflows/publish.yml`) with npm Trusted Publishing (OIDC) or `NPM_TOKEN`.

## License

MIT License. See [LICENSE](LICENSE).

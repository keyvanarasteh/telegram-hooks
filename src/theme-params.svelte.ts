/**
 * useThemeParams — reactive themeParams snapshot with the same color
 * fallbacks as the source hook.
 *
 * Ported from KadenWood/TelegramMiniApp `src/telegram/hooks/useThemeParams.ts`
 * (useState + provider colorScheme → `$state` + `themeChanged` event).
 * Pair with `bindThemeParamsCssVars()` from `@tgstack/telegram-client/theme`
 * when CSS variables are all you need.
 */
import { getWebApp } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export interface ThemeSnapshot {
  colorScheme: "light" | "dark";
  /** Version/WebApp gate — false outside Telegram or below 6.1. */
  supported: boolean;
  bgColor: string;
  textColor: string;
  hintColor: string;
  linkColor: string;
  buttonColor: string;
  buttonTextColor: string;
  secondaryBgColor: string;
  /** Optional params — empty string when the client doesn't send them. */
  headerBgColor: string;
  accentTextColor: string;
  sectionBgColor: string;
  sectionHeaderTextColor: string;
  subtitleTextColor: string;
  destructiveTextColor: string;
}

const FALLBACK: ThemeSnapshot = {
  colorScheme: "light",
  supported: false,
  bgColor: "#ffffff",
  textColor: "#000000",
  hintColor: "#999999",
  linkColor: "#2481cc",
  buttonColor: "#2481cc",
  buttonTextColor: "#ffffff",
  secondaryBgColor: "#f4f4f5",
  headerBgColor: "",
  accentTextColor: "",
  sectionBgColor: "",
  sectionHeaderTextColor: "",
  subtitleTextColor: "",
  destructiveTextColor: "",
};

function snapshot(): ThemeSnapshot {
  const app = getWebApp();
  if (!app) return { ...FALLBACK };
  const p = app.themeParams ?? {};
  return {
    colorScheme: app.colorScheme === "dark" ? "dark" : "light",
    supported: hookSupported("themeParams"),
    bgColor: p.bg_color || FALLBACK.bgColor,
    textColor: p.text_color || FALLBACK.textColor,
    hintColor: p.hint_color || FALLBACK.hintColor,
    linkColor: p.link_color || FALLBACK.linkColor,
    buttonColor: p.button_color || FALLBACK.buttonColor,
    buttonTextColor: p.button_text_color || FALLBACK.buttonTextColor,
    secondaryBgColor: p.secondary_bg_color || FALLBACK.secondaryBgColor,
    headerBgColor: p.header_bg_color ?? "",
    accentTextColor: p.accent_text_color ?? "",
    sectionBgColor: p.section_bg_color ?? "",
    sectionHeaderTextColor: p.section_header_text_color ?? "",
    subtitleTextColor: p.subtitle_text_color ?? "",
    destructiveTextColor: p.destructive_text_color ?? "",
  };
}

export function useThemeParams() {
  const params = $state<ThemeSnapshot>(snapshot());

  $effect(() => {
    const app = getWebApp();
    if (!app) return;
    const sync = () => Object.assign(params, snapshot());
    app.onEvent("themeChanged", sync);
    return () => app.offEvent("themeChanged", sync);
  });

  return params as Readonly<ThemeSnapshot>;
}

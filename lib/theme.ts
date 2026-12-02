// ─────────────────────────────────────────────────────────────
//  Theme settings: the only two lines you need to change.
//
//  defaultTheme    the theme every visitor sees.
//  showCustomizer  the floating "Theme" tab on the right edge.
//                  Set it to false to hide it: every visitor then
//                  gets defaultTheme.
//
//  Colours come from the team's token file (Midnight Dark / Midnight Light):
//  dark values in styles/base.css, light values in styles/themes.css.
// ─────────────────────────────────────────────────────────────
export const THEME_SETTINGS = {
  defaultTheme: "midnight-light" as ThemeId, // "midnight-light" or "midnight" (dark)
  showCustomizer: true,
};

export type ThemeId = "midnight" | "midnight-light";

export type ThemeInfo = {
  id: ThemeId;
  name: string;
  mode: "Dark" | "Light";
  note: string;
  /** background, card, text, button, highlight, critical */
  swatches: [string, string, string, string, string, string];
};

export const THEMES: ThemeInfo[] = [
  {
    id: "midnight", name: "Midnight", mode: "Dark",
    note: "Navy surfaces, navy buttons with a cyan edge, electric cyan for highlights and data.",
    swatches: ["#080f1f", "#142238", "#e6edf7", "#0f1b2e", "#00d9ff", "#ef4444"],
  },
  {
    id: "midnight-light", name: "Midnight Light", mode: "Light",
    note: "Cool grey page, white cards, navy text and buttons, deeper cyan for links and data.",
    swatches: ["#f3f5f9", "#ffffff", "#0d1729", "#0f1b2e", "#007a99", "#dc2626"],
  },
];

export const THEME_STORAGE_KEY = "wyzban-theme-preview";

/**
 * Runs in <head> before the page paints, so a previewed theme doesn't flash
 * the default first. Only included while the customiser is on.
 */
export const themeBootScript = `(function(){try{var v=JSON.parse(localStorage.getItem(${JSON.stringify(
  "wyzban-theme-preview",
)})||"null");if(!v)return;var t=${JSON.stringify(["midnight", "midnight-light"])};if(t.indexOf(v.theme)>-1)document.documentElement.dataset.theme=v.theme;}catch(e){}})();`;

export interface ThemePreset {
  name: string;
  colors: Record<string, string>;
  fonts: { display: string; body: string };
}
export interface ThemeOverrides {
  colors?: Record<string, string>;
  fonts?: Partial<{ display: string; body: string }>;
}
const DEFAULT_PRESET: ThemePreset = {
  name: "cerca-segura",
  colors: { bg: "#ffffff", ink: "#0f172a", primary: "#0284c7", accent: "#0369a1" },
  fonts: { display: "Instrument Serif, serif", body: "Inter, sans-serif" },
};
export const PRESETS: Record<string, ThemePreset> = { "cerca-segura": DEFAULT_PRESET };
export function buildVars(preset: ThemePreset, overrides: ThemeOverrides = {}): Record<string, string> {
  const colors = { ...preset.colors, ...(overrides.colors ?? {}) };
  const fonts = { ...preset.fonts, ...(overrides.fonts ?? {}) };
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries(colors)) vars["--c-" + k] = v;
  vars["--font-display"] = fonts.display;
  vars["--font-body"] = fonts.body;
  return vars;
}
export function resolveTheme(): { vars: Record<string, string>; preset: ThemePreset } {
  return { vars: buildVars(DEFAULT_PRESET, {}), preset: DEFAULT_PRESET };
}
export function varsToCss(vars: Record<string, string>): string {
  return ":root{" + Object.entries(vars).map(([k, v]) => k + ":" + v).join(";") + "}";
}

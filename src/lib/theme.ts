import dental from "../data/themes/dental.json";
import harmonizacao from "../data/themes/harmonizacao.json";
import hidraulica from "../data/themes/hidraulica.json";
import vidro from "../data/themes/vidro.json";
import siteConfig from "../data/siteConfig.json";

const THEMES: Record<string, Record<string, unknown>> = {
  dental: dental as Record<string, unknown>,
  harmonizacao: harmonizacao as Record<string, unknown>,
  hidraulica: hidraulica as Record<string, unknown>,
  vidro: vidro as Record<string, unknown>,
};

function flattenVars(
  obj: unknown,
  prefix = "--",
  out: Record<string, string> = {}
): Record<string, string> {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [key, value] of Object.entries(obj)) {
    if (key === "name" || key === "label" || key === "id") continue;
    const varName = key.startsWith("--")
      ? key
      : `${prefix}${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`;
    if (typeof value === "string" || typeof value === "number") {
      out[varName] = String(value);
    } else if (value && typeof value === "object") {
      flattenVars(value, `${varName}-`, out);
    }
  }
  return out;
}

export function resolveTheme(themeName?: string | null): Record<string, unknown> {
  const configTheme =
    typeof (siteConfig as Record<string, unknown>)?.theme === "string"
      ? ((siteConfig as Record<string, unknown>).theme as string)
      : undefined;
  const key = (themeName || configTheme || "vidro").toLowerCase().trim();
  return THEMES[key] || THEMES.vidro || Object.values(THEMES)[0] || {};
}

export function varsToCss(themeOrVars: unknown): string {
  const raw =
    themeOrVars &&
    typeof themeOrVars === "object" &&
    "vars" in themeOrVars &&
    (themeOrVars as { vars?: unknown }).vars
      ? (themeOrVars as { vars: unknown }).vars
      : themeOrVars;
  const entries = Object.entries(flattenVars(raw)).filter(
    ([k, v]) => k.startsWith("--") && Boolean(v)
  );
  return `:root {\n${entries.map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;
}
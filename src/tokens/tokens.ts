/**
 * Typed mirror of the semantic CSS tokens in `tokens.css`.
 *
 * Use these in inline styles or when composing components in TS so token names
 * stay autocompletable and refactor-safe, e.g. `color: token("color-accent")`.
 * The CSS file remains the source of truth for the actual *values*.
 */

export const semanticTokens = {
  "color-bg": "var(--ds-color-bg)",
  "color-surface": "var(--ds-color-surface)",
  "color-border": "var(--ds-color-border)",
  "color-text": "var(--ds-color-text)",
  "color-text-muted": "var(--ds-color-text-muted)",
  "color-accent": "var(--ds-color-accent)",
  "color-accent-hover": "var(--ds-color-accent-hover)",
  "color-on-accent": "var(--ds-color-on-accent)",
  "color-highlight": "var(--ds-color-highlight)",
  "color-highlight-hover": "var(--ds-color-highlight-hover)",
  "color-danger": "var(--ds-color-danger)",
  "color-success": "var(--ds-color-success)",
  "color-focus-ring": "var(--ds-color-focus-ring)",
} as const;

export type SemanticToken = keyof typeof semanticTokens;

/** Resolve a semantic token name to its `var(--ds-…)` reference. */
export function token(name: SemanticToken): string {
  return semanticTokens[name];
}

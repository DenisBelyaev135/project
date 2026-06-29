# Design System

A React + TypeScript component library built on design tokens.

> 🎨 **New here / non-technical?** Read [`BRAND.md`](./BRAND.md) — a plain-language
> brand guide (colours, fonts, logo, spacing) for a modern, minimalist personal brand.

## Architecture

The system is organized in layers — each layer only depends on the one below it:

```
tokens (CSS variables)  →  primitives / components  →  apps
```

- **Tokens** (`src/tokens/`) — the single source of truth for the visual
  language. Split into two levels:
  - *Primitives*: raw palette and scales (`--ds-blue-600`, `--ds-space-4`).
  - *Semantic*: role-based aliases (`--ds-color-accent`, `--ds-color-text`).
  Components consume **only** semantic tokens, which is what makes theming
  (light/dark) a single-file change. Set `<html data-theme="dark">` to switch.
- **Components** (`src/components/`) — one folder per component:
  `Component.tsx`, `Component.css`, `Component.stories.tsx`, `index.ts`.

## Getting started

```bash
npm install        # install dependencies
npm run storybook  # live component workbench at http://localhost:6006
npm run build      # build the distributable library (ESM + CJS + types)
npm run typecheck  # type-check without emitting
```

## Using the library

```tsx
import { Button } from "@ds/design-system";
import "@ds/design-system/tokens.css"; // load tokens once at app root

export function Example() {
  return <Button variant="primary" size="md">Save</Button>;
}
```

## Adding a component

1. Create `src/components/MyComponent/` with the four standard files.
2. Style it using **semantic tokens only** (e.g. `var(--ds-color-accent)`).
3. Re-export it from `src/index.ts`.
4. Add stories so it shows up in Storybook.

## Roadmap

Suggested next primitives, in rough order of usefulness:

- [ ] Typography / Text
- [ ] Input + Field (label, hint, error)
- [ ] Checkbox / Radio / Switch
- [ ] Select
- [ ] Card
- [ ] Modal / Dialog
- [ ] Tokens documentation page in Storybook
- [ ] Accessibility addon + visual regression tests

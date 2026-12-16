---
id: '0005'
title: A theme layer between semantic tokens and primitives
status: open
date: 2026-12-16
authors: [Chris Knight]
reviewers: [James Scott-Brown]
---

# RFC 0005 — Theme layer

## Summary

The system has two axes of variation: colour mode (light, dark) and breakpoint. It has no theme axis, so a second brand can only be added by multiplying modes inside the existing collections. AI Early Action did that for the Mayor of London brand (`mol-light`, `mol-dark` and `mol-base` to `mol-xl`, with the brand colours as `static/mol/*`), and the build has to skip those modes ([0021](../decisions/0021-project-theme-modes.md)).

This RFC adds a **theme collection** between the semantic tokens and the primitives. It holds only what differs between brands: a small set of colour roles in light and dark versions, and the font families and weights. Semantic tokens point at it instead of straight at the palette. Theme, colour mode and breakpoint then become three independent choices, in Figma (one mode per collection on a frame) and in code (one attribute). The current look becomes the default theme, `lcd`, with unchanged values. The Mayor of London brand becomes the `mol` theme.

The work is planned together because the Figma structure, the pipeline and the naming grammar all change at the same boundary: what a semantic token points at.

## Motivation

- **A theme multiplies modes.** A theme needs a light and a dark version, and every breakpoint. Without a theme axis, adding one theme to `semantic-color` takes it from 2 modes to 4, and `semantic-typography` from 5 to 10. That is the Professional plan's limit, so there's no room for a third.
- **The pipeline reads mode names as meaning.** `light-mode` and `dark-mode` become `:root` and `.dark`, and typography modes become breakpoints. Any other mode is a collision. [0021](../decisions/0021-project-theme-modes.md) skips them, but then the theme exists only in Figma, and the project writes its CSS by hand from the same values.
- **Themes can't be applied in the project file.** Extended collections, which let a file override library values, aren't shown in the interface on the team's plan. So a theme has to live in the library.
- **The GLA brand is changing.** The Mayor of London brand applies across the GLA, not to one project. Other apps built on the system will need it, and setting up project modes and hand-written overrides in each one won't scale.
- **If nothing changes,** each new brand adds modes, prefixes and hand-written CSS, and Figma and code drift apart for every project that themes.

## Scope

1. Theme collection in Figma
2. Semantic tokens routed through the theme
3. Pipeline and outputs
4. Charts, tables and maps
5. Migration of the `mol` modes

## Non-goals

- **Token names that consumers use.** `--color-text`, `--color-surface-accent` and the role classes keep their names. A component that uses semantic tokens changes theme with no change of its own.
- **Type scale, spacing, flow, grid and elevation.** They stay the same in every theme. If a brand ever needs its own scale, that is a separate RFC.
- **Data, chart, geo and status colours.** They stay outside the theme ([0008](../decisions/0008-charts.md), [0018](../decisions/0018-colour.md)).
- **Component shape.** The theme changes token values. It doesn't add or remove borders, bars or radii. Brand needs a token can't meet go to the component register as candidates.
- **Logos and imagery.** Those are assets, not tokens.

## Workstream 1 — Theme collection in Figma

- **The change.** Now: semantic tokens point at `palette/*` or at primitives. Proposed: a new collection, `semantic-theme`, with one mode per theme (`lcd`, `mol`). It holds:
  - **Colour roles in light and dark versions,** for example `color/light/accent`, `color/dark/accent`, `color/light/canvas-muted`, `color/light/link`, `color/light/focus` and `color/light/primary`. Only the roles a brand changes are included. AI Early Action's map has about 25 distinct values behind 47 semantic tokens.
  - **Type:** `font-family/heading`, `font-family/body` and `font-family/display`, and the weights `font-weight/title` and `font-weight/label`. This also gives headings their own family, which the two current family primitives (`default`, `display`) can't do.
- **Why it has to break.** It doesn't, for consumers. In Figma, every semantic token that varies by brand is re-pointed once. Values in `lcd` are copied from today's, so every file looks the same.
- **Affected surface.** About 47 colour variables in `semantic-color`, and the font-family and weight variables in `semantic-typography` (56 family and 14 weight variables per breakpoint mode). No component or text style changes, because they bind to semantic variables. Count exactly in phase 1.
- **Migration.** Files that set no theme mode get `lcd`, the collection's default mode.
- **Change-sets.** (1) Collection and `lcd` values. (2) Re-point colour. (3) Re-point type.
- **ADRs this produces.** _Theme collection_ (new). _Figma conventions_ (amends [0010](../decisions/0010-figma-conventions.md)): three mode choices on a frame.

## Workstream 2 — Semantic tokens routed through the theme

- **The change.** A semantic token's light value points at `theme › color/light/{role}`, and its dark value at `theme › color/dark/{role}`. Tokens that don't vary by brand keep pointing at the palette. The rule is: **a semantic token goes through the theme only if some theme gives it a value of its own.**
- **Why it has to break.** It doesn't. The alias chain gets one link longer.
- **Affected surface.** The semantic collections in Figma, and the `references` in `tokens.json`.
- **Migration.** None.
- **ADRs this produces.** _Colour_ (amends [0018](../decisions/0018-colour.md)): which roles are themeable. _Typography_ (amends [0003](../decisions/0003-typography.md)): the heading family.

## Workstream 3 — Pipeline and outputs

- **The change.** The normaliser reads `semantic-theme` and emits each theme's values under a selector. The default theme goes on `:root`, and each other theme on `[data-theme="{name}"]`. Colour mode stays on `.dark`, so the two combine: `[data-theme="mol"].dark` and `[data-theme="mol"] .dark`.
- **Scoping.** The custom properties for semantic colour are re-declared in each theme block, as `.dark` already does, so a theme can be set on any element and not only on `html`. Typography: the role short names in `system.css` resolve where a typeset class sits. Phase 1 checks that a theme set on a container reaches them.
- **Naming.** Theme tokens are emitted as `--theme-*` (for example `--theme-color-light-accent`, `--theme-font-family-heading`), and the grammar gains `theme` as a tier ([0002](../decisions/0002-token-naming-grammar.md)). Open question 1 asks whether they should be public.
- **Value exports.** `colors.js` gains a theme level: `theme.lcd.mode.light.text`. `theme.tokenNameToValue()` reads the current theme. `tokens.scss` gains a `$themes` map.
- **Tailwind preset.** No change. It maps semantic tokens, which follow the theme.
- **Why it has to break.** `colors.js` and `tokens.scss` change shape. That's a minor version if the old shape is kept as an alias for `lcd`, and a major one if not (open question 3).
- **Affected surface.** `sd/normalise.js`, `sd.build.js` (filters, the CSS format, the JS and Sass formats), `sd/fonts.js` (a stack for each family), `tokenNameToValue`, `themeState.svelte.ts`, and the spec scripts.
- **Change-sets.** (1) Normaliser and filters. (2) CSS output. (3) Value exports and theme state in `@ldn-viz/ui`. (4) Spec tooling.
- **ADRs this produces.** _Token export and parsing_ (amends [0013](../decisions/0013-token-export-and-parsing.md); retires [0021](../decisions/0021-project-theme-modes.md)). _Distribution and outputs_ (amends [0014](../decisions/0014-distribution-and-outputs.md)).

## Workstream 4 — Charts, tables and maps

- **The change.** Data visualisation keeps its own type and colour across themes. Data, chart and geo colours are outside the theme already. Chart and table text uses the product roles, so it would follow the theme's fonts. Two options:
  - **A. Containers reset the theme.** `ChartContainer`, `TableContainer` and the map container set `data-theme="lcd"` for type only. In Figma, chart and table frames are set to `lcd`. This is simple, but a reset that applies to type and not colour needs care in the CSS.
  - **B. A data family.** The theme gains `font-family/data`. The chart and table usage aliases bind to it, and it is Inter in every theme unless a brand has a data face. This is explicit, but it touches the usage aliases in Figma and `sd/usage.js`.
- **Affected surface.** `ChartContainer`, `TableContainer`, the map container, the usage aliases, and the `Usage/product/chart/*` and `table/*` text styles in Figma.
- **ADRs this produces.** _Charts_ (amends [0008](../decisions/0008-charts.md)) and _Tables_ (amends [0007](../decisions/0007-tables.md)): data visualisation type across themes.

## Workstream 5 — Migration of the `mol` modes

- **The change.** The values in `mol-light`, `mol-dark` and `mol-base` to `mol-xl` move into the `mol` mode of `semantic-theme`. The `mol-*` modes are deleted. The `static/mol/*` colours stay, and the `mol` theme points at them.
- **Consumers.** AI Early Action replaces its hand-written theme CSS with `data-theme="mol"`, and keeps only what tokens can't do.
- **ADRs this produces.** Retires [0021](../decisions/0021-project-theme-modes.md).

## Sequencing

| Phase | Work | Exit |
| :-- | :-- | :-- |
| 1 | Spike: `semantic-theme` in a copy of the library, with `lcd` and `mol`, re-pointing 5 colour tokens and the type families. Export, and prototype the normaliser and CSS output. Answer open questions 1, 2 and 4 | Export and build round-trip; a themed container and a nested `lcd` chart render correctly; reviewers agree the names |
| 2 | Workstreams 1 and 2 in the library: all `lcd` values, colour and type re-pointed | Every library page and the AI Early Action plates render identically in `lcd`; `figma_audit_adherence` is unchanged |
| 3 | Workstream 3: pipeline and outputs | `verify_build.py` zero-diff for `lcd` against the previous `tokens.css` values; tests for unique names per theme; `check_spec.py` passes |
| 4 | Workstream 4: charts, tables and maps | Charts and tables keep their type in `mol`, in Figma and in code |
| 5 | Workstream 5: move `mol` across, delete the `mol-*` modes, retire 0021; AI Early Action switches to `data-theme` | AI Early Action's theme CSS reduced to what tokens can't do; no `mol-*` modes left |

## Verification

- **Build:** `verify_build.py` shows the `lcd` output is value-identical to today's. Names are unique within each theme and mode. Every reference resolves. `check_spec.py` passes.
- **Browser:** in light and dark, with the theme on `html` and on a container, a nested chart or table keeps its type, and focus rings and contrast pass ([0019](../decisions/0019-accessibility.md)).
- **Figma:** every component instance in `mol` keeps its bindings, with no detached layers. Mode switching on a frame changes theme, mode and breakpoint independently.
- **Skills:** the lcd-ds skill references (`tokens.md`, `colour.md`, `typography.md`) describe the theme tier.

## Communication

- **Designers:** a short Figma note on the three mode choices. The `mol` theme is available library-wide.
- **Consuming teams:** a changeset and a MIGRATION.md entry for the value exports, and a docs-site page on themes (how to set one, what a theme can change, and what it can't).
- **The brand team and the external reviewer (via AI Early Action):** what the `mol` theme covers, and how the digital judgement calls were made.

## Risks

- **Mode limits.** On the Professional plan, `semantic-theme` holds up to 10 themes. That's plenty, but each theme is one mode, not two, so light and dark must stay as variable pairs inside the theme.
- **Scoping in CSS.** Custom properties that reference `var()` resolve where they are declared, so a theme set on a container needs the semantic tokens re-declared there. That makes the CSS larger, as `.dark` already does. Phase 1 measures it.
- **Two layers to edit.** Designers change a brand in `semantic-theme`, not in `semantic-color`. Without the docs, people will edit the wrong layer.
- **Launch pressure.** AI Early Action launches in the week of 25 January on the `mol-*` modes. This RFC must not be on that path. Phase 5 follows the launch.

## Open questions

1. Are `--theme-*` tokens public, so that consumers may use them, or internal, emitted only for the semantic tokens to reference?
2. Which colour roles are themeable: the set AI Early Action needed (text, canvas, surface, border, interactive primary and secondary, focus, inverse, `static/brand`), or a smaller fixed set?
3. Should the old `colors.js` and `tokens.scss` shapes be kept as aliases for `lcd` (a minor version), or dropped (a major one)?
4. Charts and tables: option A (containers reset the theme) or option B (a data font family)?
5. Name of the default theme: `lcd` (London City Data), or `default`?

## Decisions this RFC will produce

- _Theme collection_ (new)
- _Figma conventions_ (amends 0010)
- _Colour_ (amends 0018)
- _Typography_ (amends 0003)
- _Token naming grammar_ (amends 0002): the `theme` tier
- _Token export and parsing_ (amends 0013; retires 0021)
- _Distribution and outputs_ (amends 0014)
- _Charts_ (amends 0008) and _Tables_ (amends 0007)

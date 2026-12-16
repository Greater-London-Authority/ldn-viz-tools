---
id: '0021'
title: The build skips project theme modes in the Figma library, and a theme's colours are static semantic tokens
status: proposed
date: 2026-12-16
released-in: null
deciders: [Chris Knight]
areas: [tokens, Colour]
breaking: false
supersedes: []
superseded-by: null
amends: ['0013', '0018']
amended-by: []
spec: ['Design tokens', 'Colour']
pr_url: ''
---

# 0021 — Project theme modes

## Context

AI Early Action has to launch in the Mayor of London brand, and the system has no theme axis. Designers need to see the brand in Figma, so the library gains project theme modes: `mol-light` and `mol-dark` on `semantic-color`, `mol-base` to `mol-xl` on `semantic-typography`, and the brand colours as static semantic tokens (`static/mol/*`, on primitives under `color/static/mol`). The export carries every mode. The build drops the mode from colour token names, so `mol-light.text` would be emitted as a second `--color-text`. It also reads every typography mode as a breakpoint. Both break the build or its output.

## Decision

- **The normaliser drops project theme modes before any filtering.** That covers `semantic-color` and `semantic-typography` modes named `{prefix}-*`. The prefixes are listed in `PROJECT_THEME_PREFIXES` in `sd/normalise.js`. The first is `mol`.
- **A theme's colours are static semantic tokens: `static/{prefix}/{name}`**, the same in every mode, like `static/gla/{hue}`. They are emitted as `--color-static-{prefix}-{name}`. The theme's modes point at them, so code reaches the theme's colours without using primitives.
- **A project applies its theme in its own CSS**, by overriding semantic tokens with the static theme colours, for example `--color-text: var(--color-static-mol-black)`.

The modes are a Figma-only aid until the system has a theme layer (RFC 0004). Skipping the modes keeps every output except the new static colours identical to a library without them. The cost is that the project's theme CSS is written by hand from the same values, not generated.

## Options considered

- **Skip the modes in the normaliser and emit the colours as static tokens** (chosen): one function and one test. The only new output is the `--color-static-mol-*` tokens.
- **Drop the theme's primitives too:** no new output, but a project could then only reach the colours through primitives, which components and projects must not use.
- **Emit the modes as theme selectors:** this is the real fix, but it needs a theme layer in the token structure first (RFC 0004).
- **Keep project modes out of the library:** designers can't see the brand, because the team's Figma plan doesn't show extended collections.
- **Don't export while the modes exist:** this fails silently the first time someone forgets.

## Consequences

- Every output gains the `static/mol` colours (`--color-static-mol-*`, `--primitive-color-static-mol-*`, and `static.mol` in `colors.js`). Nothing else changes.
- Other projects see the `mol` modes in the Figma library but not in code. They can use the `static/mol` colours anywhere.
- A new project theme needs its prefix added to `PROJECT_THEME_PREFIXES`.
- Retire this ADR when RFC 0004's theme layer replaces the modes.

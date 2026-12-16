---
id: '0021'
title: The build skips project theme modes in the Figma library
status: proposed
date: 2026-12-16
released-in: null
deciders: [Chris Knight]
areas: [tokens]
breaking: false
supersedes: []
superseded-by: null
amends: ['0013']
amended-by: []
spec: ['Design tokens']
pr_url: ''
---

# 0021 — Project theme modes

## Context

AI Early Action has to launch in the Mayor of London brand, and the system has no theme axis. Designers need to see the brand in Figma, so the library gains project theme modes: `mol-light` and `mol-dark` on `semantic-color`, `mol-base` to `mol-xl` on `semantic-typography`, and the brand colours as primitives under `color/mol`. The export carries every mode. The build drops the mode from colour token names, so `mol-light.text` would be emitted as a second `--color-text`. It also reads every typography mode as a breakpoint. Both break the build or its output.

## Decision

- **The normaliser drops project theme modes before any filtering.** That covers `semantic-color` and `semantic-typography` modes named `{prefix}-*`, and primitives under `primitive.color.{prefix}`. The prefixes are listed in `PROJECT_THEME_PREFIXES` in `sd/normalise.js`. The first is `mol`.
- **A project applies its theme in its own CSS**, by overriding semantic tokens, as it would without the modes.

The modes are a Figma-only aid until the system has a theme layer (RFC 0004). Skipping them keeps every output identical to a library without them. The cost is that the project's theme CSS is written by hand from the same values, not generated.

## Options considered

- **Skip the modes in the normaliser** (chosen): one function and one test, and no change to any output.
- **Emit the modes as theme selectors:** this is the real fix, but it needs a theme layer in the token structure first (RFC 0004).
- **Keep project modes out of the library:** designers can't see the brand, because the team's Figma plan doesn't show extended collections.
- **Don't export while the modes exist:** this fails silently the first time someone forgets.

## Consequences

- `tokens.css`, `system.css`, `colors.js`, `tokens.scss`, `tokens.json` and the docs module are unchanged.
- Other projects see the `mol` modes and `color/mol` primitives in the Figma library, but nothing in code.
- A new project theme needs its prefix added to `PROJECT_THEME_PREFIXES`.
- Retire this ADR when RFC 0004's theme layer replaces the modes.

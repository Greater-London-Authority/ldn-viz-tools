---
'@ldn-viz/themes': patch
---

The token build skips project theme modes (`mol-*`) in the Figma export, so a project can add brand modes to the library. The Mayor of London colours are emitted as static semantic tokens (`--color-static-mol-*`) once they are exported (ADR 0021).

---
'@ldn-viz/tables': patch
---

FIXED: renderer and `hintComponent` fields in `ColSpec` and `ResolvedColSpec` accept `Component<any>`. A Svelte component with its own props no longer causes a type error when used as a renderer.

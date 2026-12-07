---
'@ldn-viz/charts': patch
---

FIXED: when `autoDodgeLabels` is `true`, end-of-line labels are spaced by the number of lines each one wraps to, so labels wrapped by `labelLineWidth` no longer overlap. Labels that fit on one line are spaced 16px apart, as before.

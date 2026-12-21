# @ldn-viz/tables

## 9.1.0

### Minor Changes

- e207ef4: ADDED: `afterTable` snippet in `Table`, shown after the page-number buttons

### Patch Changes

- 2d76fde: FIXED: renderer and `hintComponent` fields in `ColSpec` and `ResolvedColSpec` accept `Component<any>`. A Svelte component with its own props no longer causes a type error when used as a renderer.

## 9.0.0

### Major Changes

- 64f5ed0: CHANGED: the footer of `ChartContainer` and `TableContainer` shows one `DownloadButton` that opens a menu of every format, instead of separate data and image buttons.
  CHANGED: `exportButtonsVariant` is renamed `downloadButtonVariant`. Its values are `standard` (the default), `compact` and `outline`. The `separate` value is removed. `ObservablePlot` and `Chart` pass `downloadButtonVariant` to `ChartContainer`.

### Patch Changes

- fda1ca6: FIXED: the `ColSpec.href` type is a function that takes the row and returns a string, which is how `DataCell` calls it
- fda1ca6: FIXED: range filters in `FilterMenu` filter the data
  FIXED: changing grouping, group sorting or column visibility from the table menus no longer throws
  FIXED: `GroupSizeBar` no longer throws when a row has no group
- Updated dependencies [64f5ed0]
- Updated dependencies [949e833]
- Updated dependencies [b45566d]
- Updated dependencies [fda1ca6]
- Updated dependencies [fda1ca6]
- Updated dependencies [fda1ca6]
- Updated dependencies [fda1ca6]
- Updated dependencies [949e833]
  - @ldn-viz/ui@26.0.0
  - @ldn-viz/themes@10.1.0
  - @ldn-viz/utils@4.1.0

## 8.0.0

### Major Changes

- f0d016a: - CHANGED: requires `@ldn-viz/themes` 10, now a peer dependency instead of a dependency, and its `index.css` (or `system.css`) loaded by the app. Tables use the `table-*` usage aliases; the cell alias is `table-body`.
  - CHANGED: `BarDivergingCell`, `BarDivergingAxis` and `PairArrowAxis` labels use the `table-body` and `chart-tick-sm` aliases. `textSize` is an optional override with no default. Axis ticks grow from 8px to 12px, and the axes are 24px tall.
  - CHANGED: the aggregate renderers' labels use `chart-tick-sm`.
  - FIXED: `Table` no longer takes `display: table-cell` from a Tailwind utility of the same name as the old cell alias.
  - CHANGED: `BarDivergingCell` colours diverging data with the `data.positive` and `data.negative` roles by default (negative bars were dark pink and are now red), and its zero line and labels use the `chart.axis`, `text` and `inverse.text` tokens, so they show in dark mode. The theme colours follow a change of theme.

### Patch Changes

- Updated dependencies [257b51d]
- Updated dependencies [eaca94a]
- Updated dependencies [f0d016a]
  - @ldn-viz/themes@10.0.0
  - @ldn-viz/ui@25.0.0

## 7.0.0

### Major Changes

- 46f1a37: CHANGED: refactor how state is handled within table library
- e1e3928: CHANGED: update typography to use new approach from design system 3.1

### Minor Changes

- 864fdfb: CHANGED: `TableContainer` is now constructed using the `ChromeHeader` and `ChromeFooter` from `@ldn-viz/ui`
  CHANGED: `TableContainer` now accepts `eyebrow`, `emphasis` (`primary`/`secondary`), `description`, and `hint`/`hintType`/`hintTitle` props
  CHANGED: `TableContainer` prop `subTitle` has been renamed to `subtitle`
  CHANGED: package no longer depends on `@ldn-viz/charts`

### Patch Changes

- Updated dependencies [0e03ccc]
- Updated dependencies [864fdfb]
- Updated dependencies [0d7953b]
- Updated dependencies [2633ae9]
- Updated dependencies [2633ae9]
- Updated dependencies [62ec2b9]
- Updated dependencies [bddeccb]
- Updated dependencies [6d20c4e]
- Updated dependencies [3a6075a]
- Updated dependencies [e1e3928]
  - @ldn-viz/ui@24.0.0
  - @ldn-viz/themes@9.0.0
  - @ldn-viz/utils@4.0.0

## 6.0.0

### Major Changes

- 9269ac2: CHANGED: Update tokens to new design system

### Patch Changes

- Updated dependencies [638c76d]
- Updated dependencies [8035407]
- Updated dependencies [b5ac9bb]
- Updated dependencies [d73427a]
- Updated dependencies [9269ac2]
- Updated dependencies [ac203e1]
- Updated dependencies [0c15080]
  - @ldn-viz/charts@8.0.0
  - @ldn-viz/ui@23.0.0
  - @ldn-viz/themes@8.0.0
  - @ldn-viz/utils@3.0.0

## 5.2.0

### Minor Changes

- 19f60cb: FIXED: column heading snow respect specified alignment when sortable

### Patch Changes

- Updated dependencies [2f18b94]
- Updated dependencies [56de83f]
- Updated dependencies [c2bdd76]
- Updated dependencies [946013e]
  - @ldn-viz/ui@21.2.0

## 5.1.0

### Minor Changes

- b8b9f1f: CHANGED: `BarDivergingCell` now has a `backgroundColor` prop

## 5.0.0

### Major Changes

- a01e1a5: CHANGED: update to use Svelte 5 and runes.
- 1a68b12: CHANGED: many channels of renderers can now accept either functions or literal values (allowing marks for different datums to be rendered differently). The `colorScale` channel has been renamed to `color` for consistency.

### Minor Changes

- a01e1a5: CHANGED: replace a <p> tag with a <div> tag

### Patch Changes

- Updated dependencies [a01e1a5]
- Updated dependencies [b2cae11]
- Updated dependencies [5dc637b]
- Updated dependencies [a01e1a5]
- Updated dependencies [a01e1a5]
- Updated dependencies [598dd04]
- Updated dependencies [3743366]
- Updated dependencies [a01e1a5]
- Updated dependencies [590fbf7]
- Updated dependencies [2d797e0]
- Updated dependencies [a01e1a5]
- Updated dependencies [a01e1a5]
- Updated dependencies [a01e1a5]
- Updated dependencies [dd74e6d]
- Updated dependencies [a01e1a5]
- Updated dependencies [a01e1a5]
- Updated dependencies [a01e1a5]
- Updated dependencies [e422408]
- Updated dependencies [a01e1a5]
- Updated dependencies [a01e1a5]
- Updated dependencies [09ba55a]
- Updated dependencies [09ba55a]
- Updated dependencies [09ba55a]
- Updated dependencies [a01e1a5]
- Updated dependencies [a01e1a5]
  - @ldn-viz/charts@7.0.0
  - @ldn-viz/ui@21.0.0
  - @ldn-viz/themes@7.0.0
  - @ldn-viz/utils@2.0.0

## 5.0.0-svelte5.10

### Patch Changes

- Updated dependencies [ce87f14]
  - @ldn-viz/ui@21.0.0-svelte5.9
  - @ldn-viz/charts@7.0.0-svelte5.9

## 5.0.0-svelte5.9

### Patch Changes

- Updated dependencies [8dca04b]
  - @ldn-viz/ui@21.0.0-svelte5.8
  - @ldn-viz/charts@7.0.0-svelte5.8

## 5.0.0-svelte5.8

### Minor Changes

- 6b7999a: FIXED: fix "ReferenceError: Cannot access 'updateTrigger' before initialization" error that sometimes occurs when rendering table

## 5.0.0-svelte5.7

### Patch Changes

- Updated dependencies [0abe727]
- Updated dependencies [6ea18e9]
- Updated dependencies [3789872]
  - @ldn-viz/ui@21.0.0-svelte5.7
  - @ldn-viz/charts@7.0.0-svelte5.7

## 5.0.0-svelte5.6

### Patch Changes

- Updated dependencies [d0c388f]
  - @ldn-viz/ui@21.0.0-svelte5.6
  - @ldn-viz/charts@7.0.0-svelte5.6

## 5.0.0-svelte5.5

### Patch Changes

- Updated dependencies [c4a34fa]
  - @ldn-viz/ui@21.0.0-svelte5.5
  - @ldn-viz/charts@7.0.0-svelte5.5

## 5.0.0-svelte5.4

### Patch Changes

- Updated dependencies [253b9b9]
  - @ldn-viz/ui@21.0.0-svelte5.4
  - @ldn-viz/charts@7.0.0-svelte5.4

## 5.0.0-svelte5.3

### Patch Changes

- Updated dependencies [0998f50]
- Updated dependencies [31020f3]
  - @ldn-viz/themes@6.1.0-svelte5.0
  - @ldn-viz/ui@21.0.0-svelte5.3
  - @ldn-viz/utils@1.1.1-svelte5.0
  - @ldn-viz/charts@7.0.0-svelte5.3

## 5.0.0-svelte5.2

### Patch Changes

- Updated dependencies [5e5408a]
  - @ldn-viz/ui@21.0.0-svelte5.2
  - @ldn-viz/charts@7.0.0-svelte5.2

## 5.0.0-svelte5.1

### Minor Changes

- 20fdf21: CHANGED: replace a <p> tag with a <div> tag

### Patch Changes

- Updated dependencies [0954da1]
- Updated dependencies [289e9be]
- Updated dependencies [46b4fab]
- Updated dependencies [6b37511]
- Updated dependencies [dc25586]
  - @ldn-viz/charts@7.0.0-svelte5.1
  - @ldn-viz/ui@21.0.0-svelte5.1

## 5.0.0-svelte5.0

### Major Changes

- 628016d: CHANGED: update to use Svelte 5 and runes.

### Patch Changes

- Updated dependencies [7962ee6]
- Updated dependencies [953d10c]
- Updated dependencies [a81fb27]
- Updated dependencies [4f1111a]
- Updated dependencies [4046add]
- Updated dependencies [0879ce9]
- Updated dependencies [628016d]
- Updated dependencies [7962ee6]
  - @ldn-viz/ui@21.0.0-svelte5.0
  - @ldn-viz/charts@7.0.0-svelte5.0

## 3.2.0

### Minor Changes

- bf61efc: CHANGED: hints for Table columns can now be a component (rather than string), and can be rendered as a Tooltip, Overlap, or Modal

### Patch Changes

- Updated dependencies [212ff05]
- Updated dependencies [f2f5f63]
- Updated dependencies [bec155b]
  - @ldn-viz/ui@19.2.0

## 3.1.0

### Minor Changes

- be4b0fa: CHANGED: improve ARIA for table component

### Patch Changes

- Updated dependencies [c66b03b]
- Updated dependencies [de9b000]
  - @ldn-viz/ui@18.1.0

## 3.0.0

### Major Changes

- ee9b859: Major version bump to deal with fact that svelte5 tag was mistakenly published as 2.6.1.

### Patch Changes

- b06d59e: FIXED: the first 2 rows are no longer missing when a `Table` is paginated

## 2.6.0

### Minor Changes

- efe6ad0: CHANGED: the `TextCell` now allows conditional control of fontWeight

### Patch Changes

- Updated dependencies [2321866]
- Updated dependencies [dc63318]
- Updated dependencies [fec8705]
- Updated dependencies [8c07d92]
- Updated dependencies [824b681]
- Updated dependencies [11e1f97]
- Updated dependencies [8321585]
- Updated dependencies [1610465]
- Updated dependencies [4eac8b2]
- Updated dependencies [978beb6]
- Updated dependencies [a04846c]
- Updated dependencies [56718bf]
- Updated dependencies [ae6a3df]
- Updated dependencies [adb7e59]
- Updated dependencies [49fd045]
- Updated dependencies [d344f2c]
- Updated dependencies [d9f2aca]
- Updated dependencies [2557336]
- Updated dependencies [bdbedf3]
  - @ldn-viz/charts@5.1.0
  - @ldn-viz/ui@16.0.0
  - @ldn-viz/themes@5.0.0

## 2.5.0

### Minor Changes

- 3eb1836: ADDED: `Table` and `TableContainer` components now have a slot to accept content to be displayed between the title/subtitle and table

### Patch Changes

- aa611ef: CHANGED: change icons to indicate sort direction when table is sorted based on column
- Updated dependencies [33ce5a9]
- Updated dependencies [d588473]
  - @ldn-viz/ui@15.2.2

## 2.4.2

### Patch Changes

- 7d12227: FIXED: use `<button>` element rather than `<div>` for some clickable elements
- 6ff6d1e: CHANGED: default to hide SVG option in image download button, as this will not give the exported result of downloading an image of the entire table
- Updated dependencies [7d12227]
- Updated dependencies [c145cf7]
- Updated dependencies [25428ea]
- Updated dependencies [c08ce0a]
- Updated dependencies [2e42c23]
- Updated dependencies [5f566bc]
- Updated dependencies [c1d600c]
- Updated dependencies [721774d]
- Updated dependencies [8c31d1b]
- Updated dependencies [0056c95]
  - @ldn-viz/ui@15.2.0
  - @ldn-viz/themes@4.0.1
  - @ldn-viz/charts@4.0.0

## 2.4.1

### Patch Changes

- 89b89e0: FIXED: correctly set file names of downloaded data and image files
- Updated dependencies [89b89e0]
  - @ldn-viz/charts@3.8.1
  - @ldn-viz/ui@14.8.1

## 2.4.0

### Minor Changes

- f4e7e27: FIXED: add padding to images of charts or tables downloaded in png format using ImageDownloadButton

### Patch Changes

- Updated dependencies [f51bc23]
- Updated dependencies [f4e7e27]
  - @ldn-viz/ui@14.8.0
  - @ldn-viz/charts@3.8.0

## 2.3.0

### Minor Changes

- 6dffda1: CHANGED: individual columns can be specified as not sortable

### Patch Changes

- Updated dependencies [ebd6a57]
- Updated dependencies [3d9026c]
  - @ldn-viz/ui@14.6.0

## 2.2.0

### Minor Changes

- 5df1150: CHANGED: tweak appearance of the Table by adjusting padding, defaulting to left-alignment of headers, using the mini variant of the filter icon, and vertically centering cell content

## 2.1.0

### Minor Changes

- 38c1ad5: CHANGED: the `textSize` prop of `BarDivergingAxis` and `PairAwrrowAxis` now accepts a number (in pixels) rather than string
- 2bac145: CHANGED: the colors used in the `PairArrowCell` component can now be customized
- ba7417c: ADDED: table headers can now be left/right/center aligned

### Patch Changes

- f49f50e: CHANGED: the baseline of the `PairArrowAxis` now extends for the full width of the cell, rather than being shortened by the padding

## 2.0.0

### Major Changes

- 8e077bb: CHANGED: columns in the `Table` are now sized relatively, and by default respond by changing size so that the table fills
  the width of the parent container.

## 1.6.1

### Patch Changes

- 9dee938: FIXED: remove `border-b` class that should not have been applied to tabel header
- Updated dependencies [e9a98b1]
  - @ldn-viz/charts@3.3.0

## 1.6.0

### Minor Changes

- 510fa38: ADDED: `BarDivergingCell` renderer now accepts `textSize`/`positiveColor`/`negativeColor` props
- 9b7462a: CHANGED: update table container to match new chart container api
- 122ed51: CHANGED: `Table` now defaults to `showColSummaries` being `false`
- f649103: CHANGED: table no longer sets a fixed height unless the `virtualise` prop is true
- fcd3e47: CHANGED: in `Table` component, it is now possible to disable the horizontal rule above the header

### Patch Changes

- Updated dependencies [8aac39d]
  - @ldn-viz/charts@3.2.0

## 1.5.0

### Minor Changes

- 8424fed: CHANGED: allow axis renderers to be specified by name (as strings, rather than Svelte components) in table specifications

### Patch Changes

- Updated dependencies [e42e0fe]
  - @ldn-viz/ui@14.3.0

## 1.4.0

### Minor Changes

- aed4a52: ADDED: `BarDivergingCell` and `PairArrowCell` cell encodings

  FIXED: mis-alignment of header and data rows

  ADDED: ability to add an axis in the heading of tables

## 1.3.0

### Minor Changes

- 33a1934: CHANGED: remove `capitalization` class from header cells in Table

## 1.2.0

### Minor Changes

- 8ec03ca: FIXED: fix issue that caused two horizontal scrollbars to appear when embedding a wide table in a modal.

### Patch Changes

- a220cda: MINOR: update TableContainer to work with new export buttons.
- 18bea73: FIXED: table now updates when `data` prop is updated.

## 1.1.0

### Minor Changes

- 2fb99f4: ADDED: added `columnMapping` prop to `Table` component, to allow columns to be renamed before data download

### Patch Changes

- Updated dependencies [f11222c]
- Updated dependencies [2fb99f4]
- Updated dependencies [38ac6b1]
- Updated dependencies [fc08482]
- Updated dependencies [09e55ec]
- Updated dependencies [f11222c]
  - @ldn-viz/charts@3.1.0
  - @ldn-viz/ui@14.0.0

## 1.0.0

### Major Changes

- 9f1adf7: CHANGED: change how we handle color tokens

### Patch Changes

- Updated dependencies [9f1adf7]
- Updated dependencies [881aa44]
- Updated dependencies [9f1adf7]
- Updated dependencies [9f1adf7]
  - @ldn-viz/charts@2.0.0
  - @ldn-viz/themes@2.0.0
  - @ldn-viz/ui@11.0.0
  - @ldn-viz/utils@0.2.0

## 0.3.0

### Minor Changes

- 541e6e8: ADDED: it is now possible to display explanatory information about each column in a tooltip.

## 0.2.0

### Minor Changes

- ec1feea: FIXED: fix the rendering of wide tables
- 66d62ad: ADDED: the visual encoding applied to cells can also depend on the values in other column(s)

### Patch Changes

- 1a150e4: FIXED: changed color of text in popover menu so they are usable in dark mode
- Updated dependencies [71f1f62]
  - @ldn-viz/ui@9.1.1

## 0.1.0

### Minor Changes

- 2205146: ADDED: created `@ldn-viz/tables` package and `Table` component

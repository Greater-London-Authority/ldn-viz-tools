# ldn-viz-tools-charts

## 11.0.2

### Patch Changes

- 4ec39d8: FIXED: when `autoDodgeLabels` is `true`, end-of-line labels are spaced by the number of lines each one wraps to, so labels wrapped by `labelLineWidth` no longer overlap. Labels that fit on one line are spaced 16px apart, as before.

## 11.0.1

### Patch Changes

- 82e6051: FIXED: themes are correctly applied to `axisY` in a case when data (as well as on options object) are provided
- Updated dependencies [bc8989b]
- Updated dependencies [cd76d0b]
- Updated dependencies [5045f44]
- Updated dependencies [b830cf0]
- Updated dependencies [b830cf0]
  - @ldn-viz/ui@26.1.0

## 11.0.0

### Major Changes

- 64f5ed0: CHANGED: the footer of `ChartContainer` and `TableContainer` shows one `DownloadButton` that opens a menu of every format, instead of separate data and image buttons.
  CHANGED: `exportButtonsVariant` is renamed `downloadButtonVariant`. Its values are `standard` (the default), `compact` and `outline`. The `separate` value is removed. `ObservablePlot` and `Chart` pass `downloadButtonVariant` to `ChartContainer`.

### Minor Changes

- 77bde86: CHANGED: remove `py-8` class from `Chart` component
- d07aef9: ADDED: `Donut` commponent

### Patch Changes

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

## 10.0.1

### Patch Changes

- a90116e: CHANGED: several chart factory functions are now exported (`chartFns`, `getDescription`, `getEndOfLineLabelMarks`)

## 10.0.0

### Major Changes

- f0d016a: - CHANGED: requires `@ldn-viz/themes` 10, now a peer dependency, and its `index.css` (or `system.css`) loaded by the app. Chart text uses the product typeset with the `chart-*` usage aliases, and Observable Plot text reads the role custom properties.

### Patch Changes

- Updated dependencies [257b51d]
- Updated dependencies [eaca94a]
- Updated dependencies [f0d016a]
  - @ldn-viz/themes@10.0.0
  - @ldn-viz/ui@25.0.0

## 9.5.0

### Minor Changes

- f07079f: CHANGED: enabe `autoDodgeLabels` for `lineChartWithForecasts`

## 9.4.1

### Patch Changes

- 3c77293: FIXED: choropleth tooltips now open when they should

## 9.4.0

### Minor Changes

- 362fc2c: CHANGED: use our own ColorLegend component in choropleths, rather than ObservablePlot default
- e846d93: CHANGED: allow user to specify the color of areas with no associated data in choropleths rendered by `Chart`.

## 9.3.0

### Minor Changes

- e9e2397: FIXED: The `ObservablePlot` component no longer re-renders the `controls` snippet when the `spec` is updated. Previously a slider control that updated the chart would be re-created when its value channged, preventing it from being smoothly adjusted.
- d583a6c: ADDED: export `Chart` chart factory component.

## 9.2.1

### Patch Changes

- 9e952e2: FIXED: correct swapped types for `ruleX`/`ruleY`
- Updated dependencies [861cf62]
- Updated dependencies [ff50fb5]
- Updated dependencies [0e464ed]
  - @ldn-viz/ui@24.3.0

## 9.2.0

### Minor Changes

- 589906c: FIXED: correctly add dashed line style

### Patch Changes

- Updated dependencies [df7cd85]
- Updated dependencies [7a8499d]
- Updated dependencies [af4d3bd]
- Updated dependencies [47c3895]
- Updated dependencies [50f265c]
  - @ldn-viz/ui@24.2.0

## 9.1.0

### Minor Changes

- 5a76198: FIXED: `ObservablePlot` now passes `subtitle` (rather than `SubTitle`) to `ChartContainer`, fixing regression when prop was renamed
- e013788: CHANGED: replaced many `any` types with tighter types
- e0d5450: CHANGED: adjusted size of Observable Plot color legends

### Patch Changes

- Updated dependencies [e013788]
  - @ldn-viz/ui@24.1.0

## 9.0.0

### Major Changes

- 864fdfb: CHANGED: `ChartContainer` is now constructed using the `ChromeHeader` and `ChromeFooter` from `@ldn-viz/ui`.
  CHANGED: `ChartContainer` now accepts `eyebrow`, `emphasis` (`primary`/`secondary`) and `hint`/`hintType`/`hintTitle` props
  CHANGED: `ChartContainer` props have been renamed: `subtitle` replaces `subTitle`, and `description` replaces `chartDescription`
  REMOVED: `ExportBtns` has been moved to `@ldn-viz/ui` and renamed to `ExportButtons`; its `chartToCapture` prop has been renamed to `elementToCapture`
  REMOVED: `Title`/`Subtitlte`/`Footer` have been removed - use the `ChromeHeader` and `ChromeFooter` from `@ldn-viz/ui` instead.
- e1e3928: CHANGED: update typography to use new approach from design system 3.1

### Minor Changes

- a223a29: CHANGED: apply the `break-inside-avoid` class to the `ChartContainer` to avoid pagebreaks splitting it across pages when printed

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
  - @ldn-viz/utils@4.0.0

## 8.0.0

### Major Changes

- 9269ac2: CHANGED: Update tokens to new design system

### Minor Changes

- 638c76d: CHANGED: allow `columnMapping` prop to be supplied to `ChartContainer` or `ObservablePlot`
- 8035407: CHANGED: apply styling to links in chart footers
- b5ac9bb: CHANGED: downloaded images of `ObservablePlot` plots now include the legend
- d73427a: FIXED: when an `ObservablePlot` image is downloaded as an SVG, the size of the SVG is now set correctly
- 0c15080: CHANGED: `ObservablePlot` can now passes the `id` prop through to `ChartContainer`

### Patch Changes

- Updated dependencies [d73427a]
- Updated dependencies [9269ac2]
- Updated dependencies [ac203e1]
  - @ldn-viz/ui@23.0.0
  - @ldn-viz/utils@3.0.0

## 7.1.0

### Minor Changes

- 6ffd5e2: CHANGED: allow HTML formatting to be used in chart title/subTitle/source/byline/note

### Patch Changes

- Updated dependencies [6c3607d]
- Updated dependencies [8402081]
- Updated dependencies [792b3f6]
- Updated dependencies [2398df2]
  - @ldn-viz/ui@22.0.0

## 7.0.0

### Major Changes

- a01e1a5: CHANGED: update to use Svelte 5 and runes.

### Minor Changes

- a01e1a5: ADDED: defaultRect and defaultBar plot fragments

  CHANGED: plot function now checks for options.facet to apply defaultSizeFacet fragment

- a01e1a5: CHANGED: defaultArea plot fragment uses fillOpacity instead of opacity for consistency with other plot fragments
- a01e1a5: CHANGED: added `onChange` event handler prop to `CheckboxGroup`.

### Patch Changes

- Updated dependencies [b2cae11]
- Updated dependencies [5dc637b]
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
- Updated dependencies [e422408]
- Updated dependencies [a01e1a5]
- Updated dependencies [09ba55a]
- Updated dependencies [09ba55a]
- Updated dependencies [a01e1a5]
- Updated dependencies [a01e1a5]
  - @ldn-viz/ui@21.0.0
  - @ldn-viz/utils@2.0.0

## 7.0.0-svelte5.9

### Patch Changes

- Updated dependencies [ce87f14]
  - @ldn-viz/ui@21.0.0-svelte5.9

## 7.0.0-svelte5.8

### Patch Changes

- Updated dependencies [8dca04b]
  - @ldn-viz/ui@21.0.0-svelte5.8

## 7.0.0-svelte5.7

### Patch Changes

- Updated dependencies [0abe727]
- Updated dependencies [6ea18e9]
- Updated dependencies [3789872]
  - @ldn-viz/ui@21.0.0-svelte5.7

## 7.0.0-svelte5.6

### Patch Changes

- Updated dependencies [d0c388f]
  - @ldn-viz/ui@21.0.0-svelte5.6

## 7.0.0-svelte5.5

### Patch Changes

- Updated dependencies [c4a34fa]
  - @ldn-viz/ui@21.0.0-svelte5.5

## 7.0.0-svelte5.4

### Patch Changes

- Updated dependencies [253b9b9]
  - @ldn-viz/ui@21.0.0-svelte5.4

## 7.0.0-svelte5.3

### Patch Changes

- Updated dependencies [31020f3]
  - @ldn-viz/ui@21.0.0-svelte5.3
  - @ldn-viz/utils@1.1.1-svelte5.0

## 7.0.0-svelte5.2

### Patch Changes

- Updated dependencies [5e5408a]
  - @ldn-viz/ui@21.0.0-svelte5.2

## 7.0.0-svelte5.1

### Minor Changes

- 0954da1: ADDED: defaultRect and defaultBar plot fragments

  CHANGED: plot function now checks for options.facet to apply defaultSizeFacet fragment

### Patch Changes

- Updated dependencies [289e9be]
- Updated dependencies [46b4fab]
- Updated dependencies [6b37511]
- Updated dependencies [dc25586]
  - @ldn-viz/ui@21.0.0-svelte5.1

## 7.0.0-svelte5.0

### Major Changes

- 4f1111a: CHANGED: update to use Svelte 5 and runes.

### Minor Changes

- 953d10c: CHANGED: defaultArea plot fragment uses fillOpacity instead of opacity for consistency with other plot fragments
- 628016d: CHANGED: added `onChange` event handler prop to `CheckboxGroup`.

### Patch Changes

- Updated dependencies [7962ee6]
- Updated dependencies [a81fb27]
- Updated dependencies [4046add]
- Updated dependencies [0879ce9]
- Updated dependencies [7962ee6]
  - @ldn-viz/ui@21.0.0-svelte5.0

## 5.2.0

### Minor Changes

- 885ecf1: FIXED: fixed custom tooltips in ObservablePlot component
- 41d345f: CHANGED: Steps down mid button size (40px) to match height of input elements.
  CHANGED: Adds borders and shadows to tooltips/popovers and improves contrast of overlay components - especially relevant in map context

### Patch Changes

- ceaaf7a: CHANGED: Replace typography plugin with custom plugin implemtation that uses token values from Figma
- Updated dependencies [6e75123]
- Updated dependencies [aae5771]
- Updated dependencies [41d345f]
  - @ldn-viz/ui@17.1.0

## 5.1.0

### Minor Changes

- 2321866: CHANGED: add ability to align the sub-components of two or more `ChartContainers` placed side-by-side
- 56718bf: FIXED: order of alt and description in `ChartContainer` component and removed 'View description' button from image capture on download
- d344f2c: CHANGED: Update to design tokens for color A11y. Component classes updated where neccesary. Button component api deprected 'condition' prop - now uses extended 'emphasis' options. Changes also reflected in Figma file

### Patch Changes

- Updated dependencies [dc63318]
- Updated dependencies [fec8705]
- Updated dependencies [824b681]
- Updated dependencies [11e1f97]
- Updated dependencies [8321585]
- Updated dependencies [1610465]
- Updated dependencies [4eac8b2]
- Updated dependencies [978beb6]
- Updated dependencies [a04846c]
- Updated dependencies [ae6a3df]
- Updated dependencies [adb7e59]
- Updated dependencies [49fd045]
- Updated dependencies [d344f2c]
- Updated dependencies [2557336]
- Updated dependencies [bdbedf3]
  - @ldn-viz/ui@16.0.0

## 5.0.1

### Patch Changes

- 9c33886: ADDED: export the `plot` and `getDefault` functions, and `Plot` object

## 5.0.0

### Major Changes

- 028ad2f: ADDED: `currentTheme` store to `ui` package and use in `chart` examples. Implement accessibility improvements in charts and illustrate with line chart example

### Minor Changes

- 028ad2f: ADDED: ARIA attributes and global ariaHidden for accessibility
- 028ad2f: ADDED: chartDescription modal to Footer for use in chart and chartDescription for accessibility to ChartContainer

### Patch Changes

- Updated dependencies [028ad2f]
- Updated dependencies [4556f05]
- Updated dependencies [5c06c36]
- Updated dependencies [f5de052]
- Updated dependencies [7487cd8]
- Updated dependencies [0ea3bc4]
- Updated dependencies [7dc2bfb]
- Updated dependencies [028ad2f]
  - @ldn-viz/ui@15.3.0
  - @ldn-viz/utils@1.1.0

## 4.0.0

### Major Changes

- 8c31d1b: CHANGED: `ObservablePlot` and `ObservablePlotInner` now default to using a wrapper about Observable Plot;s `Plot.plot()` that applies default chart styling
- 8c31d1b: ADDED: wrapper functions that wrap Observable Plot's mark functions and apply default styling

### Minor Changes

- 5f566bc: CHANGED: switch from `html2canvas` to `html-to-image` in the `ImageDownloadButton`

### Patch Changes

- Updated dependencies [7d12227]
- Updated dependencies [c145cf7]
- Updated dependencies [c08ce0a]
- Updated dependencies [2e42c23]
- Updated dependencies [5f566bc]
- Updated dependencies [c1d600c]
- Updated dependencies [721774d]
- Updated dependencies [0056c95]
  - @ldn-viz/ui@15.2.0

## 3.8.2

### Patch Changes

- 6dc5105: Housekeeping: squash console warnings in storybook from unused props
- Updated dependencies [1c134d6]
- Updated dependencies [a3726bf]
- Updated dependencies [4e4f7c5]
- Updated dependencies [0313649]
- Updated dependencies [09fa609]
- Updated dependencies [6dc5105]
- Updated dependencies [e397e35]
- Updated dependencies [68780ea]
  - @ldn-viz/ui@15.1.0

## 3.8.1

### Patch Changes

- 89b89e0: FIXED: correctly set file names of downloaded data and image files
- Updated dependencies [89b89e0]
  - @ldn-viz/ui@14.8.1

## 3.8.0

### Minor Changes

- f4e7e27: FIXED: add padding to images of charts or tables downloaded in png format using ImageDownloadButton

### Patch Changes

- Updated dependencies [f51bc23]
  - @ldn-viz/ui@14.8.0

## 3.7.0

### Minor Changes

- 72db5e6: FIXED: addEventHandlerInner no longer expects x and y values (fixes regression in 3.5.0)

## 3.6.0

### Minor Changes

- a8170bb: CHANGED: improve footer in `ChartContainer` component

### Patch Changes

- a581914: FIXED: fix regression that caused width of `ObservablePlot`/`ObservablePlotInner` to not respond to changes in width of parent container

## 3.5.0

### Minor Changes

- d36a893: ADDED: `ObservablePlot` now applies a `ChartContainer` wrapper around a separate `ObservablePlotInner` components and accepts a `controls` slot

## 3.4.0

### Minor Changes

- eff5d0e: ADDED: `ChartContainer` component now accepts a `controls` slot
- 04e407a: Adjust reponisve layout of export buttons

### Patch Changes

- Updated dependencies [e4b3ff7]
- Updated dependencies [e62fd68]
  - @ldn-viz/ui@14.4.0

## 3.3.0

### Minor Changes

- e9a98b1: FIXED: support event handlers for marks that have `x1`/`x2`/`cx` attributes instead of `x`, and `y1`/`y2`/`cy` attributes instead of `y`

## 3.2.0

### Minor Changes

- 8aac39d: FIXED: export `addEventHandler` and `registerTooltip`

## 3.1.1

### Patch Changes

- 9f5ab57: MINOR: fixed use of MultiActionButton props form ImageDownloadButton and DataDownloadButton.
- Updated dependencies [9f5ab57]
- Updated dependencies [40c49a5]
  - @ldn-viz/ui@14.1.0

## 3.1.0

### Minor Changes

- f11222c: CHANGED: update design of `ChartContainer` component, and refactor props that specify the footer
- 2fb99f4: ADDED: added `columnMapping` prop to `ExportBtns` component, to allow columns to be renamed before data download

### Patch Changes

- Updated dependencies [38ac6b1]
- Updated dependencies [fc08482]
- Updated dependencies [09e55ec]
- Updated dependencies [f11222c]
  - @ldn-viz/ui@14.0.0

## 3.0.0

### Major Changes

- b55dab9: CHANGED: moved `userThemeSelectionStore` and `currentThemeMode` from `theme` package to `ui` package

### Patch Changes

- Updated dependencies [b55dab9]
  - @ldn-viz/ui@13.0.0

## 2.0.2

### Patch Changes

- 69686cf: FIXED: adds missing `@ldn-viz/util` dependency to `package.json` of `maps`, `ui`, and `charts` packages.
- 4c860bc: FIXED: update path used to import theme package
- Updated dependencies [69686cf]
  - @ldn-viz/ui@11.0.1

## 2.0.1

### Patch Changes

- ddbae5c: FIXED: export the exports from observablePlotFragments.ts from package

## 2.0.0

### Major Changes

- 9f1adf7: CHANGED: change how we handle color tokens

### Patch Changes

- Updated dependencies [9f1adf7]
- Updated dependencies [881aa44]
- Updated dependencies [9f1adf7]
  - @ldn-viz/ui@11.0.0

## 1.5.0

### Minor Changes

- 9a5f3ef: CHANGED: allow custom Tooltip components to be used with `ObservablePlot` component
- 0bd025a: ADDED: fragments of Observable Plot specifications encoding default styling
  ADDED: `preprocessOptions` function for creating multiple marks with different values of options
  ADDED: functions for adding registering event handlers for observable plot marks

### Patch Changes

- Updated dependencies [ffffac0]
- Updated dependencies [ae07a91]
- Updated dependencies [c0814a6]
- Updated dependencies [bcf8773]
- Updated dependencies [129cf32]
- Updated dependencies [628ae2c]
- Updated dependencies [e4fc1dc]
- Updated dependencies [8d57614]
- Updated dependencies [7ded8e8]
- Updated dependencies [12f8b2a]
  - @ldn-viz/ui@9.0.0

## 1.4.0

### Minor Changes

- c703bb6: CHANGED - specify Svelte version as a range rather than pinning specific version.

### Patch Changes

- Updated dependencies [c703bb6]
  - @ldn-viz/ui@5.2.0

## 1.3.0

### Minor Changes

- 48b02df: ADDED - color theme object and functions for generating color scales

### Patch Changes

- Updated dependencies [74db575]
- Updated dependencies [030c002]
  - @ldn-viz/ui@3.6.0

## 1.2.0

### Minor Changes

- 35cdb77: adds index files to routes (stops warnings) adds tailwind to maps

### Patch Changes

- Updated dependencies [3d2918e]
- Updated dependencies [d42c49b]
- Updated dependencies [1d0f93b]
- Updated dependencies [a988817]
- Updated dependencies [35cdb77]
  - @ldn-viz/ui@3.3.0

## 1.1.0

### Minor Changes

- 6df130b: Added: `ObservablePlot` component for rendering a chart using Observable's Plot library
  Changed: Updated the `ChartContainer` component

### Patch Changes

- Updated dependencies [10f9fca]
- Updated dependencies [94dee5e]
  - @ldn-viz/ui@3.2.0

## 1.0.0

### Major Changes

- 0651ebb: CHANGED - update from Svelte 3 to Svelte 4 and update Storybook

### Patch Changes

- Updated dependencies [0651ebb]
  - @ldn-viz/ui@1.0.0

## 0.0.3

### Patch Changes

- db4714c: Replace boilerplate README files
- Updated dependencies [db4714c]
- Updated dependencies [d5434ea]
- Updated dependencies [99de4e1]
- Updated dependencies [1c76060]
- Updated dependencies [29a2beb]
- Updated dependencies [e960b60]
  - @ldn-viz/ui@0.1.0

## 0.0.2

### Patch Changes

- ed854f2: Initial release

## 0.0.2

### Patch Changes

- Do initial release.

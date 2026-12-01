# ldn-viz-tools-ui

## 26.1.1

### Patch Changes

- d5065b6: CHANGED: adjust line heights and alignment of metric

## 26.1.0

### Minor Changes

- cd76d0b: CHANGED: `DownloadButton` now accepts an optional `trigger` prop to be used in place of the default button.
- b830cf0: CHANGED: `RadioButton` uses `id` as the `id` of its `<input>` instead of `input-{id}`, matching `Checkbox`. An external `<label for={id}>` can now name the input. Anything that targets `#input-{id}` needs updating.

  ADDED: `value` prop on `RadioButton`. It sets the input's `value` and defaults to `id`.

  CHANGED: inputs in `RadioButtonGroup` use `{group id}-{option id}` as their `id`, so two groups with the same option ids no longer clash. `selectedId` still holds the option `id`.

  FIXED: in a `LayerControl` with `mutuallyExclusive` set, the layer label now names the radio button, and clicking the label selects the layer.

  FIXED: each `FillTypeControl` uses its own radio `name`, so its radio buttons no longer form one browser group with the fill controls of other layers.

### Patch Changes

- bc8989b: FIXED: `CheckboxSolid` and `RadioButtonSolid` have a minimum height of 40px, down from 44px, so they line up with the default `Button` and with inputs.
  FIXED: horizontal `Tabs` have a minimum height of 40px. Vertical tabs are unchanged.
- 5045f44: FIXED: `Trigger` adds its `!justify-end` class to a `class` passed by the caller. Before, it replaced the caller's classes.
  FIXED: the `ColorPicker` swatches are white circles with the colour centred, and a ring marks the selected colour. Each swatch has the colour name as its accessible name, and `aria-pressed` on the selected one. The colour name no longer shows as a tooltip on hover.
  FIXED: the `LayerControl` popover arrows point at the centre of their trigger. The colour chip is centred in its focus outline.
- b830cf0: FIXED: selecting an option in `RadioButtonGroupSolid` or `CheckboxSolid` no longer scrolls the page to the top. The hidden input is now positioned within its own button.

## 26.0.0

### Major Changes

- 64f5ed0: ADDED: `DownloadButton`, one button that opens a menu of data formats (CSV, JSON) and image formats (PNG, SVG). Set `compact` for an icon-only button, or `outline` for an outline button.
  ADDED: `downloadCSV`, `downloadJSON` and `downloadImage` are exported, for building a custom download control.
  ADDED: `resolveDownloadFormats` converts `dataDownload` and `imageDownload` values (`true`, `false` or an array of formats) into the format lists that `DownloadButton` takes. The types `DataFormat`, `ImageFormat`, `DataDownloadOption` and `ImageDownloadOption` are exported with it.
  REMOVED: `ExportButtons`, `DataDownloadButton` and `ImageDownloadButton`. Use `DownloadButton` instead.

### Minor Changes

- 949e833: ADD: component to handle scrollable areas based on bits-ui scrollable area

### Patch Changes

- b45566d: CHANGED: Adjust positioning of hint in chrome header
- fda1ca6: FIXED: the `AsyncButton` spinner has a stroke colour when `emphasis="secondary"`
- fda1ca6: FIXED: `AnalyticsAndCookieConsent` applies its cookie banner style overrides. The compiler had removed them because `<style global>` isn't supported.
- fda1ca6: FIXED: `RadioButtonSolidProps` names the icon prop `RawIcon`, which is the prop `RadioButtonSolid` reads. Options passed to `RadioButtonGroupSolid` and `CheckboxGroupSolid` still use `rawIcon`.
- Updated dependencies [949e833]
  - @ldn-viz/themes@10.1.0

## 25.3.0

### Minor Changes

- ba41cbd: CHANGED: `Toc` accepts a `topClass` prop

## 25.2.0

### Minor Changes

- cb71a0c: CHANGED: `MarkdownLink` passes extra props to its `<a>` element

## 25.1.0

### Minor Changes

- cefb966: ADDED: `MarkdownLink`. `MarkdownPre`, `MarkdownTable`, and `EnhancedImage` components
- 08073c7: ADDED: `PageNav` component, which links to the previous and next pages in a sequence
- a903c49: ADDED: `Toc` table of contents component

### Patch Changes

- 40eaa29: CHANGED: A left or right sidebar in AppShell sticks to the top of the viewport, so it stays in view while the content scrolls. The Close button in a vertical tab bar stays at the bottom of the screen while a page header is in view.
- 40eaa29: CHANGED: A top or bottom sidebar in AppShell sticks to the edge of the viewport, so its tab bar or toggle stays on screen on a long page, and a footer after the AppShell pushes it along.
- 40eaa29: CHANGED: AppShell pads its content on the side of a sidebar with tabs, so the tab bar no longer covers the edge of the content.
- 2436d81: Moves the example layouts from the ui package to the Storybook app, under a new Example Layouts section, because the examples use the charts, maps and tables packages. Replaces the dashboard examples with four that use fictional data: a starter dashboard, an overview dashboard, a map application and a multi-page data explorer. Adds example layouts for a report and a documentation page, and rewrites the typography sample.
- 47f9c91: FIXED: `CheckboxSolid`, `RadioButtonSolid` and `TabLabel` now use `interactive-secondary-muted` for unselected items, selected `CheckboxSolid` and `RadioButtonSolid` labels are semibold, `NavigationMenu`'s active item is semibold, and the `Sidebar` close button's text darkens on hover.
- d955276: FIXED: `Modal` moves focus from the trigger to the dialog when it opens, so a screen reader reads its title and description. The `title` snippet is now required, because it names the dialog. The description is only rendered when a `description` snippet is passed. The title is set in `.title-sm` to match Figma.
- 392c1e1: FIXED: `PlacardButton` shows its hover colours on keyboard focus, and a `newWindow` link uses the `ArrowTopRightOnSquare` icon and tells screen readers it opens in a new tab. The footer text is set in `.label-md`.
- 40eaa29: FIXED: A Sidebar with tabs shows its first tab when no tab is selected, as Tabs does.
- Updated dependencies [47f9c91]
  - @ldn-viz/themes@10.0.2

## 25.0.0

### Major Changes

- f0d016a: - CHANGED: requires `@ldn-viz/themes` 10, now a peer dependency, and its `index.css` (or `system.css`) loaded by the app. Components set type with v4 role classes and usage aliases (`label-md`, `button-label`, `dashboard-main-title`), typesets with `typeset-product` and `typeset-longform`, and flow with `flow-standard` and `gap-flow`. See the themes `MIGRATION.md`.
  - CHANGED: `Card` spaces its header, content and footer with `gap-flow`: 8px in a standard flow context, as before, and 4px in a compact one.
  - CHANGED: the parts of a title group have no space between them, in `TitleGroup` and in `DashboardTitle`, `DashboardSectionTitle`, `PageTitle` and `PageSectionBreak`.
  - CHANGED: `DashboardTitle` and `DashboardSectionTitle` use the dashboard usage aliases, as Figma does: the section title is `headline-sm`, and the subtitles are `subhead-md` and `subhead-sm`. `PageSectionBreak` has a `size` prop (`sm`, `md`, `lg`) that sets `title-{size}` and `subtitle-{size}`; the default, `lg`, replaces `headline-lg`.
  - CHANGED: `Button` `lg` (not square) is 48px tall, down from 64px. The positive, negative and caution variants use `text-color-inverse-text`.
  - CHANGED: `Select`, `Input` and the other form controls are 40px tall, to line up with the default `Button`. `Select` options are 40px, with the control's padding.
  - CHANGED: `ColorLegend`'s title is `caption-sm` semi-bold and its end labels `chart-tick-sm`.
  - CHANGED: raised components (`Callout`, `Modal`, `Popover`, `Tooltip`, `Toast` and others) use the `elevation-*` classes instead of Tailwind's `shadow-*`, at the same shadows. `LoginForm` uses `bg-color-surface` instead of `bg-white`.
  - FIXED: `AppShell`'s main area can shrink below the width of its widest content.

### Patch Changes

- Updated dependencies [257b51d]
- Updated dependencies [eaca94a]
  - @ldn-viz/themes@10.0.0

## 24.4.0

### Minor Changes

- 5117a14: FIXED: Input no longer incorrectly clamps value when `type="range"`

## 24.3.1

### Patch Changes

- d39b003: FIXED: `AppShell` sidebar placement is no longer lost during HMR or client-side navigation

## 24.3.0

### Minor Changes

- 861cf62: CHANGED: Apply correct CSS variables to `form-label` class
- 0e464ed: CHANGED: `Card` now accepts optional `header` and `footer` snippets to replace defaults

### Patch Changes

- ff50fb5: FIXED: if no name is provided to `RadioButtonGroupSolid`, generate a random id rather than falling back on empty string (if a page included two `RadioButtonGroupSolid` with no `name` then clicking the second would scroll to the first)

## 24.2.0

### Minor Changes

- df7cd85: ADDED: `Metric` component — a single figure with reference/context value and change.
- 7a8499d: ADDED: `DashboardTitle`, `SectionTitle`, `PageTitle` and `SectionBreak` components.
- af4d3bd: CHANGED: `Sidebar` now has a `slim` variant
- 47c3895: Extends interactive-primary token set with -text to address color contrast issues in dark mode.
- 50f265c: - CHANGED: toaster now interprets a `timeToLive` of `0` as infinity (as it does for negative values), rather than DEFAULT_TIME_TO_LIVE
  - CHANGED: `classNames` now trims whitespace within a single argument
  - FIXED: `NavigationMenu` can now return matches for a item with no href (if there is no more specific match)

## 24.1.0

### Minor Changes

- e013788: CHANGED: replaced many `any` types with tighter types

## 24.0.0

### Major Changes

- 864fdfb: ADDED: `ExportButtons` (moved from `@ldn-viz/charts`); its `chartToCapture` prop has been renamed to `elementToCapture`

  ADDED: `Card`, `ChromeHeader`, `ChromeFooter` and `TitleGroup`

- 3a6075a: CHANGED: refactored state managment
  FIXED: fix bug in bar length in `BarCell`
- e1e3928: CHANGED: update typography to use new approach from design system 3.1

### Minor Changes

- 0e03ccc: FIXED: `MultipleActionButton` is disabled if it has no options
- 0d7953b: FIXED: highlighted value marker in `ColorLegend` now changes color based on theme, so remains visible in dark mode
- 2633ae9: FIXED: rawIcons now work again in `RadioButtonSolid` and `Tab`
- 2633ae9: FIXED: updated class name applied to highlighted location in `GeocoderSuggestion`
- 62ec2b9: FIXED: the error modal in `Geolocator` no longer has a "More info" trigger rendered
- bddeccb: CHANGED: made `open` prop optional for `Overlay`/`Popover`/`Tooltip`
- 6d20c4e: FIXED: replace various uses of old color tokens

## 23.0.0

### Major Changes

- 9269ac2: CHANGED: Update tokens to new design system

### Minor Changes

- d73427a: FIXED: when an `ObservablePlot` image is downloaded as an SVG, the size of the SVG is now set correctly
- ac203e1: CHANGED: changes to `ImageDownloadButton` needed for downloaded images of `ObservablePlot` plots to include the legend

## 22.1.0

### Minor Changes

- e3ca40c: ADDED: Breadcrumbs component
- 6d6d424: CHANGED: add `alwaysShowcolorChip` prop that allows color chips to be displayed in `LayerControl` when color editing is disabled
- 01c499c: CHANGED: added the `disableHoverableContent` prop to `Tooltip` component, allowing tooltips to be kept open as cursor moves from the tooltip trigger to its content.

## 22.0.0

### Major Changes

- 6c3607d: CHANGED: `HandleRedirectFromAuth` now receives `goto` as a prop rather than importing it from `'$app/navigation'`
- 8402081: FIXED: in the `ColorLegend` component, the tick labels are now formatted with the default font-fmaily for the page, rather than `sans-serif`

### Minor Changes

- 792b3f6: CHANGED: ThemeSwitcher icon now has a title tooltip expalining what it does before it is clicked on.
- 2398df2: FIXED: don't throw a ReferenceError when checking whether CookieControl is undefined if it is undefined

## 21.2.0

### Minor Changes

- 2f18b94: FIXED: `ColorLegendOrdinalChips` and `ColorLegendOrdinalHorizontalAlt` components are now exported again
- 56de83f: CHANGED: `Overlay`, `Tooltip` and `Popover` components now have a bindable `open` prop (as `Modal` already did)
- c2bdd76: FIXED: fixed highlight state for geocoder
- 946013e: CHANGED: focus modal description, rather than close button

## 21.1.0

### Minor Changes

- 1796b20: CHANGED: `Footer` does not render a div when it has no children.
- 8d823f6: Added function to highlight current navMenu item

## 21.0.0

### Major Changes

- a01e1a5: CHANGED: the `ListMenu` has been renamed to `NavigationMenu`
- a01e1a5: CHANGED: the `buttonsHidden` prop on the `CheckboxGroup` and `LayerControlGroup` been renamed to `hideSelectAll`
- a01e1a5: CHANGED: `LayerControl` now uses a prop called `layerState` (rather than `state`); `LayerControlGroup` now uses a prop called `layersState` (rather than `state`)
- a01e1a5: CHANGED: `Select` component is now a wrapper around `svelecte` (rather than `svelte-select`); there are amny changes to its props.
- 09ba55a: CHANGED: update to use Svelte 5 and runes.

### Minor Changes

- 5dc637b: FIXED: CookieControl component should now work with SSR
- a01e1a5: CHANGED: LoadingIndicator component title and arcColorClass are now correctly typed as optional props
- 598dd04: CHANGED: removed `w-screen` class from Header
- 3743366: CHANGED: add keyline to Header and Sidebar
- 590fbf7: CHANGED: remove `overflow-hidden` class from `Modal`
- 2d797e0: ADDED: `@steeze-ui/phosphor-icons` is now a dependency
- a01e1a5: FIXED: RadioButtonGroups show labels if icons don't exist
- a01e1a5: CREATED: CheckboxSolid and CheckboxGroupSolid components
- dd74e6d: ADDED: MapDraw component
- e422408: CHANGED: reduced `Modal` inset from 2rem to 0.5rem on small screens
- a01e1a5: CHANGED: update `selectedTabId` when tab is changed
- a01e1a5: Expoxe sidebar state and allow custom classes and icons

### Patch Changes

- b2cae11: Adapter added for OS Places API

## 21.0.0-svelte5.9

### Patch Changes

- ce87f14: update select stories and contrast

## 21.0.0-svelte5.8

### Minor Changes

- 8dca04b: FIXED: CookieControl component should now work with SSR

## 21.0.0-svelte5.7

### Minor Changes

- 0abe727: CHANGED: add keyline to Header and Sidebar
- 6ea18e9: CHANGED: remove `overflow-hidden` class from `Modal`
- 3789872: ADDED: `@steeze-ui/phosphor-icons` is now a dependency

## 21.0.0-svelte5.6

### Minor Changes

- d0c388f: CHANGED: reduced `Modal` inset from 2rem to 0.5rem on small screens

## 21.0.0-svelte5.5

### Minor Changes

- c4a34fa: add mapdraw

## 21.0.0-svelte5.4

### Patch Changes

- 253b9b9: Adapter added for OS Places API

## 21.0.0-svelte5.3

### Minor Changes

- 31020f3: Expoxe sidebar state and allow custom classes and icons

## 21.0.0-svelte5.2

### Minor Changes

- 5e5408a: CHANGED: update `selectedTabId` when tab is changed

## 21.0.0-svelte5.1

### Major Changes

- 46b4fab: CHANGED: the `ListMenu` has been renamed to `NavigationMenu`
- 6b37511: CHANGED: the `buttonsHidden` prop on the `CheckboxGroup` and `LayerControlGroup` been renamed to `hideSelectAll`

### Minor Changes

- dc25586: CREATED: CheckboxSolid and CheckboxGroupSolid components

### Patch Changes

- 289e9be: Added changes from svelte4 geocoder (issue #912) to be pulled into svelte5 branch

## 21.0.0-svelte5.0

### Major Changes

- 4046add: CHANGED: `LayerControl` now uses a prop called `layerState` (rather than `state`); `LayerControlGroup` now uses a prop called `layersState` (rather than `state`)
- 0879ce9: CHANGED: `Select` component is now a wrapper around `svelecte` (rather than `svelte-select`); there are amny changes to its props.

### Minor Changes

- 7962ee6: CHANGED: LoadingIndicator component title and arcColorClass are now correctly typed as optional props
- a81fb27: FIXED: RadioButtonGroups show labels if icons don't exist
- 7962ee6: ADDED: NonIdealState component

## 19.3.0

### Minor Changes

- 6e76a2f: FIXED: Sidebar tabs orient correctly when horizontal

## 19.2.0

### Minor Changes

- 212ff05: FIXED: export the `Tabs` component
- f2f5f63: FIXED: `SidebarTabList` now correctly sets `aria-orientation` attribute, and responds to the correcct pair of up/down or left/right arrow keys based on orientation
- bec155b: CHANGED: `ColorPicker` now has tooltip, hover and active states

## 19.1.0

### Minor Changes

- 50c7b8b: CHANGED: `LayerControl`, `LayerControlGroup` and `ColorPicker` take an optional array of `colorNames` to allow customisation of color picker

### Patch Changes

- b4a855d: FIXED: fixed refresh of OAuth tokens by `HandleRedirectFromAuth`

## 19.0.0

### Major Changes

- 84e5083: CHANGED: `Sidebar` is now an aside and takes `sidebarAriaLabel` and `tabsAriaLabel` optional props for better accessibility

### Minor Changes

- 671dffc: CHANGED: `CheckboxGroup`, `LayerControl` and `LayerControlGroup` components
  - `LayerControlGroup` now passes `name` into `LayerControl`
  - `LayerControl` now passes `name` into `Checkbox`, in addition to `Radio`
  - For accessibility: `LayerControlGroup` and `CheckboxGroup` now have an `aria-controls` attribute on the checkbox that toggles all controls, with a value equal to the ids for all controls

## 18.1.0

### Minor Changes

- c66b03b: FIXED: CSS selector in `Toast` component (regression in 146ce20)
- de9b000: Refactored `LayerControlGroup`, `CheckboxGroup` and `Checkbox` components for accessibility.

  `LayerControlGroup` and `CheckboxGroup` now have:
  - `id` and `role="group"` attributes on the div that wraps around the `LayerControl` or `Checkbox` inputs
  - `ariaLabel` prop to describe the purpose of the components to screen reader users
  - `<ul>` element surrounding the options, with each option nested in an `<li>` element so screen reader users know the options are connected

## 18.0.0

### Major Changes

- 2bd195a: Bump the major version number to avoid conflicts due to the svelte5 preview being released as 17.1.2.

### Minor Changes

- dec3ed3: ADDED `ListMenu` and `ListMenuItem` components
- 9f674ab: FIXED: `SidebarToggle` now has `aria-expanded` and `aria-controls` attributes for screen reader accessibility. `Sidebar` has a `sidebarId` for use by `SidebarToggle`.

## 17.1.1

### Patch Changes

- 2950252: FIXED: export `SidebarGroup`

## 17.1.0

### Minor Changes

- aae5771: FIXED: style `Button` component using `:focus-visible` (rather than `:focus`) pseudo-selector. This prevents focus ring incorrectly appearing around overlay triggers after the overlay is closed with mouse
- 41d345f: CHANGED: Steps down mid button size (40px) to match height of input elements.
  CHANGED: Adds borders and shadows to tooltips/popovers and improves contrast of overlay components - especially relevant in map context

### Patch Changes

- 6e75123: CHANGED: changed focus state on buttons to inset style
  CHANGED: added focus state to radio button solid

## 17.0.0

### Major Changes

- bc56cf5: FIXED: changes to `Tabs`/`TabList`/`TabPanel` to improve accessibility (ARIA attributes, more semantic markup, and keyboard interactions)

  CHANGED: API of `Tabs` component now accepts a `tabs` prop rather than using slots

  CHANGED: API of `Sidebar` component now accepts a `tabs` prop rather than using slots

  CHANGED: API of `SidebarTabList` component now accepts a `tabs` prop rather than using slots

  CHANGED: styling of `SidebarSection`/`SidebarGroupTitle`/`SidebarSectionTitle`

  REMOVED: `SidebarFromArray` (the `Sidebar` component now uses the same API)

### Minor Changes

- f952670: ADDED: `LoadingIndicator` component to wrap around `Spinner` and display static icon in place of spinner if user prefers reduced motion

  Accessibility: Updated `AsyncButton` and `NonIdealState` components to announce state changes and use `LoadingIndicator` to ensure correct implementation of reduced motion

- bfd2c81: CHANGED: allow `htmlNode` prop of `ImageDownloadButton` to be an SVG element, rather than parent of an SVG element

## 16.1.0

### Minor Changes

- 3d94c5d: FIXED: `Popover` component is now accessible to screen readers
- 146ce20: FIXED: changed ARIA role of `Toast` from `dialog` to `alert`
- 5d9a21b: CHANGED: set `overflow-y: scroll` on list of geocoder suggestions and limit height to enable scrolling if `maxSuggestions` is set to a large value
- f672c83: ACCESSIBILITY: added `role="dialog"` to `Popover`
- bfb3530: FIXED: adjust z-index of `MultipleActionButton` drop-down menu so it opens in front of modal
- d15e1f3: ADDED: `id` to `SvelteSelect` inside `Select` component
- f672c83: ACCESSIBILITY: added `ariaLabel` to `Trigger` component for use by `ColorPicker`, `ResizeControl`, `OpacityControl` and `LayerControl` components

### Patch Changes

- a15655b: ADDED: change default site name in `PageMetadata` from "GLA Intelligence and Analysis Unit" to "GLA City Intelligence Unit"

## 16.0.1

### Patch Changes

- c135236: ADDED: correctly export `Trigger` and `ThemeSwitcher`

## 16.0.0

### Major Changes

- 4eac8b2: REMOVED: `SidebarHint` component
  CHANGED: use `Overlay` component for hints in Inputs and Sidebar
- adb7e59: CHANGED: change `isOpen` prop of `Modal` and `checked` prop of `Switch` from being a Sevelte store with a Boolean value to simply a Boolean.
- d344f2c: CHANGED: Update to design tokens for color A11y. Component classes updated where neccesary. Button component api deprected 'condition' prop - now uses extended 'emphasis' options. Changes also reflected in Figma file

### Minor Changes

- dc63318: ADDED: components for OAuth authentication
- fec8705: ADDED: update `ColorPicker` in `LayerControl` to use colors defined in our categorical color tokens
  ADDED: `tokenNameToValue` and `colorTokenNameToRGBArray` functions to convert color token names to values for current theme
- 824b681: CHANGED: `Modal` component to make description essential, set openFocus to description id and fixed styling of modal contents
  CHANGED: added `<slot name="buttons">` to `Modal` to fix styling of buttons relative to modal content
- 11e1f97: ADDED: `Overlay` component to allow choice of tooltip, modal or popover and implementation in Storybook
  ADDED: `Trigger` component to handle opening tooltips, modals and popovers
  CHANGED: `Button` customAction prop is now generic
- 8321585: CHANGED: allow `Button`/`MultipleActionButton`/`DataDownloadButton`/`ImageDownloadButton`
- 1610465: CHANGED: `Geocoder`, `MapControlGeocoder`, and `MapControlLocationSearch` accept a callback function to call when the user clears the search box
- 978beb6: CHANGED: LayerControlGroup now accepts a `mutuallyExclusive` prop
- ae6a3df: FIXED: accessibility issues in `Input` and `InputWrapper` components
- 49fd045: ADDED: added `SidebarFromArray` component
- 2557336: ADDEDL input wrapper to grouped inputs
- bdbedf3: Adds xs button size and 'slim' prop

### Patch Changes

- a04846c: FIXED: set types of some props on PageMetadata

## 15.3.0

### Minor Changes

- 028ad2f: ADDED: `randomId` generator to `@ldn-viz/ui` exports
- 4556f05: ADDED: ARIA label to `Callout` component for accessibility
- f5de052: FIXED: updated `Checkbox` component to use explicit input labels to fix duplicate announcements by screen reader
- 7487cd8: FIXED: accessibility issues in `MultipleActionButton` component
- 7487cd8: ADDED: pass Melt-UI actions down to `Button` component for proper ARIA semantics
- 028ad2f: ADDED: `currentTheme` store to `ui` package and use in `chart` examples. Implement accessibility improvements in charts and illustrate with line chart example

### Patch Changes

- 7dc2bfb: ADDED: alt text to logo components
- Updated dependencies [5c06c36]
- Updated dependencies [0ea3bc4]
  - @ldn-viz/utils@1.1.0

## 15.2.2

### Patch Changes

- 33ce5a9: CHANGED: made color chip in `LayerControl` round by applying `rounded-full` class
- d588473: CHANGED: removed hard-coded border color of "Show all" checkbox for `LayerControlGroup`

## 15.2.1

### Patch Changes

- bcb194c: FIXED: increase z-index of Popover to ensure it renders above sidebar

## 15.2.0

### Minor Changes

- c145cf7: CHANGED: `ColorLegend` now accepts a `reverse` prop, allowing the direction of the legend to flipped left-right
- c08ce0a: ADDED: as an alternative to providing `DataDownloadButton` with a prop containing `data`, you can provide a function
  that returns an array of data
- 5f566bc: CHANGED: switch from `html2canvas` to `html-to-image` in the `ImageDownloadButton`
- c1d600c: CHANGED: changed the appearance of the `LayerControl` and its sub-controls (`OpacityControl`, `ColorPicker`, `ResizeControl`)
- 0056c95: CHANGED: use `Popover` component in `ColorPicker`/`OpacityControl`/`ResizeControl`, rather than duplicating implementation

### Patch Changes

- 7d12227: FIXED: use `<button>` element rather than `<div>` for some clickable elements
- 2e42c23: FIXED: prevent Chrome drawing a second clear icon in `Geocoder` when used in a map
- 721774d: FIXED: include `name` in the `id` of `RadioButtonSolid`, preventing interference with different
  `RadioButtonGroupSolid`s that include options with the same `id`.

## 15.1.0

### Minor Changes

- 1c134d6: ADDED: add `Callout` component
- a3726bf: FIXED: allow `value` of an option in the `Select` component to be an empty string.
- 4e4f7c5: FIXED: increase z-index of popover controls in `LayerControl` component so that they do not open behind sidebars
- 0313649: ADDED: add `addMultipleEventHandlers` function for registering multiple event handlers to the same Observable Plot mark(s)
- 09fa609: FIXED: avoid unnecessary re-renders of the plot within `ObservablePlotInner`

### Patch Changes

- 6dc5105: Housekeeping: squash console warnings in storybook from unused props
- e397e35: FIXED: fix spacing between `RadioButton`s and `Checkbox`es when inside a `SidebarSection`
- 68780ea: FIXED: fix bug that caused `AppShell` to always acts as if the `startOpen` prop was `false`

## 15.0.0

### Major Changes

- a6dca7f: CHANGED: change the interface of the `LayerControlGroup` to separate the fixed configuration of the layers and their current state
  CHANGED: rename the `helpText` prop on the `LayerControl` to `hint` for consistency with other components

## 14.9.0

### Minor Changes

- aa341ff: ADDED: added `LayerControlGroup` component
  CHANGED: `LayerControl` now supports a `disabled` state

### Patch Changes

- 7aeb3b0: FIXED: updated `AnalyticsAndCookieConsent` and `CookieControlSettings` components to avoid errors if they are rendered
  before `window.CookieControl` is initialized

## 14.8.1

### Patch Changes

- 89b89e0: FIXED: correctly set file names of downloaded data and image files

## 14.8.0

### Minor Changes

- f51bc23: ADDED: `RadioButtonGroup` component now accepts an `orientation` prop

## 14.7.0

### Minor Changes

- 3dea9ca: ADDED: `RadioButtonGroup` component now accepts an `orientation` prop

## 14.6.1

### Patch Changes

- 5d77717: CHANGED: wrap entries in the `CurrentLengendOrginalChips` when width of parent container is too narrow to fit them
- 471c1cf: FIXED hintLabel prop is now optional

## 14.6.0

### Minor Changes

- ebd6a57: ADDED: added a `LayerControl` component
- 3d9026c: CHANGED: pinned the @steeze-ui/svelte-icon dependency to exactly 1.5.0, as subsequent versions are incompatible with Svelte 4

## 14.5.0

### Minor Changes

- ba7c31c: FIXED: fixed issue with content disappearing behind sidebar when screen size reduced

## 14.4.0

### Minor Changes

- e4b3ff7: ADDED: `Button` now has a prop to specify link should be opened in a new tab
- e62fd68: CHANGED: when using the `RadioButtonGroup`, the `color` attribute for options is now optional
- 0050885: CHANGED: the `isOpen` store on the `AppShell` component can now be externally updated to open or close the sidebar

## 14.3.0

### Minor Changes

- e42e0fe: CHANGED: allow custom placeholder text in `Geocoder`, `MapControlGeocoder` and `MapControlLocationSearch` components

## 14.2.0

### Minor Changes

- 5472861: CHANGED: update highlighting of tab icons inside a `TabList` or `SidebarTabList` when the selected item is changed externally

## 14.1.0

### Minor Changes

- 40c49a5: CHANGED: Header and Modal Header are now themed dark as default, but this can be overridden with a prop

### Patch Changes

- 9f5ab57: MINOR: fixed use of MultiActionButton props form ImageDownloadButton and DataDownloadButton.

## 14.0.0

### Major Changes

- 09e55ec: ADDED: added `MultipleActionButton` that allows user to select the nature of the operation that will be triggered when they click on the button
  CHANGED: the `ImageDownloadButton` amd `DataDownloadButton` now use the `MultipleActionButton` - rather than accepting a single file format as a prop, they accept an array containing a list of file formats from which the user can choose

### Minor Changes

- 38ac6b1: CHANGED: `Geocoder` selected location now appears as query text on selection.
  CHANGED: adds reactively updating `selected` property to `Geocoder`.
  CHANGED: `GeocoderSuggestionList` now highlights the currently selected item when the list is reopened.
- fc08482: CHANGED: `<Input>` to add explicit `placeholder` prop.
- f11222c: CHANGED: Allows custom event to be passed to sidebarTabLabel

## 13.0.0

### Major Changes

- b55dab9: CHANGED: moved `userThemeSelectionStore` and `currentThemeMode` from `theme` package to `ui` package

## 12.0.0

### Major Changes

- bfad1da: CHANGED: Move `userPreference` from `utils` package to `ui` package

### Patch Changes

- Updated dependencies [bfad1da]
  - @ldn-viz/utils@1.0.0

## 11.0.1

### Patch Changes

- 69686cf: FIXED: adds missing `@ldn-viz/util` dependency to `package.json` of `maps`, `ui`, and `charts` packages.

## 11.0.0

### Major Changes

- 9f1adf7: CHANGED: change how we handle color tokens

### Minor Changes

- 9f1adf7: ADDED: add `Theme` and `ThemeSwitcher` components

### Patch Changes

- 881aa44: fix text color of input when disabled

## 10.1.0

### Minor Changes

- 35eeb55: ADDED: adds `AsyncButton` that wraps `Button` for asynchronous operations.
- af5c364: CHANGED: `Select` now correctly sets `justValue` prop when `multiple` is enabled
- 1ce5711: ADDED: adds `FormBackButton` for consistent easy to use back button on multipage forms.
- 773cbee: FIXED: Reinstate select chevron
- b52a596: FIXED: correct vertical spacing for `InputGroup` and `CheckboxGroup`
- 3ce331e: CHANGED: changes hint icons to be mini theme

## 10.0.0

### Major Changes

- 8fc59bf: CHANGEE: removed some props from the Select componennt, and renamed two: `labelField` -> `itemLabelField`, `itemId` -> `itemValueField`

### Minor Changes

- 56370a9: ADDED: add `CookieControlSettings` and `PrivacyPolicyLink` components
- 6ce827e: CHANGED: simplify the `MergeValuesControl` component.
- 82b10d8: ADDED: `Flag` component for displaying banner messages (e.g. to indicate that a site is in beta)
- 4da0c67: CHANGED: the `<SidebarSection>` component can now accept a `<SidebarSectionTitle>` component inside the `title` slot.
- d24b4c4: CHANGED: `RadioButtons` now accept a `hint` and `hintLabel` prop (like the `Checkbox` component)

### Patch Changes

- 09410e2: FIXED: fix alignment of tooltip trigger button
- 281c4e0: CHANGED: the default hintLabel for an input is now "what is this?" (rather than an empty string)

## 9.2.0

### Minor Changes

- c13d8c5: CHANGED: the `PlaceholderImage` component now contains a small fixed-size icon within a container. It no longer accepts props to control its styling.
- 7472916: ADDED: Add `Form` component for creating forms containing fields and buttons.
  ADDED: Add `FormField` component for slotted use exclusively within `Form`.
  ADDED: Add `AsyncButton` component as a base for some async and slow processing form buttons.
  ADDED: Add `FormSubmitButton` component for slotted use exclusively within `Form`.
- 6fdd818: ADDED: Add `SchemaForm` component for creating a `Form` from schema.
  ADDED: Add `SchemaFormField` (internal) used by `SchemaForm` that renders both library and custom input types.
- 5ac83d9: ADDED: Add `UniformInput` component as a single component (API) encapsulating all input components.

### Patch Changes

- 4c430cd: FIXED: fix styling of `Input` element when `type='range'`
- 5094d7d: CHANGED: fix errors that occured when using components in non-secure context without specifying an id
- 1a37060: CHANGED: update `Switch` component to add control of size, and which size label is displayed on

## 9.1.1

### Patch Changes

- 71f1f62: FIXED: `AnalyticsAndCookieConsent` component that when embedded due to tighter main website polices.

## 9.1.0

### Minor Changes

- d23b8b7: FIXED: update visual appearance of `CheckboxGroup` component when bound `selectedOptions` prop is externally updated

## 9.0.1

### Patch Changes

- 6493853: FIXED: include `@turf/turf` as a dependency (rather than devDependency) of `@ldn-viz/maps`, to resolve import error when package is used

## 9.0.0

### Major Changes

- ffffac0: CHANGED: rename the `ColorLegendOrdinalHorizontal` component to `ColorLegendOrdinalChips`, and allos `orientation` to be set to `vertical`

### Minor Changes

- ae07a91: FIXED: fix highlighting in `NavLink` component.
- bcf8773: FIXED: fix location searching on mobile devices in `Geolocator` component.
  ADDED: add modal popup when `Geolocator` component error occurs.
  ADDED: add reactive props to `Geolocator` component that communicate its changing state.
- 129cf32: CHANGED: increased z-index for geolocation suggestions so it sits above sidebar.
- 628ae2c: ADDED - add a `MergeValuesControl` that allows users to define how different values of a categorical variable should be merged into new categories
- e4fc1dc: CHANGED: make text in `SidebarTabLabel` component non-selectable.
- 8d57614: ADDED: added `Popover` component as an alternative to `Modal` and `Tooltip`
- 7ded8e8: ADDED: add a new `<Switch>` component
- 12f8b2a: CHANGED: unfix `SidebarHeader` component so it scrolls with other sidebar content.

### Patch Changes

- c0814a6: CHANGED: Fix an issue in `<AnalyticsAndCookieConsent>` where an application embedded in a non-london.gov.uk website wouldn't load cookie consent properly.
  CHANGED: Move general comments in `<AnalyticsAndCookieConsent>` to Svelte module script as comments in head tag scripts are not stripped by the Svelte compiler.
  CHANGED: Optimised code in `<AnalyticsAndCookieConsent>` to be more concise and readable.

## 8.0.0

### Major Changes

- 7b19981: CHANGED: update `Input` to allow textarea type.
  CHANGED: update `Input` to pass `$restProps` to the input element to account for differences in properties for different input types.
  CHANGED: update `Input` to export the bindable input element value.
  CHANGED: update `Input` to allow a format value function to be passed that formats the value when unfocusing the input.
  CHANGED: update `InputWrapper` to allow tooltip hints in the label.
  CHANGED: update `Input` and `InputWrapper` with aria and accessibility attributes.
  CHANGED: update `Select` with `InputWrapper` changes.
  CHANGED: changed props relating to tooltips - removed boolean `hint` prop, renamed `hintTooltipContent` -> `hint`, renamed `hintText` -> `hintLabel`
- 11aac47: CHANGED: removed `hasError` prop from `Select` component

### Minor Changes

- 7b19981: CHANGED: allow tooltips to be added to `Checkbox` and `CheckboxGroup`.
- 7b19981: ADDED: `<AnalyticsAndCookieConsent />` that adds analytics and cookie consent to a page.
- 7b19981: ADDED: `CopyButton` that copies content to clipboard on click.
- 7b19981: CHANGED: changed alignment of help icon in `Tooltip` trigger
- 7b19981: CHANGED: Increase Tooltip component text size for accessibility.
- 7b19981: ADD: PageMetadata component providing OpenGraph and other head tag info.
- 7b19981: ADDED: `PlaceholderImage` component to show while waiting for the real image to load or where an image is expected but not available.
- 7b19981: CHANGED: add optional `name` prop to `Checkbox` and to `options` props of `CheckboxGroup` so their values can be included with form submissions.

### Patch Changes

- 7b19981: CHANGED: added key to `#each` in `CheckboxGroup` to avoid checkboxes being duplicated if options changes.

## 7.0.0

### Major Changes

- 1b13246: CHANGED `NavLink` and `HeaderTitle` to receive SvelteKit stores as props rather than importing directly

## 6.0.0

### Major Changes

- a1c1c84: CHANGED - sidebar elements now accept `SidebarHint` component as a slot

### Minor Changes

- de6bfb2: ADDED `MapControlGeocoder`, `MapControlGeolocator`, and `MapControlLocationSearch` components to `@ldn-viz/maps`

  ADDED `Geocoder`, `Geolocator`, and `GeocoderSuggestionList` components to `@ldn-viz/ui`

- 47613aa: CHANGED - `AppShell` waits for innerWidth to be available before showing sidebar, to avoid an initial flash of incorrect layout

## 5.2.0

### Minor Changes

- c703bb6: CHANGED - specify Svelte version as a range rather than pinning specific version.

## 5.1.0

### Minor Changes

- 94a96f2: Fixes sidebar modal after Modal component update. Fixes docs after switch to index.ts
- 702f0f3: CHANGED - updates to sidebar following initial use feedback

## 5.0.0

### Major Changes

- 2049d5b: CHANGED - modify `Modal` component to use `@melt-ui/svelte-ui` rather than `@rgossiaux/svelte-headlessui`. The `isOpen` prop is now a store rather than a Boolean.

### Minor Changes

- 71a6bb4: CHANGED - modify appearance of the `Header` component (make background darker, and blue brand flash wider).

## 4.1.0

### Minor Changes

- cb2d96f: ADDED - export the `Tooltip` component.

## 4.0.0

### Major Changes

- 4192681: ADDED - `AppShell` and `Sidebar` components.
- 4192681: CHANGED - increased z-index of `Modal`.
- 4192681: CHANGED - `TabList` component now accpts an `orientation` prop.
- 4192681: REMOVED - `TabbedSidebar` component (and `TabbedSidebarTabLabel`, `TabbedSidebarTabList`, `TabbedSidebarWrapper`)

## 3.6.1

### Patch Changes

- 258bed8: FIXED List dependencies for `ColorLegend` component.

## 3.6.0

### Minor Changes

- 030c002: ADDED `Toaster` component for toast messages
  ADDED `newToastMessage` creating and posting toasts

### Patch Changes

- 74db575: CHANGE checkbox - set name attribute on generated input element

## 3.5.1

### Patch Changes

- 4fbbae0: FIXED: `ColorLegend` component now correctly updates when domain of threshold scale is updated

## 3.5.0

### Minor Changes

- 5f4de0a: CHANGED: `Select` component now exposes a `justValue` prop that can be bound to

## 3.4.0

### Minor Changes

- a1f130a: ADDED: `ColorLegend`, `ColorLegendOrdinalHorizontal` and `ColorLegendOrdinalHorizontalAlt` components

## 3.3.0

### Minor Changes

- d42c49b: ADDED - add a `NonIdealState` component to explain why content is unavailable
- 35cdb77: adds index files to routes (stops warnings) adds tailwind to maps

### Patch Changes

- 3d2918e: Fix MapApp layout sizing and lack of overflow hidden for Map.
- 1d0f93b: \* Export `Input` and `InputWrapper` components
- a988817: FIXED - Unused space within map controls interfering with map interactions.

## 3.2.0

### Minor Changes

- 10f9fca: CHANGED: `DataDownloadButton` now accepts a prop defining a mapping from the names of fields in the provided data object, and the names that should be used in the downloaded file

### Patch Changes

- 94dee5e: Changed: Spinner updated with dark mode

## 3.1.0

### Minor Changes

- cc6960a: fix specification of svelte-select as a dependency

## 3.0.0

### Major Changes

- d9c32c7: CHANGED - the select component is now based on the `svelte-select` library
- d9c32c7: ADDED - a new `Tooltip` component allows the display of help tooltips when an icon is hovered over
- d9c32c7: ADDED - an `InputWrapper` provides consisten chrome (such as help text or error messages) around input elements

### Minor Changes

- 71bb3e8: ADDED - `title` property to `Button` component so that quick accessible tooltips can be added.
- 5d7a227: CHANGED - provide a default light theme for tabs

## 2.0.0

### Major Changes

- 3c90996: CHANGED - switch from using `@rgossiaux/svelte-heroicons` to using `@steeze-ui/heroicons` as an icon library
- 3c90996: CHANGED - `TabbedSidebarWrapper`'s `tab` prop now includes `@steeze-ui/heroicons` `IconThemeSource` objects as the `icon` prop (or raw Svelte components as the `RawIcon` prop)

### Minor Changes

- 1713d79: ADDED - added `PlacardButton` component

## 1.0.0

### Major Changes

- 0651ebb: CHANGED - update from Svelte 3 to Svelte 4 and update Storybook

## 0.8.0

### Minor Changes

- 7bcd033: ADDED - add a `LogoByCIU` component that says "City Intelligence \n Designed and developed by GLA City Intelligence"
- a93fbb1: CHANGED - in CheckboxGroup, replace Select/Clear All buttons with a checkbox
- 29c372c: ADDED - `Header` component
- 8e603ac: ADDED - added a `Spinner` component to show that something is loading
- b8b34b9: CHANGE - change appearance and properties of `Button` component
- 3f7fa59: CHANGE - fix sizing of `RadioButtonSolid` when the number of buttons in a group is not 3

## 0.7.0

### Minor Changes

- 22cf480: CHANGED - Added a `width` prop to the `Modal` component

## 0.6.0

### Minor Changes

- e081448: FIXED actually export the RadioButtonSolid and RadioButtonGroupSolid components

## 0.5.0

### Minor Changes

- e7698cd: refactor - REMOVED `TabSelector` and ADDED a new `RadioButtonSolidGroup` component

## 0.4.0

### Minor Changes

- 750d139: FIXED - fix styling of buttons in CheckboxGroup
- fb5eaed: CHANGED - allow checkboxes in a checkboxGroup to be initially checked
- 750d139: ADDED - generate CSS file containing directives for the Tailwind classes that are used
- 0821c2e: CHANGED - rename "style" prop of Button to "variant"

## 0.3.0

### Minor Changes

- 32b9dd7: FIXED - allow checkboxes in a checkboxGroup to be initially checked
- 32b9dd7: CHANGED - rename "style" prop of Button to "variant"

## 0.2.0

### Minor Changes

- f74b4cc: ADDED - `TabbedSidebar` component with tab icons on the left
- d6ffe1e: ADDED - add custom colored `Checkbox`/`CheckboxGroup` and `RadioButton`/`RadioButtonGroup` compoents

## 0.1.0

### Minor Changes

- d5434ea: ADDED - `Button` component
- 99de4e1: ADDED - `ImageDownloadButton`
- 1c76060: FIXED - prevent interaction with disabled Button component
- 29a2beb: ADDED - `DataDownloadButton` component
- e960b60: ADDED - `TabSelector` component

### Patch Changes

- db4714c: CHANGED - Replace boilerplate README files

## 0.0.3

### Patch Changes

- df43eb9: FIXED - export Modal and Select from ui package.

## 0.0.2

### Patch Changes

- ed854f2: Initial release

## 0.0.2

### Patch Changes

- Do initial release.

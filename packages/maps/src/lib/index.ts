// Map
export * from './map/Map.svelte';
export { default as Map } from './map/Map.svelte';
export * from './map/mapCursor/types';
export * from './map/types';
export * from './map/util';

// Controls
export { default as MapControlFullscreen } from './mapControlFullscreen/MapControlFullscreen.svelte';
export { default as MapControlGroup } from './mapControlGroup/MapControlGroup.svelte';
export { default as MapControlPan } from './mapControlPan/MapControlPan.svelte';
export { default as MapControlRefresh } from './mapControlRefresh/MapControlRefresh.svelte';
export { default as MapControlZoom } from './mapControlZoom/MapControlZoom.svelte';
export { default as MapLegend } from './mapLegend/MapLegend.svelte';
export { default as MapPointSearch } from './mapPointSearch/MapPointSearch.svelte';

// Location Search
export { default as MapControlGeocoder } from './mapControlLocationSearch/MapControlGeocoder.svelte';
export { default as MapControlGeolocator } from './mapControlLocationSearch/MapControlGeolocator.svelte';
export { default as MapControlLocationSearch } from './mapControlLocationSearch/MapControlLocationSearch.svelte';
export * from './mapControlLocationSearch/MapGeocoderAdapterMapBox';

// Borough Selector
export { default as MapControlBorough } from './mapControlBorough/MapControlBorough.svelte';

// Events
export { default as MapCursorEvent } from './mapCursorEvent/MapCursorEvent.svelte';

// Popups
export { default as MapMarkerContainer } from './mapMarker/elements/mapMarkerContainer/MapMarkerContainer.svelte';
export { default as MapMarkerFlyToFeature } from './mapMarker/elements/mapMarkerFlyToFeature/MapMarkerFlyToFeature.svelte';
export { default as MapMarkerPlacement } from './mapMarker/elements/mapMarkerPlacement/MapMarkerPlacement.svelte';
export { default as MapMarkerStyledContainer } from './mapMarker/elements/mapMarkerStyledContainer/MapMarkerStyledContainer.svelte';
export { default as MapMarker } from './mapMarker/MapMarker.svelte';

export { default as MapDeckPopovers } from './mapDeckPopovers/MapDeckPopovers.svelte';
export { onClickPopoverHandler } from './mapDeckPopovers/stores';
export { default as MapDeckTooltips } from './mapDeckTooltips/MapDeckTooltips.svelte';
export * from './mapDeckTooltips/stores';

export { default as MapPopover } from './mapPopover/MapPopover.svelte';

// Layers
export { default as GeoJSONMapLayerSource } from './mapLayerSource/adaptations/geojsonMapLayerSource/GeoJSONMapLayerSource.svelte';
export { default as MapLayerSource } from './mapLayerSource/MapLayerSource.svelte';
export { default as MapLayerView } from './mapLayerView/MapLayerView.svelte';

// Context Layers
export { default as BoroughsContextLayer } from './mapContextLayers/boroughsContextLayer/BoroughsContextLayer.svelte';

// Deck.gl
export { default as MapDeckOverlay } from './mapDeckOverlay/MapDeckOverlay.svelte';

export * from './mapDeckLayers/canvasIconLayer/canvasIconLayer';
export * from './mapDeckLayers/clusterLayer/index';
export * from './mapDeckLayers/multiClusterLayer/multiClusterLayer';
export * from './mapDeckLayers/nonOverlappingLayer/nonOverlappingGlyphLayer';

// Drawing
export { default as MapDraw } from './mapDraw/MapDraw.svelte';
export * from './mapDraw/utils';

// themes
export * from './themes/animations';
export * from './themes/bounds';
export {
	theme_os_dark,
	theme_os_dark_grey_muted_buildings,
	theme_os_dark_plain,
	theme_os_greyscale,
	theme_os_light_plain,
	theme_os_light_vts
};

import * as theme_os_dark from './themes/os_dark.json';
import * as theme_os_dark_grey_muted_buildings from './themes/os_dark_grey_muted_buildings.json';
import * as theme_os_dark_plain from './themes/os_dark_plain.json';
import * as theme_os_greyscale from './themes/os_greyscale.json';
import * as theme_os_light_plain from './themes/os_light_plain.json';
import * as theme_os_light_vts from './themes/os_light_vts.json';

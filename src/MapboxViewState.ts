import {
  MapboxViewState,
  type MapboxViewStateInterface,
  type MapboxViewStateParams,
} from '@mapconductor/js-for-mapbox';

/**
 * Creates the view state for a `<MapBoxMapView>`. The Vue counterpart of
 * react-for-mapbox's `useMapboxViewState`: call it once in `setup()`.
 *
 * The state is a plain object on purpose. Keep it out of `ref()` /
 * `reactive()` (a deep proxy would wrap the map controller it holds); to
 * follow the camera, use `@camera-move-end` or read `state.cameraPosition`
 * in a handler.
 */
export function useMapboxViewState(params: MapboxViewStateParams = {}): MapboxViewStateInterface {
  return new MapboxViewState(params);
}

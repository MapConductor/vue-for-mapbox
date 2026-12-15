import { useObservedMapViewState } from '@mapconductor/js-sdk-vue/internal';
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
 * `reactive()` (a deep proxy would wrap the map controller it holds).
 * `state.cameraPosition`, `state.mapDesignType` and `state.uiSettings` are
 * reactive reads all the same: a template that reads one follows the map.
 */
export function useMapboxViewState(params: MapboxViewStateParams = {}): MapboxViewStateInterface {
  return useObservedMapViewState(new MapboxViewState(params));
}

# @mapconductor/vue-for-mapbox

Mapbox provider for the MapConductor Vue SDK. The map logic is
`@mapconductor/js-for-mapbox`; this package adds `<MapBoxMapView>` /
`<MapBoxMapView2D>` and `useMapboxViewState()`.

```vue
<script setup lang="ts">
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import { Marker } from '@mapconductor/js-sdk-vue';
import { MapboxDesign, MapBoxMapView2D, useMapboxViewState } from '@mapconductor/vue-for-mapbox';
import '@mapconductor/vue-for-mapbox/style.css';

const tokyo = createGeoPoint({ latitude: 35.681, longitude: 139.767 });
const state = useMapboxViewState({
  accessToken: import.meta.env.VITE_MAPBOX_ACCESS_TOKEN,
  mapDesignType: MapboxDesign.Streets,
  cameraPosition: createMapCameraPosition({ position: tokyo, zoom: 12 }),
});
</script>

<template>
  <MapBoxMapView2D :state="state" style="height: 400px" @map-loaded="() => console.log('ready')">
    <Marker :position="tokyo" />
  </MapBoxMapView2D>
</template>
```

Same props as react-for-mapbox's `MapBoxMapView`, except: `class` / `style`
go on the outer element (no `className` / `containerStyle`), callbacks can be
written as `@map-click`, `@camera-move-end`, ..., and the children are the
default slot. The `mapbox://` designs need an access token; the
`tile.openstreetmap.jp` ones (`OsmBright`, ...) do not. A full example is in
`../examples/basic`.

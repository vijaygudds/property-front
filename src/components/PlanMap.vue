<template>
  <div ref="mapContainer" style="height: 600px;"></div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import L from 'leaflet'
import 'leaflet-draw'

const props = defineProps({
  imageUrl: { type: String, required: true }
})

const emit = defineEmits(['boundaryDrawn'])

const mapContainer = ref<HTMLDivElement | null>(null)

onMounted(() => {
  if (!mapContainer.value) return

  const map = L.map(mapContainer.value, {
    crs: L.CRS.Simple,
    minZoom: -2
  })

  // 🧠 IMPORTANT
  // Image ka actual size lena better hota hai
  const bounds: L.LatLngBoundsExpression = [[0, 0], [1000, 1000]]

  L.imageOverlay(props.imageUrl, bounds, {
    crossOrigin: 'anonymous'
  }).addTo(map)
  // L.imageOverlay(props.imageUrl, bounds).addTo(map)
  map.fitBounds(bounds)
  
  const drawnItems = new L.FeatureGroup()
  map.addLayer(drawnItems)

  const drawControl = new L.Control.Draw({
    draw: {
      polygon: {
        allowIntersection: false,
        showArea: true
      },
      rectangle: false,
      circle: false,
      marker: false,
      polyline: false,
      circlemarker: false
    },
    edit: {
      featureGroup: drawnItems
    }
  })

  map.addControl(drawControl)

  // 🔥 POLYGON CREATED
  map.on(L.Draw.Event.CREATED, (event: any) => {
    drawnItems.clearLayers() // Only 1 boundary allowed

    const layer = event.layer
    drawnItems.addLayer(layer)

    const latlngs = layer.getLatLngs()[0]

    const coordinates = latlngs.map((latlng: L.LatLng) => [
      latlng.lng,
      latlng.lat
    ])

    // 👇 Polygon Close Karna Zaruri Hai
    const first = coordinates[0]
    coordinates.push(first)

    // 👇 WKT Generate
    const points = coordinates
      .map(c => `${c[0]} ${c[1]}`)
      .join(',')

    const wkt = `POLYGON((${points}))`

    console.log('WKT:', wkt)

    // 🚀 Parent ko bhejo
    emit('boundaryDrawn', wkt)
  })
})
</script>
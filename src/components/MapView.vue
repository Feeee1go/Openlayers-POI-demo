<template>
<!-- Layer Control  -->
  <div class="layer-control">
    <label>
      <input type="checkbox" checked @change="onTogglePoi" class="checkbox"/>
      显示 POI 点图层
    </label>
  </div>

  <div id="map" class="map-container"></div>

<!-- Popup  -->
  <div id="popup" class="ol-popup">
    <a href="#" id="popup-closer" class="ol-popup-closer"></a>
    <div id="popup-content"></div>
  </div>
</template>

<script setup>
import "ol/ol.css";
import { onMounted } from "vue";

import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import OSM from "ol/source/OSM";
import GeoJSON from "ol/format/GeoJSON";
import Overlay from "ol/Overlay";
import { fromLonLat } from "ol/proj";

import Style from "ol/style/Style";
import Fill from "ol/style/Fill";
import Stroke from "ol/style/Stroke";
import CircleStyle from "ol/style/Circle";


let poiLayer;

function onTogglePoi(e) {
  if (poiLayer) {
    poiLayer.setVisible(e.target.checked);
  }
}


onMounted(() => { 
//    1. Load GeoJSON point layer
   
  const poiSource = new VectorSource({
    url: "/data/poi.json",
    format: new GeoJSON(),
  });

  poiLayer = new VectorLayer({
    source: poiSource,
    style: new Style({
      image: new CircleStyle({
        radius: 8,
        fill: new Fill({
          color: "rgba(33, 150, 243, 0.9)", 
        }),
        stroke: new Stroke({
          color: "#ffffff",
          width: 2,
        }),
      }),
    }),
  });

//  Create Popup Overlay

  const container = document.getElementById("popup");
  const content = document.getElementById("popup-content");
  const closer = document.getElementById("popup-closer");

  const overlay = new Overlay({
    element: container,
    autoPan: {
      animation: {
        duration: 250,
      },
    },
  });

  closer.onclick = function () {
    overlay.setPosition(undefined);
    closer.blur();
    return false;
  };

  
    // 3. Create Map
  
  const map = new Map({
    target: "map",
    layers: [
      new TileLayer({
        source: new OSM(),
      }),
      poiLayer,
    ],
    overlays: [overlay],
    view: new View({
      center: fromLonLat([120.61986028983559, 31.297694695036288]), 
      zoom: 15,
    }),
  });

// fly animation
// Data from list
  const flyToData = JSON.parse(sessionStorage.getItem("flyTo") || "null");
  sessionStorage.removeItem("flyTo");

  if (flyToData) {
    const { coord, props } = flyToData;

    
    map.getView().animate({
      center: fromLonLat(coord),
      zoom: 15,
      duration: 1000
    });

    // popup delay 1s
    setTimeout(() => {
      content.innerHTML = `
        <p><strong>${props.name}</strong></p>
        <p>类型：${props.type}</p>
      `;
      overlay.setPosition(fromLonLat(coord));
    }, 1000);
  }

  // handle click
  map.on("singleclick", function (evt) {
    const feature = map.forEachFeatureAtPixel(evt.pixel, function (feature) {
      return feature;
    });

    if (feature) {
      const coordinate = evt.coordinate;
      const properties = feature.getProperties();

      content.innerHTML = `
        <p><strong>${properties.name}</strong></p>
        <p>类型：${properties.type}</p>
      `;

      overlay.setPosition(coordinate);
    } else {
      overlay.setPosition(undefined);
    }
  });
});
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100vh;
}

/* 图层控制面板 */
.layer-control {
  position: absolute;
  z-index: 1000;
  top: 10px;
  left: 10px;
  background: rgba(255, 255, 255, 0.9);
  padding: 8px 12px;
  border-radius: 6px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  font-size: 14px;
}

/* Popup 样式 */
.ol-popup {
  position: absolute;
  background-color: white;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #cccccc;
  bottom: 12px;
  left: -50px;
  min-width: 150px;
}

.ol-popup:after,
.ol-popup:before {
  top: 100%;
  border: solid transparent;
  content: " ";
  height: 0;
  width: 0;
  position: absolute;
  pointer-events: none;
}

.ol-popup:after {
  border-top-color: white;
  border-width: 10px;
  left: 48px;
  margin-left: -10px;
}

.ol-popup:before {
  border-top-color: #cccccc;
  border-width: 11px;
  left: 48px;
  margin-left: -11px;
}

.ol-popup-closer {
  text-decoration: none;
  position: absolute;
  top: 2px;
  right: 8px;
}

.ol-popup-closer:after {
  content: "✖";
}

</style>

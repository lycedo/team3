// 배경 지도 모양. 여기에 적은 것만 지도에 그려진다(경계선, 항로, 철도 등은 넣지 않음).
// 데이터: OpenStreetMap, 제공: OpenFreeMap(API 키 불필요)
const MAP_COLORS = {
  land: "#f7f4ed",
  water: "#c3dfea",
  green: "#e1ead6",
  road: "#e3dccf",
  label: "#57534e",
};

// 도시 이름을 한글로 표시하는 레이어를 만든다.
function createPlaceLabel(placeClass, minzoom, size) {
  return {
    id: `label-${placeClass}`,
    type: "symbol",
    source: "osm",
    "source-layer": "place",
    minzoom,
    filter: ["==", ["get", "class"], placeClass],
    layout: {
      "text-field": ["coalesce", ["get", "name:ko"], ["get", "name"]],
      "text-font": ["Noto Sans Regular"],
      "text-size": size,
      "text-padding": 8,
      "symbol-sort-key": ["coalesce", ["get", "rank"], 99],
    },
    paint: {
      "text-color": MAP_COLORS.label,
      "text-halo-color": MAP_COLORS.land,
      "text-halo-width": 1.5,
    },
  };
}

const MAP_STYLE = {
  version: 8,
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  sources: {
    osm: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
  },
  layers: [
    { id: "land", type: "background", paint: { "background-color": MAP_COLORS.land } },
    {
      id: "wood",
      type: "fill",
      source: "osm",
      "source-layer": "landcover",
      filter: ["==", ["get", "class"], "wood"],
      paint: { "fill-color": MAP_COLORS.green, "fill-antialias": false },
    },
    {
      id: "water",
      type: "fill",
      source: "osm",
      "source-layer": "water",
      paint: { "fill-color": MAP_COLORS.water },
    },
    // 도로는 확대했을 때만 옅게 표시한다.
    {
      id: "road-major",
      type: "line",
      source: "osm",
      "source-layer": "transportation",
      minzoom: 10,
      filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary"]]],
      paint: {
        "line-color": MAP_COLORS.road,
        "line-width": ["interpolate", ["linear"], ["zoom"], 10, 1, 16, 8],
      },
    },
    {
      id: "road-minor",
      type: "line",
      source: "osm",
      "source-layer": "transportation",
      minzoom: 13,
      filter: ["in", ["get", "class"], ["literal", ["tertiary", "minor"]]],
      paint: {
        "line-color": MAP_COLORS.road,
        "line-width": ["interpolate", ["linear"], ["zoom"], 13, 1, 16, 4],
      },
    },
    createPlaceLabel("village", 11, 12),
    createPlaceLabel("town", 8, 12),
    createPlaceLabel("city", 5, 13),
  ],
};

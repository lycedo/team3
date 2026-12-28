// 일출 명소 마커와 지역별 필터
(function () {
  const ALL_REGIONS = "전체";
  // 2027년 1월 1일 한국 시간 정오. 보는 사람의 시간대와 관계없이 같은 날짜로 계산된다.
  const SUNRISE_DATE = new Date("2027-01-01T12:00:00+09:00");

  const timeFormat = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  // 데이터에 일출 시간이 있으면 그 값을 쓰고, 없으면 계산한다.
  function getSunriseText(spot) {
    if (spot.sunrise) return spot.sunrise;
    const { sunrise } = SunCalc.getTimes(SUNRISE_DATE, spot.lat, spot.lng);
    return timeFormat.format(sunrise);
  }

  function createPopup(spot) {
    const popup = document.createElement("div");
    popup.className = "spot-popup";

    const title = document.createElement("strong");
    title.textContent = spot.name;
    popup.append(title);

    const lines = [
      `지역: ${spot.region}`,
      `위도: ${spot.lat}`,
      `경도: ${spot.lng}`,
      `일출 예상 시간: ${getSunriseText(spot)} (2027년 1월 1일, 한국 시간)`,
    ];
    lines.forEach((text) => {
      const line = document.createElement("div");
      line.textContent = text;
      popup.append(line);
    });
    return popup;
  }

  const map = L.map("map", { maxZoom: 18 });
  // 출처(OpenStreetMap 등)는 지도 데이터에 들어 있어 자동으로 표시된다.
  L.maplibreGL({ style: MAP_STYLE }).addTo(map);
  map.fitBounds(
    SUNRISE_SPOTS.map((spot) => [spot.lat, spot.lng]),
    { padding: [50, 50] }
  );

  const markers = SUNRISE_SPOTS.map((spot) => ({
    region: spot.region,
    marker: L.marker([spot.lat, spot.lng], { title: spot.name, alt: spot.name })
      .bindPopup(createPopup(spot)),
  }));

  const filter = document.getElementById("region-filter");
  const regions = [ALL_REGIONS, ...new Set(SUNRISE_SPOTS.map((spot) => spot.region))];

  const buttons = regions.map((region) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = region;
    button.addEventListener("click", () => showRegion(region));
    filter.append(button);
    return button;
  });

  function showRegion(selected) {
    markers.forEach(({ region, marker }) => {
      if (selected === ALL_REGIONS || region === selected) {
        marker.addTo(map);
      } else {
        marker.remove();
      }
    });
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.textContent === selected));
    });
  }

  showRegion(ALL_REGIONS);
})();

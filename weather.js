// 날씨 패널: 마커를 클릭하면 map.js에서 showWeather(spot)를 호출한다.
// spot 형식: { name, lat, lng, sunrise: "07:31" }
// 다른 파일과 변수 이름이 겹치지 않도록 함수로 감싸고 showWeather만 전역으로 공개한다.
(function () {
  "use strict";

  const API_URL = "https://api.open-meteo.com/v1/forecast";
  const DATE = "2027-01-01";
  const TIMEOUT_MS = 10000;

  // 마커를 클릭하기 전에 보여줄 기본 위치 (해돋이 명소가 아니므로 spots.json에는 넣지 않는다)
  const DEFAULT_SPOT = { name: "계명대학교 성서캠퍼스", lat: 35.8555, lng: 128.4870, sunrise: "07:36" };

  // 화면에 표시할 항목 (key는 Open-Meteo의 변수 이름)
  const ITEMS = [
    { key: "cloud_cover", label: "구름양", unit: "%" },
    { key: "precipitation_probability", label: "강수확률", unit: "%" },
    { key: "apparent_temperature", label: "체감온도", unit: "°C" },
    { key: "wind_speed_10m", label: "풍속", unit: "m/s" },
  ];

  let currentRequest = null; // 마지막 클릭의 AbortController

  // "07:31" -> 8, "07:29" -> 7 (정확히 30분이면 다음 정시)
  function nearestHour(sunrise) {
    const match = /^(\d{1,2}):(\d{2})$/.exec(sunrise);
    if (!match) throw new Error("일출 시각 형식 오류: " + sunrise);
    return Math.round((Number(match[1]) * 60 + Number(match[2])) / 60);
  }

  function buildUrl(spot) {
    const params = new URLSearchParams({
      latitude: spot.lat,
      longitude: spot.lng,
      hourly: ITEMS.map((item) => item.key).join(","),
      wind_speed_unit: "ms",
      timezone: "Asia/Seoul",
      start_date: DATE,
      end_date: DATE,
    });
    return API_URL + "?" + params;
  }

  function element(tag, text, className) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  // 제목 + 내용 + 출처 링크로 패널을 새로 그린다.
  function render(section, spot, ...content) {
    const source = element("p", "날씨 데이터: ", "weather-source");
    const link = element("a", "Open-Meteo.com");
    link.href = "https://open-meteo.com/";
    link.target = "_blank";
    link.rel = "noopener";
    source.append(link);

    section.replaceChildren(
      element("h2", spot.name + " 새해 날씨"),
      ...content,
      source
    );
  }

  async function showWeather(spot) {
    const section = document.getElementById("weather");
    if (!section) {
      console.error('<section id="weather">를 찾을 수 없습니다.');
      return;
    }

    // 이전 클릭의 요청은 취소한다.
    if (currentRequest) currentRequest.abort();
    const request = new AbortController();
    currentRequest = request;
    const timer = setTimeout(() => request.abort(), TIMEOUT_MS);

    render(section, spot, element("p", "날씨를 불러오는 중입니다…", "weather-loading"));

    try {
      const time = DATE + "T" + String(nearestHour(spot.sunrise)).padStart(2, "0") + ":00";
      const response = await fetch(buildUrl(spot), { signal: request.signal });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const { hourly } = await response.json();

      // 응답을 기다리는 동안 다른 마커를 클릭했다면 표시하지 않는다.
      if (request !== currentRequest) return;

      const index = hourly.time.indexOf(time);
      if (index === -1) throw new Error(time + " 예보 없음");

      const list = element("dl", "", "weather-list");
      for (const { key, label, unit } of ITEMS) {
        const value = hourly[key][index];
        list.append(
          element("dt", label),
          element("dd", value == null ? "정보 없음" : value + " " + unit)
        );
      }

      const caption = `일출 ${spot.sunrise} · 1월 1일 ${time.slice(11)} 예보`;
      render(section, spot, element("p", caption, "weather-time"), list);
    } catch (error) {
      if (request !== currentRequest) return;
      console.error("날씨 불러오기 실패:", error);
      render(
        section,
        spot,
        element("p", "날씨를 불러오지 못했습니다. 잠시 후 마커를 다시 클릭해 주세요.", "weather-error")
      );
    } finally {
      clearTimeout(timer);
    }
  }

  // 이미 마커를 클릭했다면 기본 위치로 덮어쓰지 않는다.
  function showDefaultWeather() {
    if (!currentRequest) showWeather(DEFAULT_SPOT);
  }

  window.showWeather = showWeather;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showDefaultWeather);
  } else {
    showDefaultWeather();
  }
})();

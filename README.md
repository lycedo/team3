# team 3 
# 🌅 국내 일출 명소 지도

2027년 새해 해돋이 명소를 지도에서 고르고, 일출 시각과 날씨, 교통 정보를 한 화면에서 확인하는 웹사이트입니다.

## 주요 기능

| 기능 | 설명 |
|---|---|
| 🗺️ 명소 지도 | 일출 명소 5곳을 마커로 표시하고, 팝업으로 지역, 위도·경도, 일출 예상 시간을 보여줍니다. |
| 🔍 지역별 필터 | 울산, 경북, 부산, 제주, 강원 중 선택한 지역의 명소만 표시합니다. |
| 🌤️ 새해 날씨 | 1월 1일 일출 무렵의 구름양, 강수확률, 체감온도, 풍속 예보를 보여줍니다. |
| 🅿️ 교통 정보 | 명소 주변의 주차장과 대중교통을 보여줍니다. |

> ⚠️ 교통 정보는 기능 테스트용 **임시 데이터**입니다. 실제 방문 전에는 공식 정보를 확인하세요.

## 사용 방법

1. 처음 화면에는 전체 명소와 계명대학교 성서캠퍼스의 1월 1일 날씨 예보가 표시됩니다.
2. 위쪽의 지역 버튼으로 보고 싶은 지역을 고릅니다.
3. 마커를 클릭하면 팝업이 열리고, 정보 패널이 그 명소의 날씨와 교통 정보로 바뀝니다.

## 실행 방법

설치, 빌드, API 키가 모두 필요 없습니다. 지도와 날씨를 불러오려면 인터넷 연결이 필요합니다.

```bash
git clone https://github.com/lycedo/team3.git
```

VS Code로 `team3` 폴더를 열고, `index.html`을 우클릭해 **Open with Live Server**를 선택합니다. (Live Server 확장 필요)

## 등록된 명소

| 명소 | 지역 | 일출 예상 시간 (2027년 1월 1일) |
|---|---|---|
| 울산 간절곶 | 울산 | 07:31 |
| 포항 호미곶 | 경북 | 07:32 |
| 부산 해운대 | 부산 | 07:32 |
| 제주 성산일출봉 | 제주 | 07:36 |
| 강릉 정동진 | 강원 | 07:39 |

해발 0m 기준이며, 관측 장소의 고도와 지형에 따라 실제와 다를 수 있습니다.

## 사용 기술

- **언어:** HTML, CSS, JavaScript
- **지도:** [Leaflet](https://leafletjs.com/), [MapLibre GL JS](https://maplibre.org/)
- **날씨 API:** [Open-Meteo](https://open-meteo.com/)
- **일출 계산:** [SunCalc](https://github.com/mourner/suncalc) (일출 시각을 입력하지 않은 명소에만 사용)

## 폴더 구조

```
team3/
├── index.html            # 메인 페이지
├── weather.js            # 날씨 조회, 정보 패널, 마커 클릭 연결
├── js/
│   ├── spots.js          # 일출 명소 데이터
│   ├── map-style.js      # 배경 지도 모양
│   ├── transport.js      # 주차장·대중교통 데이터와 화면
│   └── map.js            # 지도, 마커, 지역 필터
└── css/
    ├── map.css
    ├── transport.css
    └── weather.css       # weather.js가 자동으로 불러옴
```

`weather.js`는 `index.html`에서 Leaflet보다 뒤, `js/map.js`보다 앞에 불러와야 마커 클릭이 연결됩니다.

## 명소 추가하기

1. `js/spots.js`의 `SUNRISE_SPOTS`에 한 줄을 추가합니다. 새로운 지역이면 지역 버튼도 자동으로 생깁니다.

   ```js
   { name: "명소 이름", region: "지역", lat: 37.1234, lng: 129.1234, sunrise: "07:35" },
   ```

   `sunrise`를 생략하면 SunCalc로 계산합니다.

2. 교통 정보도 표시하려면 `js/transport.js`의 `TRANSPORT_DATA`에 **같은 이름**으로 추가합니다.

## 데이터 출처

- **지도:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, [OpenFreeMap](https://openfreemap.org/)
- **날씨:** [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0)

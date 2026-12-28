"# team3" 
# 🌅 국내 일출 명소 지도

2027년 새해 해돋이를 보러 갈 곳을 지도에서 고르고, 일출 시각과 날씨, 교통 정보를 한 화면에서 확인하는 웹사이트입니다.

## 주요 기능

- **명소 지도:** 일출 명소를 마커로 표시하고, 클릭하면 팝업으로 지역, 위도·경도, 2027년 1월 1일 일출 예상 시간을 보여줍니다.
- **지역별 필터:** 지역 버튼을 누르면 해당 지역의 명소만 표시합니다.
- **새해 날씨:** 마커를 클릭하면 1월 1일 일출 시각과 가장 가까운 정시의 구름양, 강수확률, 체감온도, 풍속 예보를 보여줍니다. 처음 화면에는 계명대학교 성서캠퍼스의 예보가 나옵니다.
- **주차장·대중교통:** 선택한 명소 주변의 주차장과 대중교통 정보를 날씨 아래에 보여줍니다.

> ⚠️ 주차장·대중교통 정보는 기능 테스트용 **임시 데이터**입니다. 실제 방문 전에는 공식 정보를 확인하세요.

## 등록된 명소

| 명소 | 지역 | 일출 예상 시간 (2027-01-01) |
|---|---|---|
| 울산 간절곶 | 울산 | 07:31 |
| 포항 호미곶 | 경북 | 07:32 |
| 부산 해운대 | 부산 | 07:32 |
| 제주 성산일출봉 | 제주 | 07:36 |
| 강릉 정동진 | 강원 | 07:39 |

일출 시각은 해발 0m 기준이며, 실제로는 관측 장소의 고도와 지형에 따라 다를 수 있습니다.

## 실행 방법

설치나 빌드, API 키가 필요 없습니다. 지도와 날씨를 불러오려면 인터넷 연결이 필요합니다.

1. 저장소를 내려받습니다.

   ```bash
   git clone https://github.com/lycedo/team3.git
   ```

2. VS Code로 `team3` 폴더를 엽니다.
3. `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다. (Live Server 확장 필요)

## 사용 기술

| 구분 | 사용한 것 |
|---|---|
| 언어 | HTML, CSS, JavaScript |
| 지도 | [Leaflet](https://leafletjs.com/), [MapLibre GL JS](https://maplibre.org/) |
| 지도 데이터 | [OpenFreeMap](https://openfreemap.org/), [OpenStreetMap](https://www.openstreetmap.org/copyright) |
| 날씨 | [Open-Meteo](https://open-meteo.com/) |
| 일출 계산 | [SunCalc](https://github.com/mourner/suncalc) (일출 시각이 입력되지 않은 명소에 사용) |

## 폴더 구조

```
team3/
├── index.html            # 메인 페이지
├── weather.js            # 날씨 조회, 정보 패널, 마커 클릭 연결
├── js/
│   ├── spots.js          # 일출 명소 데이터
│   ├── map.js            # 지도, 마커, 지역 필터
│   ├── map-style.js      # 배경 지도 모양
│   └── transport.js      # 주차장·대중교통 데이터와 화면
└── css/
    ├── map.css
    ├── weather.css
    └── transport.css
```

## 명소 추가하기

1. `js/spots.js`의 `SUNRISE_SPOTS`에 한 줄을 추가합니다. 새로운 `region`을 쓰면 지역 버튼도 자동으로 생깁니다.

   ```js
   { name: "명소 이름", region: "지역", lat: 37.1234, lng: 129.1234, sunrise: "07:35" },
   ```

   `sunrise`를 생략하면 SunCalc로 계산합니다.

2. 교통 정보도 표시하려면 `js/transport.js`의 `TRANSPORT_DATA`에 **같은 이름**으로 정보를 추가합니다.

## 데이터 출처

- 지도: © OpenStreetMap contributors, OpenFreeMap
- 날씨: [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0)

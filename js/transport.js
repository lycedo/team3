
// ========================================
// 주차장 및 대중교통 정보
// 담당: 임다경
// ========================================

// 기능 테스트용 임시 샘플 데이터
const TRANSPORT_DATA = {
  "울산 간절곶": {
    parking: [
      {
        name: "간절곶 공영주차장",
        address: "울산 울주군 서생면",
        capacity: 100
      }
    ],
    transit: [
      {
        name: "간절곶 정류장",
        type: "버스",
        distance: "약 300m"
      }
    ]
  },

  "포항 호미곶": {
    parking: [
      {
        name: "호미곶 해맞이광장 주차장",
        address: "경북 포항시 남구 호미곶면",
        capacity: 80
      }
    ],
    transit: [
      {
        name: "호미곶 정류장",
        type: "버스",
        distance: "약 200m"
      }
    ]
  },

  "부산 해운대": {
    parking: [
      {
        name: "해운대 공영주차장",
        address: "부산 해운대구 해운대해변로",
        capacity: 120
      }
    ],
    transit: [
      {
        name: "해운대역",
        type: "지하철",
        distance: "약 500m"
      },
      {
        name: "해운대해수욕장 정류장",
        type: "버스",
        distance: "약 200m"
      }
    ]
  },

  "제주 성산일출봉": {
    parking: [
      {
        name: "성산일출봉 주차장",
        address: "제주 서귀포시 성산읍",
        capacity: 150
      }
    ],
    transit: [
      {
        name: "성산일출봉 입구 정류장",
        type: "버스",
        distance: "약 250m"
      }
    ]
  },

  "강릉 정동진": {
    parking: [
      {
        name: "정동진 공영주차장",
        address: "강원 강릉시 강동면",
        capacity: 70
      }
    ],
    transit: [
      {
        name: "정동진역",
        type: "기차",
        distance: "약 400m"
      },
      {
        name: "정동진 정류장",
        type: "버스",
        distance: "약 300m"
      }
    ]
  }
};


// ========================================
// 지도 마커 팝업에 교통정보 추가
// ========================================

function createTransportPopup(placeName) {

  const data = TRANSPORT_DATA[placeName];

  if (!data) return null;

  const section = document.createElement("section");
  section.className = "transport-popup";

  // 주변 주차장 제목
  const parkingTitle = document.createElement("h4");
  parkingTitle.textContent = "🅿️ 주변 주차장";
  section.appendChild(parkingTitle);

  // 주차장 정보 출력
  data.parking.forEach(item => {

    const card = document.createElement("div");
    card.className = "transport-card";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const address = document.createElement("p");
    address.textContent = `주소: ${item.address}`;

    const capacity = document.createElement("p");
    capacity.textContent =
      `전체 주차면: ${item.capacity}대 (예시)`;

    card.append(name, address, capacity);
    section.appendChild(card);
  });


  // 주변 대중교통 제목
  const transitTitle = document.createElement("h4");
  transitTitle.textContent = "🚌 주변 대중교통";
  section.appendChild(transitTitle);

  // 대중교통 정보 출력
  data.transit.forEach(item => {

    const card = document.createElement("div");
    card.className = "transport-card";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const type = document.createElement("p");
    type.textContent = `교통수단: ${item.type}`;

    const distance = document.createElement("p");
    distance.textContent = `명소와의 거리: ${item.distance}`;

    card.append(name, type, distance);
    section.appendChild(card);
  });


  // 임시 데이터 안내
  const notice = document.createElement("p");
  notice.className = "sample-notice";
  notice.textContent =
    "※ 현재 교통정보는 기능 테스트용 임시 데이터입니다.";

  section.appendChild(notice);

  return section;
}

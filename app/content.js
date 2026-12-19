/*
  청첩장에 들어가는 내용은 전부 이 파일에 있어요.
  - 따옴표("") 안의 글자만 바꾸면 화면에 바로 반영돼요.
  - 사진은 photos 폴더에 넣고, 아래 photos 항목에 파일 이름을 적어요.
  - 직접 고치기 어렵다면 AI에게 "content.js를 내 정보로 바꿔줘"라고 말해 보세요.
*/
window.INVITE = {
  // 신랑
  groom: {
    name: "김도윤",        // 성과 이름
    first: "도윤",         // 이름만 (인사말, D-day 문구에 쓰여요)
    father: "김정호",      // 아버지 성함 (돌아가셨다면 "故 김정호"처럼 적어요)
    mother: "이미경",      // 어머니 성함
    relation: "장남",      // 장남, 차남, 아들 등
    phone: "010-1234-5678" // 연락하기 버튼에 쓰이는 번호
  },

  // 신부
  bride: {
    name: "박서아",
    first: "서아",
    father: "박성민",
    mother: "최은영",
    relation: "장녀",
    phone: "010-8765-4321"
  },

  // 예식 날짜와 시간 (형식을 지켜 주세요: 연-월-일T시:분:00+09:00)
  date: "2027-05-22T12:30:00+09:00",

  // 예식장
  venue: {
    name: "라온웨딩홀",                    // 예식장 이름
    hall: "3층 그레이스홀",                // 층과 홀 이름
    address: "서울특별시 중구 세종대로 110" // 지도와 길찾기에 쓰이는 주소
  },

  // 인사말 (한 줄씩 나눠 적어요)
  greeting: {
    title: "소중한 분들을 초대합니다",
    lines: [
      "서로가 마주 보며 다져온 사랑을",
      "이제 함께 한곳을 바라보며",
      "걸어갈 수 있는 큰 사랑으로 키우고자 합니다.",
      "저희 두 사람이 사랑의 이름으로",
      "지켜나갈 수 있도록",
      "앞날을 축복해 주시면 감사하겠습니다."
    ]
  },

  // 사진 (photos 폴더 안의 파일 이름)
  photos: {
    cover: "photos/cover.jpg",   // 첫 화면 큰 사진 (세로 사진 추천)
    gallery: [                   // 갤러리 사진 (몇 장이든 괜찮아요)
      "photos/g1.jpg", "photos/g2.jpg", "photos/g3.jpg",
      "photos/g4.jpg", "photos/g5.jpg", "photos/g6.jpg",
      "photos/g7.jpg", "photos/g8.jpg", "photos/g9.jpg",
      "photos/g10.jpg", "photos/g11.jpg", "photos/g12.jpg"
    ],
    scenes: [                    // 화면 전체로 크게 나오는 장면 사진 2장
      "photos/scene1.jpg",       // 1: 원에서 화면 전체로 열리는 사진 ("Save the Date")
      "photos/scene2.jpg"        // 2: 아래 quote 문구가 올라가는 사진
    ],
    ending: "photos/ending.jpg"  // 마지막 "감사합니다" 사진
  },

  // 우리의 이야기 (스크롤하면 가로로 지나가는 카드, 몇 장이든 괜찮아요)
  story: [
    { photo: "photos/story1.jpg", year: "2021", text: "처음 만난 봄날" },
    { photo: "photos/story2.jpg", year: "2023", text: "함께 오른 언덕" },
    { photo: "photos/story3.jpg", year: "2025", text: "같은 길을 걷기로 한 날" },
    { photo: "photos/story4.jpg", year: "2027", text: "그리고, 우리의 결혼" }
  ],

  // 장면 사진 2 위에 나오는 문구 (한 줄씩)
  quote: [
    "서로의 가장 좋은 친구로",
    "평생을 함께하겠습니다."
  ],

  // 교통 안내 (type은 subway, bus, parking 중 하나)
  transport: [
    { type: "subway", title: "지하철", text: "1·2호선 시청역 5번 출구 도보 3분" },
    { type: "bus", title: "버스", text: "시청 정류장 하차 (간선 402 · 405 · 472)" },
    { type: "parking", title: "주차", text: "건물 지하 주차장 2시간 무료 (안내 데스크에서 등록)" }
  ],

  // 마음 전하실 곳 (계좌)
  accounts: {
    notice: [
      "참석이 어려우신 분들을 위해 계좌번호를 기재하였습니다.",
      "너그러운 마음으로 양해 부탁드립니다."
    ],
    groom: [
      { role: "신랑", name: "김도윤", bank: "국민은행", number: "123456-01-234567" },
      { role: "아버지", name: "김정호", bank: "신한은행", number: "110-123-456789" },
      { role: "어머니", name: "이미경", bank: "우리은행", number: "1002-123-456789" }
    ],
    bride: [
      { role: "신부", name: "박서아", bank: "카카오뱅크", number: "3333-01-2345678" },
      { role: "아버지", name: "박성민", bank: "하나은행", number: "123-456789-01234" },
      { role: "어머니", name: "최은영", bank: "농협", number: "301-1234-5678-91" }
    ]
  },

  // 마지막 인사
  ending: {
    title: "감사합니다",
    lines: [
      "저희의 새로운 시작을 축복해 주셔서",
      "진심으로 감사드립니다."
    ]
  }
};

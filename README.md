# 모바일 청첩장

> 링크 하나로 보내는 휴대폰용 청첩장. 사진·날짜·장소·계좌를 넣으면 손가락으로 한 장씩 넘겨 보는 청첩장이 완성돼요.

<p align="center">
  <img src="docs/screens/readme-1-cover.png" width="190" alt="첫 화면: 사진 위 큰 날짜와 흩날리는 꽃잎">
  <img src="docs/screens/readme-2-scene.png" width="190" alt="Save the Date 화면">
  <img src="docs/screens/readme-3-gallery.png" width="190" alt="갤러리 지나온 순간들">
  <img src="docs/screens/readme-4-account.png" width="190" alt="마음 전하실 곳: 계좌 복사">
</p>

## 이런 걸 할 수 있어요

- **한 화면씩 넘겨 보기** — 위아래로 밀면 8개 화면이 부드럽게 한 장씩 넘어가요
- **움직이는 첫 화면** — 꽃잎이 흩날리고, 날짜와 이름이 차례로 나타나요. 화면을 누르면 하트가 떠올라요
- **예식일 달력·D-day** — 남은 날짜와 시간이 실시간으로 줄어들어요
- **사진 갤러리** — 12장을 누르면 크게 보고, 밀어서 넘겨요
- **오시는 길** — 지도, 네이버 지도·카카오맵 바로가기, 주소 복사, 지하철·버스·주차 안내
- **계좌 복사** — 신랑측·신부측을 골라 버튼 한 번으로 복사

## 구성

| 항목 | 내용 |
|---|---|
| 형태 | 휴대폰용 웹페이지 1장 (390×844 기준) |
| 기술 | HTML · CSS · JavaScript — 라이브러리 없음, 빌드 없음 |
| 내 정보 바꾸기 | `form.txt`에 이름·날짜·장소·계좌를 적고 `my_photos/`에 사진을 넣으면 AI가 반영 |
| 배포 | Netlify Drop (폴더를 끌어다 놓으면 링크 생성) |

## 만든 과정

AI 코딩 에이전트(Claude Code)와 **13회차**에 걸쳐 만들었어요. 요청마다 기획서 → 개발 → 실제 화면 테스트 → 결과 기록 순서로 진행했고, 전부 [`docs/plan.md`](docs/plan.md)에 남아 있어요.

## 직접 만들어 보기

**그냥코딩** 채널에서 재현 키트(zip)를 받아 `starting_prompt.md`를 Claude에게 붙여 넣으면 같은 청첩장을 만들 수 있어요.

---

화면 속 이름·계좌·연락처는 모두 예시 값이에요. 사진은 [Unsplash](https://unsplash.com/license) 무료 사진이며 작가 목록은 [`docs/assets/photos/CREDITS.md`](docs/assets/photos/CREDITS.md)에 있어요.

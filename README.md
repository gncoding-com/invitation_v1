# 모바일 청첩장

> **이 저장소는 그냥코딩 커뮤니티에 제공하는, 코딩을 전혀 몰라도 바로 시작할 수 있게 세팅한 바이브 코딩용 스타팅 레포지토리입니다.**
> 누구나 받아서 취향대로 고치고 더 좋게 만들 수 있도록, AI에게 그대로 붙여 넣으면 되는 바이브 코딩용 프롬프트까지 함께 들어 있어요.

링크 하나로 보내는 휴대폰용 청첩장. 사진·날짜·장소·계좌를 넣으면 손가락으로 한 장씩 넘겨 보는 청첩장이 완성돼요.

<p align="center">
  <img src="docs/screens/demo.gif" width="300" alt="청첩장을 넘겨 보는 실제 화면 녹화">
</p>

<p align="center">
  <img src="docs/screens/readme-1-cover.png" width="200" alt="첫 화면: 사진 위 큰 날짜와 흩날리는 꽃잎">
  <img src="docs/screens/readme-2-gallery.png" width="200" alt="갤러리 지나온 순간들">
  <img src="docs/screens/readme-3-wedding.png" width="200" alt="예식일 달력과 D-day">
</p>
<p align="center">
  <img src="docs/screens/readme-4-location.png" width="200" alt="오시는 길: 지도와 교통 안내">
  <img src="docs/screens/readme-5-account.png" width="200" alt="마음 전하실 곳: 계좌 복사">
  <img src="docs/screens/readme-6-ending.png" width="200" alt="마지막 화면: 감사합니다">
</p>

## 이런 걸 할 수 있어요

- **한 화면씩 넘겨 보기** — 위아래로 밀면 7개 화면이 부드럽게 넘어가고, 위쪽 점을 누르면 원하는 화면으로 바로 가요
- **움직이는 첫 화면** — 꽃잎이 흩날리고, 날짜와 이름이 차례로 나타나요. 화면을 누르면 하트가 떠올라요
- **사진 갤러리** — 12장을 누르면 크게 보고, 밀어서 넘겨요
- **예식일 달력·D-day** — 남은 날짜와 시간이 실시간으로 줄어들어요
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

기본 청첩장을 먼저 빠르게 만든 뒤, 실제로 휴대폰에서 넘겨 보며 **디자인과 쓰는 느낌을 13번에 걸쳐 다듬었어요** — 사진 교체, 첫 화면 연출, 한 장씩 넘기는 방식, 화면 크기 맞춤 같은 것들이에요. 매번 기획서 → 개발 → 실제 화면 테스트 → 결과 기록으로 남겨서 [`docs/plan.md`](docs/plan.md)에서 전부 볼 수 있어요.

## 직접 만들어 보기

**그냥코딩** 채널에서 재현 키트(zip)를 받아 `starting_prompt.md`를 Claude에게 붙여 넣으면 같은 청첩장을 만들 수 있어요. 다 만든 뒤에도 "첫 화면 글씨를 더 크게 해줘"처럼 말로 계속 고칠 수 있어요.

---

화면 속 이름·계좌·연락처는 모두 예시 값이에요. 사진은 [Unsplash](https://unsplash.com/license) 무료 사진이며 작가 목록은 [`docs/assets/photos/CREDITS.md`](docs/assets/photos/CREDITS.md)에 있어요.

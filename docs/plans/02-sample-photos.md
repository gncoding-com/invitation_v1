# 02회차. 샘플 사진을 실제 웨딩 사진으로 바꾸기

- 요청 (채팅 원문): "목업 사진 있어야함."
- 날짜: 2026-12-19
- 배경: 01회차 샘플 사진은 색 그라데이션이라, 영상에서 "나도 갖고 싶다"는 느낌이 나지 않는다.

## 구현 내용

- 무료 사진 사이트 **Unsplash**의 무료 사진 11장으로 샘플 사진을 바꾼다.
  - 라이선스 (2026-12-19 확인, https://unsplash.com/license): 상업적 이용·수정·배포 무료, 출처 표기 의무 없음. 금지 사항은 "사진을 크게 고치지 않고 판매", "Unsplash와 비슷한 서비스 만들기" 두 가지뿐이다. 유료 사진(Unsplash+)은 쓰지 않는다.
  - 청첩장 색(아이보리·베이지)에 맞는 밝고 차분한 사진, 커플 사진과 소품(반지·부케·손) 사진을 섞는다.
- 파일 이름은 01회차와 같게 둔다 (`cover.jpg`, `g1.jpg` ~ `g9.jpg`, `ending.jpg`). `content.js`와 `index.html`은 고치지 않는다.
- 받는 크기: 커버 가로 1400px, 나머지 가로 1200px, JPG 품질 80. 주소 형식 `https://images.unsplash.com/` + 사진 ID + `?w=` + 가로 + `&q=80&fm=jpg`

| 파일 | 내용 | 작가 | 사진 페이지 | 사진 ID |
|---|---|---|---|---|
| cover.jpg | 손을 잡고 야외를 걷는 신랑 신부 | Ben Atkins | https://unsplash.com/photos/D36BWP11w0Y | photo-1775126964334-93899cb3725a |
| g1.jpg | 나무 부두에서 껴안은 커플 | Jonathan Borba | https://unsplash.com/photos/mvasDnG41is | photo-1563808599481-34a342e44508 |
| g2.jpg | 베이지색 꽃다발을 든 신랑 신부 | Olivia Bauso | https://unsplash.com/photos/30UOqDM5QW0 | photo-1550005809-91ad75fb315f |
| g3.jpg | 아치형 복도를 걷는 커플 | Karsten Winegeart | https://unsplash.com/photos/L29XFVmRAKc | photo-1757647630063-dd5cd82271f3 |
| g4.jpg | 흰 천 위의 금반지 두 개 | Sandy Millar | https://unsplash.com/photos/8vaQKYnawHw | photo-1606800052052-a08af7148866 |
| g5.jpg | 바닷가의 신랑 신부 | Nathan Dumlao | https://unsplash.com/photos/H_cZqryUuok | photo-1537633552985-df8429e8048b |
| g6.jpg | 꽃다발 위에 포갠 두 손 | Céline Druguet | https://unsplash.com/photos/Rnton6rhDe4 | photo-1684244276932-6ae853774c4d |
| g7.jpg | 성 다리 위의 신랑 신부 | Ulyana Tim | https://unsplash.com/photos/AbnCRgL2DNs | photo-1550784718-990c6de52adf |
| g8.jpg | 복숭아색·흰 장미 꽃다발 | Tom The Photographer | https://unsplash.com/photos/8yPA6ZYq0-s | photo-1525258946800-98cfd641d0de |
| g9.jpg | 손을 잡은 신랑 신부 | Nathan Dumlao | https://unsplash.com/photos/rGHO4XSF0Qk | photo-1544592732-83bbbfc46783 |
| ending.jpg | 언덕 위를 걷는 신랑 신부 | Foto Pettine | https://unsplash.com/photos/IfjHaIoAoqE | photo-1532712938310-34cb3982ef74 |

- 저장 위치: `docs/assets/photos/`(키트 원본) → `app/photos/`로 복사
- 출처 기록: `docs/assets/photos/CREDITS.md`에 위 표를 남긴다 (의무는 아니지만 작가 존중, 재현 시 같은 사진을 쓰기 위함)
- `docs/concept.md` 4절의 샘플 사진 설명을 바꾸고, 7절 이후 바뀐 점이 있으면 반영한다
- 커버 사진 위 흰 글자가 잘 읽히지 않으면 커버 그라데이션을 조정하고 concept.md에 값을 적는다

## 테스트 시나리오

| # | 종류 | 하는 방법 | 기대 결과 |
|---|---|---|---|
| 02-1 | 코드 | 11장 파일 확인 | 11장 모두 JPG로 열리고, 합계 4MB 이하 |
| 02-2 | 화면 | 390×844 첫 화면 캡처 | 커버가 실제 웨딩 사진이고, "05" "22"와 이름·날짜·장소가 사진 위에서 또렷이 읽힌다 |
| 02-3 | 화면 | 390폭 전체 페이지 캡처 | 갤러리 9장과 엔딩 사진이 실제 사진으로 보이고, 정사각 잘림이 어색하지 않다 (얼굴·주요 피사체가 잘리지 않음) |
| 02-4 | 동작 | 갤러리 아무 사진을 눌러 크게 보기 | 원래 비율로 보이고 번호가 맞다 |
| 02-5 | 코드 | 브라우저에서 모든 사진의 실제 크기 확인, 콘솔 확인 | 11장 모두 `naturalWidth > 0`, 오류 0개 |
| 02-6 | 코드 | `docs/assets/photos/CREDITS.md` 확인 | 11장의 파일·작가·사진 페이지가 위 표와 같다 |

## 완료 조건

- [x] 샘플 사진 11장이 Unsplash 무료 사진으로 바뀌었다 (유료 사진 없음)
- [x] `content.js`, 파일 이름은 01회차 그대로다
- [x] 화면에서 실제로 보이는 것을 캡처로 확인했다 (02-2 ~ 02-4)
- [x] 출처 기록과 concept.md가 갱신됐다
- [x] 테스트 시나리오 전부 통과

---

## 테스트 결과

- 진행 중 바뀐 점: 사용자가 "저작권 괜찮은거야?"라고 물었다. 저작권은 라이선스로 해결되지만, 얼굴이 또렷한 사진 3장(cover, g1, g5)은 초상권 위험이 있었다. 얼굴 블러를 시험했지만 모자이크처럼 보여 어색해서, 사용자 결정("사진 바꿔")에 따라 얼굴이 안 보이는 사진으로 바꿨다. 최종 목록은 `docs/assets/photos/CREDITS.md`가 기준이다 (위 표의 cover·g1·g5 행은 CREDITS.md로 대체).

| # | 결과 | 근거 | 비고 |
|---|---|---|---|
| 02-1 | 통과 | 11장 모두 JPG(FFD8 시작)로 열림, 합계 3.17MB | |
| 02-2 | 통과 | docs/evidence/02-2.png | 숲길 뒷모습 커버, 흰 글자 또렷 |
| 02-3 | 통과 | docs/evidence/02-3.png | 갤러리 9장·엔딩 실제 사진, 주요 피사체 잘림 없음 |
| 02-4 | 통과 | docs/evidence/02-4.jpg | 5번째 사진 → "5 / 9", 세로 사진이 원래 비율로 보임 |
| 02-5 | 통과 | 브라우저에서 11장 naturalWidth 1200~1400, 콘솔 오류 0개 | |
| 02-6 | 통과 | docs/assets/photos/CREDITS.md | 11장 파일·작가·페이지 기록 |

- 완료 조건: 전부 충족
- 테스트한 환경: Windows 11, Edge headless(캡처), Claude 앱 내장 브라우저 375×812

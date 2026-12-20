# 모바일 청첩장 — 전체 기획서 (회차 목록)

> 프로젝트 **완료 시점 기준** 정리. 채팅 요청 하나가 기획서 한 회차다 (`docs/plans/NN-*.md`).
> 각 회차 기획서에는 구현 내용, 테스트 시나리오, 완료 조건이 있고, 맨 아래에 테스트 결과가 있다. 형식은 CLAUDE.md의 개발 대전제를 따른다.
> 재현할 때는 아래 회차를 위에서부터 순서대로 진행한다.

## 회차 목록

| 회차 | 제목 | 기획서 | 결과 |
|---|---|---|---|
| 01 | 모바일 청첩장 만들기 (입력 방식 결정, 레퍼런스 확인, 8개 영역 구현) | [plans/01-wedding-invite.md](plans/01-wedding-invite.md) | 통과 (13개 중 13개, 1개는 수정 후 통과) |
| 02 | 샘플 사진을 실제 웨딩 사진으로 바꾸기 (Unsplash, 얼굴 없는 사진) | [plans/02-sample-photos.md](plans/02-sample-photos.md) | 통과 (6개 중 6개) |
| 03 | 사진 추가 + 스크롤 연출 16가지 | [plans/03-wow-effects.md](plans/03-wow-effects.md) | 통과 (9개 중 9개, 2개는 수정 후 통과) |
| 04 | 내 사진 폴더(my_photos) + form.txt로 내 정보 넣기 | [plans/04-my-info.md](plans/04-my-info.md) | 통과 (6개 중 6개) |
| 05 | 첫 화면·인사말 고정 화면, 실크 커튼, 갤러리·계좌 디자인 개선, 연락하기·이야기·문구 빼기 | [plans/05-redesign.md](plans/05-redesign.md) | 통과 (11개 중 11개, 2개는 수정 후 통과) |
| 06 | 실크 커튼을 투명 실크로 (뒤 사진이 흐리게 비침) | [plans/06-sheer-curtain.md](plans/06-sheer-curtain.md) | 통과 (5개 중 5개) |
| 07 | 커튼 빼기 ("Save the Date"는 한 화면 사진으로) | [plans/07-remove-curtain.md](plans/07-remove-curtain.md) | 통과 (3개 중 3개) |
| 08 | 앵커는 첫 화면 ↔ 인사말 경계에만 (휴대폰 터치 오작동 수정) | [plans/08-cover-anchor-only.md](plans/08-cover-anchor-only.md) | 8개 중 7개 통과, 08-6은 09회차에서 앵커를 빼서 확인하지 않음 |
| 09 | 앵커 빼기 (자유 스크롤, 화살표 버튼만 남김) | [plans/09-remove-anchor.md](plans/09-remove-anchor.md) | 통과 (4개 중 4개) |
| 10 | 첫 화면 아래 버튼을 세 줄 꺾쇠 스크롤 표시로 (누르는 기능 없음) | [plans/10-scroll-hint.md](plans/10-scroll-hint.md) | 통과 (4개 중 4개) |
| 11 | 영역마다 한 화면, 위아래 버튼·손가락 밀기로 한 칸씩 이동 | [plans/11-fullpage.md](plans/11-fullpage.md) | 10개 중 9개 통과, 11-10 휴대폰 확인 대기 |
| 12 | "오시는 길"이 줄어 보이지 않게 (교통 안내 탭, 지도·엔딩 사진 높이 맞춤) | [plans/12-location-fit.md](plans/12-location-fit.md) | 통과 (5개 중 5개, 1개는 수정 후 통과) |
| 13 | 화살표는 첫 화면 아래 것만 | [plans/13-cover-arrow-only.md](plans/13-cover-arrow-only.md) | 통과 (5개 중 5개) |
| 14 | 이동 중에도 넘기기, 위쪽 페이지 표시, "Save the Date" 빼기, 갤러리를 예식일 앞으로 | [plans/14-pager-reorder.md](plans/14-pager-reorder.md) | 통과 (7개 중 7개, 1개는 수정 후 통과) |
| 15 | 임페커블 점검(글자 대비·크게 보기 초점) + 누름·계좌 복사 반응 다듬기 | [plans/15-polish-motion.md](plans/15-polish-motion.md) | 통과 (5개 중 5개, 15-3 실제 누름은 휴대폰 확인 대기) |

- 최종 결과물: `app/index.html`, `app/content.js`, `app/photos/` (예시 사진 14장, 화면 7개). 재현할 때는 04회차에서 `form.txt`·`my_photos/`의 내 정보·내 사진으로 바뀐다.
- 최종 완성 화면: `screens/cover.png`(첫 화면), `screens/final.png`(전체)
- 기준 문서: `concept.md` (컨셉·디자인 가이드), `mockup.html` (화면 목업)

## 최종 확인

| # | 하는 방법 | 기대 결과 | 실제 결과 |
|---|---|---|---|
| F-1 | 390×844로 처음부터 끝까지 내려 보며 모든 버튼을 눌러 본다 | 01회차 테스트 01-1 ~ 01-13이 모두 통과 | 통과 (01회차 테스트 결과 참고) |
| F-2 | 완성 화면을 390×844로 캡처해 `screens/final.png`와 비교한다 | 배치·색·문구가 같다 | 통과 (원본 캡처가 `screens/final.png`, 2026-12-19) |

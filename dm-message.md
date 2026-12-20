# 시청자 전달 메시지 (DM)

릴스에 '청첩장' 댓글이 달리면 자동 DM(ManyChat 등)으로 아래 메시지를 보낸다. zip 파일은 따로 보내지 않고, GitHub의 **Download ZIP** 버튼과 같은 직접 다운로드 주소(`/archive/refs/heads/master.zip`)를 넣는다. 기본 브랜치 이름을 바꾸면 이 주소도 바꿔야 한다.
인스타 DM은 1000자까지라 그 안으로 맞춘다.

---

안녕하세요, 그냥코딩이에요! 청첩장 만드는 법 보내드려요 🙌

1. PC에서 아래 주소를 열면 바로 zip이 받아져요. 압축을 풀어 주세요.
https://github.com/gncoding-com/invitation_v1/archive/refs/heads/master.zip
(사용법 전체: github.com/gncoding-com/invitation_v1)

2. 폴더 안 my_photos에 내 사진을 넣어 주세요.
(첫 화면 사진은 이름을 cover, 마지막 사진은 ending으로)

3. form.txt를 열어 이름, 날짜, 예식장, 계좌 같은 정보를 적고 저장해 주세요.

4. Claude Code(또는 Codex)에서 이 폴더를 열고 아래 문장을 그대로 붙여 넣으세요.

docs/concept.md와 docs/plans/04-my-info.md를 읽고, 그 기획서의 반영 방법대로 form.txt의 내 정보와 my_photos 폴더의 내 사진을 app/에 반영해줘. 이후 회차에서 없어진 항목(연락하기, 우리의 이야기 등)은 건너뛰어. form.txt에서 이해가 안 되는 칸은 추측하지 말고 나한테 물어봐. 다 되면 청첩장을 휴대폰 크기로 열어서 첫 화면, 예식일, 계좌 화면을 보여줘.

AI 코딩 도구를 설치하지 않았다면 위 주소의 README '1. 설치 없이 바로 써 보기'를 따라 하시면 돼요.

---

## 짧은 버전

https://github.com/gncoding-com/invitation_v1/archive/refs/heads/master.zip 을 PC에서 열어 zip을 받아 압축을 풀고, my_photos 폴더에 내 사진, form.txt에 기본 정보를 넣으세요.
그다음 README의 '④ 반영하기' 문장을 복사해서 클로드에게 명령하세요.

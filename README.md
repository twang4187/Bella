# 합동 비서실 · Atelier Office

네 개의 방에서 피클들이 일하는 **아티스틱 합동 비서실** — 정적 웹앱 한 장입니다.
패션 하우스의 아틀리에처럼, 아이보리 종이 위에 그린 도면 같은 스튜디오에서
한글 자음 모양의 피클들이 조사하고, 회의하고, 에스프레소를 마십니다.

- 라이브: **https://twang4187.github.io/pickle-atelier-office/**
- 저장소: **https://github.com/twang4187/pickle-atelier-office**

빌드 도구 없음. `index.html` · `style.css` · `app.js` 세 파일과 폰트(Google Fonts)만 있으면 됩니다.

---

## 방 네 개

| # | 방 | 영문 | 하는 일 |
|---|----|------|---------|
| 01 | 아틀리에 오피스 | Main Studio | 오픈 데스크에서 조사·브리핑 정리 |
| 02 | 살롱 | Salon · Meeting | 대리석 원탁, 아젠다 보드, 회의 |
| 03 | 디자인 랩 | Design Lab | 무드보드, 듀얼 모니터, 드로잉 테이블 |
| 04 | 에스프레소 바 | Espresso Bar | 커피 바, 라운지, 숨 고르기 |

도면은 벽(상단 띠)과 바닥(평면 가구)을 함께 그린 "돌하우스" 스타일입니다.
창문·게시판·무드보드·메뉴판은 벽에, 테이블·데스크·소파는 바닥에 있습니다.

## 피클

한글 자음을 그대로 몸으로 쓴 2D 캐릭터입니다. 눈 깜빡임, 둥실거림, 걷기 애니메이션,
말풍선, 상태 태그, 액세서리(안경·베레모·선글라스·커피잔)가 있습니다.

- **ㅂ 벨라** — 호스트 어시스턴트 (파랑)
- **ㅇ 코랄** — 일정 매니저 (테라코타)
- **ㅁ 세이지** — 리서치 파트너 (세이지 그린)
- **ㅅ 버터** — 바리스타 (머스터드)
- 초대하면 ㄱ·ㄴ·ㄷ·ㄹ·ㅈ·ㅊ·ㅌ·ㅍ·ㅎ 중 빈 자음으로 게스트 피클이 문으로 걸어 들어옵니다.

## 쓰는 법

- **바닥 클릭** — 선택된 피클이 그 자리로 걸어갑니다. 방을 누르면 그 방으로.
- **피클 드래그** — 끌어서 옮기기. 놓은 방에 따라 상태가 바뀝니다.
- **피클 클릭** — 오른쪽 인스펙터에서 지금 하는 일·상태를 보고 말풍선을 띄웁니다.
- **살롱 의제** — 오른쪽 카드나 살롱의 아젠다 보드를 눌러 안건을 올립니다. 보드에 핀으로 꽂힙니다.
- **요약 복사 / JSON 복사** — 피클·의제를 Claude·ChatGPT에 붙여넣기 좋은 형태로 내보냅니다.
- **가져오기** — JSON 또는 줄바꿈 텍스트를 붙여넣으면 의제로 들어옵니다.
- **피클 초대** — 방 코드와 링크를 만들고, 데모 게스트 피클을 바로 들일 수 있습니다.
- 단축키: `1`–`4` 방 이동 · `Esc` 창 닫기 · 피클 더블클릭 = 한마디.

피클들은 가만히 있지 않습니다. 몇 초마다 방을 옮기고, 상태를 바꾸고, 방에 맞는
말을 합니다(2초 틱, 말풍선은 최대 2개).

## 동기화

### 1) 기본 — 로컬 모드
- 의제·게스트·내 피클 위치가 `localStorage`에 저장됩니다.
- 같은 브라우저의 **모든 탭**이 `BroadcastChannel('pickle-atelier-v1')`로 실시간 연결됩니다.
  탭 두 개를 나란히 열어 보세요. 다른 탭의 피클이 점선 칩과 "다른 기기" 태그로 나타납니다.

### 2) 여러 기기 — Firebase Realtime Database
설정(톱니) → 동기화 → Firebase → URL 입력 → 연결하기.

1. <https://console.firebase.google.com> 에서 프로젝트 만들기
2. **Build → Realtime Database → 데이터베이스 만들기** (테스트 모드)
3. 규칙 열기 (데모용):
   ```json
   { "rules": { ".read": true, ".write": true } }
   ```
4. 표시되는 `databaseURL`을 붙여넣기. 설정 JSON 전체를 붙여넣어도 인식합니다.

SDK 없이 **REST API**만 씁니다. 데이터 구조는 아래처럼 생겼습니다.

```
studio/
  presence/{clientId}/
    name, glyph, color, role, x, y, room, status, task, bubble, at
  notes/{noteId}/
    text, author, at
```

- 내 피클의 위치·상태·말풍선은 `presence/{clientId}`에 PUT (이동 시 0.5초 디바운스, 12초 하트비트)
- 의제는 `notes/{noteId}`에 PUT / DELETE
- 4초마다 `studio.json`을 폴링해 다른 기기의 피클과 의제를 합칩니다
- 초대 링크에는 `#room=ATL-XXXX&db=<databaseURL>`가 함께 담겨, 링크를 받은 사람이
  별도 설정 없이 같은 DB에 붙습니다
- 연결 해제 시 내 presence를 DELETE 합니다

> 공개 저장소에 규칙을 열어둔 DB를 쓰면 누구나 읽고 쓸 수 있습니다. 데모·소규모 공유용으로만 쓰고,
> 실제로 오래 쓸 거면 Firebase Auth 규칙으로 좁히세요.

## 파일

```
index.html   구조 + 도면/가구 SVG
style.css    디자인 시스템, 도면, 캐릭터, 반응형
app.js       피클 상태·이동·자율 행동·말풍선·의제·초대·동기화
preview.png  데스크톱 미리보기
```

## 배포 (GitHub Pages)

`main` 브랜치 루트를 그대로 올리면 됩니다. 빌드 단계 없음.

```bash
git clone https://github.com/twang4187/pickle-atelier-office.git
# 파일 수정 후
git add -A && git commit -m "update" && git push
```

Settings → Pages → Source: `Deploy from a branch` → `main` / `/ (root)`.

## 크레딧

- 서체: Cormorant Garamond, Gowun Batang, IBM Plex Sans KR, IBM Plex Mono (Google Fonts)
- 모든 그림은 CSS·인라인 SVG로 그렸습니다. 이미지 파일 없음.

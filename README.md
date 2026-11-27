# 합동 비서실 · Atelier Office

네 개의 방에서 피클들이 일하는 **아티스틱 합동 비서실** — 정적 웹앱 한 장입니다.
실사 사진 같은 아틀리에 스튜디오 위에, 한글 자음 모양의 광택 클레이 피클들이 살아 움직입니다.

- 라이브: **https://twang4187.github.io/Bella/** (GitHub Pages)
- 저장소: **https://github.com/twang4187/Bella**

빌드 도구 없음. `index.html` · `style.css` · `app.js` · `studio-bg.png` 네 파일이면 됩니다.

![preview](preview.png)

---

## 스튜디오

16:9 실사 인테리어 렌더(`studio-bg.png`) 한 장을 스테이지로 쓰고, 그 위에 네 구역을 겹쳐 두었습니다.

| # | 방 | 영문 | 자리 |
|---|----|------|------|
| 01 | 아틀리에 오피스 | Main Studio | 왼쪽 위 — 오크 데스크, 모니터, 아트 프레임 |
| 02 | 살롱 | Salon · Meeting | 오른쪽 위 — 카라라 마블 원탁, 스모크 아크릴 체어, 펜던트 |
| 03 | 디자인 랩 | Design Lab | 왼쪽 아래 — 패브릭 무드보드, 드로잉 테이블 |
| 04 | 에스프레소 바 | Espresso Bar | 오른쪽 아래 — 트래버틴 카운터, 스테인리스 머신, 스툴 |

사진은 화면 비율에 맞춰 `cover`로 깔리고, 피클 좌표는 사진 좌표계(0–100%)로 계산해
창 크기가 바뀌어도 가구 위에 정확히 서 있습니다. 아래쪽일수록 조금 크게(원근 스케일) 그립니다.

## 피클

한글 자음을 그대로 몸으로 쓴 클레이 피규어입니다. 그라디언트·스페큘러 하이라이트·접촉 그림자로
광택 점토 질감을 내고, 눈 깜빡임·둥실거림·걷기·방향 전환 애니메이션이 붙습니다.

- **ㅂ 벨라** — 호스트 어시스턴트 (코발트, 안경)
- **ㅇ 코랄** — 일정 매니저 (테라코타, 베레모)
- **ㅁ 세이지** — 리서치 파트너 (세이지, 스프리그)
- **ㅅ 버터** — 바리스타 (머스터드, 커피잔)
- 초대하면 ㄱ·ㄴ·ㄷ·ㄹ·ㅈ·ㅊ·ㅌ·ㅍ·ㅎ 중 빈 자음으로 게스트가 걸어 들어옵니다.

## 쓰는 법

- **바닥 클릭** — 선택된 피클이 그 자리로 걸어갑니다.
- **피클 드래그** — 끌어서 옮기기. 놓은 구역에 따라 상태가 바뀝니다.
- **피클 클릭** — 오른쪽 인스펙터에서 지금 하는 일·상태를 보고 말풍선을 띄웁니다.
- **구역 번호(01–04)** — 그 방으로 이동. 아래 방 내비게이션과 같은 역할입니다.
- **살롱 의제** — 오른쪽 카드에서 안건을 올리면 목록과 함께 살롱 상태가 갱신됩니다.
- **요약 복사 / JSON 복사** — 피클·의제를 Claude·ChatGPT에 붙여넣기 좋은 형태로 내보냅니다.
- **가져오기** — JSON 또는 줄바꿈 텍스트를 붙여넣으면 의제로 들어옵니다.
- **피클 초대** — 방 코드와 링크를 만들고, 데모 게스트 피클을 바로 들일 수 있습니다.
- 단축키: `1`–`4` 방 이동 · `Esc` 창 닫기 · 피클 더블클릭 = 한마디.

피클들은 가만히 있지 않습니다. 몇 초마다 방을 옮기고, 상태를 바꾸고, 방에 맞는 말을 합니다.
서로 너무 가까워지면 스스로 자리를 벌립니다.

## 동기화

### 1) 기본 — 로컬 모드
- 의제·게스트·내 피클 위치가 `localStorage`에 저장됩니다.
- 같은 브라우저의 **모든 탭**이 `BroadcastChannel('pickle-atelier-v2')`로 실시간 연결됩니다.
  다른 탭의 피클이 점선 칩과 "다른 기기" 태그로 나타납니다.

### 2) 여러 기기 — Firebase Realtime Database
설정(톱니) → 동기화 → Firebase → URL 입력 → 연결하기.

1. <https://console.firebase.google.com> 에서 프로젝트 만들기
2. **Build → Realtime Database → 데이터베이스 만들기** (테스트 모드)
3. 규칙 열기 (데모용):
   ```json
   { "rules": { ".read": true, ".write": true } }
   ```
4. 표시되는 `databaseURL`을 붙여넣기. 설정 JSON 전체를 붙여넣어도 인식합니다.

SDK 없이 **REST API**만 씁니다.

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
- 초대 링크에는 `#room=ATL-XXXX&db=<databaseURL>`가 담겨, 링크를 받은 사람이 별도 설정 없이 같은 DB에 붙습니다
- 연결 해제 시 내 presence를 DELETE 합니다

> 공개 저장소에 규칙을 열어둔 DB는 누구나 읽고 쓸 수 있습니다. 데모·소규모 공유용으로만 쓰세요.

## 파일

```
index.html    구조 · UI 패널
style.css     디자인 시스템, 글래스 패널, 캐릭터 애니메이션, 반응형
app.js        피클 SVG 생성, 이동·자율 행동, 의제, 초대, 동기화
studio-bg.png 실사 스튜디오 배경 (16:9)
preview.png   데스크톱 미리보기
```

## 배포 (GitHub Pages)

`main` 브랜치 루트를 그대로 올리면 됩니다. 빌드 단계 없음.

Settings → Pages → Source: `Deploy from a branch` → `main` / `/ (root)`.

## 크레딧

- 서체: Cormorant Garamond, Gowun Batang, IBM Plex Sans KR, IBM Plex Mono (Google Fonts)
- 배경: 생성형 인테리어 렌더 1장. 피클·UI는 전부 SVG/CSS로 그렸습니다.

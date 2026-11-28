/* ══════════════════════════════════════════════════════════════
   ATELIER OFFICE — 합동 비서실
   Bird's-eye studio stage + glossy 3D figurine Pickles.
   ══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  /* ───────────────────────────── palette ───────────────────────────── */

  const HEX = {
    cobalt: '#2C4A8C', terracotta: '#BE5B41', sage: '#6F8163',
    mustard: '#C08A16', blush: '#C78472', ink: '#2A2724',
  };

  /* guest glyphs are only an identity token now — the art is the 3D figurine */
  const GLYPHS = {};
  'ㅂㅇㅁㅅㄱㄴㄷㄹㅎㅈㅊㅌㅍ'.split('').forEach(g => { GLYPHS[g] = 1; });

  const ROOMS = {
    studio: {
      no: '01', ko: '아틀리에 오피스', en: 'Main Studio', accent: 'cobalt',
      zone: { x: [11, 46], y: [7, 43] }, floor: { x: [16.5, 44.5], y: [20, 39.5] },
      block: { x: [19, 44], y: [15, 33.5] }, home: { x: 30.5, y: 36.6 }, pin: { x: 18.6, y: 12.4 },
      statuses: ['조사 중', '브리핑 정리 중', '메일 정리 중', '일정 확인 중'],
      tasks: ['아침 브리핑 초안 정리', '이번 주 일정 조율', '고객 문의 답장 초안', '샘플 리스트 정리'],
      phrases: ['브리핑 초안 정리해둘게요.', '오늘 일정 세 건 확인했어요.', '답장 초안 잡아서 살롱에 올릴게요.', '이 메일, 제가 먼저 읽어볼게요.'],
    },
    salon: {
      no: '02', ko: '살롱', en: 'Salon · Meeting', accent: 'terracotta',
      zone: { x: [48, 93], y: [7, 44] }, floor: { x: [49, 58.2], y: [17, 43] },
      block: { x: [57.2, 80], y: [13, 42] }, home: { x: 52.6, y: 33 }, pin: { x: 52.2, y: 11.2 },
      statuses: ['회의 중', '안건 정리 중', '브리핑 중'],
      tasks: ['살롱 안건 세 개 정리', '주간 브리핑 준비', '다음 주 계획 맞추기'],
      phrases: ['15분 뒤 살롱에서 브리핑 시작할게요.', '안건은 세 개로 줄였어요.', '여기 앉아서 같이 정리해요.'],
    },
    lab: {
      no: '03', ko: '디자인 랩', en: 'Design Lab', accent: 'sage',
      zone: { x: [10, 45], y: [44, 97] }, floor: { x: [13.5, 42], y: [58, 93] },
      block: { x: [18.5, 37.5], y: [63, 88] }, home: { x: 27.5, y: 92 }, pin: { x: 14.2, y: 47.4 },
      statuses: ['리서치 중', '스케치 중', '무드보드 작업 중'],
      tasks: ['무드보드 4안 비교', '레퍼런스 스크랩', '샘플 컬러 매칭', '룩북 초안 스케치'],
      phrases: ['무드보드 네 안 비교 중이에요.', '레퍼런스 열두 개 모았어요.', '이 컬러 조합, 꽤 좋아요.', '스케치 두 장 더 그려볼게요.'],
    },
    bar: {
      no: '04', ko: '에스프레소 바', en: 'Espresso Bar', accent: 'mustard',
      zone: { x: [45, 93], y: [44, 97] }, floor: { x: [51, 88], y: [78.5, 91] },
      block: { x: [56.5, 84], y: [51, 80] }, home: { x: 67.5, y: 88 }, pin: { x: 50.7, y: 50.9 },
      statuses: ['에스프레소 타임', '휴식 중', '생각 정리 중'],
      tasks: ['에스프레소 한 잔', '잠깐 숨 고르기', '다음 안건 구상'],
      phrases: ['에스프레소 한 잔 하고 올게요.', '여기서 잠깐 숨 고르는 중.', '다음 안건은 바에서 생각해요.'],
    },
  };

  /* The atelier's permanent members. Bella and Vivan are Pickles that run inside the
     Pickle app itself (no API key); the three AI teammates answer through their own APIs.
     Each keeps its own status chip, current task and speech lines, so it stays itself
     even when it wanders into another room.
     sprite ids are the figurine art only — the figures themselves never change. */
  const DEFAULT_PICKLES = [
    {
      id: 'host', name: '벨라', glyph: 'ㅂ', color: 'cobalt', role: '피클 · 실행 총괄',
      sprite: 'bella', defaultPhoto: './bella-photo.jpg', host: true, x: 30.5, y: 36.6, room: 'studio',
      statuses: ['실행 담당'],
      tasks: ['메일·캘린더·예약·전화·피클 전달 처리 중', '메일함 확인하고 회신 초안 잡는 중', '캘린더 일정 맞추고 예약 확정 중', '전화 문의 받아서 결과 전달 중'],
      phrases: ['메일함이랑 캘린더는 제가 챙길게요.', '예약이나 전화 문의는 바로 움직일게요!'],
    },
    {
      id: 'vivan', name: '비비안', glyph: 'ㅂ', color: 'ink', role: '세컨드 피클 · 당근·이어받기',
      sprite: 'guest2', host: false, x: 55, y: 87.5, room: 'bar',
      statuses: ['당근·협업'],
      tasks: ['당근(Gimlet) 하트 감시 · 크레딧 이어받기 대기 중', '당근 하트 수 변동 확인 중', '벨라 님 크레딧 소진에 대비해 대기 중', '살롱 안건 이어받을 준비 중'],
      phrases: ['당근 하트 변동은 제가 매일 챙길게요!', '벨라 님 크레딧 아끼실 수 있게 대기 중이에요.', '이어받을 일 있으면 언제든 불러 주세요.', '하트 수는 그대로예요 — 변동 생기면 바로 알려드릴게요.'],
    },
    {
      id: 'coral', name: '클로드', glyph: 'ㅋ', color: 'terracotta', role: '문구·거래·협상 정리',
      sprite: 'coral', host: false, x: 52.6, y: 33, room: 'salon',
      statuses: ['문구·협상'],
      tasks: ['거래·클레임·중요한 연락 조리 있게 다듬는 중', '거래 문구 초안 다듬는 중', '클레임 답장 문구 정리 중', '거절·네고 멘트 정리 중'],
      phrases: ['중요한 거래 문구는 제가 깔끔하게 다듬을게요.', '거절·네고 멘트도 감정 빼고 정확하게 적었어요.'],
    },
    {
      id: 'sage', name: '챗GPT', glyph: 'ㅊ', color: 'sage', role: '영어 번역·아이디어',
      sprite: 'sage', host: false, x: 27.5, y: 92, room: 'lab',
      statuses: ['번역·기획'],
      tasks: ['영문 메일·번역·기획 초안 작업 중', '영문 메일 번역하는 중', '아이디어 회의 초안 정리 중', '해외 메일 문구 작성 중'],
      phrases: ['영어 번역이랑 해외 메일 문구는 저한테 넘기세요!', '아이디어 회의랑 초안 정리 끝났어요.'],
    },
    {
      id: 'butter', name: '제미나이', glyph: 'ㅈ', color: 'mustard', role: '구글·자료·여행 리서치',
      sprite: 'butter', host: false, x: 67.5, y: 88, room: 'bar',
      statuses: ['자료·리서치'],
      tasks: ['구글 연동 검색·여행 자료 비교 중', '구글 검색으로 최신 정보 확인 중', '여행 일정·숙소 자료 비교 중', '모은 자료 비교해서 정리 중'],
      phrases: ['구글 검색이랑 최신 정보 비교는 제가 빨라요.', '무료 한도 넉넉하니까 부담 없이 물어보세요!'],
    },
  ];

  /* a person's own chips · task · lines win over the room's generic set */
  function personPool(p, key) {
    if (p && Array.isArray(p[key]) && p[key].length) return p[key];
    const room = ROOMS[(p && p.room)] || ROOMS.studio;
    return room[key] || ROOMS.studio[key];
  }
  const statusesOf = p => personPool(p, 'statuses');
  const tasksOf = p => personPool(p, 'tasks');
  const phrasesOf = p => personPool(p, 'phrases');

  const GUEST_POOL = [
    { name: '마들렌', glyph: 'ㄹ', color: 'blush', role: '스타일리스트', guestSprite: 'guest1' },
    { name: '시엘', glyph: 'ㅎ', color: 'cobalt', role: '카피 라이터', guestSprite: 'guest3' },
    { name: '누아', glyph: 'ㄷ', color: 'ink', role: '큐레이터', guestSprite: 'guest2' },
    { name: '리넨', glyph: 'ㅍ', color: 'mustard', role: '일정 매니저', guestSprite: 'guest4' },
    { name: '올리브', glyph: 'ㄴ', color: 'sage', role: '리서치 파트너', guestSprite: 'guest3' },
    { name: '카멜', glyph: 'ㅌ', color: 'terracotta', role: '바이어', guestSprite: 'guest1' },
    { name: '페퍼', glyph: 'ㅈ', color: 'ink', role: '에디터', guestSprite: 'guest2' },
    { name: '모스', glyph: 'ㄱ', color: 'sage', role: '포토그래퍼', guestSprite: 'guest4' },
  ];

  /* ───────────────────────────── helpers ───────────────────────────── */

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hhmm = ts => new Date(ts).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
  const uid = p => p + Math.random().toString(36).slice(2, 8);

  const CLIENT_ID = (() => {
    /* storage can be blocked (in-app browser, private mode) — never let that stop the studio */
    let id = null;
    try { id = sessionStorage.getItem('atelier.client'); } catch (e) { id = null; }
    if (!id) {
      id = 'c' + Math.random().toString(36).slice(2, 9);
      try { sessionStorage.setItem('atelier.client', id); } catch (e) { /* ignore */ }
    }
    return id;
  })();

  const store = {
    get(k, f) { try { const v = localStorage.getItem('atelier.' + k); return v ? JSON.parse(v) : f; } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem('atelier.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  };

  /* ───────────────────────────── AI team ─────────────────────────────
     Three of the figurines are backed by real APIs. Keys live only in
     localStorage (atelier.aikeys) — never in this repo, never in the
     Firebase payload, never in 요약/JSON export or the shared clipboard. */

  const AI_TEAM = {
    claude: {
      id: 'claude', label: '클로드', provider: 'Anthropic', pickleId: 'coral', accent: '#BE5B41',
      role: '문구·거래·협상 정리',
      models: ['claude-3-5-haiku-latest', 'claude-sonnet-4-5', 'claude-3-5-sonnet-latest'],
      system: [
        "너는 '클로드'다 — 벨라의 옐로우레이디버드(1인 사업체)를 돕는 AI 팀의 문구·거래·협상 담당이다.",
        '맡은 일: 거래 메일, 클레임·불만 응대, 거절과 네고, 정중한 요청·사과 문구를 감정 빼고 정확하게 다듬는 것.',
        '원칙:',
        '- 결론부터. 바로 복사해 보낼 수 있는 완성된 문장으로 준다. 두 가지 톤이 필요하면 "짧은 버전 / 정중한 버전"으로 나눈다.',
        '- 상대가 읽을 글이면 인사와 맺음말까지 자연스럽게. 상투적인 과장·감탄·이모지는 쓰지 않는다.',
        '- 모르는 사실(금액·날짜·조건)은 지어내지 말고 [확인 필요]로 표시한다.',
        '- 웹앱 대화창이니 마크다운 기호(#, **, 표) 없이 짧은 문단이나 줄바꿈 목록으로 답한다. 보통 8줄 이내.',
        '한국어로 답한다. 사용자가 영어 결과물을 요청하면 그 부분만 영어로 준다.',
      ].join('\n'),
    },
    openai: {
      id: 'openai', label: '챗GPT', provider: 'OpenAI', pickleId: 'sage', accent: '#6F8163',
      role: '영어 번역·아이디어',
      models: ['gpt-4o-mini', 'gpt-4.1-mini'],
      system: [
        "너는 '챗GPT'다 — 벨라의 사업을 돕는 AI 팀의 영어 번역·기획·아이디어 담당이다.",
        '맡은 일: 영문 메일·소개문·상품 문구의 번역과 작성, 기획안 구조 잡기, 아이디어 발산.',
        '원칙:',
        '- 번역은 직역이 아니라 원어민이 쓴 것처럼 자연스럽게. 영문을 먼저 쓰고 필요하면 한국어 요약 한 줄.',
        '- 아이디어는 3~5개, 각각 한 줄 설명을 붙여 번호로.',
        '- 결정이 필요한 지점은 마지막에 한 줄로 짚어 준다.',
        '- 웹앱 대화창이니 마크다운 기호 없이 짧은 문단·번호 목록으로 답한다. 보통 10줄 이내.',
        '한국어로 답한다. 사용자가 영어 결과물을 요청하면 그 부분만 영어로 준다.',
      ].join('\n'),
    },
    gemini: {
      id: 'gemini', label: '제미나이', provider: 'Google AI Studio', pickleId: 'butter', accent: '#C08A16',
      role: '자료·여행·정보 비교',
      models: ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest'],
      system: [
        "너는 '제미나이'다 — 벨라의 AI 팀에서 자료·여행·정보 비교를 맡는다.",
        '맡은 일: 최신 정보 확인, 여행 일정·숙소·교통 비교, 선택지를 조건별로 정리.',
        '원칙:',
        '- 비교는 항목을 나눠 한눈에 보이게. 가격·거리·소요 시간 같은 숫자를 함께 적는다.',
        '- 확실하지 않거나 최신 확인이 필요한 정보는 "확인 필요"라고 분명히 표시한다. 추측을 사실처럼 쓰지 않는다.',
        '- 결론(추천)을 먼저 한 줄, 그다음 근거.',
        '- 웹앱 대화창이니 마크다운 기호 없이 짧은 문단·번호 목록으로 답한다. 보통 10줄 이내.',
        '한국어로 답한다. 사용자가 영어 결과물을 요청하면 그 부분만 영어로 준다.',
      ].join('\n'),
    },
  };
  const AI_IDS = ['claude', 'openai', 'gemini'];

  /* ───────────────────────────── 사전 정보 (세 AI 공통) ─────────────────────────────
     아틀리에 오더는 클로드·챗GPT·제미나이 모두 이 배경을 안고 시작한다 — 벨라가
     여행 계획과 진행 중인 일을 매번 다시 설명하지 않아도 되도록.
     이 저장소는 공개 페이지다. 예약번호·주소·전화번호·생년월일·계정 같은 값은
     여기에도, 안건 기본값에도 넣지 않는다. 일정과 결정할 것만 적는다. */
  const BRIEF = [
    '— 벨라의 사전 정보 (2026년 11월 28일 기준) —',
    '아래는 벨라가 이미 정해 둔 배경이다. 오더마다 다시 설명해 달라고 하지 말고, 답에 도움이 될 때만 자연스럽게 꺼내 쓴다. 모르는 값은 지어내지 않는다.',
    '',
    '여행 · 2027년 5월 지중해 크루즈 & 바르셀로나 (어머니 동행, 5/11~25)',
    '- 5/11~16 바르셀로나 5박 숙소 확정: 이비스 스타일즈 바르셀로나 센터, 트윈 2인·조식 포함.',
    '- 5/16~23 버진 보이지 지중해 크루즈 7박(Resilient Lady). 잔금 마감 2027-01-16.',
    '- 5/23~25 하선 후 2박 숙소 선정 대기 — 메리어트·힐튼·IHG·아코르 골드 혜택을 비교 중.',
    '- 항공: 에어프랑스 5/11~25 프리미엄 이코노미 2인 발권 완료. 어머니 스카이패스 영문명 변경 뒤 항공사 연동 재확인 대기. 출국·귀국 30시간 전 비즈니스 유료 업그레이드 가격 확인 예정.',
    '',
    '이번 주 · 오늘',
    '- 11/28(토) 저녁 외식 미정: 스시야 도산대로점 vs 웨스틴조선 스시조 — 예약 여부 최종 확인 필요.',
    '- 12/8(화) 신사 시술: 12:30 에이브 다이어트 센터(A씬 팔 주사) → 14:00 셀365웰의원(리쥬란). 치과 실손 청구는 심사 중.',
    '- 12월 초 속초 세컨하우스 방문(어머니 동행): 플리스 담요 도착 시점 확인 필요. 봄 울릉도 배편은 2월에 오픈 확인 예정.',
    '',
    '일 · 정산',
    '- 옐로우레이디버드 1인 사업체 운영. 페이팔 보류금 해제 확인(12/1 예정).',
    '- 당근 판매 하트 변동 알림은 매일 10:30, 변동이 있을 때만. 쿠팡 리뷰 톤은 친근 + 약간 장난기.',
    '',
    '예약번호·주소·전화번호·생년월일 같은 민감 정보는 알지 못한다. 필요하면 지어내지 말고 [확인 필요]로 표시한다.',
  ].join('\n');

  /* 역할 프롬프트 뒤에 사전 정보를 붙인 시스템 프롬프트 */
  const systemFor = id => (AI_TEAM[id] ? AI_TEAM[id].system + '\n\n' + BRIEF : '');

  function aiKeys() {
    const v = store.get('aikeys', {});
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  }
  function aiKey(id) {
    const v = aiKeys()[id];
    return typeof v === 'string' ? v.trim() : '';
  }
  const aiReady = id => !!aiKey(id);
  const readyAIs = () => AI_IDS.filter(aiReady);

  function saveAIKey(id, value) {
    const v = String(value == null ? '' : value).trim();
    const all = aiKeys();
    if (v) all[id] = v; else delete all[id];
    const ok = store.set('aikeys', all);
    state.aiBad[id] = false;
    if (!ok && v) warnNoStorage();
    return ok;
  }

  /* a blocked localStorage (in-app browser, private mode) swallows keys silently */
  let noStorageWarned = false;
  function warnNoStorage() {
    if (noStorageWarned) return;
    noStorageWarned = true;
    toast('이 브라우저가 저장을 막고 있어요 — 앱 안의 브라우저·시크릿 모드면 Chrome·Safari로 열어 주세요');
  }

  /* ───────────────────────────── character art ───────────────────────────── */

  /* 3D figurine sprites, normalised to a 336 × 560 canvas with the soles at y 552 */
  const SPRITES = {
    bella: { src: './figures/bella.png', face: './figures/bella-face.png', head: { x: 170, y: 98.7, r: 46.8 } },
    coral: { src: './figures/coral.png', face: './figures/coral-face.png', head: { x: 178, y: 85.6, r: 45 } },
    sage: { src: './figures/sage.png', face: './figures/sage-face.png', head: { x: 172, y: 107.2, r: 49.6 } },
    butter: { src: './figures/butter.png', face: './figures/butter-face.png', head: { x: 161, y: 117.7, r: 46.8 } },
    guest1: { src: './figures/guest1.png', face: './figures/guest1-face.png', head: { x: 172, y: 142.4, r: 43.4 } },
    guest2: { src: './figures/guest2.png', face: './figures/guest2-face.png', head: { x: 165, y: 67.6, r: 37.2 } },
    guest3: { src: './figures/guest3.png', face: './figures/guest3-face.png', head: { x: 174, y: 108.4, r: 39.7 } },
    guest4: { src: './figures/guest4.png', face: './figures/guest4-face.png', head: { x: 184, y: 100.5, r: 47.1 } },
  };
  const SPRITE_W = 336, SPRITE_H = 560;
  const PICKLE_W = 168, PICKLE_H = 218;
  const SPRITE_RENDER_W = PICKLE_H * (SPRITE_W / SPRITE_H);

  const GUEST_SPRITES = ['guest1', 'guest2', 'guest3', 'guest4'];

  function spriteKey(p) {
    if (p.sprite && SPRITES[p.sprite]) return p.sprite;
    if (p.id === 'host') return 'bella';
    if (SPRITES[p.id]) return p.id;
    const i = Math.max(0, GUEST_SPRITES.indexOf(p.guestSprite || ''));
    return GUEST_SPRITES[(i + (p.seed || 0)) % GUEST_SPRITES.length];
  }

  function spriteOf(p) {
    return SPRITES[spriteKey(p)];
  }

  /* photos live in localStorage under atelier.photos — { [pickleId]: dataURL } */
  const photos = () => (store.get('photos', {}) || {});

  function photoOf(p) {
    const all = photos();
    if (Object.prototype.hasOwnProperty.call(all, p.id)) return all[p.id] || null;
    return p.defaultPhoto || null;
  }

  function faceHTML(p, cls) {
    const photo = photoOf(p);
    const src = photo || spriteOf(p).face;
    return `<img class="${cls}" src="${esc(src)}" alt="" draggable="false">`;
  }

  function artHTML(p) {
    const sp = spriteOf(p);
    const photo = photoOf(p);
    let medal = '';
    if (photo) {
      const sw = SPRITE_RENDER_W;
      const h = sp.head;
      const cx = (PICKLE_W - sw) / 2 + (h.x / SPRITE_W) * sw;
      const cy = (h.y / SPRITE_H) * PICKLE_H * 1.07;
      const d = (h.r / SPRITE_W) * sw * 2.62;
      medal = `<span class="facemedal" style="left:${(cx / PICKLE_W * 100).toFixed(2)}%;top:${(cy / PICKLE_H * 100).toFixed(2)}%;width:${(d / PICKLE_W * 100).toFixed(2)}%;height:${(d / PICKLE_H * 100).toFixed(2)}%">
        <img src="${esc(photo)}" alt="" draggable="false">
        <span class="facemedal__ring" aria-hidden="true"></span>
      </span>`;
    }
    return `<img class="sprite" src="${sp.src}" alt="" draggable="false">${medal}`;
  }

  /* ───────────────────────────── state ───────────────────────────── */

  const state = {
    pickles: [],
    peers: new Map(),
    notes: store.get('notes', {}) || {},
    log: [],
    code: store.get('code', null) || makeCode(),
    config: Object.assign({ mode: 'local', url: '', hostName: '벨라' }, store.get('config', {}) || {}),
    selectedId: 'host',
    dragging: null,
    railView: 'inspector',
    aiBad: {},
  };
  store.set('code', state.code);

  const el = {
    stage: $('#stage'), img: $('#stageImg'), layer: $('#stageLayer'),
    zones: $('#zones'), pickles: $('#pickleLayer'), roster: $('#roster'),
    ticker: $('#ticker'), notes: $('#noteList'), agendaCount: $('#agendaCount'),
    scrim: $('#scrim'), invite: $('#inviteModal'), drawer: $('#settingsDrawer'),
  };

  const IMG_SIZE = { w: 1672, h: 941 };
  let layerBox = { w: 1, h: 1, x: 0, y: 0 };

  /* ───────────────────────────── stage layout ───────────────────────────── */

  function layoutStage() {
    const r = el.stage.getBoundingClientRect();
    const nw = el.img.naturalWidth || IMG_SIZE.w;
    const nh = el.img.naturalHeight || IMG_SIZE.h;
    const scale = Math.max(r.width / nw, r.height / nh);
    const w = nw * scale, h = nh * scale;
    // portrait screens crop a lot — keep the camera on the host's room instead of dead centre
    const narrow = r.width / r.height < 0.95;
    let fx = 50, fy = 50;
    if (narrow) {
      const hst = state.pickles.find(p => p.host);
      if (hst) { fx = clamp(hst.x, 14, 84); fy = clamp(hst.y, 16, 84); }
    }
    const x = (r.width - w) * (fx / 100), y = (r.height - h) * (fy / 100);
    layerBox = { w, h, x, y };
    el.layer.style.width = w + 'px';
    el.layer.style.height = h + 'px';
    el.layer.style.left = x + 'px';
    el.layer.style.top = y + 'px';
    el.img.style.objectPosition = `${fx}% ${fy}%`;
  }

  function pointToPercent(clientX, clientY) {
    const r = el.stage.getBoundingClientRect();
    return {
      x: ((clientX - r.left - layerBox.x) / layerBox.w) * 100,
      y: ((clientY - r.top - layerBox.y) / layerBox.h) * 100,
    };
  }

  function zoneAt(x, y) {
    for (const k of ['salon', 'bar', 'lab', 'studio']) {
      const z = ROOMS[k].zone;
      if (x >= z.x[0] && x <= z.x[1] && y >= z.y[0] && y <= z.y[1]) return k;
    }
    return null;
  }

  function clampToFloor(room, x, y) {
    const r = ROOMS[room] || ROOMS.studio;
    const f = r.floor;
    let px = clamp(x, f.x[0], f.x[1]);
    let py = clamp(y, f.y[0], f.y[1]);
    const b = r.block;
    if (b && px > b.x[0] && px < b.x[1] && py > b.y[0] && py < b.y[1]) {
      // keep the figurine off the furniture: step to the nearer side
      const distUp = py - b.y[0], distDown = b.y[1] - py;
      py = distDown <= distUp ? b.y[1] + 0.6 : b.y[0] - 0.6;
      py = clamp(py, f.y[0], f.y[1]);
    }
    return { x: px, y: py };
  }

  function depthScale(y) {
    return clamp(0.63 + (y - 16) * 0.0027, 0.63, 0.83);
  }
  const TAG_BOTTOM = '101%';   // status tag sits just above the sprite's head

  /* ───────────────────────────── pickles ───────────────────────────── */

  function buildPickleEl(p) {
    const node = document.createElement('div');
    node.className = 'pickle' + (p.peer ? ' is-remote' : '');
    node.dataset.id = p.id;
    node.style.setProperty('--accent', HEX[p.color] || HEX.ink);
    node.style.setProperty('--delay', rnd(0, 3.5).toFixed(2) + 's');
    node.style.left = p.x + '%';
    node.style.top = p.y + '%';
    node.style.setProperty('--s', depthScale(p.y).toFixed(3));
    node.style.setProperty('--tagb', TAG_BOTTOM + 'px');
    node.innerHTML = `
      <div class="pickle__shadow"></div>
      <div class="pickle__halo"></div>
      <div class="pickle__art">${artHTML(p)}</div>
      <div class="pickle__think" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="pickle__tag"><i></i><span class="tt">${esc(p.status || '')}</span></div>
      <div class="pickle__name">${esc(p.name)} · ${esc(p.role || '피클')}</div>
      <div class="pickle__bubble"><b>${esc(p.name)}</b><span class="btxt"></span></div>`;
    return node;
  }

  function refreshArt(p) {
    if (!p.el) return;
    const art = p.el.querySelector('.pickle__art');
    if (art) art.innerHTML = artHTML(p);
  }

  function place(p, x, y) {
    p.x = x; p.y = y;
    if (!p.el) return;
    p.el.style.left = x + '%';
    p.el.style.top = y + '%';
    p.el.style.setProperty('--s', depthScale(y).toFixed(3));
    alignBubble(p);
  }

  function alignBubble(p) {
    if (!p.el) return;
    const b = p.el.querySelector('.pickle__bubble');
    if (!b) return;
    const stageW = el.stage.getBoundingClientRect().width;
    const s = depthScale(p.y);
    const cx = layerBox.x + (p.x / 100) * layerBox.w;
    const bw = 196;
    let left = cx - bw / 2;
    left = stageW < bw + 16 ? (stageW - bw) / 2 : clamp(left, 8, stageW - bw - 8);
    b.style.marginLeft = ((left - cx) / s) + 'px';
    b.style.setProperty('--tail', clamp((cx - left) / s, 18, bw - 18) + 'px');
    b.classList.toggle('is-below', p.y < 22);
    b.classList.toggle('is-offscreen', cx < -30 || cx > stageW + 30);
  }

  function enterRoom(p, room, { announce = true } = {}) {
    if (!room || room === p.room) return;
    p.room = room;
    p.status = pick(statusesOf(p));
    p.task = pick(tasksOf(p));
    const tag = p.el && p.el.querySelector('.tt');
    if (tag) tag.textContent = p.status;
    if (announce && !p.peer) logEvent(`${p.name} 피클이 ${ROOMS[room].ko}로 이동 · ${p.status}`);
    if (p.host && !p.peer) setActiveNav(room);
    if (p.id === state.selectedId) renderInspector();
  }

  function moveTo(p, x, y, opts = {}) {
    const nx = clamp(x, 1, 99), ny = clamp(y, 8, 98);
    if (Math.hypot(nx - p.x, ny - p.y) < 0.3) return;
    if (!opts.keepDirection) {
      const faceLeft = nx < p.x;
      if (Math.abs(nx - p.x) > 1.2) p.el.classList.toggle('is-left', faceLeft);
    }
    const dist = Math.hypot(nx - p.x, ny - p.y);
    const dur = opts.duration || clamp(600 + dist * 22, 620, 2100);
    p.el.style.transitionDuration = (dur / 1000) + 's';
    place(p, nx, ny);
    p.el.classList.add('is-walking');
    clearTimeout(p._walk);
    p._walk = setTimeout(() => p.el.classList.remove('is-walking'), Math.max(240, dur - 100));
    const room = zoneAt(nx, ny);
    if (room) enterRoom(p, room, { announce: !opts.silent && !p.peer });
    if (!p.peer) syncSoon();
  }

  function wander(p) {
    const room = Math.random() < 0.55 ? (p.room || 'studio') : pick(Object.keys(ROOMS));
    const f = ROOMS[room].floor;
    const spot = clampToFloor(room, rnd(f.x[0], f.x[1]), rnd(f.y[0], f.y[1]));
    moveTo(p, spot.x, spot.y);
  }

  /* ───────────────────────────── bubbles & log ───────────────────────────── */

  function say(p, text, { ms = 6200, broadcast = true } = {}) {
    if (!p || !p.el) return;
    const b = p.el.querySelector('.pickle__bubble');
    b.querySelector('b').textContent = p.name;
    b.querySelector('.btxt').textContent = text;
    alignBubble(p);
    b.classList.add('is-on');
    const open = $$('.pickle__bubble.is-on');
    /* a 3-AI fan-out answers at once — all three summaries get to show */
    if (open.length > 3) open.slice(0, open.length - 3).forEach(x => x.classList.remove('is-on'));
    clearTimeout(p._bub);
    p._bub = setTimeout(() => b.classList.remove('is-on'), ms);
    p.bubble = { text, at: Date.now() };
    if (broadcast && !p.peer) {
      SYNC.post({ t: 'bubble', id: p.id, text, at: Date.now() });
      if (SYNC.fb.url && p.host) fbPushSoon();
    }
  }

  function logEvent(text) {
    state.log.unshift({ text, at: Date.now() });
    state.log = state.log.slice(0, 24);
    const t = el.ticker;
    t.style.opacity = '0';
    setTimeout(() => { t.textContent = text; t.style.opacity = '1'; }, 140);
  }

  /* ───────────────────────────── rendering ───────────────────────────── */

  function renderPickles() {
    el.pickles.innerHTML = '';
    state.pickles.forEach(p => {
      p.el = buildPickleEl(p);
      el.pickles.appendChild(p.el);
      bindPickle(p);
    });
  }

  function bindPickle(p) {
    const hit = p.el.querySelector('.pickle__art');
    let start = null, moved = 0, grab = null;

    hit.addEventListener('pointerdown', e => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault(); e.stopPropagation();
      const pt = pointToPercent(e.clientX, e.clientY);
      start = { x: e.clientX, y: e.clientY };
      grab = { dx: p.x - pt.x, dy: p.y - pt.y };
      moved = 0;
      try { hit.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      p.el.classList.add('is-dragging');
      p.el.style.transition = 'none';
      state.dragging = p.id;

      const onMove = ev => {
        moved = Math.max(moved, Math.hypot(ev.clientX - start.x, ev.clientY - start.y));
        if (moved < 2) return;
        const q = pointToPercent(ev.clientX, ev.clientY);
        place(p, clamp(q.x + grab.dx, 2, 98), clamp(q.y + grab.dy, 6, 98));
        hideHint();
      };
      const onUp = () => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
        p.el.classList.remove('is-dragging');
        p.el.style.transition = '';
        p.el.style.transitionDuration = '';
        state.dragging = null;
        if (moved < 4) select(p.id);
        else {
          const room = zoneAt(p.x, p.y);
          if (room) enterRoom(p, room);
          select(p.id);
          syncSoon();
        }
      };
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
    });

    hit.addEventListener('dblclick', e => { e.stopPropagation(); say(p, pick(phrasesOf(p))); });
  }

  function select(id) {
    state.selectedId = id;
    $$('.pickle', el.pickles).forEach(n => n.classList.toggle('is-selected', n.dataset.id === id));
    $$('.chip', el.roster).forEach(c => c.classList.toggle('is-active', c.dataset.id === id));
    renderInspector();
    /* on the chat tab, picking a figure is also picking who answers */
    if (state.railView === 'chat') {
      const aid = aiOfPickle(state.pickles.find(p => p.id === id));
      if (aid && aid !== CHAT.target) CHAT.target = aid;
    }
    /* 벨라·비비안처럼 API가 없는 피클을 골라도 안내 문구가 그 피클 것으로 바뀌게 */
    updateChatTargetUI();
  }

  function current() {
    return state.pickles.find(p => p.id === state.selectedId) || state.pickles[0];
  }

  function renderRoster() {
    el.roster.innerHTML = state.pickles.filter(p => !p.peer).map(p => `
      <button class="chip${p.id === state.selectedId ? ' is-active' : ''}" data-id="${esc(p.id)}" title="${esc(p.name)} · ${esc(p.role)}">
        <span class="chip__face" style="--c:${HEX[p.color] || HEX.ink}">${faceHTML(p, 'chip__img')}</span>${esc(p.name)}
      </button>`).join('');
    $$('.chip', el.roster).forEach(c => c.addEventListener('click', () => select(c.dataset.id)));
    renderPeerChips();
  }

  function renderInspector() {
    const p = current();
    if (!p) return;
    const room = ROOMS[p.room] || ROOMS.studio;
    $('#inspName').textContent = p.name;
    $('#inspRole').textContent = p.role || '게스트 피클';
    $('#inspGlyph').innerHTML = faceHTML(p, 'glyphchip__img');
    $('#inspGlyph').style.setProperty('--c', HEX[p.color] || HEX.ink);
    $('#inspStatus').innerHTML = `<i></i><span>${esc(p.status || '대기 중')}</span>`;
    $('#inspStatus').style.setProperty('--accent', `var(--${room.accent})`);
    $('#inspRoom').textContent = room.ko;
    $('#inspTask').textContent = p.task || pick(tasksOf(p));
    $('#inspLast').textContent = '방금 전';
    $('#inspectorRoomNo').textContent = room.no;
    $('#portrait').innerHTML = faceHTML(p, 'portrait__img');
    const hasOwn = Object.prototype.hasOwnProperty.call(photos(), p.id);
    const btn = $('#photoReset');
    if (btn) btn.hidden = !hasOwn;
    const lbl = $('#photoBtn');
    if (lbl) lbl.textContent = photoOf(p) ? '사진 변경' : '사진 올리기';
    /* Bella·비비안은 피클 앱 안에서 돌아가는 피클 — API 키 칸이 없는 이유를 그 자리에서 밝힌다 */
    const pn = $('#inspPickleNote');
    if (pn) {
      const note = pickleNote(p);
      pn.textContent = note;
      pn.hidden = !note;
    }
  }

  function pickleNote(p) {
    if (!p) return '';
    if (p.id === 'vivan') return '피클 앱 안에서 돌아가는 세컨드 피클이에요 — 외부 API 키가 필요 없어요. 당근(Gimlet) 하트 감시와 크레딧 이어받기를 맡아요.';
    if (p.host) return '피클 앱 안에서 돌아가는 실행 총괄이에요 — 외부 API 키로 부르는 AI가 아니에요.';
    return '';
  }

  /* ── 기본 안건 — 여행·워크로드 ──
     보드가 비어 있거나 지난 기본 안건만 들어 있으면 벨라의 지금 계획으로 새로 깐다.
     벨라가 직접 올린 안건이 하나라도 있으면 그 보드는 손대지 않는다. */
  const AGENDA_VERSION = 'trip-workload-2026-11-28';
  const AGENDA_SEED = [
    {
      head: '2027년 5월 지중해 크루즈 & 바르셀로나 (어머니 동행 · 5/11~25)',
      body: '5/11~16 이비스 스타일즈 바르셀로나 센터 5박 확정 · 5/16~23 버진 보이지 크루즈 · 5/23~25 하선 후 2박 숙소 선정 대기 (메리어트·힐튼·IHG·아코르 골드)',
    },
    {
      head: '바르셀로나 항공 마일리지 & 업그레이드',
      body: '어머니 스카이패스 영문명 변경 후 항공사 연동 재확인 대기 · 출국·귀국 30시간 전 비즈니스 유료 업그레이드 가격 확인 예정',
    },
    {
      head: '11/28(토) 오늘 저녁 외식 결정',
      body: '스시야 도산대로점 vs 웨스틴조선 스시조 — 예약 여부 최종 확인',
    },
    {
      head: '12/8(화) 신사 시술 & 실손 청구',
      body: '12:30 에이브 다이어트 센터(A씬 팔 주사) → 14:00 셀365웰의원(리쥬란) · 기존 치과 실손 청구 심사 중',
    },
    {
      head: '12월 초 속초 세컨하우스 & 배송 확인',
      body: '속초행 플리스 담요 도착 시점 확인 · 봄 울릉도 배편 오픈은 2월에 확인 예정',
    },
    {
      head: '사업 · 판매 & 정산 관리',
      body: '페이팔 보류금 해제 확인(12/1 예정) · 당근 하트 변동 알림(매일 10:30, 변동 시에만) · 쿠팡 리뷰 톤 유지(친근 + 장난기)',
    },
  ];

  function seedAgenda() {
    if (store.get('agendaSeed', null) === AGENDA_VERSION) return;
    const all = Object.values(state.notes || {});
    const own = all.filter(n => !n.seed);
    store.set('agendaSeed', AGENDA_VERSION);
    if (own.length) return;      /* 직접 쓴 안건이 있는 보드는 그대로 둔다 */
    state.notes = {};
    const base = Date.now();
    AGENDA_SEED.forEach((item, i) => {
      const id = 'seed-' + (i + 1);
      state.notes[id] = {
        id,
        text: item.head + '\n' + item.body,
        author: state.config.hostName || '벨라',
        at: base - i * 60000,
        seed: AGENDA_VERSION,
      };
    });
    store.set('notes', state.notes);
  }

  /* 안건을 누르면 AI 오더 창에 그 안건이 올라간다 */
  function noteToOrder(id) {
    const n = state.notes[id];
    if (!n) return;
    const head = String(n.text).split('\n')[0];
    const order = `안건 · ${head}\n이 안건을 이어서 도와줘.`;
    const input = $('#chatInput');
    const rail = $('.rail');
    if (rail) rail.classList.add('is-open');
    setRailView('chat');
    if (input) {
      const cur = input.value.trim();
      input.value = cur ? cur + '\n안건 · ' + head : order;
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
    toast('안건을 AI 오더에 올렸어요');
    const panel = $('#chatPanel');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderNotes() {
    const list = Object.values(state.notes).sort((a, b) => b.at - a.at);
    el.agendaCount.textContent = String(list.length).padStart(2, '0');
    if (!list.length) {
      el.notes.innerHTML = `<li class="notes__empty"><b>아직 안건이 없어요.</b><span>살롱에서 다룰 이야기를 적어보세요.</span></li>`;
    } else {
      el.notes.innerHTML = list.map(n => `
        <li data-id="${esc(n.id)}">
          <time>${hhmm(n.at)}</time>
          <span class="ntext${String(n.text).includes('\n') ? ' is-multi' : ''}" data-note="${esc(n.id)}" role="button" tabindex="0" title="AI 오더로 보내기">${esc(n.text)}<span class="nwho">${esc(n.author || '벨라')}</span></span>
          <button class="ndel" title="삭제" data-del="${esc(n.id)}">×</button>
        </li>`).join('');
      $$('.ndel', el.notes).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); removeNote(b.dataset.del); }));
      $$('.ntext', el.notes).forEach(t => {
        t.addEventListener('click', () => noteToOrder(t.dataset.note));
        t.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); noteToOrder(t.dataset.note); }
        });
      });
    }
  }

  /* ───────────────────────────── notes ───────────────────────────── */

  function addNote(text, { silent = false, at = null, author = null, quiet = false } = {}) {
    const clean = text.trim();
    if (!clean) return null;
    const note = {
      id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      text: clean.slice(0, 120),
      author: author || state.config.hostName || '벨라',
      at: at || Date.now(),
    };
    state.notes[note.id] = note;
    store.set('notes', state.notes);
    renderNotes();
    if (!quiet) logEvent(`살롱 의제 · “${clean.slice(0, 20)}${clean.length > 20 ? '…' : ''}”`);
    if (!silent) {
      SYNC.post({ t: 'note', note });
      if (SYNC.fb.url) fbPutNote(note);
    }
    if (!quiet) {
      const salonPickle = state.pickles.find(p => p.room === 'salon' && !p.host) || state.pickles[0];
      if (salonPickle && Math.random() < 0.9) say(salonPickle, `안건 접수 — ${clean.slice(0, 24)}${clean.length > 24 ? '…' : ''}`);
    }
    return note;
  }

  function removeNote(id) {
    if (!state.notes[id]) return;
    const text = state.notes[id].text;
    delete state.notes[id];
    store.set('notes', state.notes);
    renderNotes();
    logEvent(`의제를 내렸어요 · “${text.slice(0, 18)}${text.length > 18 ? '…' : ''}”`);
    SYNC.post({ t: 'unnote', id });
    if (SYNC.fb.url) fbDeleteNote(id);
  }

  /* ───────────────────────────── export / import ───────────────────────────── */

  function exportData() {
    return {
      studio: 'atelier-office',
      title: '합동 비서실',
      exportedAt: new Date().toISOString(),
      roomCode: state.code,
      mode: state.config.mode === 'firebase' ? 'firebase' : 'local',
      rooms: Object.fromEntries(Object.entries(ROOMS).map(([k, r]) => [k, { name: r.ko, en: r.en }])),
      pickles: state.pickles.filter(p => !p.peer).map(p => ({
        name: p.name, glyph: p.glyph, color: p.color, role: p.role,
        room: p.room, roomName: ROOMS[p.room]?.ko || p.room,
        status: p.status, task: p.task,
        position: { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 },
      })),
      notes: Object.values(state.notes).sort((a, b) => b.at - a.at)
        .map(n => ({ id: n.id, text: n.text, author: n.author, at: new Date(n.at).toISOString() })),
    };
  }

  function summaryText() {
    const d = new Date();
    const z = n => String(n).padStart(2, '0');
    const stamp = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`;
    const notes = Object.values(state.notes).sort((a, b) => b.at - a.at);
    const lines = [];
    lines.push(`# 합동 비서실 (Atelier Office) — ${stamp}`);
    lines.push(`동기화: ${state.config.mode === 'firebase' ? 'Firebase 실시간' : '로컬'} · 초대 코드: ${state.code}`);
    lines.push('');
    lines.push('## 피클');
    state.pickles.filter(p => !p.peer).forEach(p => {
      lines.push(`- ${p.name} (${p.glyph}) · ${p.role} · ${ROOMS[p.room]?.ko || p.room} · ${p.status} — 지금: ${p.task}`);
    });
    lines.push('');
    lines.push(`## 살롱 의제 (${notes.length})`);
    if (!notes.length) lines.push('- (아직 없음)');
    notes.forEach((n, i) => lines.push(`${i + 1}. ${hhmm(n.at)} · ${String(n.text).replace(/\s*\n\s*/g, ' · ')} — ${n.author}`));
    lines.push('');
    lines.push('## 사전 정보 (여행·워크로드)');
    lines.push(BRIEF);
    lines.push('');
    lines.push('---');
    lines.push('위 내용을 이어서 정리해줘. (합동 비서실 웹앱에서 내보냄)');
    return lines.join('\n');
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMsg);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast(okMsg); }
      catch (err) { toast('복사가 막혀 있어요 — 내용을 선택해 주세요'); }
      ta.remove();
    }
  }

  function importNotes() {
    const raw = $('#ioInput').value.trim();
    if (!raw) { toast('붙여넣은 내용이 없어요'); $('#ioInput').focus(); return; }
    let items = [];
    try {
      const j = JSON.parse(raw);
      const arr = Array.isArray(j) ? j : (Array.isArray(j.notes) ? j.notes : [j]);
      items = arr.map(x => (typeof x === 'string' ? { text: x } : x || {})).filter(x => x && typeof x.text === 'string');
    } catch (e) {
      items = raw.split('\n')
        .map(s => s.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim())
        .filter(s => s && !s.startsWith('#'))
        .map(text => ({ text }));
    }
    let added = 0;
    items.forEach(it => {
      const text = String(it.text || '').replace(/\s+/g, ' ').trim().slice(0, 120);
      if (!text) return;
      addNote(text, { quiet: true, at: it.at ? (Date.parse(it.at) || Date.now()) : Date.now(), author: it.author });
      added++;
    });
    if (!added) { toast('불러올 의제를 찾지 못했어요'); return; }
    logEvent(`의제 ${added}개를 가져왔어요 · 살롱 보드에 정리했습니다`);
    toast(`의제 ${added}개를 불러왔어요`);
    $('#ioInput').value = '';
    $('#ioImport').hidden = true;
    renderNotes();
  }

  /* ───────────────────────────── invite / guests ───────────────────────────── */

  function makeCode() {
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = '';
    for (let i = 0; i < 4; i++) s += A[Math.floor(Math.random() * A.length)];
    return 'ATL-' + s;
  }

  function inviteLink() {
    const base = location.origin && location.origin !== 'null'
      ? location.origin + location.pathname
      : location.href.split('#')[0];
    let link = base + '#room=' + encodeURIComponent(state.code);
    if (state.config.mode === 'firebase' && state.config.url) link += '&db=' + encodeURIComponent(state.config.url);
    return link;
  }

  function addGuest(seed = null) {
    const used = new Set(state.pickles.map(p => p.glyph));
    const pool = GUEST_POOL.filter(g => !used.has(g.glyph));
    const base = seed || (pool.length ? pick(pool) : pick(GUEST_POOL));
    const p = {
      id: 'g' + Date.now().toString(36),
      name: base.name, glyph: base.glyph, color: base.color, role: base.role,
      guestSprite: base.guestSprite, host: false, guest: true,
      x: 16, y: 90, room: 'lab', status: '막 도착했어요', task: '자리 잡는 중',
    };
    state.pickles.push(p);
    p.el = buildPickleEl(p);
    p.el.classList.add('is-enter');
    el.pickles.appendChild(p.el);
    bindPickle(p);
    persistGuests();
    renderRoster();
    select(p.id);
    logEvent(`${p.name} 피클이 문으로 들어왔어요 · ${p.role}`);
    setTimeout(() => {
      const spot = ROOMS.studio.home;
      moveTo(p, spot.x - 4, spot.y, { silent: true });
      say(p, '안녕하세요, 초대받고 왔어요.');
      renderGuestList();
    }, 480);
    toast(`${p.name} 피클을 불러왔어요`);
  }

  function persistGuests() {
    store.set('guests', state.pickles.filter(x => x.guest).map(x => ({
      name: x.name, glyph: x.glyph, color: x.color, role: x.role,
      guestSprite: x.guestSprite, x: x.x, y: x.y, id: x.id,
    })));
  }

  function removeGuest(id) {
    const i = state.pickles.findIndex(p => p.id === id && p.guest);
    if (i < 0) return;
    const p = state.pickles[i];
    p.el?.remove();
    state.pickles.splice(i, 1);
    persistGuests();
    if (state.selectedId === id) select('host');
    renderRoster(); renderGuestList();
    logEvent(`${p.name} 피클이 자리를 떴어요`);
  }

  function renderGuestList() {
    const guests = state.pickles.filter(p => p.guest);
    $('#guestList').innerHTML = guests.map(p => `
      <div class="guestlist__item">
        <span class="glyphchip" style="--c:${HEX[p.color] || HEX.ink}">${faceHTML(p, 'glyphchip__img')}</span>
        <span>${esc(p.name)} · ${esc(p.role)}</span>
        <button data-rm="${esc(p.id)}" title="내보내기">×</button>
      </div>`).join('');
    $$('#guestList [data-rm]').forEach(b => b.addEventListener('click', () => removeGuest(b.dataset.rm)));
  }

  /* ───────────────────────────── photos ───────────────────────────── */

  function setPhoto(id, dataUrl) {
    const all = photos();
    if (dataUrl) all[id] = dataUrl;
    else delete all[id];
    store.set('photos', all);
    const p = state.pickles.find(x => x.id === id) || state.peers.get(id);
    if (p) refreshArt(p);
    renderRoster();
    renderGuestList();
    if (state.selectedId === id) renderInspector();
  }

  function pickPhotoFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) { toast('이미지 파일만 올릴 수 있어요'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 360;
        const c = document.createElement('canvas');
        c.width = size; c.height = size;
        const ctx = c.getContext('2d');
        const s = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
        let url = null;
        try { url = c.toDataURL('image/jpeg', 0.84); } catch (e) { url = null; }
        if (!url) { toast('사진을 처리하지 못했어요'); return; }
        const p = current();
        setPhoto(p.id, url);
        logEvent(`${p.name} 피클의 얼굴에 사진을 올렸어요`);
        toast('사진을 올렸어요 — 얼굴과 명단에 바로 보여요');
      };
      img.onerror = () => toast('사진을 읽지 못했어요');
      img.src = String(reader.result);
    };
    reader.onerror = () => toast('사진을 읽지 못했어요');
    reader.readAsDataURL(file);
  }

  /* ───────────────────────────── zones / navigation ───────────────────────────── */

  function buildZones() {
    el.zones.innerHTML = Object.entries(ROOMS).map(([k, r]) => {
      const pos = r.pin || r.home;
      return `<button class="zone" data-room="${k}" style="left:${pos.x}%;top:${pos.y}%">
        <span class="zone__pin">${r.no}</span>
        <span class="zone__label"><b>${r.ko}</b><em>${r.en}</em></span>
      </button>`;
    }).join('');
    $$('.zone', el.zones).forEach(z => {
      z.addEventListener('click', e => { e.stopPropagation(); goToRoom(z.dataset.room); });
      z.addEventListener('pointerdown', e => e.stopPropagation());
    });
  }

  function setActiveNav(room) {
    $$('.roomnav button').forEach(b => b.classList.toggle('is-active', b.dataset.goto === room));
    $$('.zone', el.zones).forEach(z => z.classList.toggle('is-active', z.dataset.room === room));
  }

  function goToRoom(room) {
    const host = state.pickles.find(p => p.host);
    if (!host) return;
    select(host.id);
    const h = ROOMS[room].home;
    moveTo(host, h.x + rnd(-2, 2), h.y + rnd(-1.5, 1.5));
    setActiveNav(room);
    hideHint();
  }

  function ripple(x, y) {
    const r = document.createElement('span');
    r.className = 'ripple';
    r.style.left = x + '%';
    r.style.top = y + '%';
    el.layer.appendChild(r);
    setTimeout(() => r.remove(), 980);
  }

  let hintHidden = false;
  function hideHint() {
    if (hintHidden) return;
    hintHidden = true;
    $('#hint').classList.add('is-hidden');
  }

  function bindStage() {
    let down = null;

    el.stage.addEventListener('pointerdown', e => {
      if (e.target.closest('.pickle, .zone, .panel, .topbar, .bottombar, .roster, .modal, .drawer, .toast, .viewhint')) return;
      down = { x: e.clientX, y: e.clientY };
    });

    el.stage.addEventListener('pointerup', e => {
      if (!down) return;
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { down = null; return; }
      down = null;
      if (e.target.closest('.pickle, .zone, .panel, .topbar, .bottombar, .roster, .modal, .drawer, .toast, .viewhint')) return;
      const pt = pointToPercent(e.clientX, e.clientY);
      const room = zoneAt(pt.x, pt.y);
      if (!room) return;
      const spot = clampToFloor(room, pt.x, pt.y);
      const p = current();
      if (!p) return;
      moveTo(p, spot.x, spot.y);
      ripple(spot.x, spot.y);
      hideHint();
      select(p.id);
    });

    $$('.roomnav button').forEach(b => b.addEventListener('click', () => goToRoom(b.dataset.goto)));

    document.addEventListener('keydown', e => {
      /* Esc closes an open sheet even while typing in one of its fields */
      const sheetOpen = el.drawer.classList.contains('is-open') || el.invite.classList.contains('is-open');
      if (e.key === 'Escape' && sheetOpen) {
        if (e.target.matches('input,textarea')) e.target.blur();
        closeSheets();
        return;
      }
      if (e.target.matches('input,textarea')) return;
      const map = { '1': 'studio', '2': 'salon', '3': 'lab', '4': 'bar' };
      if (map[e.key]) { goToRoom(map[e.key]); return; }
      if (e.key === 'Escape') closeSheets();
    });

    window.addEventListener('resize', () => {
      layoutStage();
      state.pickles.forEach(p => alignBubble(p));
      state.peers.forEach(p => alignBubble(p));
    });

    window.addEventListener('beforeunload', () => {
      const h = state.pickles.find(p => p.host);
      if (h) store.set('hostPos', { x: h.x, y: h.y, room: h.room, status: h.status });
      SYNC.post({ t: 'bye' });
    });

    document.addEventListener('visibilitychange', () => { if (!document.hidden && SYNC.fb.url) fbPull(); });
  }

  /* ───────────────────────────── AI order & chat ───────────────────────────── */

  const CHAT = {
    target: 'all',
    busy: new Set(),
    msgs: (() => {
      const saved = store.get('chat', []);
      if (!Array.isArray(saved)) return [];
      return saved
        .filter(m => m && typeof m === 'object' && (m.role === 'user' || m.role === 'ai'))
        .filter(m => m.role === 'user' || (AI_TEAM[m.ai] && typeof m.text === 'string' && m.text))
        .slice(-40)
        .map((m, i) => ({ role: m.role, ai: m.ai, text: String(m.text || ''), at: m.at || Date.now(), k: 'h' + i }));
    })(),
  };

  const pickleForAI = id => state.pickles.find(p => p.id === (AI_TEAM[id] || {}).pickleId) || null;
  const aiOfPickle = p => (p ? AI_IDS.find(id => AI_TEAM[id].pickleId === p.id) || null : null);

  let msgSeq = 0;
  const msgKey = () => 'm' + (++msgSeq) + '-' + Date.now().toString(36);

  function saveChat() {
    const keep = CHAT.msgs.filter(m => (m.role === 'user' || m.role === 'ai') && !m.pending && !m.error && m.text);
    store.set('chat', keep.slice(-40).map(m => ({ role: m.role, ai: m.ai, text: m.text, at: m.at })));
  }

  /* one short line for the speech bubble above that figurine's head */
  function bubbleLine(text) {
    const flat = String(text || '').replace(/```[\s\S]*?```/g, ' ').replace(/[#*>`_]/g, '').replace(/\s+/g, ' ').trim();
    if (!flat) return '답변 도착';
    const hit = flat.match(/^.{6,64}?[.!?。]/);
    const line = hit ? hit[0] : flat;
    if (line.length > 66) return line.slice(0, 64).replace(/[\s,·]$/, '') + '…';
    return line;
  }

  function setThinking(id, on) {
    const p = pickleForAI(id);
    if (!p || !p.el) return;
    p._think = Math.max(0, (p._think || 0) + (on ? 1 : -1));
    p.el.classList.toggle('is-thinking', p._think > 0);
  }

  /* — real API calls — */

  class AIFail extends Error {
    constructor(message, kind) { super(message); this.kind = kind || 'api'; }
  }
  async function postJSON(url, headers, body) {
    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: Object.assign({ 'Content-Type': 'application/json' }, headers || {}),
        body: JSON.stringify(body),
      });
    } catch (e) {
      throw new AIFail('연결이 막혔어요 — 인터넷이나 브라우저 확장 프로그램을 확인하고 다시 보내 주세요.', 'net');
    }
    let text = '', json = null;
    try { text = await res.text(); } catch (e) { text = ''; }
    if (text) { try { json = JSON.parse(text); } catch (e) { json = null; } }
    return { ok: res.ok, status: res.status, json, text };
  }

  function errDetail(r) {
    const j = r && r.json;
    if (j && j.error) {
      if (typeof j.error === 'string') return j.error;
      return j.error.message || j.error.status || '';
    }
    return String((r && r.text) || '').replace(/\s+/g, ' ').slice(0, 130);
  }

  function httpFail(r, ai) {
    const d = errDetail(r);
    const tail = d ? ' · ' + d : '';
    let msg, kind;
    if (r.status === 401 || r.status === 403) { msg = `${ai.label} 키가 거부됐어요 (HTTP ${r.status}). 🔑 AI 키 설정에서 키를 다시 확인해 주세요.`; kind = 'auth'; }
    else if (r.status === 400) { msg = `${ai.label} 요청이 거부됐어요 (HTTP 400). 키가 올바른지 확인해 주세요.${tail}`; kind = 'auth'; }
    else if (r.status === 404) { msg = `${ai.label} 모델을 찾지 못했어요 (HTTP 404)${tail}`; kind = 'model'; }
    else if (r.status === 429) { msg = `${ai.label} 요청 한도를 넘었어요 (HTTP 429). 잠시 뒤 다시 보내 주세요.${tail}`; kind = 'quota'; }
    else if (r.status === 503) { msg = `${ai.label} 서버가 잠시 붐비네요 (HTTP 503). 곧 다시 보내 주세요.`; kind = 'api'; }
    else { msg = `${ai.label} 응답을 받지 못했어요 (HTTP ${r.status})${tail}`; kind = 'api'; }
    const err = new AIFail(msg, kind);
    err.status = r.status;
    err.detail = d;
    return err;
  }

  async function callGemini(ai, key, prompt, system) {
    let last = null;
    for (const model of ai.models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;
      const body = {
        system_instruction: { parts: [{ text: system || ai.system }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.75, maxOutputTokens: 1400, thinkingConfig: { thinkingBudget: 0 } },
      };
      let r = await postJSON(url, {}, body);
      /* 2.5 flash takes thinkingConfig; if a model refuses it, retry the same model plain */
      if (!r.ok && r.status === 400 && /thinking/i.test(r.text || '')) {
        delete body.generationConfig.thinkingConfig;
        r = await postJSON(url, {}, body);
      }
      if (r.status === 404) { last = r; continue; }
      if (!r.ok) throw httpFail(r, ai);
      const cand = (((r.json || {}).candidates) || [])[0] || {};
      const text = (((cand.content || {}).parts) || []).map(x => x.text || '').join('').trim();
      if (!text) {
        const why = cand.finishReason || (((r.json || {}).promptFeedback) || {}).blockReason || '';
        throw new AIFail(/SAFETY|BLOCK|PROHIBITED/i.test(why)
          ? '안전 정책에 걸려 답변이 비었어요. 표현을 바꿔 다시 보내 주세요.'
          : '빈 답변이 왔어요. 다시 보내 주세요.', 'empty');
      }
      return text;
    }
    throw httpFail(last, ai);
  }

  async function callOpenAI(ai, key, prompt, system) {
    let last = null;
    for (const model of ai.models) {
      const r = await postJSON('https://api.openai.com/v1/chat/completions',
        { Authorization: 'Bearer ' + key },
        {
          model,
          messages: [{ role: 'system', content: system || ai.system }, { role: 'user', content: prompt }],
          temperature: 0.75,
          max_tokens: 1400,
        });
      if (r.status === 404) { last = r; continue; }
      if (!r.ok) throw httpFail(r, ai);
      const choice = ((((r.json || {}).choices) || [])[0]) || {};
      const text = String((choice.message || {}).content || '').trim();
      if (!text) throw new AIFail('빈 답변이 왔어요. 다시 보내 주세요.', 'empty');
      return text;
    }
    throw httpFail(last, ai);
  }

  async function callClaude(ai, key, prompt, system) {
    let last = null;
    for (const model of ai.models) {
      const r = await postJSON('https://api.anthropic.com/v1/messages',
        {
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        { model, max_tokens: 1400, temperature: 0.75, system: system || ai.system, messages: [{ role: 'user', content: prompt }] });
      if (r.status === 404) { last = r; continue; }
      if (!r.ok) throw httpFail(r, ai);
      const blocks = ((r.json || {}).content) || [];
      const text = blocks.filter(b => b && b.type === 'text').map(b => b.text || '').join('').trim();
      if (!text) throw new AIFail('빈 답변이 왔어요. 다시 보내 주세요.', 'empty');
      return text;
    }
    throw httpFail(last, ai);
  }

  async function callAI(id, prompt, opts) {
    const ai = AI_TEAM[id];
    if (!ai) throw new AIFail('알 수 없는 AI예요', 'nokey');
    const key = aiKey(id);
    if (!key) throw new AIFail(`${ai.label} 키가 아직 없어요. 🔑 AI 키 설정에서 넣어 주세요.`, 'nokey');
    /* 키 확인용 한마디에는 사전 정보를 싣지 않는다 — 테스트는 가볍고 빠르게 */
    const system = (opts && opts.brief === false) ? ai.system : systemFor(id);
    if (id === 'gemini') return callGemini(ai, key, prompt, system);
    if (id === 'openai') return callOpenAI(ai, key, prompt, system);
    return callClaude(ai, key, prompt, system);
  }

  /* — chat feed — */

  function msgHTML(m, i) {
    const at = hhmm(m.at || Date.now());
    if (m.role === 'user') {
      return `<div class="msg msg--user"><p>${esc(m.text)}</p><time>${at}</time></div>`;
    }
    if (m.role === 'sys') {
      const fix = m.action === 'keys'
        ? `<div class="msg__fix"><button class="msg__keys" type="button" data-open-keys>🔑 AI 키 설정</button></div>`
        : '';
      return `<div class="msg msg--sys">${esc(m.text)}${fix}</div>`;
    }
    const ai = AI_TEAM[m.ai] || AI_TEAM.claude;
    const p = pickleForAI(ai.id);
    const face = p ? faceHTML(p, 'msg__face') : '';
    let body;
    if (m.pending) {
      body = `<div class="msg__body"><span class="msg__typing"><i></i><i></i><i></i></span></div>`;
    } else if (m.error) {
      const fix = (m.kind === 'auth' || m.kind === 'nokey')
        ? `<div class="msg__fix"><button class="msg__keys" type="button" data-open-keys>🔑 AI 키 설정</button></div>`
        : `<div class="msg__fix"><button class="msg__retry" type="button" data-retry="${i}">다시 보내기</button></div>`;
      body = `<div class="msg__body is-err">${esc(m.error)}${fix}</div>`;
    } else {
      body = `<div class="msg__body">${esc(m.text)}</div>`;
    }
    const copy = (!m.pending && !m.error && m.text)
      ? `<button class="msg__copy" type="button" data-copy="${i}" title="답변 복사">복사</button>` : '';
    return `<div class="msg msg--ai" style="--accent:${ai.accent}">
      <div class="msg__head">${face}<span class="msg__name">${esc(ai.label)}</span><time class="msg__time">${at}</time>${copy}</div>
      ${body}</div>`;
  }

  function bindChatFeed(feed) {
    $$('[data-copy]', feed).forEach(b => b.addEventListener('click', () => {
      const m = CHAT.msgs[Number(b.dataset.copy)];
      if (m && m.text) copyText(m.text, '답변을 복사했어요');
    }));
    $$('[data-retry]', feed).forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.retry);
      const m = CHAT.msgs[i];
      if (!m) return;
      const prev = CHAT.msgs.slice(0, i).reverse().find(x => x.role === 'user');
      CHAT.msgs.splice(i, 1);
      renderChat();
      if (prev && aiReady(m.ai)) runAI(m.ai, prev.text);
      else saveChat();
    }));
    $$('[data-open-keys]', feed).forEach(b => b.addEventListener('click', openKeys));
    $$('[data-eg]', feed).forEach(b => b.addEventListener('click', () => {
      const inp = $('#chatInput');
      if (!inp) return;
      inp.value = b.dataset.eg;
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }));
  }

  function renderChat() {
    const feed = $('#chatFeed');
    if (!feed) return;
    if (!CHAT.msgs.length) {
      feed.innerHTML = `<div class="chat__empty"><b>아직 오더가 없어요.</b>아래에 할 일을 적어 보내면, 고른 AI가 자기 역할대로 답합니다.
        <div class="chat__eg">
          <button type="button" data-eg="이 메일 답장을 정중하게 다듬어 줘">답장 다듬기</button>
          <button type="button" data-eg="다음 문장을 자연스러운 영어로 번역해 줘: ">영어 번역</button>
          <button type="button" data-eg="이번 주말 숙소 후보 세 곳을 조건별로 비교해 줘">조건 비교</button>
        </div>
      </div>`;
    } else {
      feed.innerHTML = CHAT.msgs.map(msgHTML).join('');
    }
    bindChatFeed(feed);
    updateKeyUI();
    feed.scrollTop = feed.scrollHeight;
  }

  /* — send — */

  function sendChat(rawText) {
    const input = $('#chatInput');
    const text = String(rawText == null ? (input ? input.value : '') : rawText).trim();
    if (!text) { if (input) input.focus(); return; }
    if (input) input.value = '';
    CHAT.msgs.push({ role: 'user', text, at: Date.now(), k: msgKey() });
    const want = CHAT.target === 'all' ? AI_IDS.slice() : [CHAT.target];
    const ready = want.filter(aiReady);
    const missing = want.filter(id => !aiReady(id));
    if (!ready.length) {
      CHAT.msgs.push({
        role: 'sys', action: 'keys', at: Date.now(), k: msgKey(),
        text: missing.length > 1
          ? '아직 연결된 AI가 없어요. 세 키 중 하나만 넣어도 바로 대화할 수 있어요.'
          : `${AI_TEAM[missing[0]].label} 키가 아직 없어요 — 넣는 데 1분이면 됩니다.`,
      });
      renderChat();
      return;
    }
    if (missing.length) {
      CHAT.msgs.push({
        role: 'sys', at: Date.now(), k: msgKey(),
        text: `${missing.map(id => AI_TEAM[id].label).join('·')}는 키가 없어 이번 오더에서 빠졌어요.`,
      });
    }
    renderChat();
    ready.forEach(id => runAI(id, text));
  }

  async function runAI(id, text) {
    const ai = AI_TEAM[id];
    if (!ai) return;
    const msg = { role: 'ai', ai: id, text: '', at: Date.now(), pending: true, k: msgKey() };
    CHAT.msgs.push(msg);
    CHAT.busy.add(id);
    setThinking(id, true);
    renderChat();
    try {
      const reply = await callAI(id, text);
      msg.pending = false;
      msg.text = reply;
      msg.at = Date.now();
      state.aiBad[id] = false;
      const p = pickleForAI(id);
      if (p) say(p, bubbleLine(reply), { ms: 9500 });
      const flat = reply.replace(/\s+/g, ' ');
      logEvent(`${ai.label} 답변 도착 · ${flat.slice(0, 24)}${flat.length > 24 ? '…' : ''}`);
    } catch (err) {
      msg.pending = false;
      msg.error = (err && err.message) || '답변을 받지 못했어요. 잠시 뒤 다시 보내 주세요.';
      msg.kind = (err && err.kind) || 'api';
      if (msg.kind === 'auth') state.aiBad[id] = true;
      logEvent(`${ai.label} 응답 실패 · ${msg.error.slice(0, 24)}`);
    } finally {
      CHAT.busy.delete(id);
      setThinking(id, false);
      saveChat();
      renderChat();
    }
  }

  /* — target picker / panel switch — */

  function updateChatTargetUI() {
    $$('.chatmode').forEach(b => b.classList.toggle('is-active', b.dataset.target === CHAT.target));
    const ready = readyAIs();
    AI_IDS.forEach(id => {
      const chip = $('.chatmode[data-target="' + id + '"]');
      if (!chip) return;
      let need = chip.querySelector('.chatmode__need');
      if (!aiReady(id)) {
        if (!need) { need = document.createElement('span'); need.className = 'chatmode__need'; chip.appendChild(need); }
      } else if (need) need.remove();
      chip.title = aiReady(id) ? `${AI_TEAM[id].label} · ${AI_TEAM[id].role}` : `${AI_TEAM[id].label} — 키가 필요해요`;
    });
    const hint = $('#chatHint');
    if (hint) {
      if (CHAT.target === 'all') {
        hint.textContent = ready.length
          ? `연결된 ${ready.length}명에게 한 번에 — ${ready.map(id => AI_TEAM[id].label).join(' · ')}`
          : '아직 연결된 AI가 없어요. 🔑 AI 키 설정에서 키를 하나만 넣어도 시작됩니다.';
      } else {
        const ai = AI_TEAM[CHAT.target];
        hint.textContent = aiReady(CHAT.target)
          ? `${ai.label} · ${ai.role}`
          : `${ai.label} 키가 아직 없어요 — 🔑 AI 키 설정에서 넣어 주세요.`;
      }
    }
    const bella = $('#chatBella');
    if (bella) {
      const c = current();
      if (c && c.id === 'vivan') {
        bella.innerHTML = '<b>비비안은 피클 앱 안에서 돌아가는 세컨드 피클이에요.</b> 외부 API 키가 필요 없어요 — 당근(Gimlet) 하트 감시와 벨라 님 크레딧 이어받기를 맡아요. 대화는 클로드 · 챗GPT · 제미나이에게 하세요.';
      } else {
        bella.innerHTML = '<b>벨라는 피클 앱 안에서 돌아가요.</b> 외부 API 키로 부르는 AI가 아니에요 — 클로드 · 챗GPT · 제미나이 중에서 골라 주세요.';
      }
      bella.hidden = !(c && (c.host || c.id === 'vivan'));
    }
  }

  function updateKeyUI() {
    AI_IDS.forEach(id => {
      const on = aiReady(id), bad = !!state.aiBad[id];
      const dot = $('[data-dot="' + id + '"]');
      if (dot) dot.className = 'keydot' + (bad ? ' is-bad' : on ? ' is-on' : '');
      const st = $('#keystate-' + id);
      if (st) {
        st.className = 'keycard__state' + (bad ? ' is-bad' : on ? ' is-on' : '');
        st.textContent = bad ? '키 오류 · 다시 확인해 주세요' : on ? '연결됨 · 이 브라우저에만 저장' : '아직 없음';
      }
      const topdot = $('#aiTopDots i[data-ai="' + id + '"]');
      if (topdot) topdot.className = bad ? 'is-bad' : on ? 'is-on' : '';
    });
    const dots = $('#chatDots');
    if (dots) {
      dots.innerHTML = AI_IDS.map(id => `<i data-ai="${id}" class="${state.aiBad[id] ? 'is-bad' : aiReady(id) ? 'is-on' : ''}" title="${AI_TEAM[id].label}"></i>`).join('');
    }
    const tab = $('.railtab[data-view="chat"]');
    if (tab) tab.classList.toggle('has-live', readyAIs().length > 0);
    updateChatTargetUI();
  }

  let keyTimer;
  function onKeyInput(id, value) {
    saveAIKey(id, value);
    /* a result from an older key value is not about this key — drop it */
    const t = testState[id];
    if (t && t.key && t.key !== String(value == null ? '' : value).trim()) {
      delete testState[id];
      paintTest(id);
    }
    clearTimeout(keyTimer);
    keyTimer = setTimeout(() => { updateKeyUI(); }, 160);
  }

  /* — 🔑 connection test (테스트 버튼 / Enter) — */
  const TEST_PROMPT = '안녕, 한 단어로 OK만 답해.';
  const testState = {};              /* { [aiId]: { tone, msg, key } } */
  const CREDIT_RE = /insufficient[_ ]?quota|credit balance|billing|exceeded your current quota|quota exceeded|resource_exhausted|free_tier/i;
  const BADKEY_RE = /api[_ ]?key[_ ]?invalid|api key not valid|incorrect api key|invalid api key|invalid x-api-key|authentication_error|invalid authentication/i;

  function paintTest(id) {
    const box = $('#ktest-' + id);
    if (!box) return;
    const t = testState[id];
    if (!t) { box.hidden = true; box.className = 'keycard__test'; box.textContent = ''; return; }
    box.hidden = false;
    box.className = 'keycard__test is-' + t.tone;
    box.textContent = t.msg;
  }

  function setTest(id, tone, msg, key) {
    testState[id] = { tone, msg, key: key || '' };
    paintTest(id);
  }

  /* one plain sentence for whatever the API said back */
  function testResultText(id, err) {
    const status = err && err.status;
    const detail = String((err && (err.detail || err.message)) || '');
    if (err && err.kind === 'net') return '❌ 브라우저 연결이 차단됐어요. 광고차단 확장이나 네트워크를 확인해 주세요.';
    if (status === 402 || status === 429 || CREDIT_RE.test(detail)) {
      return id === 'gemini'
        ? '❌ 무료 요청 한도를 잠깐 넘었어요. 1분 뒤 다시 해보세요.'
        : '❌ API 크레딧 잔액이 부족해요. (챗GPT/클로드 월 구독과 별도로 API 사이트에서 최소 $5 충전이 필요해요!)';
    }
    if (status === 401 || status === 403 || BADKEY_RE.test(detail)) {
      return `❌ 키가 올바르지 않거나 권한이 없어요 (HTTP ${status || 401}). 키를 다시 복사해 보세요.`;
    }
    if (status === 404) return '❌ 연결은 됐는데 쓸 수 있는 모델을 찾지 못했어요 (HTTP 404). 잠시 뒤 다시 테스트해 보세요.';
    return `❌ 연결에 실패했어요${status ? ' (HTTP ' + status + ')' : ''}. 잠시 뒤 다시 테스트해 보세요.`;
  }

  async function testAIKey(id) {
    const ai = AI_TEAM[id];
    const inp = $('#key-' + id);
    const raw = inp ? String(inp.value || '').trim() : aiKey(id);
    if (inp) saveAIKey(id, inp.value);   /* trim + save what is in the box right now */
    const key = aiKey(id);
    const btn = $('.keytest[data-test="' + id + '"]');
    if (!key) {
      if (raw) setTest(id, 'bad', '❌ 이 브라우저가 키 저장을 막고 있어요. 시크릿 모드나 앱 안의 브라우저라면 Chrome·Safari로 열어 주세요.');
      else setTest(id, 'warn', '⚠️ 키를 먼저 붙여넣고 테스트해 주세요.');
      if (inp) inp.focus();
      return;
    }
    if (btn) { btn.disabled = true; btn.classList.add('is-busy'); btn.textContent = '확인 중'; }
    setTest(id, 'busy', '⏳ 연결을 확인하고 있어요…', key);
    updateKeyUI();
    let err = null;
    try { await callAI(id, TEST_PROMPT, { brief: false }); } catch (e) { err = e; }
    if (btn) { btn.disabled = false; btn.classList.remove('is-busy'); btn.textContent = '테스트'; }
    /* the box was edited while the request was out — that answer is about the old key */
    if (aiKey(id) !== key) return;
    if (!err) {
      state.aiBad[id] = false;
      setTest(id, 'ok', '✅ 연결 성공! 바로 쓰실 수 있어요.', key);
    } else {
      setTest(id, 'bad', testResultText(id, err), key);
      state.aiBad[id] = err.kind === 'auth';
    }
    updateKeyUI();
  }

  function renderKeys() {
    AI_IDS.forEach(id => {
      const input = $('#key-' + id);
      if (input) { input.value = aiKey(id); input.type = 'password'; }
      const eye = $('.keyeye[data-eye="' + id + '"]');
      if (eye) { eye.classList.remove('is-on'); eye.textContent = '보기'; }
      const btn = $('.keytest[data-test="' + id + '"]');
      if (btn) { btn.disabled = false; btn.classList.remove('is-busy'); btn.textContent = '테스트'; }
      paintTest(id);
    });
    updateKeyUI();
  }

  function openKeys() {
    openDrawer();
    setTimeout(() => {
      const sec = $('#aiKeysSec');
      if (!sec) return;
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      sec.classList.remove('is-flash');
      void sec.offsetWidth;
      sec.classList.add('is-flash');
    }, 360);
  }

  function setRailView(view) {
    state.railView = view === 'chat' ? 'chat' : 'inspector';
    if (state.railView === 'chat') markAiHint();
    $$('.railtab').forEach(b => {
      const on = b.dataset.view === state.railView;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const insp = $('#inspector'), chat = $('#chatPanel');
    if (insp) insp.hidden = state.railView !== 'inspector';
    if (chat) chat.hidden = state.railView !== 'chat';
    /* force a fresh layout+paint for the newly shown card (composited glass
       panels can otherwise keep their pre-layout geometry for a frame) */
    const shown = state.railView === 'chat' ? chat : insp;
    if (shown) {
      shown.style.display = 'none';
      void shown.offsetWidth;
      shown.style.display = '';
    }
    if (state.railView === 'chat') renderChat();
  }

  /* ───────────────────────────── toasts / overlays ───────────────────────────── */

  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('is-on'), 2800);
  }

  function openInvite() {
    $('#inviteLink').value = inviteLink();
    $('#roomCode').textContent = state.code;
    renderGuestList();
    $('#inviteModeNote').textContent = SYNC.fb.url
      ? 'Firebase에 연결되어 있어요 — 이 링크를 연 친구의 피클이 실시간으로 같은 방에 들어옵니다.'
      : '지금은 로컬 모드 — 같은 브라우저의 다른 탭과만 이어집니다. 설정에서 Firebase URL을 넣으면 기기 간 동기화가 켜집니다.';
    openSheet(el.invite);
  }

  function openDrawer() {
    $('#fbUrl').value = state.config.url || '';
    $('#hostName').value = state.config.hostName || '벨라';
    $$('.mode').forEach(m => m.classList.toggle('is-active', m.dataset.mode === state.config.mode));
    setFbStatus(state.config.mode === 'firebase' ? 'ok' : '', state.config.mode === 'firebase' ? '연결됨 · 실시간 동기화' : '연결되지 않음 · 로컬 모드');
    renderKeys();
    openSheet(el.drawer);
  }

  function openSheet(node) {
    el.scrim.hidden = false;
    node.hidden = false;
    requestAnimationFrame(() => { el.scrim.classList.add('is-open'); node.classList.add('is-open'); });
  }

  function closeSheets() {
    el.scrim.classList.remove('is-open');
    el.invite.classList.remove('is-open');
    el.drawer.classList.remove('is-open');
    setTimeout(() => {
      el.scrim.hidden = true;
      el.invite.hidden = true;
      el.drawer.hidden = true;
    }, 320);
    /* once per session: point a first-time key holder at the AI panel */
    if (readyAIs().length && !aiHintSeen()) {
      setTimeout(() => {
        if (!readyAIs().length || aiHintSeen()) return;
        markAiHint();
        toast(window.matchMedia('(max-width: 640px)').matches
          ? 'AI 키가 준비됐어요 — 오른쪽 아래 [AI 오더] 버튼에서 바로 대화하세요'
          : 'AI 키가 준비됐어요 — 오른쪽 [AI 오더 & 대화] 탭에서 바로 대화하세요');
      }, 380);
    }
  }

  function aiHintSeen() { try { return sessionStorage.getItem('atelier.aiHint') === '1'; } catch (e) { return true; } }
  function markAiHint() { try { sessionStorage.setItem('atelier.aiHint', '1'); } catch (e) { /* ignore */ } }

  /* ───────────────────────────── sync ───────────────────────────── */

  const SYNC = {
    bc: null,
    fb: { url: '', timer: null, pushT: null, beat: null, fails: 0 },
    lastSent: 0,

    init() {
      try {
        this.bc = new BroadcastChannel('pickle-atelier-v2');
        this.bc.onmessage = e => this.onMessage(e.data);
        this.post({ t: 'hello' });
        setInterval(() => this.post({ t: 'beat' }), 7000);
      } catch (e) { this.bc = null; }
    },

    post(msg) {
      if (!this.bc) return;
      try { this.bc.postMessage(Object.assign({ from: CLIENT_ID, at: Date.now() }, msg)); } catch (e) { /* ignore */ }
    },

    hostPayload() {
      const h = state.pickles.find(p => p.host);
      if (!h) return null;
      const bubble = h.bubble && Date.now() - h.bubble.at < 7000 ? h.bubble.text : null;
      return {
        name: h.name, glyph: h.glyph, color: h.color, role: h.role,
        accessory: h.accessory, x: h.x, y: h.y, room: h.room,
        status: h.status, task: h.task, bubble, at: Date.now(),
      };
    },

    onMessage(m) {
      if (!m || m.from === CLIENT_ID) return;
      if (m.t === 'hello') { this.post({ t: 'state', host: this.hostPayload() }); return; }
      if (m.t === 'state' || m.t === 'presence') { if (m.host) upsertPeer(m.from, m.host); return; }
      if (m.t === 'bubble') {
        const p = state.pickles.find(x => x.id === m.id);
        if (p) say(p, m.text, { broadcast: false });
        const peer = state.peers.get(m.from);
        if (peer) say(peer, m.text, { broadcast: false });
        return;
      }
      if (m.t === 'note' && m.note && !state.notes[m.note.id]) {
        state.notes[m.note.id] = m.note;
        store.set('notes', state.notes);
        renderNotes();
        logEvent(`다른 탭에서 의제가 올라왔어요 · “${m.note.text.slice(0, 18)}…”`);
        return;
      }
      if (m.t === 'unnote' && state.notes[m.id]) {
        delete state.notes[m.id];
        store.set('notes', state.notes);
        renderNotes();
        return;
      }
      if (m.t === 'bye') removePeer(m.from);
    },
  };

  function syncSoon() {
    const now = Date.now();
    if (now - SYNC.lastSent < 320) return;
    SYNC.lastSent = now;
    const host = SYNC.hostPayload();
    if (host) SYNC.post({ t: 'presence', host });
    if (SYNC.fb.url) fbPushSoon();
  }

  function upsertPeer(id, pr) {
    let p = state.peers.get(id);
    if (!p) {
      p = {
        id: 'peer-' + id, peer: true, name: pr.name || '게스트',
        glyph: GLYPHS[pr.glyph] ? pr.glyph : 'ㅇ',
        color: HEX[pr.color] ? pr.color : 'ink',
        guestSprite: SPRITES[pr.sprite] ? pr.sprite : GUEST_SPRITES[id.length % GUEST_SPRITES.length],
        role: pr.role || '다른 기기의 피클',
        x: pr.x ?? 50, y: pr.y ?? 60, room: pr.room || 'studio',
        status: pr.status || '', task: pr.task || '',
      };
      p.el = buildPickleEl(p);
      el.pickles.appendChild(p.el);
      state.peers.set(id, p);
      logEvent(`${p.name} 피클이 다른 기기에서 들어왔어요`);
      say(p, '같은 방에 접속했어요.', { broadcast: false });
    } else {
      p.status = pr.status || p.status;
      if (pr.name) p.name = pr.name;
      const tag = p.el.querySelector('.tt');
      if (tag) tag.textContent = p.status;
      if (pr.x != null && pr.y != null) {
        p.el.style.transitionDuration = '1.1s';
        place(p, pr.x, pr.y);
      }
      if (pr.bubble && Date.now() - (pr.at || 0) < 9000) say(p, pr.bubble, { broadcast: false });
    }
    p._seen = Date.now();
    renderPeerChips();
  }

  function removePeer(id) {
    const p = state.peers.get(id);
    if (!p) return;
    p.el?.remove();
    state.peers.delete(id);
    renderPeerChips();
  }

  function renderPeerChips() {
    $$('.chip.is-peer', el.roster).forEach(n => n.remove());
    state.peers.forEach(p => {
      const c = document.createElement('span');
      c.className = 'chip is-peer';
      c.innerHTML = `<span class="chip__glyph" style="--c:${HEX[p.color] || HEX.ink}">${esc(p.glyph)}</span>${esc(p.name)}`;
      el.roster.appendChild(c);
    });
  }

  function normalizeFbUrl(input) {
    let s = (input || '').trim();
    if (!s) return '';
    if (s.startsWith('{')) {
      try {
        const j = JSON.parse(s);
        s = j.databaseURL || (j.projectId ? `https://${j.projectId}-default-rtdb.firebaseio.com` : '');
      } catch (e) { s = ''; }
    }
    s = s.replace(/^databaseURL\s*[:=]\s*/i, '').replace(/^["']|["']$/g, '').trim();
    if (!s) return '';
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
    return s.replace(/\/+$/, '').replace(/\/studio$/, '');
  }

  function isFbUrl(url) {
    return /^https:\/\/[a-z0-9.-]+(firebaseio\.com|firebasedatabase\.app)$/i.test(url);
  }

  async function fbConnect() {
    const url = normalizeFbUrl($('#fbUrl').value);
    if (!url) { setFbStatus('err', '주소를 입력해 주세요'); return; }
    if (!isFbUrl(url)) { setFbStatus('err', 'Firebase Realtime Database 주소가 아니에요'); return; }
    setFbStatus('wait', '연결 확인 중…');
    try {
      const read = await fetch(url + '/studio.json?shallow=true', { cache: 'no-store' });
      if (read.status === 401 || read.status === 403) { setFbStatus('err', '읽기 권한이 없어요 · 규칙을 확인해 주세요'); return; }
      if (read.status === 404) { setFbStatus('err', 'DB를 찾을 수 없어요 · 주소를 확인해 주세요 (404)'); return; }
      if (!read.ok) throw new Error('HTTP ' + read.status);
      const host = SYNC.hostPayload();
      const write = await fetch(`${url}/studio/presence/${CLIENT_ID}.json`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(host || {}),
      });
      if (write.status === 401 || write.status === 403) { setFbStatus('err', '쓰기 권한이 없어요 · 규칙을 확인해 주세요'); return; }
      if (!write.ok) throw new Error('HTTP ' + write.status);
      state.config.mode = 'firebase';
      state.config.url = url;
      store.set('config', state.config);
      $('#fbUrl').value = url;
      startFb(); updateSyncUI();
      setFbStatus('ok', '연결됨 · 실시간 동기화');
      logEvent('Firebase에 연결했어요 · 여러 기기에서 함께 쓸 수 있어요');
      toast('Firebase에 연결했어요');
    } catch (err) {
      setFbStatus('err', '연결 실패 · ' + (err.message || '주소 확인'));
    }
  }

  function startFb() {
    stopFb(false);
    SYNC.fb.url = state.config.url;
    if (!SYNC.fb.url) return;
    SYNC.fb.timer = setInterval(fbPull, 4000);
    SYNC.fb.beat = setInterval(fbPushNow, 12000);
    fbPull(); fbPushNow();
  }

  function stopFb(disconnect = true) {
    clearInterval(SYNC.fb.timer); clearInterval(SYNC.fb.beat); clearTimeout(SYNC.fb.pushT);
    SYNC.fb.timer = SYNC.fb.beat = SYNC.fb.pushT = null;
    if (disconnect && SYNC.fb.url) fetch(`${SYNC.fb.url}/studio/presence/${CLIENT_ID}.json`, { method: 'DELETE' }).catch(() => {});
    SYNC.fb.url = '';
  }

  function fbPushSoon() {
    if (!SYNC.fb.url) return;
    clearTimeout(SYNC.fb.pushT);
    SYNC.fb.pushT = setTimeout(fbPushNow, 480);
  }

  function fbPushNow() {
    if (!SYNC.fb.url) return;
    const host = SYNC.hostPayload();
    if (!host) return;
    fetch(`${SYNC.fb.url}/studio/presence/${CLIENT_ID}.json`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(host),
    }).then(r => { if (!r.ok) throw new Error(r.status); SYNC.fb.fails = 0; })
      .catch(() => { SYNC.fb.fails++; if (SYNC.fb.fails > 2) setFbStatus('err', '연결이 끊겼어요 · 다시 시도 중'); });
  }

  async function fbPull() {
    if (!SYNC.fb.url) return;
    try {
      const res = await fetch(`${SYNC.fb.url}/studio.json`, { cache: 'no-store' });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json() || {};
      const now = Date.now();
      const present = new Set();
      Object.entries(data.presence || {}).forEach(([id, pr]) => {
        if (id === CLIENT_ID || !pr || typeof pr !== 'object') return;
        if (now - (pr.at || 0) > 24000) return;
        present.add(id);
        upsertPeer(id, pr);
      });
      state.peers.forEach((p, id) => { if (!present.has(id) && now - (p._seen || 0) > 12000) removePeer(id); });
      Object.entries(data.notes || {}).forEach(([id, n]) => {
        if (!n || !n.text || state.notes[id]) return;
        state.notes[id] = { id, text: n.text, author: n.author || '게스트', at: n.at || now };
        store.set('notes', state.notes);
        renderNotes();
        logEvent(`의제가 공유됐어요 · “${n.text.slice(0, 18)}…”`);
      });
      SYNC.fb.fails = 0;
    } catch (e) {
      SYNC.fb.fails++;
      if (SYNC.fb.fails > 2) setFbStatus('err', '연결이 끊겼어요 · 다시 시도 중');
    }
  }

  function fbPutNote(note) {
    if (!SYNC.fb.url) return;
    fetch(`${SYNC.fb.url}/studio/notes/${note.id}.json`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: note.text, author: note.author, at: note.at }),
    }).catch(() => {});
  }

  function fbDeleteNote(id) {
    if (!SYNC.fb.url) return;
    fetch(`${SYNC.fb.url}/studio/notes/${id}.json`, { method: 'DELETE' }).catch(() => {});
  }

  function setFbStatus(kind, msg) {
    const n = $('#fbStatus');
    n.className = 'fbstatus' + (kind ? ' is-' + kind : '');
    n.querySelector('span').textContent = msg;
  }

  function updateSyncUI() {
    const live = state.config.mode === 'firebase' && state.config.url;
    $('#syncPill').classList.toggle('is-fb', !!live);
    $('#syncLabel').textContent = live ? 'Firebase 연결됨' : '로컬 동기화';
  }

  /* ───────────────────────────── autonomy & clock ───────────────────────────── */

  let nextChat = Date.now() + 5200;
  let startAt = Date.now();

  /* keep the figurines from stacking on one another */
  function separate() {
    const ps = state.pickles.filter(p => !p.peer && p.el && state.dragging !== p.id);
    for (let i = 0; i < ps.length; i++) {
      for (let j = i + 1; j < ps.length; j++) {
        const a = ps[i], b = ps[j];
        if (a.el.classList.contains('is-walking') || b.el.classList.contains('is-walking')) continue;
        let dx = (b.x - a.x) * 16, dy = (b.y - a.y) * 9;
        let d = Math.hypot(dx, dy);
        const min = 165;
        if (d < 0.001) { dx = 1; dy = 0; d = 1; }
        if (d < min) {
          const push = (min - d) / 2, ux = dx / d, uy = dy / d;
          place(a, clamp(a.x - (ux * push) / 16, 3, 97), clamp(a.y - (uy * push) / 9, 10, 95));
          place(b, clamp(b.x + (ux * push) / 16, 3, 97), clamp(b.y + (uy * push) / 9, 10, 95));
          a.room = zoneAt(a.x, a.y) || a.room;
          b.room = zoneAt(b.x, b.y) || b.room;
          const tagA = a.el.querySelector('.tt');
          if (tagA) tagA.textContent = a.status;
          if (a.id === state.selectedId) renderInspector();
        }
      }
    }
  }

  function tick() {
    const now = Date.now();
    separate();
    const warm = Date.now() - startAt < 9000;
    state.pickles.forEach(p => {
      if (state.dragging === p.id) return;
      if (warm) return;
      if (Math.random() < (p.host ? 0.018 : 0.05)) wander(p);
    });
    if (now > nextChat) {
      nextChat = now + rnd(9000, 19000);
      const pool = state.pickles.filter(p => !p.bubble || now - p.bubble.at > 7000);
      if (pool.length) {
        const p = pick(pool);
        say(p, pick(phrasesOf(p)));
      }
    }
    const sel = current();
    if (sel && state.log[0]) {
      $('#inspLast').textContent = `${hhmm(state.log[0].at)} · ${state.log[0].text.slice(0, 22)}${state.log[0].text.length > 22 ? '…' : ''}`;
    }
  }

  function clock() {
    const d = new Date();
    const t = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    $('#clock').textContent = t;
  }

  /* ───────────────────────────── boot ───────────────────────────── */

  function restore() {
    state.pickles = DEFAULT_PICKLES.map(p => ({
      ...p,
      /* start each teammate on its own headline chip and task */
      status: statusesOf(p)[0],
      task: tasksOf(p)[0],
    }));
    const hostName = state.config.hostName;
    if (hostName) state.pickles[0].name = hostName;
    const saved = store.get('hostPos', null);
    if (saved && typeof saved.x === 'number') {
      const own = statusesOf(state.pickles[0]);
      Object.assign(state.pickles[0], {
        x: saved.x, y: saved.y, room: ROOMS[saved.room] ? saved.room : 'studio',
        /* a chip saved before the team roles changed is not shown any more */
        status: own.indexOf(saved.status) >= 0 ? saved.status : state.pickles[0].status,
      });
    }
    const guests = store.get('guests', []);
    if (Array.isArray(guests)) {
      guests.forEach((g, i) => {
        if (!g || !GLYPHS[g.glyph]) return;
        state.pickles.push({
          id: g.id || 'g' + Math.random().toString(36).slice(2),
          name: g.name || '게스트', glyph: g.glyph, color: HEX[g.color] ? g.color : 'ink',
          role: g.role || '게스트 피클',
          guestSprite: SPRITES[g.guestSprite] ? g.guestSprite : GUEST_SPRITES[i % GUEST_SPRITES.length],
          host: false, guest: true,
          x: typeof g.x === 'number' ? g.x : 16, y: typeof g.y === 'number' ? g.y : 90,
          room: g.room || zoneAt(g.x || 16, g.y || 90) || 'lab',
          status: pick((ROOMS[g.room] || ROOMS.studio).statuses),
          task: pick((ROOMS[g.room] || ROOMS.studio).tasks),
        });
      });
    }
    state.selectedId = 'host';
  }

  function bindUI() {
    $('#settingsBtn').addEventListener('click', openDrawer);
    const fab = $('#agendaFab');
    const chatFab = $('#chatFab');
    if (fab) fab.addEventListener('click', () => {
      const rail = $('.rail');
      const open = rail.classList.toggle('is-open');
      fab.classList.toggle('is-on', open);
      if (chatFab) chatFab.classList.remove('is-on');
      if (open) $('.agenda').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    if (chatFab) chatFab.addEventListener('click', () => {
      const rail = $('.rail');
      const already = rail.classList.contains('is-open') && state.railView === 'chat';
      if (already) {
        rail.classList.remove('is-open');
        chatFab.classList.remove('is-on');
        return;
      }
      rail.classList.add('is-open');
      if (fab) fab.classList.remove('is-on');
      chatFab.classList.add('is-on');
      setRailView('chat');
      const panel = $('#chatPanel');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    /* — AI keys & AI order — */
    $('#aiKeysBtn').addEventListener('click', openKeys);
    $$('.keyeye').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.eye;
      const inp = $('#key-' + id);
      if (!inp) return;
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      b.classList.toggle('is-on', show);
      b.textContent = show ? '가리기' : '보기';
    }));
    AI_IDS.forEach(id => {
      const inp = $('#key-' + id);
      if (!inp) return;
      inp.addEventListener('input', () => onKeyInput(id, inp.value));
      inp.addEventListener('change', () => { saveAIKey(id, inp.value); updateKeyUI(); });
      /* a paste lands after the event, so read the box on the next tick */
      inp.addEventListener('paste', () => setTimeout(() => onKeyInput(id, inp.value), 0));
      inp.addEventListener('blur', () => { saveAIKey(id, inp.value); updateKeyUI(); });
      inp.addEventListener('keydown', e => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        saveAIKey(id, inp.value);
        updateKeyUI();
        testAIKey(id);            /* Enter = 저장하고 바로 연결 확인 */
      });
    });
    $$('.keytest').forEach(b => b.addEventListener('click', () => testAIKey(b.dataset.test)));
    $$('.railtab').forEach(b => b.addEventListener('click', () => setRailView(b.dataset.view)));
    $$('.chatmode').forEach(b => b.addEventListener('click', () => {
      CHAT.target = b.dataset.target;
      updateChatTargetUI();
    }));
    const chatForm = $('#chatForm');
    if (chatForm) chatForm.addEventListener('submit', e => { e.preventDefault(); sendChat(); });
    const chatInput = $('#chatInput');
    if (chatInput) chatInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); sendChat(); }
    });
    const chatClear = $('#chatClear');
    if (chatClear) chatClear.addEventListener('click', () => {
      if (!CHAT.msgs.length) { toast('지울 대화가 없어요'); return; }
      CHAT.msgs = [];
      saveChat();
      renderChat();
      toast('대화를 지웠어요');
    });
    $('#inviteBtn').addEventListener('click', openInvite);
    $('#syncPill').addEventListener('click', openDrawer);
    el.scrim.addEventListener('click', closeSheets);
    $$('[data-close]').forEach(b => b.addEventListener('click', closeSheets));

    $('#copyCode').addEventListener('click', () => copyText(state.code, '초대 코드를 복사했어요'));
    $('#copyLink').addEventListener('click', () => copyText($('#inviteLink').value, '초대 링크를 복사했어요'));
    $('#addGuestBtn').addEventListener('click', () => addGuest());

    const photoBtn = $('#photoBtn'), photoInput = $('#photoInput'), photoReset = $('#photoReset');
    if (photoBtn) photoBtn.addEventListener('click', () => photoInput.click());
    if (photoInput) photoInput.addEventListener('change', e => {
      pickPhotoFile(e.target.files && e.target.files[0]);
      e.target.value = '';
    });
    if (photoReset) photoReset.addEventListener('click', () => {
      const p = current();
      setPhoto(p.id, null);
      logEvent(`${p.name} 피클 사진을 기본값으로 돌렸어요`);
      toast('기본 캐릭터로 돌아왔어요');
    });

    $('#bubbleForm').addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#bubbleInput');
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      const p = current();
      say(p, text, { ms: 7000 });
      logEvent(`${p.name} 피클의 말풍선 · “${text.slice(0, 22)}${text.length > 22 ? '…' : ''}”`);
      input.value = '';
    });

    $('#agendaForm').addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#agendaInput');
      addNote(input.value);
      input.value = '';
    });

    $('#copySummary').addEventListener('click', () => copyText(summaryText(), '요약을 복사했어요 — Claude·ChatGPT에 붙여넣어 보세요'));
    $('#copyJson').addEventListener('click', () => copyText(JSON.stringify(exportData(), null, 2), 'JSON을 복사했어요'));
    $('#toggleImport').addEventListener('click', () => {
      const box = $('#ioImport');
      box.hidden = !box.hidden;
      if (!box.hidden) $('#ioInput').focus();
    });
    $('#ioLoad').addEventListener('click', importNotes);

    $$('.mode').forEach(m => m.addEventListener('click', () => {
      $$('.mode').forEach(x => x.classList.toggle('is-active', x === m));
      if (m.dataset.mode === 'local') {
        state.config.mode = 'local';
        store.set('config', state.config);
        stopFb(); updateSyncUI();
        setFbStatus('', '로컬 모드 · 이 브라우저에서만');
      } else {
        $('#fbUrl').focus();
      }
    }));

    $('#fbConnect').addEventListener('click', fbConnect);
    $('#fbDisconnect').addEventListener('click', () => {
      stopFb();
      state.config.mode = 'local'; state.config.url = '';
      store.set('config', state.config);
      updateSyncUI();
      setFbStatus('', '연결되지 않음 · 로컬 모드');
      logEvent('Firebase 연결을 해제했어요 · 로컬 모드로 돌아왔습니다');
      toast('로컬 모드로 돌아왔어요');
    });

    $('#hostName').addEventListener('change', e => {
      const v = e.target.value.trim().slice(0, 12) || '벨라';
      state.config.hostName = v;
      store.set('config', state.config);
      const h = state.pickles.find(p => p.host);
      if (h) {
        h.name = v;
        const nm = h.el.querySelector('.pickle__name');
        if (nm) nm.textContent = `${v} · ${h.glyph}`;
        const bb = h.el.querySelector('.pickle__bubble b');
        if (bb) bb.textContent = v;
        renderInspector();
        syncSoon();
      }
    });
  }

  function boot() {
    restore();
    seedAgenda();
    clock();
    buildZones();
    layoutStage();
    renderPickles();
    renderRoster();
    renderNotes();
    renderInspector();
    select('host');
    renderKeys();
    renderChat();
    setRailView('inspector');
    setActiveNav('studio');
    bindStage();
    bindUI();
    SYNC.init();
    updateSyncUI();

    if (state.config.mode === 'firebase' && state.config.url) {
      startFb();
      setFbStatus('ok', '연결됨 · 실시간 동기화');
    }

    logEvent('합동 비서실 오픈 · 벨라 · 비비안 · 클로드 · 챗GPT · 제미나이, 다섯 명이 자리에 앉았어요');
    setTimeout(() => { const h = state.pickles.find(p => p.host); if (h) say(h, pick(phrasesOf(h))); }, 2600);
    setTimeout(() => { const v = state.pickles.find(p => p.id === 'vivan'); if (v) say(v, pick(phrasesOf(v))); }, 5600);
    setTimeout(() => { const c = state.pickles.find(p => p.id === 'coral'); if (c) say(c, pick(phrasesOf(c))); }, 7600);
    setTimeout(() => { const g = state.pickles.find(p => p.id === 'sage'); if (g) say(g, pick(phrasesOf(g))); }, 12600);
    setTimeout(() => { const m = state.pickles.find(p => p.id === 'butter'); if (m) say(m, pick(phrasesOf(m))); }, 17600);

    setInterval(tick, 2000);
    setInterval(clock, 15000);
    setTimeout(hideHint, 15000);

    const hash = location.hash.match(/room=([^&]+)/);
    if (hash) {
      state.code = decodeURIComponent(hash[1]);
      store.set('code', state.code);
      const db = location.hash.match(/db=([^&]+)/);
      if (db) {
        const url = normalizeFbUrl(decodeURIComponent(db[1]));
        if (isFbUrl(url)) {
          state.config.mode = 'firebase';
          state.config.url = url;
          store.set('config', state.config);
          startFb(); updateSyncUI();
          setFbStatus('ok', '초대받은 스튜디오에 연결됨');
        }
      }
      setTimeout(() => toast(`초대 코드 ${state.code} 방에 입장했어요`), 800);
    }

    setInterval(() => {
      state.peers.forEach((p, id) => { if (Date.now() - (p._seen || 0) > 26000) removePeer(id); });
    }, 9000);
  }

  if (el.img.complete) boot();
  else el.img.addEventListener('load', boot, { once: true });
  el.img.addEventListener('error', () => { toast('스튜디오 이미지를 불러오지 못했어요'); boot(); }, { once: true });
})();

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

  /* The four AI teammates of the atelier. Each keeps its own status chip, current
     task and speech lines, so it stays itself even when it wanders into another room.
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
    let id = sessionStorage.getItem('atelier.client');
    if (!id) { id = 'c' + Math.random().toString(36).slice(2, 9); sessionStorage.setItem('atelier.client', id); }
    return id;
  })();

  const store = {
    get(k, f) { try { const v = localStorage.getItem('atelier.' + k); return v ? JSON.parse(v) : f; } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem('atelier.' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };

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
    if (open.length > 2) open.slice(0, open.length - 2).forEach(x => x.classList.remove('is-on'));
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
          <span class="ntext">${esc(n.text)}<span class="nwho">${esc(n.author || '벨라')}</span></span>
          <button class="ndel" title="삭제" data-del="${esc(n.id)}">×</button>
        </li>`).join('');
      $$('.ndel', el.notes).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); removeNote(b.dataset.del); }));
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
    notes.forEach((n, i) => lines.push(`${i + 1}. ${hhmm(n.at)} · ${n.text} — ${n.author}`));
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
  }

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
    if (fab) fab.addEventListener('click', () => {
      const rail = $('.rail');
      const open = rail.classList.toggle('is-open');
      fab.classList.toggle('is-on', open);
      if (open) $('.agenda').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
    clock();
    buildZones();
    layoutStage();
    renderPickles();
    renderRoster();
    renderNotes();
    renderInspector();
    select('host');
    setActiveNav('studio');
    bindStage();
    bindUI();
    SYNC.init();
    updateSyncUI();

    if (state.config.mode === 'firebase' && state.config.url) {
      startFb();
      setFbStatus('ok', '연결됨 · 실시간 동기화');
    }

    logEvent('합동 비서실 오픈 · 벨라 · 클로드 · 챗GPT · 제미나이, 네 명이 자리에 앉았어요');
    setTimeout(() => { const h = state.pickles.find(p => p.host); if (h) say(h, pick(phrasesOf(h))); }, 2600);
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

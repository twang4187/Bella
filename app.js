/* ═════════════════════════════════════==============================
   ATELIER OFFICE — 합동 비서실
   Pickles shaped like Korean consonants, living on a floor plan.
   ═════════════════════════════════════============================== */
(() => {
  'use strict';

  /* ───────────────────────────── constants ───────────────────────────── */

  const COLORS = {
    cobalt: '#2C4A8C',
    terracotta: '#BE5B41',
    sage: '#6F8163',
    mustard: '#C08A16',
    blush: '#C78472',
    ink: '#2A2724',
  };

  /* stroke letters, eye anchor + size */
  const GLYPHS = {
    'ㅂ': { body: '<path d="M28 22V82M72 22V82M28 22H72M28 52H72"/>', x: [39, 61], y: 66, r: [4.4, 5.8] },
    'ㅇ': { body: '<circle cx="50" cy="54" r="29"/>', x: [38, 62], y: 51, r: [4.6, 6] },
    'ㅁ': { body: '<path d="M25 23H75V83H25Z" stroke-linejoin="round"/>', x: [38, 62], y: 53, r: [4.6, 6] },
    'ㅅ': { body: '<path d="M50 19L25 84M50 19L75 84"/>', x: [42, 58], y: 57, r: [3.8, 5] },
    'ㄱ': { body: '<path d="M26 23H74V83"/>', x: [40, 60], y: 51, r: [4.3, 5.6] },
    'ㄴ': { body: '<path d="M26 21V81H74"/>', x: [45, 63], y: 50, r: [4.2, 5.5] },
    'ㄷ': { body: '<path d="M74 23H26V81H74"/>', x: [42, 62], y: 52, r: [4.3, 5.6] },
    'ㄹ': { body: '<path d="M26 21H74V51H26V81H74"/>', x: [40, 60], y: 36, r: [4.1, 5.4] },
    'ㅎ': { body: '<path d="M36 19H64M26 37H74"/><circle cx="50" cy="64" r="17"/>', x: [44.5, 55.5], y: 64, r: [3.2, 4.4] },
    'ㅈ': { body: '<path d="M25 25H75M50 25L27 84M50 25L73 84"/>', x: [43, 57], y: 66, r: [3.4, 4.6] },
    'ㅊ': { body: '<path d="M50 11V16M33 21H67M25 39H75M50 39L27 84M50 39L73 84"/>', x: [43, 57], y: 65, r: [3.3, 4.5] },
    'ㅌ': { body: '<path d="M74 22H26V82H74M26 52H68"/>', x: [42, 62], y: 38, r: [4.2, 5.5] },
    'ㅍ': { body: '<path d="M26 21V83M74 21V83M26 34H74M26 70H74"/>', x: [40, 60], y: 52, r: [4.2, 5.5] },
  };

  const ACC = {
    glasses: (x1, x2, y, rx) => `<g fill="none" stroke="rgba(31,29,27,.8)" stroke-width="1.5" stroke-linecap="round">
        <circle cx="${x1}" cy="${y}" r="${rx + 3.4}"/><circle cx="${x2}" cy="${y}" r="${rx + 3.4}"/>
        <path d="M${x1 + rx + 3.4} ${y}H${x2 - rx - 3.4}M${x1 - rx - 3.4} ${y - 2}l-6-2.5M${x2 + rx + 3.4} ${y - 2}l6-2.5"/></g>`,
    beret: () => `<g>
        <ellipse cx="45" cy="19" rx="24" ry="8.6" transform="rotate(-9 45 19)" fill="#BE5B41" opacity=".9"/>
        <ellipse cx="45" cy="19" rx="24" ry="8.6" transform="rotate(-9 45 19)" fill="none" stroke="rgba(31,29,27,.22)" stroke-width="1"/>
        <path d="M33 17c4-7 18-9 24-4" fill="none" stroke="rgba(255,253,248,.5)" stroke-width="1.4"/>
        <circle cx="49" cy="9" r="2.3" fill="#BE5B41"/></g>`,
    shades: (x1, x2, y) => `<g>
        <rect x="${x1 - 9}" y="${y - 5.5}" width="18" height="11" rx="4.5" fill="rgba(31,29,27,.44)"/>
        <rect x="${x2 - 9}" y="${y - 5.5}" width="18" height="11" rx="4.5" fill="rgba(31,29,27,.44)"/>
        <path d="M${x1 + 9} ${y - 1}H${x2 - 9}" stroke="rgba(31,29,27,.82)" stroke-width="2"/>
        <path d="M${x1 - 9} ${y - 1}l-7-2M${x2 + 9} ${y - 1}l7-2" stroke="rgba(31,29,27,.82)" stroke-width="2" stroke-linecap="round"/>
        <path d="${`M${x1 - 4} ${y - 2.5}l5-2`}" stroke="rgba(255,253,248,.35)" stroke-width="1.4"/></g>`,
    cup: () => `<g transform="translate(74 66)">
        <path d="M0 0h20l-2.5 17H2.5Z" fill="#FBF9F4" stroke="rgba(31,29,27,.5)" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M20 3c6 .6 7 8 1 9" fill="none" stroke="rgba(31,29,27,.5)" stroke-width="1.3"/>
        <path d="M0 0h20" stroke="rgba(31,29,27,.5)" stroke-width="2"/>
        <path d="M5 -6c3-2 0-5 3-7M13 -6c3-2 0-5 3-7" fill="none" stroke="rgba(31,29,27,.22)" stroke-width="1.2" stroke-linecap="round"/>
      </g>`,
  };

  const ROOMS = {
    studio: {
      no: '01', ko: '아틀리에 오피스', en: 'Main Studio', accent: 'cobalt',
      statuses: ['조사 중', '브리핑 정리 중', '메일 정리 중', '일정 확인 중'],
      tasks: ['아침 브리핑 초안 정리', '이번 주 일정 조율', '고객 문의 답장 초안', '샘플 리스트 정리'],
      phrases: ['브리핑 초안 정리해둘게요.', '오늘 일정 세 건 확인했어요.', '답장 초안 잡아서 살롱에 올릴게요.', '이 메일, 제가 먼저 읽어볼게요.', '오후 일정은 비워두는 게 좋겠어요.'],
    },
    salon: {
      no: '02', ko: '살롱', en: 'Salon · Meeting', accent: 'terracotta',
      statuses: ['회의 중', '안건 정리 중', '브리핑 중'],
      tasks: ['살롱 안건 세 개 정리', '주간 브리핑 준비', '다음 주 계획 맞추기'],
      phrases: ['15분 뒤 살롱에서 브리핑 시작할게요.', '안건은 세 개로 줄였어요.', '여기 앉아서 같이 정리해요.', '이 안건은 내일로 넘겨도 될 것 같아요.'],
    },
    lab: {
      no: '03', ko: '디자인 랩', en: 'Design Lab', accent: 'sage',
      statuses: ['리서치 중', '스케치 중', '무드보드 작업 중'],
      tasks: ['무드보드 4안 비교', '레퍼런스 스크랩', '샘플 컬러 매칭', '룩북 초안 스케치'],
      phrases: ['무드보드 네 안 비교 중이에요.', '레퍼런스 열두 개 모았어요.', '이 컬러 조합, 꽤 좋아요.', '스케치 두 장 더 그려볼게요.'],
    },
    bar: {
      no: '04', ko: '에스프레소 바', en: 'Espresso Bar', accent: 'mustard',
      statuses: ['에스프레소 타임', '휴식 중', '생각 정리 중'],
      tasks: ['에스프레소 한 잔', '잠깐 숨 고르기', '다음 안건 구상'],
      phrases: ['에스프레소 한 잔 하고 올게요.', '여기서 잠깐 숨 고르는 중.', '다음 안건은 바에서 생각해요.', '오늘 원두, 꽤 좋아요.'],
    },
  };

  const DEFAULT_PICKLES = [
    { id: 'host', name: '벨라', glyph: 'ㅂ', color: 'cobalt', role: '호스트 어시스턴트', accessory: 'glasses', host: true, x: 24, y: 47, room: 'studio' },
    { id: 'coral', name: '코랄', glyph: 'ㅇ', color: 'terracotta', role: '일정 매니저', accessory: 'beret', x: 86, y: 30, room: 'salon' },
    { id: 'sage', name: '세이지', glyph: 'ㅁ', color: 'sage', role: '리서치 파트너', accessory: 'shades', x: 30, y: 88, room: 'lab' },
    { id: 'butter', name: '버터', glyph: 'ㅅ', color: 'mustard', role: '바리스타', accessory: 'cup', x: 64, y: 92, room: 'bar' },
  ];

  const GUEST_POOL = [
    { name: '마들렌', glyph: 'ㄹ', color: 'blush', role: '스타일리스트', accessory: 'beret' },
    { name: '시엘', glyph: 'ㅎ', color: 'cobalt', role: '카피 라이터', accessory: 'glasses' },
    { name: '누아', glyph: 'ㄷ', color: 'ink', role: '큐레이터', accessory: 'shades' },
    { name: '리넨', glyph: 'ㅍ', color: 'mustard', role: '일정 매니저', accessory: 'cup' },
    { name: '올리브', glyph: 'ㄴ', color: 'sage', role: '리서치 파트너', accessory: 'glasses' },
    { name: '카멜', glyph: 'ㅌ', color: 'terracotta', role: '바이어', accessory: 'beret' },
    { name: '페퍼', glyph: 'ㅈ', color: 'ink', role: '에디터', accessory: 'shades' },
    { name: '모스', glyph: 'ㄱ', color: 'sage', role: '포토그래퍼', accessory: 'cup' },
  ];

  /* ───────────────────────────── helpers ───────────────────────────── */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* per-tab identity: two tabs of the same browser must see each other */
  const CLIENT_ID = (() => {
    let id = sessionStorage.getItem('atelier.client');
    if (!id) { id = 'c' + Math.random().toString(36).slice(2, 9); sessionStorage.setItem('atelier.client', id); }
    return id;
  })();

  const hhmm = ts => new Date(ts).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('atelier.' + key); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem('atelier.' + key, JSON.stringify(val)); } catch (e) { /* ignore */ }
    },
  };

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
    clockTimer: null,
  };
  store.set('code', state.code);

  const el = {
    plan: $('#plan'), grid: $('#planGrid'), layer: $('#pickleLayer'),
    roster: $('#roster'), ticker: $('#ticker'), boardNotes: $('#boardNotes'),
    noteList: $('#noteList'), agendaCount: $('#agendaCount'),
    scrim: $('#scrim'), invite: $('#inviteModal'), drawer: $('#settingsDrawer'),
  };

  let roomRects = {};

  /* ───────────────────────────── character art ───────────────────────────── */

  function pickleSVG(p) {
    const g = GLYPHS[p.glyph] || GLYPHS['ㅇ'];
    const [x1, x2] = g.x;
    const [rx, ry] = g.r;
    const c = COLORS[p.color] || p.color;
    const acc = ACC[p.accessory] ? ACC[p.accessory](x1, x2, g.y, rx) : '';
    return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(p.name)} 피클">
      <g fill="none" stroke="${c}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round">${g.body}</g>
      <g>
        <ellipse class="eye" cx="${x1}" cy="${g.y}" rx="${rx}" ry="${ry}" fill="#1F1D1B"/>
        <ellipse class="eye" cx="${x2}" cy="${g.y}" rx="${rx}" ry="${ry}" fill="#1F1D1B"/>
        <circle class="eye-glint" cx="${x1 - rx * 0.34}" cy="${g.y - ry * 0.4}" r="${Math.max(1, rx * 0.3)}"/>
        <circle class="eye-glint" cx="${x2 - rx * 0.34}" cy="${g.y - ry * 0.4}" r="${Math.max(1, rx * 0.3)}"/>
      </g>
      ${acc}
    </svg>`;
  }

  function buildPickleEl(p) {
    const node = document.createElement('div');
    node.className = 'pickle' + (p.peer ? ' is-remote' : '');
    node.dataset.id = p.id;
    node.style.setProperty('--accent', COLORS[p.color] || p.color);
    node.style.setProperty('--delay', rnd(0, 3.4).toFixed(2) + 's');
    node.style.left = p.x + '%';
    node.style.top = p.y + '%';
    node.innerHTML = `
      <div class="pickle__shadow"></div>
      <div class="pickle__float">
        <div class="pickle__bubble"><b>${esc(p.name)}</b><span class="btxt"></span></div>
        <div class="pickle__halo"></div>
        <div class="pickle__tag"><i></i><span class="tt">${esc(p.status || '')}</span></div>
        <div class="pickle__body">${pickleSVG(p)}</div>
        <div class="pickle__name">${esc(p.name)} · ${esc(p.glyph)}</div>
      </div>`;
    return node;
  }

  /* ───────────────────────────── rooms & movement ───────────────────────────── */

  /* where a Pickle may stand inside each room (fractions of the room) */
  const ZONES = {
    studio: [{ x: [.06, .90], y: [.42, .88] }],
    salon: [{ x: [.06, .94], y: [.22, .36] }, { x: [.06, .94], y: [.68, .90] }, { x: [.76, .96], y: [.40, .66] }],
    lab: [{ x: [.05, .92], y: [.42, .86] }],
    bar: [{ x: [.05, .92], y: [.42, .86] }],
  };

  function measureRooms() {
    const gr = el.grid.getBoundingClientRect();
    if (!gr.width) return;
    roomRects = {};
    $$('.room', el.grid).forEach(room => {
      const r = room.getBoundingClientRect();
      roomRects[room.dataset.room] = {
        l: (r.left - gr.left) / gr.width * 100,
        t: (r.top - gr.top) / gr.height * 100,
        w: r.width / gr.width * 100,
        h: r.height / gr.height * 100,
      };
    });
  }

  function roomAt(x, y) {
    for (const key in roomRects) {
      const r = roomRects[key];
      if (x >= r.l && x <= r.l + r.w && y >= r.t && y <= r.t + r.h) return key;
    }
    return null;
  }

  function spotIn(roomKey) {
    const r = roomRects[roomKey];
    if (!r) return { x: 50, y: 60 };
    const z = pick(ZONES[roomKey] || ZONES.studio);
    return {
      x: r.l + r.w * rnd(z.x[0], z.x[1]),
      y: r.t + r.h * rnd(z.y[0], z.y[1]),
    };
  }

  function pointToPercent(clientX, clientY) {
    const gr = el.grid.getBoundingClientRect();
    return {
      x: clamp((clientX - gr.left) / gr.width * 100, 1.5, 98.5),
      y: clamp((clientY - gr.top) / gr.height * 100, 2, 97.5),
    };
  }

  function place(p, x, y) {
    p.x = x; p.y = y;
    p.el.style.left = x + '%';
    p.el.style.top = y + '%';
    alignBubble(p);
  }

  /* keep a speech bubble inside the plan: shift it and move its tail */
  function alignBubble(p) {
    const b = p.el && p.el.querySelector('.pickle__bubble');
    if (!b) return;
    const gr = el.grid.getBoundingClientRect();
    if (!gr.width) return;
    const bw = b.offsetWidth || 186;
    const center = p.x / 100 * gr.width;
    let left = center - bw / 2;
    left = gr.width < bw + 16 ? (gr.width - bw) / 2 : Math.max(8, Math.min(gr.width - bw - 8, left));
    b.style.marginLeft = (left - center) + 'px';
    const tail = Math.max(16, Math.min(bw - 16, center - left));
    b.style.setProperty('--tail', tail + 'px');
    b.classList.toggle('is-below', p.y < 18);
  }

  function enterRoom(p, room, { announce = true } = {}) {
    if (!room || room === p.room) return;
    p.room = room;
    p.status = pick(ROOMS[room].statuses);
    p.task = pick(ROOMS[room].tasks);
    const tag = p.el.querySelector('.tt');
    if (tag) tag.textContent = p.status;
    if (announce && !p.peer) logEvent(`${p.name} 피클이 ${ROOMS[room].ko}로 이동 · ${p.status}`);
    if (p.host && !p.peer) setActiveNav(room);
    if (p.id === state.selectedId) renderInspector();
  }

  function moveTo(p, x, y, opts = {}) {
    if (!p.el) return;
    const nx = clamp(x, 1.6, 98.4), ny = clamp(y, 2.5, 97.2);
    const dist = Math.hypot(nx - p.x, ny - p.y);
    if (dist < 0.4) return;
    if (!opts.keepDirection) p.el.classList.toggle('is-left', nx < p.x);
    const dur = opts.duration || clamp(460 + dist * 34, 520, 2500);
    p.el.style.transitionDuration = (dur / 1000) + 's';
    place(p, nx, ny);
    p.el.classList.add('is-walking');
    clearTimeout(p._walk);
    p._walk = setTimeout(() => p.el.classList.remove('is-walking'), Math.max(200, dur - 120));
    const room = roomAt(nx, ny);
    if (room) enterRoom(p, room, { announce: !opts.silent && !p.peer });
    if (!p.peer) syncSoon();
  }

  function wander(p) {
    const sameRoom = Math.random() < 0.58;
    const room = sameRoom ? (p.room || 'studio') : pick(Object.keys(ROOMS));
    const spot = spotIn(room);
    moveTo(p, spot.x, spot.y);
  }

  /* ───────────────────────────── speech & log ───────────────────────────── */

  function say(p, text, { ms = 6200, broadcast = true } = {}) {
    if (!p || !p.el) return;
    const bubble = p.el.querySelector('.pickle__bubble');
    bubble.querySelector('b').textContent = p.name;
    bubble.querySelector('.btxt').textContent = text;
    const b = p.el.querySelector('.pickle__bubble');
    alignBubble(p);
    b.classList.add('is-on');
    /* keep the studio calm: at most two bubbles */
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
    setTimeout(() => { t.textContent = text; t.style.opacity = '1'; }, 150);
  }

  /* ───────────────────────────── rendering ───────────────────────────── */

  function renderPickles() {
    el.layer.innerHTML = '';
    state.pickles.forEach(p => {
      p.el = buildPickleEl(p);
      el.layer.appendChild(p.el);
      bindPickle(p);
    });
  }

  function bindPickle(p) {
    const body = p.el.querySelector('.pickle__float');
    let start = null, moved = 0;

    body.addEventListener('pointerdown', e => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      start = { x: e.clientX, y: e.clientY, px: p.x, py: p.y };
      moved = 0;
      body.setPointerCapture?.(e.pointerId);
      p.el.classList.add('is-dragging');
      p.el.style.transition = 'none';
      state.dragging = p.id;
      const onMove = ev => {
        moved = Math.max(moved, Math.hypot(ev.clientX - start.x, ev.clientY - start.y));
        if (moved < 3) return;
        const pt = pointToPercent(ev.clientX, ev.clientY);
        p.x = pt.x; p.y = pt.y;
        p.el.style.left = pt.x + '%';
        p.el.style.top = pt.y + '%';
        hideHint();
      };
      const onUp = () => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
        p.el.classList.remove('is-dragging');
        p.el.style.transition = '';
        p.el.style.transitionDuration = '';
        state.dragging = null;
        if (moved < 4) {
          select(p.id);
        } else {
          const room = roomAt(p.x, p.y);
          if (room) enterRoom(p, room);
          select(p.id);
          syncSoon();
        }
      };
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
    });

    body.addEventListener('dblclick', e => { e.stopPropagation(); say(p, pick(ROOMS[p.room]?.phrases || ['여기 있어요.'])); });
  }

  function select(id) {
    state.selectedId = id;
    $$('.pickle', el.layer).forEach(n => n.classList.toggle('is-selected', n.dataset.id === id));
    $$('.chip', el.roster).forEach(c => c.classList.toggle('is-active', c.dataset.id === id));
    renderInspector();
  }

  function current() {
    return state.pickles.find(p => p.id === state.selectedId) || state.pickles[0];
  }

  function renderRoster() {
    el.roster.innerHTML = state.pickles.map(p => `
      <button class="chip${p.id === state.selectedId ? ' is-active' : ''}" data-id="${esc(p.id)}">
        <span class="chip__glyph" style="--c:${COLORS[p.color] || p.color}">${esc(p.glyph)}</span>${esc(p.name)}
      </button>`).join('');
    $$('.chip', el.roster).forEach(c => c.addEventListener('click', () => select(c.dataset.id)));
    $('#statPickles').textContent = String(state.pickles.length).padStart(2, '0');
    renderRosterPeers();
  }

  function renderInspector() {
    const p = current();
    if (!p) return;
    const room = ROOMS[p.room] || ROOMS.studio;
    $('#inspName').textContent = p.name;
    $('#inspRole').textContent = p.role || '게스트 피클';
    $('#inspGlyph').textContent = p.glyph;
    $('#inspGlyph').style.setProperty('--c', COLORS[p.color] || p.color);
    $('#inspStatus').querySelector('span')?.remove();
    $('#inspStatus').innerHTML = `<i></i>${esc(p.status || '대기 중')}`;
    $('#inspStatus').style.setProperty('--accent', `var(--${room.accent})`);
    $('#inspRoom').textContent = room.ko;
    $('#inspTask').textContent = p.task || pick(room.tasks);
    $('#inspLast').textContent = '방금 전';
    $('#inspectorRoomNo').textContent = room.no;
    $('#portrait').innerHTML = pickleSVG(p);
    $('#portrait').style.setProperty('--c', COLORS[p.color] || p.color);
  }

  function renderNotes() {
    const list = Object.values(state.notes).sort((a, b) => b.at - a.at);
    el.agendaCount.textContent = String(list.length).padStart(2, '0');
    if (!list.length) {
      el.noteList.innerHTML = `<li class="notes__empty"><b>아직 안건이 없어요.</b><span>살롱에서 다룰 이야기를 적어보세요.</span></li>`;
    } else {
      el.noteList.innerHTML = list.map(n => `
        <li data-id="${esc(n.id)}">
          <time>${hhmm(n.at)}</time>
          <span class="ntext">${esc(n.text)}<span class="nwho">${esc(n.author || '벨라')}</span></span>
          <button class="ndel" title="삭제" data-del="${esc(n.id)}">×</button>
        </li>`).join('');
      $$('.ndel', el.noteList).forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        removeNote(b.dataset.del);
      }));
    }
    renderBoard(list);
  }

  function renderBoard(list) {
    const colors = [['#F1E5C8', '-1.2deg'], ['#F4E2DA', '1deg'], ['#E3E6EC', '-.6deg']];
    const pins = list.slice(0, 2);
    let html = pins.map((n, i) => `
      <div class="pin" style="--pc:${colors[i % 3][0]};--pr:${colors[i % 3][1]}">${esc(n.text)}</div>`).join('');
    if (list.length > 2) {
      html += `<div class="pin pin--more" style="--pc:#EFE8D8;--pr:-.6deg">+${list.length - 2}</div>`;
    } else {
      for (let i = pins.length; i < 3; i++) html += `<div class="pin pin--empty">+</div>`;
    }
    el.boardNotes.innerHTML = html;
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
      /* clipboard blocked: show it so the user can copy by hand */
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
      items = arr.map(x => (typeof x === 'string' ? { text: x } : x || {}))
        .filter(x => x && typeof x.text === 'string');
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
    if (state.config.mode === 'firebase' && state.config.url) {
      link += '&db=' + encodeURIComponent(state.config.url);
    }
    return link;
  }

  function addGuest(seed = null) {
    const used = new Set(state.pickles.map(p => p.glyph));
    const pool = GUEST_POOL.filter(g => !used.has(g.glyph));
    const base = seed || (pool.length ? pick(pool) : pick(GUEST_POOL));
    const p = {
      id: 'g' + Date.now().toString(36),
      name: base.name,
      glyph: base.glyph,
      color: base.color,
      role: base.role,
      accessory: base.accessory,
      host: false,
      guest: true,
      x: 57, y: 96,
      room: 'bar',
      status: '막 도착했어요',
      task: '자리 잡는 중',
    };
    state.pickles.push(p);
    p.el = buildPickleEl(p);
    el.layer.appendChild(p.el);
    bindPickle(p);
    store.set('guests', state.pickles.filter(x => x.guest).map(x => ({
      name: x.name, glyph: x.glyph, color: x.color, role: x.role, accessory: x.accessory, x: x.x, y: x.y, id: x.id,
    })));
    renderRoster();
    select(p.id);
    logEvent(`${p.name} 피클이 문으로 들어왔어요 · ${p.role}`);
    setTimeout(() => {
      const spot = spotIn('studio');
      moveTo(p, spot.x, spot.y, { silent: true });
      say(p, '안녕하세요, 초대받고 왔어요.');
      renderGuestList();
    }, 520);
    toast(`${p.name} 피클을 불러왔어요`);
  }

  function removeGuest(id) {
    const i = state.pickles.findIndex(p => p.id === id && p.guest);
    if (i < 0) return;
    const p = state.pickles[i];
    p.el?.remove();
    state.pickles.splice(i, 1);
    store.set('guests', state.pickles.filter(x => x.guest).map(x => ({
      name: x.name, glyph: x.glyph, color: x.color, role: x.role, accessory: x.accessory, x: x.x, y: x.y, id: x.id,
    })));
    if (state.selectedId === id) select('host');
    renderRoster(); renderGuestList();
    logEvent(`${p.name} 피클이 자리를 떴어요`);
  }

  function renderGuestList() {
    const guests = state.pickles.filter(p => p.guest);
    $('#guestList').innerHTML = guests.map(p => `
      <div class="guestlist__item">
        <span class="glyphchip" style="--c:${COLORS[p.color] || p.color}">${esc(p.glyph)}</span>
        <span>${esc(p.name)} · ${esc(p.role)}</span>
        <button data-rm="${esc(p.id)}" title="내보내기">×</button>
      </div>`).join('');
    $$('#guestList [data-rm]').forEach(b => b.addEventListener('click', () => removeGuest(b.dataset.rm)));
  }

  /* ───────────────────────────── room nav & plan clicks ───────────────────────────── */

  function setActiveNav(room) {
    $$('.roomnav button').forEach(b => b.classList.toggle('is-active', b.dataset.goto === room));
  }

  function goToRoom(room) {
    const host = state.pickles.find(p => p.host);
    if (!host) return;
    select(host.id);
    const spot = spotIn(room);
    moveTo(host, spot.x, spot.y);
    const node = $(`.room[data-room="${room}"]`);
    node.classList.remove('is-flash');
    void node.offsetWidth;
    node.classList.add('is-flash');
    setActiveNav(room);
    hideHint();
  }

  function bindPlan() {
    el.grid.addEventListener('click', e => {
      if (e.target.closest('.pickle') || e.target.closest('.agendaboard')) return;
      if (!roomRects || !Object.keys(roomRects).length) measureRooms();
      const pt = pointToPercent(e.clientX, e.clientY);
      const room = roomAt(pt.x, pt.y);
      if (!room) return;
      const r = roomRects[room];
      const spot = {
        x: clamp(pt.x, r.l + r.w * .07, r.l + r.w * .93),
        y: clamp(pt.y, r.t + r.h * .44, r.t + r.h * .90),
      };
      const p = current();
      if (!p) return;
      moveTo(p, spot.x, spot.y);
      ripple(spot.x, spot.y);
      hideHint();
      select(p.id);
    });

    $$('.roomnav button').forEach(b => b.addEventListener('click', () => goToRoom(b.dataset.goto)));

    $('#agendaBoard').addEventListener('click', e => {
      e.stopPropagation();
      openAgenda();
    });
    $('#agendaBoard').addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAgenda(); }
    });
  }

  function ripple(x, y) {
    const r = document.createElement('span');
    r.className = 'ripple';
    r.style.left = x + '%';
    r.style.top = y + '%';
    el.grid.appendChild(r);
    setTimeout(() => r.remove(), 950);
  }

  function openAgenda() {
    const card = $('.agenda');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => { $('#agendaInput').focus({ preventScroll: true }); }, 340);
    card.animate?.([{ boxShadow: '0 0 0 0 rgba(190,91,65,.35)' }, { boxShadow: '0 0 0 6px rgba(190,91,65,0)' }], { duration: 900, easing: 'ease-out' });
  }

  let hintHidden = false;
  function hideHint() {
    if (hintHidden) return;
    hintHidden = true;
    $('#planHint').classList.add('is-hidden');
  }

  /* ───────────────────────────── toasts & overlays ───────────────────────────── */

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
    requestAnimationFrame(() => {
      el.scrim.classList.add('is-open');
      node.classList.add('is-open');
    });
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

  /* ───────────────────────────── local + firebase sync ───────────────────────────── */

  const SYNC = {
    bc: null,
    fb: { url: '', timer: null, pushT: null, beat: null, fails: 0 },
    lastSent: 0,

    init() {
      try {
        this.bc = new BroadcastChannel('pickle-atelier-v1');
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
        id: 'peer-' + id,
        peer: true,
        name: (pr.name || '게스트') + '',
        glyph: GLYPHS[pr.glyph] ? pr.glyph : 'ㅇ',
        color: COLORS[pr.color] ? pr.color : 'ink',
        accessory: pr.accessory || null,
        role: pr.role || '다른 기기의 피클',
        x: pr.x ?? 50, y: pr.y ?? 60,
        room: pr.room || 'studio',
        status: pr.status || '',
        task: pr.task || '',
      };
      p.el = buildPickleEl(p);
      el.layer.appendChild(p.el);
      state.peers.set(id, p);
      logEvent(`${p.name} 피클이 다른 기기에서 들어왔어요`);
      say(p, '같은 방에 접속했어요.', { broadcast: false });
    } else {
      p.status = pr.status || p.status;
      p.name = pr.name || p.name;
      const tag = p.el.querySelector('.tt');
      if (tag) tag.textContent = p.status;
      if (pr.x != null && pr.y != null) {
        p.el.style.transitionDuration = '1.1s';
        place(p, pr.x, pr.y);
      }
      if (pr.bubble && Date.now() - (pr.at || 0) < 9000) say(p, pr.bubble, { broadcast: false });
    }
    p._seen = Date.now();
    renderRosterPeers();
  }

  function removePeer(id) {
    const p = state.peers.get(id);
    if (!p) return;
    p.el?.remove();
    state.peers.delete(id);
    renderRosterPeers();
  }

  function renderRosterPeers() {
    /* peers are shown as dashed chips next to locals */
    $$('.chip.is-peer', el.roster).forEach(n => n.remove());
    state.peers.forEach(p => {
      const c = document.createElement('span');
      c.className = 'chip is-peer is-remote';
      c.innerHTML = `<span class="chip__glyph" style="--c:${COLORS[p.color] || p.color}">${esc(p.glyph)}</span>${esc(p.name)}`;
      el.roster.appendChild(c);
    });
  }

  /* ── Firebase REST ── */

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
    s = s.replace(/\/+$/, '').replace(/\/studio$/, '');
    return s;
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
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(host || {}),
      });
      if (write.status === 401 || write.status === 403) { setFbStatus('err', '쓰기 권한이 없어요 · 규칙을 확인해 주세요'); return; }
      if (!write.ok) throw new Error('HTTP ' + write.status);
      state.config.mode = 'firebase';
      state.config.url = url;
      store.set('config', state.config);
      $('#fbUrl').value = url;
      startFb();
      updateSyncUI();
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
    SYNC.fb.beat = setInterval(() => { fbPushNow(); }, 12000);
    fbPull();
    fbPushNow();
  }

  function stopFb(disconnect = true) {
    clearInterval(SYNC.fb.timer); clearInterval(SYNC.fb.beat); clearTimeout(SYNC.fb.pushT);
    SYNC.fb.timer = SYNC.fb.beat = SYNC.fb.pushT = null;
    if (disconnect && SYNC.fb.url) {
      fetch(`${SYNC.fb.url}/studio/presence/${CLIENT_ID}.json`, { method: 'DELETE' }).catch(() => {});
    }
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
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(host),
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
    const pill = $('#syncPill');
    pill.classList.toggle('is-fb', !!live);
    $('#syncLabel').textContent = live ? 'Firebase 연결됨' : '로컬 동기화';
    $('#statSync').textContent = live ? 'FIREBASE' : 'LOCAL';
    $('#footMode').textContent = live ? 'FIREBASE · REALTIME DB' : 'LOCAL · BROADCASTCHANNEL';
  }

  /* ───────────────────────────── autonomy ───────────────────────────── */

  let nextChat = Date.now() + 5200;

  function tick() {
    const now = Date.now();
    state.pickles.forEach(p => {
      if (state.dragging === p.id) return;
      const chance = p.host ? 0.035 : 0.06;
      if (Math.random() < chance) wander(p);
    });
    if (now > nextChat) {
      nextChat = now + rnd(9000, 19000);
      const pool = state.pickles.filter(p => !p.bubble || now - p.bubble.at > 7000);
      if (pool.length) {
        const p = pick(pool);
        const room = ROOMS[p.room] || ROOMS.studio;
        say(p, pick(room.phrases));
      }
    }
    /* refresh "방금 전" style activity on the selected inspector */
    const sel = current();
    if (sel && sel.id === state.selectedId) {
      const last = state.log[0];
      if (last) $('#inspLast').textContent = `${hhmm(last.at)} · ${last.text.slice(0, 22)}${last.text.length > 22 ? '…' : ''}`;
    }
  }

  /* ───────────────────────────── clock ───────────────────────────── */

  function clock() {
    const d = new Date();
    const t = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    $('#footClock').textContent = t;
    $('#statClock').textContent = t;
    $('#boardDate').textContent = `${String(d.getMonth() + 1).padStart(2, '0')} / ${String(d.getDate()).padStart(2, '0')}`;
  }

  /* ───────────────────────────── boot ───────────────────────────── */

  function restore() {
    state.pickles = DEFAULT_PICKLES.map(p => ({
      ...p,
      status: pick(ROOMS[p.room].statuses),
      task: pick(ROOMS[p.room].tasks),
    }));
    const hostName = state.config.hostName;
    if (hostName) state.pickles[0].name = hostName;

    /* saved host position */
    const saved = store.get('hostPos', null);
    if (saved && typeof saved.x === 'number') {
      Object.assign(state.pickles[0], { x: saved.x, y: saved.y, room: saved.room || 'studio', status: saved.status || state.pickles[0].status });
    }
    /* saved guests */
    const guests = store.get('guests', []);
    if (Array.isArray(guests)) {
      guests.forEach(g => {
        if (!g || !g.glyph || !GLYPHS[g.glyph]) return;
        state.pickles.push({
          id: g.id || 'g' + Math.random().toString(36).slice(2),
          name: g.name || '게스트', glyph: g.glyph, color: COLORS[g.color] ? g.color : 'ink',
          role: g.role || '게스트 피클', accessory: g.accessory || null, host: false, guest: true,
          x: typeof g.x === 'number' ? g.x : 30, y: typeof g.y === 'number' ? g.y : 60,
          room: g.room || 'studio', status: pick(ROOMS[g.room]?.statuses || ROOMS.studio.statuses),
          task: pick(ROOMS[g.room]?.tasks || ROOMS.studio.tasks),
        });
      });
    }
    state.selectedId = 'host';
  }

  function bindUI() {
    $('#settingsBtn').addEventListener('click', openDrawer);
    $('#inviteBtn').addEventListener('click', openInvite);
    $('#syncPill').addEventListener('click', openDrawer);
    el.scrim.addEventListener('click', closeSheets);
    $$('[data-close]').forEach(b => b.addEventListener('click', closeSheets));

    $('#copyCode').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(state.code); toast('초대 코드를 복사했어요'); }
      catch (e) { toast(state.code); }
    });
    $('#copyLink').addEventListener('click', async () => {
      const v = $('#inviteLink').value;
      try { await navigator.clipboard.writeText(v); toast('초대 링크를 복사했어요'); }
      catch (e) { $('#inviteLink').select(); toast('링크를 선택했어요 — 복사해 주세요'); }
    });
    $('#addGuestBtn').addEventListener('click', () => addGuest());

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
        stopFb();
        updateSyncUI();
        setFbStatus('', '로컬 모드 · 이 브라우저에서만');
      } else {
        $('#fbUrl').focus();
      }
    }));

    $('#fbConnect').addEventListener('click', fbConnect);
    $('#fbDisconnect').addEventListener('click', () => {
      stopFb();
      state.config.mode = 'local';
      state.config.url = '';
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

    document.addEventListener('keydown', e => {
      if (e.target.matches('input,textarea')) return;
      const map = { '1': 'studio', '2': 'salon', '3': 'lab', '4': 'bar' };
      if (map[e.key]) { goToRoom(map[e.key]); return; }
      if (e.key === 'Escape') { closeSheets(); }
    });

    window.addEventListener('resize', () => {
      measureRooms();
      /* keep pickles inside the plan after a reflow */
      state.pickles.forEach(p => place(p, p.x, p.y));
    });

    /* persist host position */
    window.addEventListener('beforeunload', () => {
      const h = state.pickles.find(p => p.host);
      if (h) store.set('hostPos', { x: h.x, y: h.y, room: h.room, status: h.status });
      SYNC.post({ t: 'bye' });
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && SYNC.fb.url) fbPull();
    });
  }

  function boot() {
    restore();
    clock();
    measureRooms();
    renderPickles();
    renderRoster();
    renderNotes();
    renderInspector();
    select('host');
    bindUI();
    bindPlan();
    SYNC.init();
    updateSyncUI();

    /* restore firebase connection */
    if (state.config.mode === 'firebase' && state.config.url) {
      startFb();
      setFbStatus('ok', '연결됨 · 실시간 동기화');
    }

    /* greet */
    logEvent('합동 비서실 오픈 · 피클 네 명이 자리에 앉았어요');
    setTimeout(() => {
      const host = state.pickles.find(p => p.host);
      if (host) say(host, '오늘은 제가 살롱 브리핑을 준비할게요.');
    }, 2600);
    setTimeout(() => {
      const coral = state.pickles.find(p => p.id === 'coral');
      if (coral) say(coral, '안건 세 개, 보드에 올려뒀어요.');
    }, 7600);

    setInterval(tick, 2000);
    setInterval(clock, 15000);
    setTimeout(hideHint, 16000);

    /* invite link: room code (+ shared database, when the host included it) */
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
          startFb();
          updateSyncUI();
          setFbStatus('ok', '초대받은 스튜디오에 연결됨');
        }
      }
      setTimeout(() => toast(`초대 코드 ${state.code} 방에 입장했어요`), 700);
    }

    setInterval(() => {
      state.peers.forEach((p, id) => {
        if (Date.now() - (p._seen || 0) > 26000) removePeer(id);
      });
    }, 9000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

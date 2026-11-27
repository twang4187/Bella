/* ══════════════════════════════════════════════════════════════
   ATELIER OFFICE — 합동 비서실
   Photo stage + glossy clay Pickles (Korean consonants).
   ══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  /* ───────────────────────────── palette ───────────────────────────── */

  const PALETTE = {
    cobalt: { l: '#8AA3D6', b: '#2C4A8C', d: '#152747' },
    terracotta: { l: '#E7A38C', b: '#BE5B41', d: '#7B3322' },
    sage: { l: '#B3C0A3', b: '#6F8163', d: '#3F4C36' },
    mustard: { l: '#EFCF7C', b: '#C9971F', d: '#7C5A08' },
    blush: { l: '#F0C6B7', b: '#C78472', d: '#874B3D' },
    ink: { l: '#6D665D', b: '#2E2A26', d: '#100E0C' },
  };
  const HEX = {
    cobalt: '#2C4A8C', terracotta: '#BE5B41', sage: '#6F8163',
    mustard: '#C08A16', blush: '#C78472', ink: '#2A2724',
  };

  /* glyph geometry in a 120 × 156 box, feet at y≈138 */
  const GLYPHS = {
    'ㅂ': { rects: [[22, 28, 18, 106, 9], [80, 28, 18, 106, 9], [22, 28, 76, 18, 9], [22, 72, 76, 18, 9]], eyes: [[44, 108], [76, 108]], mouth: [60, 124] },
    'ㅇ': { ring: [60, 81, 34, 17], eyes: [[48, 74], [72, 74]], mouth: [60, 94] },
    'ㅁ': { rects: [[22, 28, 76, 18, 9], [22, 116, 76, 18, 9], [22, 28, 18, 106, 9], [80, 28, 18, 106, 9]], eyes: [[46, 92], [74, 92]], mouth: [60, 110] },
    'ㅅ': { lines: [[60, 24, 22, 136], [60, 24, 98, 136]], eyes: [[50, 100], [70, 100]], mouth: [60, 116] },
    'ㄱ': { rects: [[22, 28, 76, 18, 9], [80, 28, 18, 106, 9]], eyes: [[42, 102], [64, 102]], mouth: [53, 120] },
    'ㄴ': { rects: [[22, 28, 18, 106, 9], [22, 116, 76, 18, 9]], eyes: [[44, 84], [66, 84]] },
    'ㄷ': { rects: [[22, 28, 76, 18, 9], [22, 28, 18, 106, 9], [22, 116, 76, 18, 9]], eyes: [[46, 82], [74, 82]], mouth: [60, 100] },
    'ㄹ': { rects: [[22, 28, 76, 18, 9], [80, 28, 18, 50, 8], [22, 58, 76, 18, 9], [22, 58, 18, 50, 8], [22, 116, 76, 18, 9]], eyes: [[44, 90], [76, 90]] },
    'ㅎ': { rects: [[44, 24, 32, 13, 6], [24, 44, 72, 18, 9]], ring: [60, 104, 18, 15], eyes: [[55, 103], [65, 103]] },
    'ㅈ': { rects: [[22, 28, 76, 17, 8]], lines: [[60, 46, 24, 136], [60, 46, 96, 136]], eyes: [[50, 102], [70, 102]] },
    'ㅊ': { rects: [[50, 14, 20, 12, 6], [30, 34, 60, 15, 7]], lines: [[60, 50, 26, 136], [60, 50, 94, 136]], eyes: [[50, 104], [70, 104]] },
    'ㅌ': { rects: [[22, 28, 76, 18, 9], [22, 70, 68, 17, 8], [22, 116, 76, 18, 9], [22, 28, 18, 106, 9]], eyes: [[46, 84], [74, 84]] },
    'ㅍ': { rects: [[22, 28, 18, 106, 9], [80, 28, 18, 106, 9], [22, 44, 76, 16, 8], [22, 104, 76, 16, 8]], eyes: [[44, 84], [76, 84]] },
  };

  const ROOMS = {
    studio: {
      no: '01', ko: '아틀리에 오피스', en: 'Main Studio', accent: 'cobalt',
      zone: { x: [3, 57], y: [12, 54] }, floor: { x: [10, 50], y: [37, 52] }, home: { x: 33, y: 45 }, pin: { x: 21, y: 45 },
      statuses: ['조사 중', '브리핑 정리 중', '메일 정리 중', '일정 확인 중'],
      tasks: ['아침 브리핑 초안 정리', '이번 주 일정 조율', '고객 문의 답장 초안', '샘플 리스트 정리'],
      phrases: ['브리핑 초안 정리해둘게요.', '오늘 일정 세 건 확인했어요.', '답장 초안 잡아서 살롱에 올릴게요.', '이 메일, 제가 먼저 읽어볼게요.'],
    },
    salon: {
      no: '02', ko: '살롱', en: 'Salon · Meeting', accent: 'terracotta',
      zone: { x: [55, 98], y: [12, 58] }, floor: { x: [56, 66], y: [30, 56] }, home: { x: 60, y: 47 }, pin: { x: 57, y: 37 },
      statuses: ['회의 중', '안건 정리 중', '브리핑 중'],
      tasks: ['살롱 안건 세 개 정리', '주간 브리핑 준비', '다음 주 계획 맞추기'],
      phrases: ['15분 뒤 살롱에서 브리핑 시작할게요.', '안건은 세 개로 줄였어요.', '여기 앉아서 같이 정리해요.'],
    },
    lab: {
      no: '03', ko: '디자인 랩', en: 'Design Lab', accent: 'sage',
      zone: { x: [1, 46], y: [46, 96] }, floor: { x: [18, 44], y: [56, 90] }, home: { x: 31, y: 72 }, pin: { x: 27, y: 86 },
      statuses: ['리서치 중', '스케치 중', '무드보드 작업 중'],
      tasks: ['무드보드 4안 비교', '레퍼런스 스크랩', '샘플 컬러 매칭', '룩북 초안 스케치'],
      phrases: ['무드보드 네 안 비교 중이에요.', '레퍼런스 열두 개 모았어요.', '이 컬러 조합, 꽤 좋아요.', '스케치 두 장 더 그려볼게요.'],
    },
    bar: {
      no: '04', ko: '에스프레소 바', en: 'Espresso Bar', accent: 'mustard',
      zone: { x: [44, 99], y: [46, 96] }, floor: { x: [46, 64], y: [58, 90] }, home: { x: 52, y: 78 }, pin: { x: 58, y: 86 },
      statuses: ['에스프레소 타임', '휴식 중', '생각 정리 중'],
      tasks: ['에스프레소 한 잔', '잠깐 숨 고르기', '다음 안건 구상'],
      phrases: ['에스프레소 한 잔 하고 올게요.', '여기서 잠깐 숨 고르는 중.', '다음 안건은 바에서 생각해요.'],
    },
  };

  const DEFAULT_PICKLES = [
    { id: 'host', name: '벨라', glyph: 'ㅂ', color: 'cobalt', role: '호스트 어시스턴트', accessory: 'glasses', host: true, x: 33, y: 45, room: 'studio' },
    { id: 'coral', name: '코랄', glyph: 'ㅇ', color: 'terracotta', role: '일정 매니저', accessory: 'beret', x: 60, y: 47, room: 'salon' },
    { id: 'sage', name: '세이지', glyph: 'ㅁ', color: 'sage', role: '리서치 파트너', accessory: 'sprig', x: 31, y: 74, room: 'lab' },
    { id: 'butter', name: '버터', glyph: 'ㅅ', color: 'mustard', role: '바리스타', accessory: 'cup', x: 52, y: 80, room: 'bar' },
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

  function gradientStops(pal) {
    return `<stop offset="0" stop-color="${pal.l}"/><stop offset=".42" stop-color="${pal.b}"/><stop offset="1" stop-color="${pal.d}"/>`;
  }

  function barMarkup(cx, cy, w, h, rx, angle, grad, blur) {
    const hw = w / 2, hh = h / 2;
    const hi = Math.max(3, h * 0.26), lw = 3;
    return `<g transform="translate(${cx} ${cy}) rotate(${angle || 0})">
      <rect x="${-hw + 1.4}" y="${-hh + 2.6}" width="${w}" height="${h}" rx="${rx}" fill="#20180F" opacity=".22" filter="url(#${blur})"/>
      <rect x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="${rx}" fill="url(#${grad})"/>
      <rect x="${-hw + 3}" y="${-hh + 3}" width="${Math.max(3, w - 6)}" height="${hi}" rx="${Math.min(rx, hi / 2)}" fill="#FFFFFF" opacity=".38" filter="url(#${blur})"/>
      <rect x="${-hw + 3}" y="${hh - h * 0.30}" width="${Math.max(3, w - 6)}" height="${h * 0.24}" rx="${Math.min(rx, h * 0.12)}" fill="#1A120A" opacity=".20" filter="url(#${blur})"/>
      <rect x="${-hw + 2}" y="${-hh + 6}" width="${lw}" height="${Math.max(3, h - 12)}" rx="${lw / 2}" fill="#FFFFFF" opacity=".26" filter="url(#${blur})"/>
      <rect x="${-hw + 4}" y="${hh - 4.5}" width="${Math.max(4, w - 8)}" height="2" rx="1" fill="#1A120A" opacity=".18" filter="url(#${blur})"/>
    </g>`;
  }

  function lineMarkup(x1, y1, x2, y2, t, grad, blur) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;
    return barMarkup((x1 + x2) / 2, (y1 + y2) / 2, len, t, t / 2, angle, grad, blur);
  }

  function eyeMarkup(x, y, r) {
    const rx = r * 0.78, ry = r;
    return `<g>
      <ellipse cx="${x}" cy="${y + 1.5}" rx="${rx + 1.6}" ry="${ry + 1.4}" fill="#000" opacity=".16"/>
      <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#17130F"/>
      <ellipse cx="${x - rx * 0.32}" cy="${y - ry * 0.34}" rx="${rx * 0.36}" ry="${ry * 0.3}" fill="#FFFDF8" opacity=".95"/>
      <ellipse cx="${x + rx * 0.2}" cy="${y + ry * 0.42}" rx="${rx * 0.2}" ry="${ry * 0.16}" fill="#FFFDF8" opacity=".35"/>
    </g>`;
  }

  function accessoryMarkup(p, eyes, pal) {
    const [e1, e2] = eyes;
    switch (p.accessory) {
      case 'glasses':
        return `<g fill="none" stroke="#26211C" stroke-width="1.7" opacity=".9" stroke-linecap="round">
          <circle cx="${e1[0]}" cy="${e1[1]}" r="10.5"/><circle cx="${e2[0]}" cy="${e2[1]}" r="10.5"/>
          <path d="M${e1[0] + 10.5} ${e1[1] - 1}H${e2[0] - 10.5}"/>
          <path d="M${e1[0] - 10} ${e1[1] - 3}l-7-4M${e2[0] + 10} ${e2[1] - 3}l7-4"/>
        </g>`;
      case 'beret':
        return `<g transform="rotate(-9 60 30)">
          <ellipse cx="58" cy="31" rx="40" ry="16" fill="url(#beretGrad)"/>
          <ellipse cx="58" cy="27" rx="32" ry="10" fill="#fff" opacity=".14"/>
          <ellipse cx="58" cy="38" rx="40" ry="7" fill="#000" opacity=".10"/>
          <path d="M58 17v-8" stroke="#241C17" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="58" cy="7" r="3.6" fill="#241C17"/>
        </g>`;
      case 'shades':
        return `<g>
          <rect x="${e1[0] - 13}" y="${e1[1] - 8}" width="26" height="15" rx="7" fill="#17130F"/>
          <rect x="${e2[0] - 13}" y="${e2[1] - 8}" width="26" height="15" rx="7" fill="#17130F"/>
          <path d="M${e1[0] + 13} ${e1[1] - 1}h${e2[0] - e1[0] - 26}" stroke="#17130F" stroke-width="3.4"/>
          <rect x="${e1[0] - 8}" y="${e1[1] - 5.5}" width="9" height="3" rx="1.5" fill="#FFFDF8" opacity=".3"/>
          <rect x="${e2[0] - 8}" y="${e2[1] - 5.5}" width="9" height="3" rx="1.5" fill="#FFFDF8" opacity=".3"/>
        </g>`;
      case 'sprig':
        return `<g transform="translate(31 33) rotate(-14)">
          <path d="M0 2C-7-8-3-20 6-25" stroke="#46583A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <ellipse cx="-5" cy="-8" rx="7.5" ry="4" fill="#7B8B6C" transform="rotate(-32 -5 -8)"/>
          <ellipse cx="5" cy="-17" rx="7.5" ry="4" fill="#93A47F" transform="rotate(24 5 -17)"/>
          <ellipse cx="1" cy="-1" rx="6.5" ry="3.6" fill="#6A7C5C" transform="rotate(-8 1 -1)"/>
          <circle cx="7" cy="-25" r="3" fill="#C9B79C"/>
        </g>`;
      case 'cup':
        return `<g transform="translate(${e2[0] + 22} ${e2[1] + 18})">
          <ellipse cx="11" cy="26" rx="13" ry="4" fill="#000" opacity=".12"/>
          <path d="M0 2h22l-3 22H3Z" fill="#FCFAF5" stroke="#C9BFAC" stroke-width="1.4"/>
          <path d="M22 6c7 1 7 11 0 12" fill="none" stroke="#C9BFAC" stroke-width="2.2"/>
          <ellipse cx="11" cy="2.5" rx="11" ry="3.4" fill="#E8DFCF"/>
          <ellipse cx="11" cy="2.5" rx="8" ry="2.2" fill="#4B3527"/>
          <path d="M5 -8c3-3 0-6 3-9M15 -8c3-3 0-6 3-9" stroke="#FFFDF8" stroke-opacity=".55" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>`;
      default: return '';
    }
  }

  function pickleSVG(p) {
    const pal = PALETTE[p.color] || PALETTE.cobalt;
    const g = GLYPHS[p.glyph] || GLYPHS['ㅇ'];
    const grad = uid('g'), blur = uid('b'), soft = uid('s'), bg = uid('r');
    let body = '';
    (g.rects || []).forEach(([x, y, w, h, rx]) => { body += barMarkup(x + w / 2, y + h / 2, w, h, rx, 0, grad, blur); });
    (g.lines || []).forEach(([x1, y1, x2, y2]) => { body += lineMarkup(x1, y1, x2, y2, 22, grad, blur); });
    if (g.ring) {
      const [cx, cy, r, t] = g.ring;
      body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#${grad})" stroke-width="${t}"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="${t * .26}" opacity=".24" stroke-dasharray="${r * 2.1} ${r * 9}" transform="rotate(-118 ${cx} ${cy})" filter="url(#${blur})"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#000" stroke-width="${t * .3}" opacity=".14" stroke-dasharray="${r * 1.9} ${r * 9}" transform="rotate(72 ${cx} ${cy})" filter="url(#${blur})"/>`;
    }
    const eyes = '<g class="hit">' + g.eyes.map(([x, y]) => eyeMarkup(x, y, p.accessory === 'shades' ? 7 : 9)).join('') + '</g>';
    return `<svg viewBox="0 0 120 156" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${grad}" x1=".16" y1="0" x2=".74" y2="1">${gradientStops(pal)}</linearGradient>
        <filter id="${blur}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>
        <filter id="${soft}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
        <radialGradient id="${bg}" cx=".32" cy=".24" r=".9">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/>
          <stop offset=".55" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="beretGrad" x1="0" y1="0" x2=".3" y2="1">
          <stop offset="0" stop-color="#5C4A3E"/><stop offset=".55" stop-color="#3A2E26"/><stop offset="1" stop-color="#241C17"/>
        </linearGradient>
      </defs>
      <g class="clay">
        ${body}
        <ellipse cx="40" cy="52" rx="34" ry="40" fill="url(#${bg})"/>
        <ellipse cx="44" cy="42" rx="12" ry="8" fill="#FFFFFF" opacity=".30" filter="url(#${blur})"/>
        <ellipse cx="60" cy="134" rx="34" ry="9" fill="#1A120A" opacity=".14" filter="url(#${soft})"/>
      </g>
      ${eyes}
      ${g.mouth ? `<path d="M${g.mouth[0] - 7} ${g.mouth[1]}q7 6 14 0" fill="none" stroke="#241C15" stroke-width="2.6" stroke-linecap="round" opacity=".62"/>` : ''}
      ${p.accessory ? `<g class="hit">${accessoryMarkup(p, g.eyes, pal)}</g>` : ''}
    </svg>`;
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
    const x = (r.width - w) / 2, y = (r.height - h) / 2;
    layerBox = { w, h, x, y };
    el.layer.style.width = w + 'px';
    el.layer.style.height = h + 'px';
    el.layer.style.left = x + 'px';
    el.layer.style.top = y + 'px';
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
    const f = (ROOMS[room] || ROOMS.studio).floor;
    return { x: clamp(x, f.x[0], f.x[1]), y: clamp(y, f.y[0], f.y[1]) };
  }

  function depthScale(y) {
    return clamp(0.78 + (y - 20) * 0.0040, 0.80, 1.12);
  }
  const GLYPH_TOP = { 'ㅂ': 28, 'ㅇ': 38, 'ㅁ': 28, 'ㅅ': 24, 'ㄱ': 28, 'ㄴ': 28, 'ㄷ': 28, 'ㄹ': 28, 'ㅎ': 18, 'ㅈ': 28, 'ㅊ': 14, 'ㅌ': 28, 'ㅍ': 28 };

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
    node.style.setProperty('--tagb', (218 - (GLYPH_TOP[p.glyph] || 30) * 1.40 + 10).toFixed(0) + 'px');
    node.innerHTML = `
      <div class="pickle__shadow"></div>
      <div class="pickle__halo"></div>
      <div class="pickle__art">${pickleSVG(p)}</div>
      <div class="pickle__tag"><i></i><span class="tt">${esc(p.status || '')}</span></div>
      <div class="pickle__name">${esc(p.name)} · ${esc(p.glyph)}</div>
      <div class="pickle__bubble"><b>${esc(p.name)}</b><span class="btxt"></span></div>`;
    return node;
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
    p.status = pick(ROOMS[room].statuses);
    p.task = pick(ROOMS[room].tasks);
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
    const spot = { x: rnd(f.x[0], f.x[1]), y: rnd(f.y[0], f.y[1]) };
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

    hit.addEventListener('dblclick', e => { e.stopPropagation(); say(p, pick((ROOMS[p.room] || ROOMS.studio).phrases)); });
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
        <span class="chip__glyph" style="--c:${HEX[p.color] || HEX.ink}">${esc(p.glyph)}</span>${esc(p.name)}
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
    $('#inspGlyph').textContent = p.glyph;
    $('#inspGlyph').style.setProperty('--c', HEX[p.color] || HEX.ink);
    $('#inspStatus').innerHTML = `<i></i><span>${esc(p.status || '대기 중')}</span>`;
    $('#inspStatus').style.setProperty('--accent', `var(--${room.accent})`);
    $('#inspRoom').textContent = room.ko;
    $('#inspTask').textContent = p.task || pick(room.tasks);
    $('#inspLast').textContent = '방금 전';
    $('#inspectorRoomNo').textContent = room.no;
    $('#portrait').innerHTML = pickleSVG(p);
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
      accessory: base.accessory, host: false, guest: true,
      x: 8, y: 92, room: 'lab', status: '막 도착했어요', task: '자리 잡는 중',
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
      moveTo(p, spot.x - 3, spot.y, { silent: true });
      say(p, '안녕하세요, 초대받고 왔어요.');
      renderGuestList();
    }, 480);
    toast(`${p.name} 피클을 불러왔어요`);
  }

  function persistGuests() {
    store.set('guests', state.pickles.filter(x => x.guest).map(x => ({
      name: x.name, glyph: x.glyph, color: x.color, role: x.role,
      accessory: x.accessory, x: x.x, y: x.y, id: x.id,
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
        <span class="glyphchip" style="--c:${HEX[p.color] || HEX.ink}">${esc(p.glyph)}</span>
        <span>${esc(p.name)} · ${esc(p.role)}</span>
        <button data-rm="${esc(p.id)}" title="내보내기">×</button>
      </div>`).join('');
    $$('#guestList [data-rm]').forEach(b => b.addEventListener('click', () => removeGuest(b.dataset.rm)));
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
        color: PALETTE[pr.color] ? pr.color : 'ink',
        accessory: pr.accessory || null, role: pr.role || '다른 기기의 피클',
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
        say(p, pick((ROOMS[p.room] || ROOMS.studio).phrases));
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
      status: pick(ROOMS[p.room].statuses),
      task: pick(ROOMS[p.room].tasks),
    }));
    const hostName = state.config.hostName;
    if (hostName) state.pickles[0].name = hostName;
    const saved = store.get('hostPos', null);
    if (saved && typeof saved.x === 'number') {
      Object.assign(state.pickles[0], {
        x: saved.x, y: saved.y, room: saved.room || 'studio',
        status: saved.status || state.pickles[0].status,
      });
    }
    const guests = store.get('guests', []);
    if (Array.isArray(guests)) {
      guests.forEach(g => {
        if (!g || !GLYPHS[g.glyph]) return;
        state.pickles.push({
          id: g.id || 'g' + Math.random().toString(36).slice(2),
          name: g.name || '게스트', glyph: g.glyph, color: PALETTE[g.color] ? g.color : 'ink',
          role: g.role || '게스트 피클', accessory: g.accessory || null, host: false, guest: true,
          x: typeof g.x === 'number' ? g.x : 30, y: typeof g.y === 'number' ? g.y : 60,
          room: g.room || zoneAt(g.x || 30, g.y || 60) || 'studio',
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

    logEvent('합동 비서실 오픈 · 피클 네 명이 자리에 앉았어요');
    setTimeout(() => { const h = state.pickles.find(p => p.host); if (h) say(h, '오늘은 제가 살롱 브리핑을 준비할게요.'); }, 2600);
    setTimeout(() => { const c = state.pickles.find(p => p.id === 'coral'); if (c) say(c, '안건 세 개, 보드에 올려뒀어요.'); }, 7600);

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

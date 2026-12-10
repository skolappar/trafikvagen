/* app.js – Trafikvägen. Trafikregler och säkert beteende i trafiken,
   samhällskunskap åk 1–3 (Lgr22 SH.1-3.1.5). Allt ritas i kod, ingen bildfil
   och ingen talsyntes – bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false, tur: 0 };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'overgang') ritaOvergang(w, h);
  else if (typ === 'nara') ritaNara(w, h);
  else ritaSynas(w, h);
}

function text(t, x, y, storlek, farg, justering, vikt) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = (vikt || 700) + ' ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* en enkel bil sedd från sidan */
function bil(x, y, s, farg, ljus) {
  ctx.save();
  ctx.fillStyle = farg || '#C4553F';
  ctx.beginPath();
  ctx.roundRect(x - s * 0.5, y - s * 0.20, s, s * 0.26, s * 0.06); ctx.fill();
  ctx.beginPath();
  ctx.roundRect(x - s * 0.28, y - s * 0.40, s * 0.52, s * 0.22, s * 0.06); ctx.fill();
  ctx.fillStyle = '#EAF2F6';
  ctx.beginPath();
  ctx.roundRect(x - s * 0.22, y - s * 0.36, s * 0.42, s * 0.15, s * 0.03); ctx.fill();
  ctx.fillStyle = '#3B3B3B';
  [-0.28, 0.28].forEach(function (p) {
    ctx.beginPath(); ctx.arc(x + p * s, y + s * 0.06, s * 0.075, 0, Math.PI * 2); ctx.fill();
  });
  if (ljus) {
    ctx.fillStyle = 'rgba(255,240,180,.85)';
    ctx.beginPath();
    ctx.moveTo(x - s * 0.5, y - s * 0.12);
    ctx.lineTo(x - s * 1.15, y - s * 0.30);
    ctx.lineTo(x - s * 1.15, y + s * 0.10);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* Nivå 1: gata med övergångsställe, trafikljus med grön gubbe och en bil som stannat. */
function ritaOvergang(w, h) {
  const vag = h * 0.52;
  ctx.fillStyle = '#EDE6DA'; ctx.fillRect(0, 0, w, h);
  /* himmel och hus */
  ctx.fillStyle = '#CFE0E8'; ctx.fillRect(0, 0, w, vag);
  ctx.fillStyle = '#D8C6B0';
  ctx.beginPath(); ctx.roundRect(w * 0.04, h * 0.10, w * 0.20, vag - h * 0.10, 6); ctx.fill();
  ctx.beginPath(); ctx.roundRect(w * 0.78, h * 0.16, w * 0.18, vag - h * 0.16, 6); ctx.fill();
  ctx.fillStyle = '#F6F1E8';
  for (let r = 0; r < 3; r += 1) for (let c = 0; c < 3; c += 1) {
    ctx.fillRect(w * 0.07 + c * w * 0.06, h * 0.16 + r * h * 0.10, w * 0.035, h * 0.06);
    ctx.fillRect(w * 0.81 + c * w * 0.05, h * 0.22 + r * h * 0.10, w * 0.030, h * 0.06);
  }
  /* körbana */
  ctx.fillStyle = '#5D5B57'; ctx.fillRect(0, vag, w, h - vag);
  ctx.fillStyle = '#EFE7D6';
  for (let k = 0; k < 9; k += 1) {
    ctx.fillRect(w * 0.06 + k * w * 0.105, vag + (h - vag) * 0.20, w * 0.055, (h - vag) * 0.60);
  }
  /* trottoarkant */
  ctx.fillStyle = '#C9C2B4'; ctx.fillRect(0, vag - 6, w, 6);
  ctx.fillRect(0, h - 8, w, 8);
  /* trafikljus */
  const lx = w * 0.60, ly = vag - h * 0.06, ls = Math.min(w * 0.045, 44);
  ctx.fillStyle = '#4A4A48';
  ctx.beginPath(); ctx.roundRect(lx - ls * 0.5, ly - ls * 2.4, ls, ls * 2.6, ls * 0.18); ctx.fill();
  ctx.fillStyle = '#7A3A32';
  ctx.beginPath(); ctx.arc(lx, ly - ls * 1.9, ls * 0.28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4E9C63';
  ctx.beginPath(); ctx.arc(lx, ly - ls * 1.05, ls * 0.28, 0, Math.PI * 2); ctx.fill();
  /* liten gubbe i grönt ljus */
  ctx.fillStyle = '#EAF6EE';
  ctx.beginPath(); ctx.arc(lx, ly - ls * 1.22, ls * 0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(lx - ls * 0.06, ly - ls * 1.10, ls * 0.12, ls * 0.22);
  /* bil som står stilla före övergångsstället */
  bil(w * 0.30, vag + (h - vag) * 0.30, Math.min(w * 0.26, 210), '#3E6B85', false);
  /* bromsljus */
  ctx.fillStyle = '#D2553F';
  ctx.beginPath(); ctx.arc(w * 0.30 + Math.min(w * 0.26, 210) * 0.46, vag + (h - vag) * 0.30 - Math.min(w * 0.26, 210) * 0.10, 4, 0, Math.PI * 2); ctx.fill();
  text('övergångsställe', w * 0.78, vag + (h - vag) * 0.80, Math.min(w * 0.020, 16), '#EFE7D6');
  text('Över gatan', w / 2, h * 0.06, Math.min(w * 0.028, 22), '#2C2A26');
}

/* Nivå 2: trottoar med staket, boll på körbanan och två parkerade bilar. */
function ritaNara(w, h) {
  const vag = h * 0.50;
  ctx.fillStyle = '#DDE9DC'; ctx.fillRect(0, 0, w, vag);
  /* husrad */
  ctx.fillStyle = '#D8C6B0';
  ctx.beginPath(); ctx.roundRect(w * 0.02, h * 0.10, w * 0.34, vag - h * 0.10, 6); ctx.fill();
  ctx.beginPath(); ctx.roundRect(w * 0.62, h * 0.14, w * 0.30, vag - h * 0.14, 6); ctx.fill();
  ctx.fillStyle = '#F6F1E8';
  for (let c = 0; c < 4; c += 1) ctx.fillRect(w * 0.05 + c * w * 0.075, h * 0.18, w * 0.042, h * 0.08);
  for (let c = 0; c < 3; c += 1) ctx.fillRect(w * 0.66 + c * w * 0.075, h * 0.22, w * 0.042, h * 0.08);
  /* träd */
  ctx.fillStyle = '#6E8B57';
  ctx.beginPath(); ctx.arc(w * 0.53, h * 0.26, Math.min(w * 0.045, 44), 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7A5A3A';
  ctx.fillRect(w * 0.523, h * 0.26, w * 0.012, vag - h * 0.26);
  /* trottoar */
  ctx.fillStyle = '#CFC7B7'; ctx.fillRect(0, vag - h * 0.10, w, h * 0.10);
  ctx.fillStyle = '#B9B1A2'; ctx.fillRect(0, vag - h * 0.10, w, 3);
  /* körbana */
  ctx.fillStyle = '#5D5B57'; ctx.fillRect(0, vag, w, h - vag);
  ctx.fillStyle = '#EFE7D6';
  for (let k = 0; k < 8; k += 1) ctx.fillRect(w * 0.08 + k * w * 0.115, vag + (h - vag) * 0.45, w * 0.06, 5);
  /* två parkerade bilar vid kanten */
  bil(w * 0.20, vag + (h - vag) * 0.16, Math.min(w * 0.22, 175), '#8A8F94', false);
  bil(w * 0.44, vag + (h - vag) * 0.16, Math.min(w * 0.22, 175), '#6E7F4E', false);
  /* bollen på körbanan */
  const bx = w * 0.70, by = vag + (h - vag) * 0.62, br = Math.min(w * 0.035, 34);
  ctx.fillStyle = '#E8B94A';
  ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#B98C22'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(bx, by, br * 0.55, 0.6, 3.0); ctx.stroke();
  text('bollen rullar ut', bx, by + br + Math.min(w * 0.026, 20), Math.min(w * 0.020, 16), '#EFE7D6');
  text('Nära vägen', w / 2, h * 0.06, Math.min(w * 0.028, 22), '#2C2A26');
}

/* Nivå 3: mörk väg, bilens halvljus, reflex som lyser och en cykel med lyse. */
function ritaSynas(w, h) {
  ctx.fillStyle = '#2E3A4A'; ctx.fillRect(0, 0, w, h);
  /* stjärnor */
  ctx.fillStyle = '#D8E2EC';
  [[0.12, 0.14], [0.34, 0.09], [0.58, 0.16], [0.86, 0.10]].forEach(function (p) {
    ctx.beginPath(); ctx.arc(w * p[0], h * p[1], 2.4, 0, Math.PI * 2); ctx.fill();
  });
  const vag = h * 0.56;
  ctx.fillStyle = '#3C4048'; ctx.fillRect(0, vag, w, h - vag);
  ctx.fillStyle = '#C9C4B6';
  for (let k = 0; k < 8; k += 1) ctx.fillRect(w * 0.07 + k * w * 0.115, vag + (h - vag) * 0.62, w * 0.055, 5);
  /* bil med halvljus från vänster */
  bil(w * 0.18, vag + (h - vag) * 0.34, Math.min(w * 0.26, 210), '#8C4A3E', true);
  /* ljusstråle mot reflexen */
  ctx.fillStyle = 'rgba(255,240,180,.16)';
  ctx.beginPath();
  ctx.moveTo(w * 0.06, vag + (h - vag) * 0.26);
  ctx.lineTo(w * 0.70, vag - h * 0.04);
  ctx.lineTo(w * 0.70, vag + (h - vag) * 0.52);
  ctx.closePath(); ctx.fill();
  /* barn med reflex, liten figur */
  const kx = w * 0.68, ky = vag + (h - vag) * 0.26;
  ctx.fillStyle = '#E9E3D8';
  ctx.beginPath(); ctx.arc(kx, ky - 20, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.roundRect(kx - 8, ky - 10, 16, 30, 6); ctx.fill();
  /* reflex som lyser */
  ctx.fillStyle = '#FFF3B0';
  ctx.beginPath(); ctx.arc(kx - 2, ky + 22, 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,243,176,.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(kx - 2, ky + 22, 11, 0, Math.PI * 2); ctx.stroke();
  text('reflex', kx - 2, ky + 46, Math.min(w * 0.020, 16), '#FFF3B0');
  /* cykel med lyse till höger */
  const cx = w * 0.90, cy = h - 16;
  ctx.strokeStyle = '#E9E3D8'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx - 22, cy, 12, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx + 22, cy, 12, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - 22, cy); ctx.lineTo(cx, cy - 16); ctx.lineTo(cx + 22, cy); ctx.stroke();
  ctx.fillStyle = '#FFF3B0';
  ctx.beginPath(); ctx.arc(cx + 30, cy - 16, 4.5, 0, Math.PI * 2); ctx.fill();
  text('Synas i trafiken', w / 2, h * 0.06, Math.min(w * 0.028, 22), '#E9E3D8');
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false; S.tur++;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    vidareNarRostenTystnat(2400);
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  vidareNarRostenTystnat(2800);
}

/* vidare först när rösten har läst klart – och bara om barnet är kvar på samma uppgift */
function vidareNarRostenTystnat(paus) {
  const tur = S.tur;
  setTimeout(function () {
    window.__rostNar(function () { if (S.klar && S.tur === tur && $('#ruta').hidden) stegaVidare(); });
  }, paus);
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();

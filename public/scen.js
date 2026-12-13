/* scen.js – Trafikvägen's pictures, one per question, drawn in code.
   The street is seen from the side: houses at the back, the far pavement, the road (traffic on the
   right: cars going right use the near lane), the near pavement where Kotten stands.
   Kotten is the official figure (kotten/*.svg), drawn into the canvas as the child in the picture. */
(function () {
'use strict';

const C = {
  himmel: '#CFE0E8', hus: '#D8C6B0', husMork: '#C7B39B', fonster: '#F6F1E8', tak: '#B88E6A',
  trottoar: '#D3CBBB', kant: '#B3AB9C', vag: '#5D5B57', linje: '#EFE7D6', gras: '#A9C98A', grasMork: '#8DB36E',
  natt: '#2B3646', nattVag: '#3A3E46', nattTrottoar: '#4A4E55',
};
let ctx, W, H;

function rr(x, y, w, h, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); }
function circle(x, y, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }

/* the street's bands, as y values */
function band(opts) {
  const o = opts || {};
  const hus = H * (o.hus || 0.40), fjarr = H * (o.fjarr || 0.47), vag = H * (o.vag || 0.79);
  return { hus, fjarr, vag, nara: H, mittlinje: (fjarr + vag) / 2, narFil: fjarr + (vag - fjarr) * 0.72, fjarrFil: fjarr + (vag - fjarr) * 0.40 };
}
const kotteH = () => Math.max(56, Math.min(H * 0.27, 150));

function husrad(b, natt) {
  ctx.fillStyle = natt ? C.natt : C.himmel; ctx.fillRect(0, 0, W, b.hus);
  const hus = [[0.02, 0.30, 0.16], [0.21, 0.18, 0.18], [0.66, 0.24, 0.15], [0.84, 0.14, 0.15]];
  hus.forEach(function (h, i) {
    const x = W * h[0], top = b.hus * h[1] + H * 0.04, bw = W * h[2];
    rr(x, top, bw, b.hus - top + 2, 4, natt ? '#3A4556' : (i % 2 ? C.husMork : C.hus));
    const cols = 3, rows = Math.max(1, Math.floor((b.hus - top - 20) / 44));
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      ctx.fillStyle = natt ? ((r + c + i) % 3 ? '#4A5568' : '#E9D58A') : C.fonster;
      ctx.fillRect(x + bw * (0.14 + c * 0.28), top + 14 + r * 44, bw * 0.16, 24);
    }
  });
  if (natt) [[0.12, 0.10], [0.36, 0.06], [0.52, 0.14], [0.78, 0.08], [0.93, 0.16]].forEach(function (p) { circle(W * p[0], H * p[1], 2.2, '#D8E2EC'); });
}

function gata(b, natt) {
  husrad(b, natt);
  ctx.fillStyle = natt ? C.nattTrottoar : C.trottoar; ctx.fillRect(0, b.hus, W, b.fjarr - b.hus);
  ctx.fillStyle = natt ? C.nattVag : C.vag; ctx.fillRect(0, b.fjarr, W, b.vag - b.fjarr);
  ctx.fillStyle = natt ? C.nattTrottoar : C.trottoar; ctx.fillRect(0, b.vag, W, H - b.vag);
  ctx.fillStyle = C.kant; ctx.fillRect(0, b.fjarr - 3, W, 3); ctx.fillRect(0, b.vag, W, 4);
  /* dashed centre line */
  ctx.fillStyle = natt ? '#8D8A82' : C.linje;
  for (let x = W * 0.02; x < W; x += W * 0.10) ctx.fillRect(x, b.mittlinje - 2, W * 0.05, 4);
}

/* zebra crossing: stripes run with the traffic, so seen from the side they are bars stacked
   from the far kerb to the near one */
function overgang(b, x0, x1) {
  ctx.fillStyle = C.vag; ctx.fillRect(x0 - 4, b.fjarr, x1 - x0 + 8, b.vag - b.fjarr);
  const n = 5, gap = (b.vag - b.fjarr) / (2 * n + 1);
  for (let i = 0; i < n; i++) rr(x0, b.fjarr + gap * (1 + 2 * i), x1 - x0, gap, 2, '#F4EFE4');
}

/* a car seen from the side; y is where the wheels touch the road; dir 1 faces right */
function bil(x, y, s, farg, dir, o) {
  o = o || {};
  const d = dir || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(d, 1);
  if (o.ljus) {                          /* low beam ahead of the car */
    const g = ctx.createLinearGradient(s * 0.5, 0, s * (0.5 + o.ljus), 0);
    g.addColorStop(0, 'rgba(255,240,180,.55)'); g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = g; ctx.beginPath();
    ctx.moveTo(s * 0.48, -s * 0.17); ctx.lineTo(s * (0.5 + o.ljus), -s * 0.30); ctx.lineTo(s * (0.5 + o.ljus), s * 0.06); ctx.closePath(); ctx.fill();
  }
  rr(-s * 0.5, -s * 0.30, s, s * 0.22, s * 0.07, farg);                 /* body */
  ctx.fillStyle = farg; ctx.beginPath();                                /* cabin, toward the back */
  ctx.moveTo(-s * 0.34, -s * 0.29); ctx.lineTo(-s * 0.26, -s * 0.50); ctx.lineTo(s * 0.12, -s * 0.50); ctx.lineTo(s * 0.26, -s * 0.29); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#DCEAF1'; ctx.beginPath();                           /* windows */
  ctx.moveTo(-s * 0.29, -s * 0.31); ctx.lineTo(-s * 0.23, -s * 0.46); ctx.lineTo(-s * 0.08, -s * 0.46); ctx.lineTo(-s * 0.08, -s * 0.31); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-s * 0.04, -s * 0.31); ctx.lineTo(-s * 0.04, -s * 0.46); ctx.lineTo(s * 0.10, -s * 0.46); ctx.lineTo(s * 0.21, -s * 0.31); ctx.closePath(); ctx.fill();
  if (o.forare) {                                                       /* the driver, looking out */
    circle(s * 0.04, -s * 0.385, s * 0.045, '#E2B48F');
    rr(-s * 0.005, -s * 0.345, s * 0.09, s * 0.04, s * 0.015, '#4C6A8A');
  }
  circle(s * 0.47, -s * 0.22, s * 0.035, o.ljus ? '#FFF4C2' : '#F3E3A6');  /* headlight */
  rr(-s * 0.5, -s * 0.25, s * 0.035, s * 0.07, 2, '#C8473A');              /* rear light */
  [-0.29, 0.29].forEach(function (p) { circle(p * s, -s * 0.08, s * 0.085, '#2F2F2F'); circle(p * s, -s * 0.08, s * 0.035, '#9A9A9A'); });
  ctx.restore();
}

function buss(x, y, s, dir) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir || 1, 1);
  rr(-s * 0.5, -s * 0.36, s, s * 0.30, s * 0.03, '#C9573F');
  for (let i = 0; i < 6; i++) rr(-s * 0.46 + i * s * 0.135, -s * 0.33, s * 0.10, s * 0.10, 3, '#DCEAF1');
  rr(s * 0.40, -s * 0.33, s * 0.08, s * 0.24, 3, '#DCEAF1');            /* front window */
  rr(s * 0.24, -s * 0.21, s * 0.08, s * 0.15, 2, '#E9D9C0');            /* door */
  [-0.33, 0.30].forEach(function (p) { circle(p * s, -s * 0.06, s * 0.055, '#2F2F2F'); circle(p * s, -s * 0.06, s * 0.022, '#9A9A9A'); });
  ctx.restore();
}

function hallplats(x, yMark, hgt) {
  ctx.fillStyle = '#7C7C7C'; ctx.fillRect(x - 3, yMark - hgt, 6, hgt);
  rr(x - hgt * 0.17, yMark - hgt * 1.05, hgt * 0.34, hgt * 0.30, 4, '#2A64B0');
  rr(x - hgt * 0.11, yMark - hgt * 0.98, hgt * 0.22, hgt * 0.13, 3, '#fff');
  circle(x - hgt * 0.06, yMark - hgt * 0.83, hgt * 0.025, '#fff'); circle(x + hgt * 0.06, yMark - hgt * 0.83, hgt * 0.025, '#fff');
}

/* pedestrian signal on a pole: red man on top, green man below; `lit` is 'rod' or 'gron' */
function gubbe(x, y, s, farg, gar) {
  ctx.fillStyle = farg; ctx.strokeStyle = farg; ctx.lineCap = 'round';
  circle(x, y - s * 0.34, s * 0.11, farg);
  ctx.lineWidth = s * 0.13;
  ctx.beginPath(); ctx.moveTo(x, y - s * 0.20); ctx.lineTo(x + (gar ? s * 0.03 : 0), y + s * 0.06); ctx.stroke();
  ctx.lineWidth = s * 0.09;
  if (gar) {
    ctx.beginPath(); ctx.moveTo(x + s * 0.03, y + s * 0.05); ctx.lineTo(x + s * 0.17, y + s * 0.36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s * 0.02, y + s * 0.05); ctx.lineTo(x - s * 0.14, y + s * 0.36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - s * 0.15); ctx.lineTo(x + s * 0.15, y + s * 0.02); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - s * 0.15); ctx.lineTo(x - s * 0.13, y - s * 0.01); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(x - s * 0.04, y + s * 0.05); ctx.lineTo(x - s * 0.05, y + s * 0.36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s * 0.04, y + s * 0.05); ctx.lineTo(x + s * 0.05, y + s * 0.36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - s * 0.08, y - s * 0.16); ctx.lineTo(x - s * 0.10, y + s * 0.04); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s * 0.08, y - s * 0.16); ctx.lineTo(x + s * 0.10, y + s * 0.04); ctx.stroke();
  }
}
function trafikljus(x, yFoot, lit) {
  const s = Math.max(30, Math.min(H * 0.10, 52)), top = yFoot - H * 0.40;
  ctx.fillStyle = '#6E6E6E'; ctx.fillRect(x - 3, top + s * 2, 6, yFoot - top - s * 2);
  rr(x - s * 0.55, top, s * 1.1, s * 2.2, s * 0.18, '#3E3E3C');
  rr(x - s * 0.42, top + s * 0.12, s * 0.84, s * 0.92, s * 0.12, lit === 'rod' ? '#4A1E1A' : '#2A2A28');
  rr(x - s * 0.42, top + s * 1.16, s * 0.84, s * 0.92, s * 0.12, lit === 'gron' ? '#173A24' : '#2A2A28');
  gubbe(x, top + s * 0.56, s * 0.8, lit === 'rod' ? '#FF5A48' : '#5A2E2A', false);
  gubbe(x, top + s * 1.60, s * 0.8, lit === 'gron' ? '#5BE38A' : '#24452F', true);
}

/* Kotten, the official figure; `feet` is where it stands */
function kotten(img, x, feet, h, o) {
  o = o || {};
  if (!img || !img.complete || !img.naturalWidth) return;
  ctx.save();
  if (o.mork) ctx.globalAlpha = 0.28;
  ctx.translate(x, 0);
  if (o.vand) ctx.scale(-1, 1);
  ctx.drawImage(img, -h / 2, feet - h * 0.97, h, h);
  ctx.restore();
  if (o.hjalm) {
    ctx.fillStyle = '#2F8FCE'; ctx.beginPath();
    ctx.ellipse(x, feet - h * 0.80, h * 0.22, h * 0.17, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(x - h * 0.24, feet - h * 0.81, h * 0.48, h * 0.035);
  }
}
/* a reflector hanging at Kotten's side, at knee height */
function reflex(x, y, r, glow) {
  ctx.strokeStyle = '#C9C2B0'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - r * 2.4); ctx.lineTo(x, y - r); ctx.stroke();
  if (glow) {
    const g = ctx.createRadialGradient(x, y, r, x, y, r * 4);
    g.addColorStop(0, 'rgba(255,246,190,.85)'); g.addColorStop(1, 'rgba(255,246,190,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, Math.PI * 2); ctx.fill();
  }
  circle(x, y, r, glow ? '#FFF7C8' : '#E7DCA8');
  ctx.strokeStyle = glow ? '#FFFFFF' : '#B8AC78'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(x, y, r * 0.6, 0, Math.PI * 2); ctx.stroke();
}

function cykel(x, y, s, o) {
  o = o || {};
  const r = s * 0.22;
  ctx.strokeStyle = o.natt ? '#C9C4B6' : '#3B3B3B'; ctx.lineWidth = Math.max(2.5, s * 0.03); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.arc(x - s * 0.36, y - r, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + s * 0.36, y - r, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#2F7D9E'; ctx.lineWidth = Math.max(3, s * 0.04);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.36, y - r); ctx.lineTo(x - s * 0.04, y - r); ctx.lineTo(x + s * 0.24, y - r - s * 0.30);
  ctx.lineTo(x - s * 0.14, y - r - s * 0.30); ctx.lineTo(x - s * 0.04, y - r); ctx.moveTo(x - s * 0.14, y - r - s * 0.30);
  ctx.lineTo(x - s * 0.36, y - r); ctx.moveTo(x + s * 0.36, y - r); ctx.lineTo(x + s * 0.22, y - r - s * 0.40);
  ctx.moveTo(x - s * 0.17, y - r - s * 0.36); ctx.lineTo(x - s * 0.11, y - r - s * 0.30); ctx.stroke();
  rr(x - s * 0.26, y - r - s * 0.40, s * 0.18, s * 0.05, 3, '#3B3B3B');          /* saddle */
  if (o.lyse) {
    const fx = x + s * 0.27, fy = y - r - s * 0.36;
    const g = ctx.createLinearGradient(fx, 0, fx + s * 1.3, 0);
    g.addColorStop(0, 'rgba(255,246,200,.6)'); g.addColorStop(1, 'rgba(255,246,200,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + s * 1.3, fy - s * 0.18); ctx.lineTo(fx + s * 1.3, fy + s * 0.34); ctx.closePath(); ctx.fill();
    circle(fx, fy, s * 0.045, '#FFFBE0');
    const bg = ctx.createRadialGradient(x - s * 0.40, y - r - s * 0.30, 1, x - s * 0.40, y - r - s * 0.30, s * 0.14);
    bg.addColorStop(0, 'rgba(255,80,60,.9)'); bg.addColorStop(1, 'rgba(255,80,60,0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(x - s * 0.40, y - r - s * 0.30, s * 0.14, 0, Math.PI * 2); ctx.fill();
  }
  return { sadelX: x - s * 0.17, sadelY: y - r - s * 0.40 };
}

function lekplats(x, y, s) {
  /* swing */
  ctx.strokeStyle = '#B5552F'; ctx.lineWidth = Math.max(4, s * 0.04); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * 0.5, y); ctx.lineTo(x - s * 0.36, y - s * 0.8); ctx.lineTo(x + s * 0.02, y - s * 0.8); ctx.lineTo(x + s * 0.16, y); ctx.stroke();
  ctx.strokeStyle = '#555'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - s * 0.25, y - s * 0.8); ctx.lineTo(x - s * 0.25, y - s * 0.28); ctx.moveTo(x - s * 0.09, y - s * 0.8); ctx.lineTo(x - s * 0.09, y - s * 0.28); ctx.stroke();
  rr(x - s * 0.29, y - s * 0.30, s * 0.24, s * 0.05, 3, '#E2A93B');
  /* slide */
  ctx.strokeStyle = '#3F7FB5'; ctx.lineWidth = Math.max(4, s * 0.04);
  ctx.beginPath(); ctx.moveTo(x + s * 0.45, y); ctx.lineTo(x + s * 0.45, y - s * 0.6); ctx.moveTo(x + s * 0.60, y); ctx.lineTo(x + s * 0.60, y - s * 0.6); ctx.stroke();
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + s * 0.45, y - s * 0.12 * i); ctx.lineTo(x + s * 0.60, y - s * 0.12 * i); ctx.stroke(); }
  ctx.strokeStyle = '#E2A93B'; ctx.lineWidth = Math.max(8, s * 0.08);
  ctx.beginPath(); ctx.moveTo(x + s * 0.60, y - s * 0.6); ctx.quadraticCurveTo(x + s * 0.9, y - s * 0.5, x + s * 1.05, y - s * 0.04); ctx.stroke();
}
function staket(y0, h) {
  ctx.fillStyle = '#F2EEE6';
  ctx.fillRect(0, y0 + h * 0.25, W, 5); ctx.fillRect(0, y0 + h * 0.65, W, 5);
  for (let x = 6; x < W; x += 22) rr(x, y0, 9, h, 3, '#F2EEE6');
}
function boll(x, y, r) {
  circle(x, y, r, '#E8B94A');
  ctx.strokeStyle = '#B98C22'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0.6, 3.0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 1.9, y + r * 0.2); ctx.lineTo(x - r * 1.3, y + r * 0.2); ctx.moveTo(x - r * 2.1, y - r * 0.3); ctx.lineTo(x - r * 1.4, y - r * 0.3); ctx.stroke();
}
function lantvag() {
  const b = { hus: H * 0.40, fjarr: H * 0.52, vag: H * 0.76 };
  b.narFil = b.fjarr + (b.vag - b.fjarr) * 0.75;
  ctx.fillStyle = C.himmel; ctx.fillRect(0, 0, W, b.hus);
  ctx.fillStyle = '#B9D2A0'; ctx.beginPath(); ctx.moveTo(0, b.hus); ctx.quadraticCurveTo(W * 0.3, b.hus - H * 0.12, W * 0.6, b.hus); ctx.quadraticCurveTo(W * 0.8, b.hus - H * 0.08, W, b.hus); ctx.fill();
  ctx.fillStyle = C.gras; ctx.fillRect(0, b.hus, W, b.fjarr - b.hus);
  [[0.12, 0.9], [0.30, 1.1], [0.84, 1]].forEach(function (t) {
    const x = W * t[0], r = H * 0.07 * t[1];
    ctx.fillStyle = '#7A5A3A'; ctx.fillRect(x - 4, b.fjarr - r * 1.4, 8, r * 1.4);
    circle(x, b.fjarr - r * 1.7, r, '#6E9A57');
  });
  ctx.fillStyle = C.vag; ctx.fillRect(0, b.fjarr, W, b.vag - b.fjarr);
  ctx.fillStyle = C.linje; ctx.fillRect(0, b.vag - 6, W, 3); ctx.fillRect(0, b.fjarr + 3, W, 3);
  ctx.fillStyle = C.grasMork; ctx.fillRect(0, b.vag, W, H - b.vag);
  return b;
}

/* ---------- the pictures ---------- */
const SCENER = {
  /* level 1 – crossing the street */
  overgang(k) {
    const b = band(); gata(b);
    const x0 = W * 0.58, x1 = W * 0.72;
    overgang(b, x0, x1);
    const s = Math.min(W * 0.24, 230);
    bil(x0 - W * 0.03 - s * 0.5, b.narFil + s * 0.10, s, '#3E6B85', 1);
    trafikljus(x1 + W * 0.05, H * 0.93, 'gron');
    kotten(k, (x0 + x1) / 2, H * 0.96, kotteH());
  },
  titta(k) {
    const b = band(); gata(b);
    const x0 = W * 0.44, x1 = W * 0.58;
    overgang(b, x0, x1);
    const s = Math.min(W * 0.18, 170);
    bil(W * 0.10, b.narFil + s * 0.10, s, '#7B8B4A', 1);
    bil(W * 0.90, b.fjarrFil + s * 0.10, s * 0.92, '#A0563F', -1);
    kotten(k, (x0 + x1) / 2, H * 0.96, kotteH());
  },
  stannat(k) {
    const b = band(); gata(b);
    const x0 = W * 0.52, x1 = W * 0.66;
    overgang(b, x0, x1);
    const s = Math.min(W * 0.28, 260);
    bil(x0 - W * 0.025 - s * 0.5, b.narFil + s * 0.10, s, '#3E6B85', 1, { forare: true });
    kotten(k, (x0 + x1) / 2 + W * 0.02, H * 0.96, kotteH());
  },
  rod(k) {
    const b = band(); gata(b);
    const x0 = W * 0.42, x1 = W * 0.56;
    overgang(b, x0, x1);
    const s = Math.min(W * 0.22, 210);
    bil(x1 + W * 0.17 + s * 0.5, b.fjarrFil + s * 0.10, s, '#A0563F', -1);
    trafikljus(x1 + W * 0.05, H * 0.93, 'rod');
    kotten(k, (x0 + x1) / 2, H * 0.96, kotteH());
  },
  buss(k) {
    const b = band(); gata(b);
    overgang(b, W * 0.74, W * 0.86);
    const s = Math.min(W * 0.44, 420);
    buss(W * 0.08 + s * 0.5, b.narFil + s * 0.07, s, 1);
    hallplats(W * 0.06, H * 0.92, H * 0.30);
    bil(W * 0.90, b.fjarrFil + 20, Math.min(W * 0.17, 160), '#7B8B4A', -1);
    kotten(k, W * 0.08 + s + W * 0.07, H * 0.96, kotteH());
  },
  /* level 2 – near the road */
  boll(k) {
    const b = band(); gata(b);
    const s = Math.min(W * 0.22, 210);
    bil(W * 0.13, b.narFil + s * 0.10, s, '#8A8F94', 1);
    boll(W * 0.58, b.narFil, Math.max(14, H * 0.045));
    kotten(k, W * 0.70, H * 0.96, kotteH());
  },
  trottoar(k) {
    const b = band({ vag: 0.70 }); gata(b);
    const s = Math.min(W * 0.22, 210);
    bil(W * 0.70, b.narFil + s * 0.10, s, '#6E7F4E', 1);
    bil(W * 0.25, b.fjarrFil + s * 0.08, s * 0.9, '#A0563F', -1);
    kotten(k, W * 0.40, H * 0.97, kotteH());
  },
  utan(k) {
    const b = lantvag();
    const s = Math.min(W * 0.20, 190);
    bil(W * 0.18, b.narFil + s * 0.10, s, '#3E6B85', 1);
    kotten(k, W * 0.66, b.vag + H * 0.04, kotteH(), { vand: true });
  },
  lek(k) {
    const b = band({ hus: 0.28, fjarr: 0.32, vag: 0.46 }); gata(b);
    bil(W * 0.30, b.narFil + 12, Math.min(W * 0.14, 130), '#A0563F', 1);
    ctx.fillStyle = C.gras; ctx.fillRect(0, b.vag + 4, W, H - b.vag);
    staket(b.vag + 8, H * 0.08);
    lekplats(W * 0.22, H * 0.93, Math.min(H * 0.45, W * 0.30));
    kotten(k, W * 0.74, H * 0.96, kotteH());
  },
  mellan(k) {
    const b = band(); gata(b);
    const s = Math.min(W * 0.26, 240), y = b.narFil + s * 0.10;
    const gap = Math.max(kotteH() * 0.75, W * 0.10);
    const xa = W * 0.30, xb = xa + s + gap;
    bil(xa, y, s, '#8A8F94', 1);
    kotten(k, xa + s / 2 + gap / 2, y + 4, kotteH() * 0.85);
    bil(xb, y, s, '#6E7F4E', 1);
    bil(W * 0.92, b.fjarrFil + 18, s * 0.8, '#A0563F', -1);
  },
  /* level 3 – being seen */
  reflex(k) {
    const b = band(); gata(b, true);
    const s = Math.min(W * 0.22, 210);
    bil(W * 0.12, b.narFil + s * 0.10, s, '#8C4A3E', 1, { ljus: 3.4 });
    const kh = kotteH(), kx = W * 0.80;
    kotten(k, kx, H * 0.96, kh);
    reflex(kx + kh * 0.36, H * 0.96 - kh * 0.22, Math.max(6, kh * 0.07), true);
  },
  morker(k) {
    const b = band(); gata(b, true);
    const s = Math.min(W * 0.22, 210);
    bil(W * 0.12, b.narFil + s * 0.10, s, '#8C4A3E', 1, { ljus: 1.6 });
    kotten(k, W * 0.80, H * 0.96, kotteH(), { mork: true });
  },
  knan(k) {
    const b = band({ vag: 0.66 }); gata(b, true);
    const s = Math.min(W * 0.20, 190);
    bil(W * 0.12, b.narFil + s * 0.10, s, '#8C4A3E', 1, { ljus: 3.0 });
    const kh = Math.max(80, Math.min(H * 0.40, 220)), kx = W * 0.72;
    kotten(k, kx, H * 0.97, kh);
    reflex(kx + kh * 0.36, H * 0.97 - kh * 0.22, Math.max(7, kh * 0.06), true);
  },
  cykel(k) {
    const b = band(); gata(b, true);
    const s = Math.max(110, Math.min(W * 0.22, 220));
    const at = cykel(W * 0.40, b.narFil + s * 0.04, s, { natt: true, lyse: true });
    const kh = s * 0.72;
    kotten(k, at.sadelX + s * 0.04, at.sadelY + kh * 0.22, kh);
  },
  hjalm(k) {
    const b = band(); gata(b);
    ctx.fillStyle = '#B98872'; ctx.fillRect(0, b.vag + 4, W, (H - b.vag) * 0.75);    /* cycle path */
    ctx.fillStyle = '#F4EFE4'; for (let x = W * 0.04; x < W; x += W * 0.09) ctx.fillRect(x, b.vag + 4 + (H - b.vag) * 0.36, W * 0.04, 3);
    const s = Math.max(110, Math.min(W * 0.24, 230));
    const at = cykel(W * 0.48, H * 0.96, s);
    const kh = s * 0.72, kx = at.sadelX + s * 0.04;
    kotten(k, kx, at.sadelY + kh * 0.22, kh, { hjalm: true });
  },
};

window.TV_SCEN = {
  rita(c, w, h, typ, img) {
    ctx = c; W = w; H = h;
    ctx.clearRect(0, 0, w, h);
    (SCENER[typ] || SCENER.overgang)(img);
  },
  typer: Object.keys(SCENER),
};
})();

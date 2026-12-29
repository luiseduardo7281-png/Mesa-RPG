// Mesa de RPG – servidor (Node.js + WebSocket). Regras de teste: Ordem Paranormal II (playtest) e RPG Universus.
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const { presets, STD, CREATURES } = require('./chars');
const U = require('./universus');

const PORT = process.env.PORT || 3000;
const BUILD = '2026-12-29.3';   // aparece no topo do site: confirma qual versão está rodando
const GM_PASSWORD = process.env.GM_PASSWORD || 'mestre';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const SYSF = { ordem: { file: path.join(DATA_DIR, 'state.json'), docs: path.join(DATA_DIR, 'docs') }, universus: { file: path.join(DATA_DIR, 'state-universus.json'), docs: path.join(DATA_DIR, 'docs-universus') } };
const DEF_COLS = 22, DEF_ROWS = 14, VER = 4;
const ATTR = { Acrobacia:0, Animais:2, Aptidão:1, Atletismo:0, Bruxaria:1, Carisma:2, Crime:0, Disciplina:2, Enganação:2, Furtividade:0, Inspecionar:1, Intimidar:2, Intuição:2, Luta:0, Máquinas:1, Medicina:1, Ocultismo:1, Ofício:1, Percepção:1, Persuasão:2, Pesquisar:1, Pontaria:0, Sobrevivência:1, Tecnologia:1, Vigor:0 };
const STEPS = [4,6,8,10,12], FACES = [4,6,8,10,12,20], CL = ['executor','vigilante','analista'];
const base = n => String(n).replace(/\s*\(.*\)\s*/, '').trim();
const attrOf = n => ATTR[base(n)] ?? 1;
const clamp = (v, a, b) => Math.max(a, Math.min(b, Math.trunc(Number(v)) || 0));
const face = v => FACES.includes(Number(v)) ? Number(v) : 6;
const str = (v, n) => String(v == null ? '' : v).slice(0, n);
const lst = (a, n, f) => (Array.isArray(a) ? a : []).slice(0, n).map(x => f(x && typeof x === 'object' ? x : {}));
const gridDim = () => {
  const g = state && state.grid;
  const cols = clamp((g && g.cols) || DEF_COLS, 6, 80);
  const rows = clamp((g && g.rows) || DEF_ROWS, 4, 80);
  return { cols, rows, n: cols * rows };
};
const blank = () => cleanS({ sk: STD.filter(n => n !== 'Bruxaria').map(n => ({ n, d: 4 })) });
function cleanS(s) {
  if (!s || typeof s !== 'object') s = {};
  const o = { cl: CL.includes(s.cl) ? s.cl : 'executor', or: str(s.or, 40), lv: clamp(s.lv, 1, 20), ag: clamp(s.ag, 0, 999), ds: str(s.ds, 300),
    at: [0,1,2].map(i => face(s.at && s.at[i])), up: [0,1,2].map(i => clamp(s.up && s.up[i], 0, 2)),
    sk: lst(s.sk, 40, x => ({ n: str(x.n, 40) || 'Perícia', d: face(x.d) })),
    pd: [clamp(s.pd && s.pd[0], 0, 999), clamp(s.pd && s.pd[1], 0, 999)], im: clamp(s.im, 0, 5), an: clamp(s.an, 0, 4), ar: clamp(s.ar, 0, 9),
    ab: lst(s.ab, 14, x => ({ n: str(x.n, 40), t: str(x.t, 1200) })),
    eq: lst(s.eq, 14, x => ({ n: str(x.n, 50), k: ['c','d','i'].includes(x.k) ? x.k : 'i', dm: str(x.dm, 16), t: str(x.t, 400) })),
    rl: lst(s.rl, 14, x => ({ n: str(x.n, 20), p: clamp(x.p, 0, 3), l: str(x.l, 24), t: str(x.t, 200) })),
    bio: str(s.bio, 12000) };
  o.pd[0] = Math.min(o.pd[0], o.pd[1]); return o;
}
// ---- RPG Universus: ficha-modelo ----
function cleanU(s) {
  if (!s || typeof s !== 'object') s = {};
  const pr = a => { const m = clamp(a && a[1], 0, 99999); return [Math.min(clamp(a && a[0], 0, 99999), m), m]; };
  return { idade: str(s.idade, 30), altura: str(s.altura, 30), gen: str(s.gen, 40), esp: str(s.esp, 60), cl: str(s.cl, 60), tal: str(s.tal, 60), deu: str(s.deu, 80), origem: str(s.origem, 200), amb: str(s.amb, 200), link: str(s.link, 300),
    lv: clamp(s.lv, 1, 999), san: pr(s.san), pe: pr(s.pe), pm: pr(s.pm), def: str(s.def, 120), esq: str(s.esq, 120), ini: str(s.ini, 60), rd: str(s.rd, 200), mov: str(s.mov, 60), cred: clamp(s.cred, -999999, 9999999), pa: clamp(s.pa, 0, 9999),
    at: [0, 1, 2, 3, 4, 5].map(i => clamp(s.at && s.at[i], -99, 999)),
    sk: lst(s.sk, 60, x => ({ n: str(x.n, 60) || 'Perícia', a: str(x.a, 60), v: str(x.v, 80) })),
    cap: str(s.cap, 20),
    eq: lst(s.eq, 40, x => ({ n: str(x.n, 80), k: x.k === 'arma' ? 'arma' : 'item', dm: str(x.dm, 100), cr: str(x.cr, 40), tp: str(x.tp, 40), md: str(x.md, 80), t: str(x.t, 2500) })),
    ab: lst(s.ab, 80, x => ({ g: clamp(x.g, 0, 5), n: str(x.n, 80), t: str(x.t, 3500) })),
    mods: lst(s.mods, 40, x => ({ n: str(x.n, 80), t: str(x.t, 1200) })), modcap: str(s.modcap, 20),
    mg: lst(s.mg, 40, x => ({ n: str(x.n, 80), tp: str(x.tp, 60), ex: str(x.ex, 60), al: str(x.al, 60), ta: str(x.ta, 60), du: str(x.du, 60), t: str(x.t, 2500) })), mgdt: str(s.mgdt, 20), mgnote: str(s.mgnote, 200),
    bio: str(s.bio, 12000), frag: str(s.frag, 6000),
    voidOn: !!s.voidOn,
    voidAlt: s.voidAlt && typeof s.voidAlt === 'object' ? s.voidAlt : undefined,
    primalOn: !!s.primalOn, disguiseOn: !!s.disguiseOn };
}
// ---- duas mesas independentes: Ordem Paranormal 2 e RPG Universus ----
let SYS = 'ordem', state = null;
const TB = {};
const use = k => { SYS = k; state = TB[k].state; };
const cleanAny = s => SYS === 'universus' ? cleanU(s) : cleanS(s);
const blankAny = () => SYS === 'universus' ? cleanU({ sk: U.SKU.map(([n, a]) => ({ n, a, v: '0' })) }) : blank();
const presetsAny = () => SYS === 'universus' ? U.presets() : presets();
function resizeFogData(oldFog, oldCols, oldRows, newCols, newRows) {
  const n = newCols * newRows;
  const seen = Array(n).fill('0'), walls = Array(n).fill('0');
  if (oldFog && typeof oldFog.seen === 'string' && typeof oldFog.walls === 'string') {
    const mc = Math.min(oldCols, newCols), mr = Math.min(oldRows, newRows);
    for (let y = 0; y < mr; y++) {
      for (let x = 0; x < mc; x++) {
        const oi = y * oldCols + x, ni = y * newCols + x;
        if (oldFog.seen[oi] === '1') seen[ni] = '1';
        if (oldFog.walls[oi] === '1') walls[ni] = '1';
      }
    }
  }
  return { on: !!(oldFog && oldFog.on), mist: !!(oldFog && oldFog.mist), seen: seen.join(''), walls: walls.join('') };
}
const norm = () => {
  const pcRe = SYS === 'universus' ? /^u\d+$/ : /^t\d+$/;
  state.grid = state.grid || { cols: DEF_COLS, rows: DEF_ROWS };
  const { cols, rows, n } = gridDim();
  state.grid = { cols, rows };
  state.tokens.forEach(t => {
    if (t.cb === undefined) t.cb = true;
    if (t.pc === undefined) t.pc = pcRe.test(t.id);
    if (!t.img) t.img = '/img/silhueta.png';
    t.z = t.z === 2 ? 2 : 1;
    t.x = clamp(t.x, 0, cols - t.z);
    t.y = clamp(t.y, 0, rows - t.z);
  });
  state.docs = state.docs || [];
  state.maps = state.maps || [];
  if (SYS === 'ordem') {
    const PR = presets(); PR.forEach(p => { const ex = state.tokens.find(t => t.id === p.id); if (!ex) state.tokens.push({ ...p, s: cleanS(p.s) }); else if (+p.id.slice(1) >= 15 && (!ex.img || !ex.img.startsWith('data:'))) ex.img = p.img; });
    const cm = state.tokens.find(t => t.id === 't1'), cp = PR.find(p => p.id === 't1');
    if (cm && cm.s && cp && !cm.s.rl.length) { const c = cleanS(cp.s); cm.s.rl = c.rl; cm.s.ag = cm.s.ag || c.ag; cm.s.ds = cm.s.ds || c.ds; }
    state.tokens.forEach(t => { if (t.id === 't1' && t.s && !t.s.ag) t.s.ag = 22; });
    state.tokens.forEach(t => { const pp = PR.find(p => p.id === t.id); if (pp && t.s && !t.s.bio) t.s.bio = cleanS(pp.s).bio; });
    if (!(state.mig || []).includes('v1')) {
      state.tokens.forEach(t => { if (t.s && Array.isArray(t.s.sk)) t.s.sk = t.s.sk.filter(k => base(k.n) !== 'Bruxaria'); if (t.pc && t.s) t.s.lv = 1; });
      state.mig = [...(state.mig || []), 'v1'];
    }
    const rf = state.tokens.find(t => t.id === 't10'), rfp = PR.find(p => p.id === 't10');
    if (rf && rf.s && Array.isArray(rf.s.eq) && !rf.s.eq.length && rfp) rf.s.eq = cleanS(rfp.s).eq;
    state.tokens.forEach(t => { if (t.pc && (t.grp === undefined || (+t.id.slice(1) >= 15 && t.grp === 'Investigadores (Nv 2)'))) t.grp = +t.id.slice(1) >= 15 ? 'Ídolo de Pedra' : (+t.id.slice(1) >= 9 ? 'Véu de Cinzas' : 'Contos da Vigília'); });
    const rv = state.tokens.find(t => t.id === 't9'), rp = PR.find(p => p.id === 't9');
    if (rv && rv.s && rp && rv.s.ab.some(a => a.n === 'Faro de Repórter')) { const c = cleanS(rp.s); rv.s.ab = c.ab; rv.s.sk = c.sk; }
  } else {
    state.tokens = state.tokens.filter(t => t.id !== 'u9'); U.presets().forEach(p => { const ex = state.tokens.find(t => t.id === p.id); if (!ex) state.tokens.push({ ...p, s: cleanU(p.s) }); else { if (!ex.img || ex.img === '/img/silhueta.png' || ex.img === '/img/kira.png' || ex.img.endsWith('.jpg')) ex.img = p.img; if (ex.id === 'u3') ex.img = '/img/u_amelia.png'; if (ex.s && p.s.voidAlt && !ex.s.voidAlt) ex.s.voidAlt = p.s.voidAlt; } });
    state.tokens.forEach(t => { if (t.pc && t.grp === undefined) t.grp = 'Heróis do Acaso'; });
  }
  if (!state.fog || typeof state.fog.seen !== 'string' || state.fog.seen.length !== n || typeof state.fog.walls !== 'string' || state.fog.walls.length !== n) {
    state.fog = resizeFogData(state.fog, cols, rows, cols, rows);
  }
  if (state.fog.mist === undefined) state.fog.mist = false;
  state.utheme = ['herois', 'arkano', 'stellar'].includes(state.utheme) ? state.utheme : 'herois';
  if (!state.utree || typeof state.utree !== 'object') state.utree = { vis: false, done: {}, rev: {} };
  if (typeof state.utree.vis !== 'boolean') state.utree.vis = false;
  if (!state.utree.done || typeof state.utree.done !== 'object') state.utree.done = {};
  if (!state.utree.rev || typeof state.utree.rev !== 'object') state.utree.rev = {};
  state.tokens.forEach(t => {
    t.lshape = t.lshape === 'cone' ? 'cone' : 'circle';
    t.ldir = clamp(t.ldir, 0, 7);
    if (SYS === 'universus' && !t.theme) {
      t.theme = t.grp === 'Kombate Arkano' ? 'arkano' : (t.grp === 'Pesquisa Stellar' ? 'stellar' : 'herois');
    }
  });
  if (state.open === undefined) state.open = true;
  if (state.compVis === undefined) state.compVis = false;
  state.combat = state.combat || { on: false, round: 1, phase: 0, mode: 'perfil', pick: {}, done: {} };
  state.ucombat = state.ucombat || { on: false, round: 1, turn: 0, order: [] };
  state.music = state.music || null;
};
function loadTable(k) {
  const fresh = k === 'universus' ? { ver: 1, grid: { cols: DEF_COLS, rows: DEF_ROWS }, tokens: U.presets().map(t => ({ ...t, s: cleanU(t.s) })), map: null, log: [], open: true, music: null }
                                  : { ver: VER, grid: { cols: DEF_COLS, rows: DEF_ROWS }, tokens: presets().map(t => ({ ...t, s: cleanS(t.s) })), map: null, log: [], open: true, music: null };
  let st = fresh;
  try { const d = JSON.parse(fs.readFileSync(SYSF[k].file, 'utf8')); if (d.ver === fresh.ver) st = d; } catch (e) {}
  TB[k] = { state: st, saveT: null }; use(k); norm();
}
loadTable('ordem'); loadTable('universus'); use('ordem');
let seq = Object.values(TB).reduce((m, tb) => Math.max(m, tb.state.log.reduce((a, r) => Math.max(a, r.id || 0), 0)), 0);
function save() { const k = SYS, tb = TB[k]; clearTimeout(tb.saveT); tb.saveT = setTimeout(() => {
  try { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(SYSF[k].file, JSON.stringify(tb.state)); } catch (e) { console.error('save', e.message); } }, 800); }

// ---- rolagem (regras do livro) ----
const rd = n => 1 + Math.floor(Math.random() * n);
const stepDie = (f, st) => { if (f === 20) return 20; return STEPS[Math.max(0, Math.min(4, STEPS.indexOf(f) + st))]; };
const modOf = dm => { const m = /RA\s*([+\-−])\s*(\d+)/i.exec(dm || ''); return m ? (m[1] === '+' ? 1 : -1) * +m[2] : 0; };
function evalDice(dice, dt, pav) {
  const v0 = dice.map(d => pav && d.v < pav ? 0 : d.v);
  const kept = v0.map((_, i) => i).sort((a, b) => v0[b] - v0[a]).slice(0, 3);
  const vals = kept.map(i => v0[i]), total = vals.reduce((a, b) => a + b, 0);
  const crit = vals.every(v => v <= 1) ? 'f' : vals.some((v, x) => v >= 6 && vals.indexOf(v) !== x) ? 's' : null;
  return { total, crit, ok: crit === 's' ? true : crit === 'f' ? false : total >= dt, ra: Math.max(...vals), rb: Math.min(...vals), top2: (vals[0] || 0) + (vals[1] || 0) };
}
function finalize(r) {
  const { top2, ...e } = evalDice(r.dice, r.dt, r.pav); Object.assign(r, e);
  r.dm = r.w !== null && r.ok ? (r.crit === 's' ? top2 : r.ra) + r.wm : null; return r;
}
function rollTest(t, i, p) {
  const s = t.s; let w = null;
  if (p.w >= 0 && s.eq[p.w] && s.eq[p.w].k !== 'i') { w = s.eq[p.w]; const j = s.sk.findIndex(x => base(x.n) === (w.k === 'c' ? 'Luta' : 'Pontaria')); if (j >= 0) i = j; }
  const sk = s.sk[i], ai = attrOf(sk.n);
  const dice = [{ f: stepDie(sk.d, p.step) }, { f: stepDie(s.at[ai], s.up[ai]) }];
  if (p.bonus === 'i4' && s.im >= 1) { s.im--; dice.push({ f: 4 }); }
  else if (p.bonus === 'l6') dice.push({ f: 6 });
  else if (p.bonus === 'p8' && s.pd[0] >= 3) { s.pd[0] -= 3; dice.push({ f: 8 }); }
  dice.forEach(d => d.v = rd(d.f));
  const r = { id: ++seq, tid: t.id, n: t.n, p: w ? w.n + ' · ' + sk.n : sk.n, dice, pav: p.pav ? rd(6) : 0, dt: p.dt, w: w ? w.n : null, wm: w ? modOf(w.dm) : 0 };
  finalize(r);
  if (!r.ok && s.cl === 'executor' && s.im < 5) s.im++;
  return r;
}

// ---- servidor ----
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  let p = req.url.split('?')[0]; if (p === '/') p = '/index.html';
  const root = path.join(__dirname, 'public'), f = path.join(root, path.normalize(p));
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': /\.(html|js)$/.test(f) ? 'no-store, must-revalidate' : 'public, max-age=3600' }); res.end(d); });
});
const wss = new WebSocketServer({ server, maxPayload: 120 * 1024 * 1024 });
const light = ({ s, img, ...r }) => r;
const seesSheet = (ws, t) => ws.me.gm || t.pc || (t.o && t.o === ws.me.name);
const viewTok = (ws, t, full) => {
  let v = seesSheet(ws, t) ? t : { ...t, hp: Math.round(100 * t.hp / Math.max(1, t.max)), max: 100 };
  if (!seesSheet(ws, t)) v = { ...v, s: undefined };
  return full ? v : light(v);
};
const liveClients = f => wss.clients.forEach(c => { if (c.me && c.sys === SYS && c.readyState === 1) f(c); });
const statB = except => liveClients(c => { if (c !== except) c.send(JSON.stringify({ t: 'state', tokens: state.tokens.map(t => viewTok(c, t, false)) })); });
const fullB = () => liveClients(c => c.send(JSON.stringify({ t: 'full', tokens: state.tokens.map(t => viewTok(c, t, true)) })));
const sheetB = t => liveClients(c => { if (seesSheet(c, t)) c.send(JSON.stringify({ t: 'sheet', id: t.id, s: t.s })); });
const send = (ws, m) => ws.readyState === 1 && ws.send(JSON.stringify(m));
const bcast = (m, except) => { const s = JSON.stringify(m); wss.clients.forEach(c => { if (c !== except && c.me && c.sys === SYS && c.readyState === 1) c.send(s); }); };
const online = () => [...wss.clients].filter(c => c.me && c.sys === SYS).map(c => c.me.name + (c.me.gm ? ' (mestre)' : ''));
const sendPresence = () => bcast({ t: 'who', list: online() });
const canEdit = (ws, t) => t && (ws.me.gm || (t.o && t.o === ws.me.name) || (state.open && t.pc));
const fogB = () => bcast({ t: 'fog', f: state.fog });
const docOk = m => /^(application\/pdf|image\/(png|jpeg|webp|gif))$/.test(m);
const docsFor = ws => state.docs.filter(d => ws.me.gm || d.vis).map(d => ({ id: d.id, name: d.name, mime: d.mime, size: d.size, vis: d.vis, note: d.text !== undefined }));
const docsB = () => wss.clients.forEach(c => { if (c.me && c.sys === SYS) send(c, { t: 'docs', list: docsFor(c) }); });
// ---- luz e visão ----
function inCone(dx, dy, dir) {
  if (dx === 0 && dy === 0) return true;
  const targetAng = (clamp(dir, 0, 7) * Math.PI) / 4;
  let diff = Math.atan2(dy, dx) - targetAng;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return Math.abs(diff) <= (Math.PI / 4) + 0.08;
}
function litCells(x, y, r, walls, shape = 'circle', dir = 0) {
  const { cols, rows } = gridDim();
  const out = [];
  for (let cy = Math.max(0, y - r); cy <= Math.min(rows - 1, y + r); cy++) for (let cx = Math.max(0, x - r); cx <= Math.min(cols - 1, x + r); cx++) {
    const dx = cx - x, dy = cy - y; if (dx * dx + dy * dy > r * r + 0.5) continue;
    if (shape === 'cone' && !inCone(dx, dy, dir)) continue;
    let x0 = x, y0 = y, blocked = false; const sx = dx > 0 ? 1 : -1, sy = dy > 0 ? 1 : -1, ax = Math.abs(dx), ay = Math.abs(dy); let err = ax - ay;
    while (!(x0 === cx && y0 === cy)) { const e2 = 2 * err; if (e2 > -ay) { err -= ay; x0 += sx; } if (e2 < ax) { err += ax; y0 += sy; }
      if (x0 === cx && y0 === cy) break; if (walls[y0 * cols + x0] === '1') { blocked = true; break; } }
    if (!blocked) out.push(cy * cols + cx);
  }
  return out;
}
function recalc() {
  const f = state.fog; if (!f.on) return; const sn = f.seen.split(''); let ch = false;
  for (const t of state.tokens) { if (!t.on) continue; const r = t.lr > 0 ? t.lr : (t.pc ? 1 : 0); if (!r) continue;
    const sh = t.lr > 0 && t.lshape === 'cone' ? 'cone' : 'circle';
    for (const i of litCells(t.x, t.y, r, f.walls, sh, t.ldir || 0)) if (sn[i] === '0') { sn[i] = '1'; ch = true; } }
  if (ch) { f.seen = sn.join(''); fogB(); }
}
function setGridSize(newCols, newRows) {
  const { cols: oldCols, rows: oldRows } = gridDim();
  const cols = clamp(newCols, 6, 80), rows = clamp(newRows, 4, 80);
  if (cols === oldCols && rows === oldRows) return;
  state.grid = { cols, rows };
  state.fog = resizeFogData(state.fog, oldCols, oldRows, cols, rows);
  state.tokens.forEach(t => {
    const z = t.z === 2 ? 2 : 1;
    t.x = clamp(t.x, 0, cols - z);
    t.y = clamp(t.y, 0, rows - z);
  });
  bcast({ t: 'grid', grid: state.grid, fog: state.fog });
  statB();
  recalc();
}

const initMsg = ws => ({ build: BUILD, t: 'init', me: ws.me, grid: state.grid, tokens: state.tokens.map(t => viewTok(ws, t, true)), map: state.map, log: state.log, combat: state.combat, ucombat: state.ucombat, fog: state.fog, open: state.open, music: state.music, utheme: state.utheme || 'herois', utree: state.utree || { vis: false, done: {}, rev: {} }, docs: docsFor(ws), maps: (state.maps || []).map(x => ({ id: x.id, name: x.name, cols: x.cols, rows: x.rows })), sys: SYS, arsenal: SYS === 'universus' ? U.CICATRIZ_ARSENAL : [], lib: (SYS === 'universus' ? [] : CREATURES).map(c => ({ key: c.key, name: c.name, img: c.img, z: c.z, hp: c.hp })) });
wss.on('connection', ws => {
  ws.on('message', raw => {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (m.t === 'join') {
      const name = String(m.name || '').trim().slice(0, 20) || 'Jogador';
      const gm = !!m.pw && m.pw === GM_PASSWORD;
      if (m.pw && !gm) return send(ws, { t: 'error', msg: 'Senha de mestre incorreta.' });
      const sys = SYSF[m.sys] ? m.sys : 'ordem'; use(sys); ws.sys = sys;
      ws.me = { name, gm };
      send(ws, initMsg(ws));
      return sendPresence();
    }
    if (!ws.me) return;
    use(ws.sys);
    const gm = ws.me.gm, t = state.tokens.find(k => k.id === m.id);
    const { cols, rows, n } = gridDim();
    const getLog = () => state.log.find(x => x.id === m.rid);
    switch (m.t) {
      case 'move': if (!canEdit(ws, t)) return;
        t.x = clamp(m.x, 0, cols - (t.z || 1)); t.y = clamp(m.y, 0, rows - (t.z || 1)); statB(ws); recalc(); save(); break;
      case 'patch': { if (!canEdit(ws, t) || !m.f) return; const f = m.f;
        if ('n' in f) t.n = str(f.n, 24); if ('sub' in f) t.sub = str(f.sub, 40);
        if ('c' in f && /^#[0-9a-f]{6}$/i.test(f.c)) t.c = f.c;
        if ('max' in f) t.max = Math.max(1, clamp(f.max, 1, 999)); if ('hp' in f) t.hp = clamp(f.hp, 0, 999);
        t.hp = Math.min(t.hp, t.max); statB();
        if ('s' in f) { const ns = cleanAny(f.s);
          if (SYS === 'ordem' && !gm && ns.ab.length < t.s.ab.length) ns.ab = t.s.ab;
          if (SYS === 'ordem' && !gm) { if (ns.rl.length !== t.s.rl.length) ns.rl = t.s.rl; else ns.rl.forEach((r, i) => { r.n = t.s.rl[i].n; }); }
          t.s = ns; sheetB(t); } save(); break; }
      case 'add': if (!gm) return;
        state.tokens.push({ id: 't' + Date.now().toString(36) + rd(99), n: 'Novo', sub: '', x: 1, y: 1, hp: 10, max: 10, c: '#c79a2b', o: '', cb: true, pc: false, on: true, z: 1, lr: 0, img: '/img/silhueta.png', s: blankAny() });
        if (state.tokens.length > 60) state.tokens.shift();
        fullB(); save(); break;
      case 'reset': if (!gm) return; state.tokens = presetsAny().map(x => ({ ...x, s: cleanAny(x.s) })); state.log = []; state.combat = null; state.ucombat = { on: false, round: 1, turn: 0, order: [] }; norm(); recalc();
        fullB(); save(); break;
      case 'place': { if (!gm) return; const px = clamp(m.x, 0, cols - 1), py = clamp(m.y, 0, rows - 1);
        if (m.kind === 'pc') { if (!t || !t.pc) return; t.on = true; t.x = Math.min(px, cols - t.z); t.y = Math.min(py, rows - t.z); }
        else { if (SYS !== 'ordem') return; const c = CREATURES.find(k => k.key === m.key); if (!c) return; const same = state.tokens.filter(k => k.cr === c.key).length;
          state.tokens.push({ id: 'c' + Date.now().toString(36) + rd(99), cr: c.key, n: c.name + (same ? ' ' + (same + 1) : ''), sub: '', x: Math.min(px, cols - c.z), y: Math.min(py, rows - c.z),
            hp: c.hp, max: c.hp, c: '#555555', o: '', cb: true, pc: false, on: true, z: c.z, lr: 0, img: c.img, s: cleanS(c.s) }); }
        fullB(); recalc(); save(); break; }
      case 'unplace': { if (!gm || !t) return; if (t.pc) t.on = false; else state.tokens = state.tokens.filter(k => k !== t);
        delete state.combat.pick[t.id]; delete state.combat.done[t.id]; if (state.ucombat && Array.isArray(state.ucombat.order)) { state.ucombat.order = state.ucombat.order.filter(x => x.id !== t.id); state.ucombat.turn = clamp(state.ucombat.turn, 0, Math.max(0, state.ucombat.order.length - 1)); bcast({ t: 'ucombat', c: state.ucombat }); } fullB(); bcast({ t: 'combat', c: state.combat }); save(); break; }
      case 'tok': { if (!canEdit(ws, t)) return; if ('z' in m) t.z = m.z === 2 ? 2 : 1; if (gm && 'lr' in m) t.lr = clamp(m.lr, 0, 12); if ('lshape' in m && (gm || canEdit(ws, t))) t.lshape = m.lshape === 'cone' ? 'cone' : 'circle'; if ('ldir' in m) t.ldir = clamp(m.ldir, 0, 7); if (gm && 'grp' in m) { t.grp = str(m.grp, 40); if (SYS === 'universus') t.theme = t.grp === 'Kombate Arkano' ? 'arkano' : (t.grp === 'Pesquisa Stellar' ? 'stellar' : 'herois'); } if (gm && 'theme' in m && ['herois', 'arkano', 'stellar'].includes(m.theme)) t.theme = m.theme;
        t.x = Math.min(t.x, cols - t.z); t.y = Math.min(t.y, rows - t.z); statB(); recalc(); save(); break; }
      case 'claim': { if (!t || !t.pc) return;
        if (m.v) { if (t.o && !gm && t.o !== ws.me.name) return; t.o = ws.me.name; } else { if (!(gm || t.o === ws.me.name)) return; t.o = ''; }
        statB(); save(); break; }
      case 'open': if (!gm) return; state.open = !!m.v; bcast({ t: 'cfg', open: state.open }); save(); break;
      case 'comp_vis': if (!gm) return; state.compVis = !!m.v; bcast({ t: 'comp_vis', v: state.compVis }); save(); break;
      case 'utheme': if (!gm || SYS !== 'universus') return; state.utheme = ['herois', 'arkano', 'stellar'].includes(m.v) ? m.v : 'herois'; bcast({ t: 'utheme', v: state.utheme }); save(); break;
      case 'utree': {
        if (!gm || SYS !== 'universus') return;
        const tr = state.utree || (state.utree = { vis: false, done: {}, rev: {} });
        const nid = str(m.nid, 40);
        if (m.op === 'vis') tr.vis = !!m.v;
        else if (m.op === 'toggle' && nid) tr.done[nid] = !tr.done[nid];
        else if (m.op === 'rev' && nid) tr.rev[nid] = !tr.rev[nid];
        else if (m.op === 'reset') { tr.done = {}; tr.rev = {}; }
        else return;
        bcast({ t: 'utree', d: tr }); save(); break;
      }
      case 'grid': { if (!gm) return; setGridSize(m.cols, m.rows); save(); break; }
      case 'music': { if (!gm) return;
        state.music = m.music && typeof m.music === 'object' ? { kind: str(m.music.kind, 20), id: str(m.music.id, 120), url: str(m.music.url, 300), title: str(m.music.title, 80) } : null;
        bcast({ t: 'music', music: state.music }); save(); break; }
      case 'sfx': { if (!gm) return;
        const kind = str(m.kind, 30);
        if (kind) bcast({ t: 'sfx', kind });
        break; }
      case 'utale_start': {
        if (!gm || SYS !== 'universus') return;
        const target = str(m.target, 30) || ws.me.name;
        const pattern = ['wolf', 'bats', 'bones', 'vampire', 'blaster', 'slash', 'explosion', 'kris', 'susie', 'ralsei'].includes(m.pattern) ? m.pattern : 'wolf';
        const diff = ['easy', 'medium', 'hard'].includes(m.diff) ? m.diff : 'medium';
        const dur = clamp(m.dur, 5, 25) || 11;
        bcast({ t: 'utale_start', target, pattern, diff, dur, by: ws.me.name });
        break; }
      case 'utale_hit': {
        if (SYS !== 'universus') return;
        const target = str(m.target, 30) || ws.me.name;
        const dmg = clamp(m.dmg, 1, 50) || 3;
        const r = { id: ++seq, u: 1, tid: '', n: target, p: 'Alma / Esquiva (Undertale/Deltarune)', dice: [], mod: 0, hi: 0, sum: 0, by: ws.me.name, utaleHit: dmg };
        state.log.unshift(r); state.log.length = Math.min(state.log.length, 40);
        bcast({ t: 'utale_hit', target, dmg, r });
        save(); break; }
      case 'vfx': {
        const kind = str(m.kind, 30);
        const x1 = clamp(m.x1, 0, cols * 40), y1 = clamp(m.y1, 0, rows * 40), x2 = clamp(m.x2, 0, cols * 40), y2 = clamp(m.y2, 0, rows * 40);
        if (kind) bcast({ t: 'vfx', kind, x1, y1, x2, y2, color: str(m.color, 20) });
        break; }
      case 'fogop': { if (!gm) return; const f = state.fog;
        if (m.op === 'on') f.on = !!m.v; else if (m.op === 'mist') f.mist = !!m.v; else if (m.op === 'clear') f.seen = '0'.repeat(n); else if (m.op === 'all') f.seen = '1'.repeat(n); else if (m.op === 'clearwalls') f.walls = '0'.repeat(n);
        else if (m.op === 'paint') { const k = m.kind === 'wall' ? 'walls' : 'seen', a = f[k].split(''); for (const i of (Array.isArray(m.cells) ? m.cells : []).slice(0, 600)) a[clamp(i, 0, n - 1)] = m.v ? '1' : '0'; f[k] = a.join(''); }
        else return; fogB(); recalc(); save(); break; }
      case 'docup': { if (!gm) return;
        const mm = /^data:([\w.+\-\/]+);base64,([A-Za-z0-9+\/=]+)$/.exec(String(m.data || ''));
        if (!mm || !docOk(mm[1])) return send(ws, { t: 'notice', msg: 'Formato não suportado. Use PDF, PNG, JPG, WEBP ou GIF.' });
        const buf = Buffer.from(mm[2], 'base64'); if (buf.length > 12 * 1024 * 1024) return send(ws, { t: 'notice', msg: 'Arquivo grande demais (máximo 12 MB).' });
        const id = 'd' + Date.now().toString(36) + rd(99);
        try { fs.mkdirSync(SYSF[SYS].docs, { recursive: true }); fs.writeFileSync(path.join(SYSF[SYS].docs, id), buf); } catch (e) { return send(ws, { t: 'notice', msg: 'Não consegui salvar o arquivo no servidor.' }); }
        state.docs.push({ id, name: str(m.name, 80) || 'Documento', mime: mm[1], size: buf.length, vis: false }); docsB(); save(); break; }
      case 'docnote': { if (!gm) return; state.docs.push({ id: 'd' + Date.now().toString(36) + rd(99), name: str(m.name, 80) || 'Nota', mime: 'text/plain', size: 0, vis: false, text: str(m.text, 30000) }); docsB(); save(); break; }
      case 'docvis': { if (!gm) return; const d = state.docs.find(x => x.id === m.id); if (!d) return; d.vis = !!m.v; docsB(); save(); break; }
      case 'docdel': { if (!gm) return; const d = state.docs.find(x => x.id === m.id); if (!d) return; state.docs = state.docs.filter(x => x !== d); try { fs.unlinkSync(path.join(SYSF[SYS].docs, d.id)); } catch (e) {} docsB(); save(); break; }
      case 'docget': { const d = state.docs.find(x => x.id === m.id); if (!d || !(gm || d.vis)) return;
        if (d.text !== undefined) return send(ws, { t: 'doc', id: d.id, name: d.name, mime: d.mime, text: d.text });
        try { const b = fs.readFileSync(path.join(SYSF[SYS].docs, d.id)); send(ws, { t: 'doc', id: d.id, name: d.name, mime: d.mime, data: 'data:' + d.mime + ';base64,' + b.toString('base64') }); } catch (e) { send(ws, { t: 'notice', msg: 'Arquivo não encontrado no servidor (o disco pode ter sido apagado).' }); } break; }
      case 'docshow': { if (!gm) return; const d = state.docs.find(x => x.id === m.id); if (!d) return; d.vis = true; docsB(); bcast({ t: 'docshow', id: d.id }); save(); break; }
      case 'export': { if (!gm) return; const files = {};
        for (const d of state.docs) if (d.text === undefined) { try { files[d.id] = 'data:' + d.mime + ';base64,' + fs.readFileSync(path.join(SYSF[SYS].docs, d.id)).toString('base64'); } catch (e) {} }
        send(ws, { t: 'exported', data: { app: 'mesa-rpg', v: 1, sys: SYS, at: new Date().toISOString(), state, files } }); break; }
      case 'import': { if (!gm) return; const d = m.data, S0 = d && d.state;
        if (!d || d.app !== 'mesa-rpg' || !S0 || !Array.isArray(S0.tokens)) return send(ws, { t: 'notice', msg: 'Arquivo inválido: não é um backup de mesa.' });
        if (d.sys !== SYS) return send(ws, { t: 'notice', msg: 'Esse backup é de outro sistema (' + d.sys + '). Importe na mesa correta.' });
        const g0 = S0.grid && typeof S0.grid === 'object' ? S0.grid : {};
        const ic = clamp(g0.cols || DEF_COLS, 6, 80), ir = clamp(g0.rows || DEF_ROWS, 4, 80), inCells = ic * ir;
        const tokens = S0.tokens.slice(0, 80).filter(t => t && typeof t.id === 'string' && /^[\w-]{1,40}$/.test(t.id)).map(t => { const max = Math.max(1, clamp(t.max, 1, 99999));
          return { id: t.id, n: str(t.n, 24), sub: str(t.sub, 40), x: clamp(t.x, 0, ic - 1), y: clamp(t.y, 0, ir - 1), max, hp: Math.min(max, clamp(t.hp, 0, 99999)),
            c: /^#[0-9a-f]{6}$/i.test(t.c) ? t.c : '#555555', o: str(t.o, 20), cb: t.cb !== false, pc: !!t.pc, on: t.on !== false, z: t.z === 2 ? 2 : 1, lr: clamp(t.lr, 0, 12),
            cr: t.cr ? str(t.cr, 30) : undefined, grp: t.grp ? str(t.grp, 40) : undefined,
            img: (typeof t.img === 'string' && (t.img.startsWith('/img/') || (t.img.startsWith('data:image/') && t.img.length < 450000))) ? t.img : '/img/silhueta.png', s: cleanAny(t.s) }; });
        const files = d.files && typeof d.files === 'object' ? d.files : {}, docs = [];
        for (const x of (Array.isArray(S0.docs) ? S0.docs.slice(0, 60) : [])) { if (!x || typeof x.id !== 'string' || !/^[\w-]{1,40}$/.test(x.id)) continue;
          const meta = { id: x.id, name: str(x.name, 80) || 'Documento', mime: str(x.mime, 40), size: clamp(x.size, 0, 9e6), vis: !!x.vis };
          if (typeof x.text === 'string') { meta.text = str(x.text, 30000); docs.push(meta); continue; }
          const mm = /^data:([\w.+\-\/]+);base64,([A-Za-z0-9+\/=]+)$/.exec(String(files[x.id] || ''));
          if (!mm || !docOk(mm[1])) continue; const buf = Buffer.from(mm[2], 'base64'); if (buf.length > 12 * 1024 * 1024) continue;
          try { fs.mkdirSync(SYSF[SYS].docs, { recursive: true }); fs.writeFileSync(path.join(SYSF[SYS].docs, x.id + '.import'), buf); } catch (e) { continue; }
          meta.mime = mm[1]; meta.size = buf.length; docs.push(meta); }
        for (const old of state.docs) { try { fs.unlinkSync(path.join(SYSF[SYS].docs, old.id)); } catch (e) {} }
        for (const x of docs) if (x.text === undefined) { try { fs.renameSync(path.join(SYSF[SYS].docs, x.id + '.import'), path.join(SYSF[SYS].docs, x.id)); } catch (e) {} }
        const c0 = S0.combat && typeof S0.combat === 'object' ? S0.combat : {}, f0 = S0.fog || {};
        state.grid = { cols: ic, rows: ir };
        state.tokens = tokens; state.docs = docs; state.open = S0.open !== false;
        state.map = (typeof S0.map === 'string' && S0.map.startsWith('data:image/') && S0.map.length < 18e6) ? S0.map : null;
        state.log = Array.isArray(S0.log) ? S0.log.slice(0, 40).filter(r => r && typeof r === 'object' && Array.isArray(r.dice)).map(r => ({ ...r, n: str(r.n, 24), p: str(r.p, 80) })) : [];
        state.fog = { on: !!f0.on, mist: !!f0.mist, seen: (typeof f0.seen === 'string' && f0.seen.length === inCells && /^[01]+$/.test(f0.seen)) ? f0.seen : '0'.repeat(inCells), walls: (typeof f0.walls === 'string' && f0.walls.length === inCells && /^[01]+$/.test(f0.walls)) ? f0.walls : '0'.repeat(inCells) };
        state.combat = { on: !!c0.on, round: clamp(c0.round, 1, 999), phase: clamp(c0.phase, 0, 2), mode: c0.mode === 'livro' ? 'livro' : 'perfil', pick: {}, done: {} };
        state.mig = Array.isArray(S0.mig) ? S0.mig.filter(x => typeof x === 'string').slice(0, 20) : [];
        if (Array.isArray(S0.maps)) {
          state.maps = S0.maps.slice(0, 25).filter(x => x && typeof x === 'object').map(x => ({
            id: String(x.id || ('m' + Date.now().toString(36) + rd(99))).slice(0, 40),
            name: str(x.name, 60) || 'Mapa',
            data: (typeof x.data === 'string' && x.data.startsWith('data:image/') && x.data.length < 18e6) ? x.data : null,
            cols: clamp(x.cols || ic, 6, 80),
            rows: clamp(x.rows || ir, 4, 80),
            fog: x.fog && typeof x.fog === 'object' ? x.fog : null,
            tokens: Array.isArray(x.tokens) ? x.tokens.slice(0, 80) : []
          }));
        }
        if (S0.utheme && ['herois', 'arkano', 'stellar'].includes(S0.utheme)) state.utheme = S0.utheme;
        if (S0.utree && typeof S0.utree === 'object') state.utree = S0.utree;
        if (S0.compVis !== undefined) state.compVis = !!S0.compVis;
        norm(); seq = Math.max(seq, state.log.reduce((a, r) => Math.max(a, r.id || 0), 0)); save();
        liveClients(c => send(c, initMsg(c))); send(ws, { t: 'notice', msg: 'Mesa importada com sucesso.' }); break; }
      case 'img': { if (!canEdit(ws, t)) return;
        t.img = (typeof m.data === 'string' && (m.data.startsWith('/img/') || (m.data.startsWith('data:image/') && m.data.length < 450000))) ? m.data : '/img/silhueta.png';
        bcast({ t: 'img', id: t.id, data: t.img }); save(); break; }
      case 'combat': { if (SYS !== 'ordem') return; const c = state.combat, op = m.op;
        if (op === 'pick') { if (!canEdit(ws, t)) return; const v = clamp(m.ph, -2, 2); if (v === -2) delete c.pick[t.id]; else c.pick[t.id] = v; }
        else if (op === 'done') { if (!canEdit(ws, t)) return; c.done[t.id] = !c.done[t.id]; }
        else if (!gm) return;
        else if (op === 'start') { state.combat = { on: true, round: 1, phase: 0, mode: c.mode, pick: {}, done: {} }; }
        else if (op === 'stop') c.on = false;
        else if (op === 'next') { c.phase++; if (c.phase > 2) { c.phase = 0; c.round++; c.pick = {}; c.done = {}; } }
        else if (op === 'prev') { if (c.phase > 0) c.phase--; else if (c.round > 1) { c.round--; c.phase = 2; } }
        else if (op === 'mode') c.mode = m.v === 'livro' ? 'livro' : 'perfil';
        else if (op === 'cb' && t) { t.cb = !!m.v; statB(); }
        else if (op === 'pc' && t) { t.pc = !!m.v; fullB(); }
        else return;
        bcast({ t: 'combat', c: state.combat }); save(); break; }
      case 'del': if (!gm || !t) return; state.tokens = state.tokens.filter(k => k !== t); delete state.combat.pick[t.id]; delete state.combat.done[t.id]; statB(); bcast({ t: 'combat', c: state.combat }); save(); break;
      case 'clearcr': { if (!gm) return; const rm = state.tokens.filter(k => !k.pc); state.tokens = state.tokens.filter(k => k.pc);
        rm.forEach(k => { delete state.combat.pick[k.id]; delete state.combat.done[k.id]; }); fullB(); bcast({ t: 'combat', c: state.combat }); save(); break; }
      case 'owner': if (!gm || !t) return; t.o = str(m.o, 20); fullB(); save(); break;
      case 'map': if (!gm) return;
        state.map = (typeof m.data === 'string' && m.data.startsWith('data:image/') && m.data.length < 18e6) ? m.data : null;
        if (m.cols && m.rows) setGridSize(m.cols, m.rows);
        if (state.map && m.saveName) {
          const { cols: gc, rows: gr } = gridDim();
          state.maps = state.maps || [];
          state.maps.push({ id: 'm' + Date.now().toString(36) + rd(99), name: str(m.saveName, 60) || ('Mapa ' + (state.maps.length + 1)), data: state.map, cols: gc, rows: gr, fog: JSON.parse(JSON.stringify(state.fog)), tokens: state.tokens.filter(k => k.on).map(k => ({ id: k.id, x: k.x, y: k.y, z: k.z })) });
          if (state.maps.length > 25) state.maps.shift();
          bcast({ t: 'maps', list: state.maps.map(x => ({ id: x.id, name: x.name, cols: x.cols, rows: x.rows })) });
        }
        bcast({ t: 'map', data: state.map }); save(); break;
      case 'mapsave': { if (!gm) return;
        const { cols: gc, rows: gr } = gridDim();
        state.maps = state.maps || [];
        const existing = m.mid ? state.maps.find(x => x.id === m.mid) : null;
        const entry = { id: existing ? existing.id : ('m' + Date.now().toString(36) + rd(99)), name: str(m.name, 60) || ('Mapa ' + (state.maps.length + 1)), data: state.map, cols: gc, rows: gr, fog: JSON.parse(JSON.stringify(state.fog)), tokens: state.tokens.filter(k => k.on).map(k => ({ id: k.id, x: k.x, y: k.y, z: k.z })) };
        if (existing) Object.assign(existing, entry);
        else { state.maps.push(entry); if (state.maps.length > 25) state.maps.shift(); }
        bcast({ t: 'maps', list: state.maps.map(x => ({ id: x.id, name: x.name, cols: x.cols, rows: x.rows })) });
        save(); break; }
      case 'mapload': { if (!gm) return;
        const entry = (state.maps || []).find(x => x.id === m.mid);
        if (!entry) return;
        state.map = entry.data || null;
        setGridSize(entry.cols, entry.rows);
        if (entry.fog) state.fog = resizeFogData(entry.fog, entry.cols, entry.rows, entry.cols, entry.rows);
        if (Array.isArray(entry.tokens)) {
          const posMap = new Map(entry.tokens.map(p => [p.id, p]));
          state.tokens.forEach(tk => {
            const p = posMap.get(tk.id);
            if (p) { tk.on = true; tk.z = p.z === 2 ? 2 : 1; tk.x = clamp(p.x, 0, entry.cols - tk.z); tk.y = clamp(p.y, 0, entry.rows - tk.z); }
          });
        }
        bcast({ t: 'map', data: state.map });
        fogB(); fullB(); save(); break; }
      case 'mapdel': { if (!gm) return;
        state.maps = (state.maps || []).filter(x => x.id !== m.mid);
        bcast({ t: 'maps', list: state.maps.map(x => ({ id: x.id, name: x.name, cols: x.cols, rows: x.rows })) });
        save(); break; }
      case 'void_anim': {
        if (SYS !== 'universus' || !canEdit(ws, t)) return;
        bcast({ t: 'void_anim', id: t.id, on: !!m.on });
        break; }
      case 'fuse_op': {
        if (SYS !== 'universus') return;
        const { cols: gc, rows: gr } = gridDim();
        const er = state.tokens.find(k => k.id === 'u2');
        const es = state.tokens.find(k => k.id === 'u5');
        const ra = state.tokens.find(k => k.id === 'u7');
        if (!er || !es || !ra) return;
        if (m.mode === 'unfuse') {
          if (!canEdit(ws, er)) return;
          const bx = clamp(er.x, 0, gc - 1), by = clamp(er.y, 0, gr - 1);
          const rx = bx + 1 < gc ? bx + 1 : Math.max(0, bx - 1);
          er.on = false;
          es.on = true; es.x = bx; es.y = by;
          ra.on = true; ra.x = rx; ra.y = by;
          bcast({ t: 'fuse_anim', mode: 'unfuse', pts: [{ x: bx, y: by }, { x: rx, y: by }] });
          fullB(); recalc(); save();
        } else if (m.mode === 'fuse') {
          if (!canEdit(ws, es) && !canEdit(ws, ra)) return;
          const bx = es.on ? es.x : ra.x, by = es.on ? es.y : ra.y;
          const pts = [];
          if (es.on) pts.push({ x: es.x, y: es.y });
          if (ra.on) pts.push({ x: ra.x, y: ra.y });
          es.on = false; ra.on = false;
          er.on = true; er.x = clamp(bx, 0, gc - (er.z || 1)); er.y = clamp(by, 0, gr - (er.z || 1));
          bcast({ t: 'fuse_anim', mode: 'fuse', pts, to: { x: er.x, y: er.y } });
          fullB(); recalc(); save();
        }
        break; }
      case 'roll': { if (SYS !== 'ordem' || !canEdit(ws, t) || !t.s.sk.length) return;
        const r = rollTest(t, clamp(m.i, 0, t.s.sk.length - 1), { dt: clamp(m.dt, 1, 99) || 7, step: clamp(m.step, -2, 2), bonus: str(m.bonus, 4), pav: !!m.pav, w: m.w == null ? -1 : clamp(m.w, -1, 13) });
        r.by = ws.me.name; state.log.unshift(r); state.log.length = Math.min(state.log.length, 40);
        sheetB(t); bcast({ t: 'roll', r }); save(); break; }
      case 'ucombat': { if (SYS !== 'universus') return;
        const uc = state.ucombat || (state.ucombat = { on: false, round: 1, turn: 0, order: [] });
        const op = m.op;
        if (!gm && op !== 'self_add') return;
        if (op === 'start') {
          const curOrd = Array.isArray(uc.order) ? uc.order : [];
          state.ucombat = { on: true, round: 1, turn: 0, order: curOrd };
        } else if (op === 'stop') {
          uc.on = false;
        } else if (op === 'clear') {
          uc.order = []; uc.turn = 0; uc.round = 1;
        } else if (op === 'next') {
          if (uc.order.length) {
            uc.turn++;
            if (uc.turn >= uc.order.length) { uc.turn = 0; uc.round++; }
          }
        } else if (op === 'prev') {
          if (uc.order.length) {
            if (uc.turn > 0) uc.turn--;
            else if (uc.round > 1) { uc.round--; uc.turn = uc.order.length - 1; }
          }
        } else if (op === 'add_all') {
          const onMap = state.tokens.filter(k => k.on !== false && k.cb !== false);
          for (const tk of onMap) {
            if (!uc.order.some(x => x.id === tk.id)) {
              const des = (tk.s && Array.isArray(tk.s.at) ? tk.s.at[1] : 0) + (tk.s && tk.s.ini ? (parseInt(String(tk.s.ini).match(/[+-]?\s*\d+/)?.[0]?.replace(/\s/g, '') || '0', 10)) : 0);
              const val = rd(20) + des;
              uc.order.push({ id: tk.id, n: tk.n, val });
            }
          }
          uc.order.sort((a, b) => b.val - a.val);
          uc.turn = clamp(uc.turn, 0, Math.max(0, uc.order.length - 1));
        } else if (op === 'set' && t) {
          const val = clamp(m.val, -999, 9999);
          const idx = uc.order.findIndex(x => x.id === t.id);
          if (idx >= 0) uc.order[idx].val = val;
          else uc.order.push({ id: t.id, n: t.n, val });
          uc.order.sort((a, b) => b.val - a.val);
          uc.turn = clamp(uc.turn, 0, Math.max(0, uc.order.length - 1));
        } else if (op === 'del' && m.tid) {
          uc.order = uc.order.filter(x => x.id !== m.tid);
          uc.turn = clamp(uc.turn, 0, Math.max(0, uc.order.length - 1));
        } else return;
        bcast({ t: 'ucombat', c: state.ucombat }); save(); break; }
      case 'uroll': { if (SYS !== 'universus' || !canEdit(ws, t)) return;
        const n = clamp(m.n, 1, 6), mod = clamp(m.mod, -999, 999), dice = Array.from({ length: n }, () => ({ f: 20, v: rd(20) })), vs = dice.map(d => d.v);
        const hi = Math.max(...vs), sum = vs.reduce((a, b) => a + b, 0);
        const r = { id: ++seq, u: 1, ini: !!m.ini, tid: t.id, n: t.n, p: str(m.label, 60) || 'Teste', dice, mod, hi, sum, by: ws.me.name };
        state.log.unshift(r); state.log.length = Math.min(state.log.length, 40); bcast({ t: 'roll', r });
        if (m.ini) {
          const uc = state.ucombat || (state.ucombat = { on: true, round: 1, turn: 0, order: [] });
          uc.on = true;
          const totalIni = hi + mod;
          const idx = uc.order.findIndex(x => x.id === t.id);
          if (idx >= 0) { uc.order[idx].val = totalIni; uc.order[idx].n = t.n; }
          else uc.order.push({ id: t.id, n: t.n, val: totalIni });
          uc.order.sort((a, b) => b.val - a.val);
          uc.turn = clamp(uc.turn, 0, Math.max(0, uc.order.length - 1));
          bcast({ t: 'ucombat', c: state.ucombat });
        }
        save(); break; }
      case 'adj': { if (SYS !== 'ordem') return; const r = getLog(); if (!r || !canEdit(ws, t) || t.s.cl !== 'analista' || t.s.an < 1 || r.tid !== t.id) return;
        const d = r.dice[clamp(m.di, 0, r.dice.length - 1)], dir = m.dir > 0 ? 1 : -1;
        if (!d || d.v + dir < 1 || d.v + dir > d.f) return; d.v += dir; t.s.an--; finalize(r);
        sheetB(t); bcast({ t: 'roll', r, upd: 1 }); save(); break; }
      case 'reroll': { if (SYS !== 'ordem') return; const r = getLog(); if (!r || !canEdit(ws, t) || t.s.cl !== 'vigilante' || t.s.pd[0] < 2) return;
        const d = r.dice[clamp(m.di, 0, r.dice.length - 1)]; if (!d || d.v === 1) return;
        t.s.pd[0] -= 2; d.v = rd(d.f); finalize(r);
        sheetB(t); bcast({ t: 'roll', r, upd: 1 }); save(); break; }
    }
  });
  ws.on('close', () => { if (ws.sys) { use(ws.sys); sendPresence(); } });
});
server.listen(PORT, () => console.log('Mesa de RPG em http://localhost:' + PORT + (process.env.GM_PASSWORD ? '' : '  (senha de mestre padrão: "mestre" – defina GM_PASSWORD!)')));

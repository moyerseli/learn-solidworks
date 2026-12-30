'use strict';
{
const $ = (s, r = document) => r.querySelector(s), app = $('#app');
const L = window.LESSONS, T = window.TRACKS, P = window.PROBLEMS;
const order = T.flatMap(t => t.lessons), partById = Object.fromEntries(P.map(p => [p.id, p]));
const thumb = { interface: 'v_iso', thinking: 'planes', extrude: 'ex4', revolve: 'rv3', fillets: 'fl2', holes: 'hw1', patterns: 'pl2', shell: 'sl4', refgeo: 'rg3', sweep: 'sw4', loft: 'lf3', equations: 'cf1', weldments: 'wd4', sheetmetal: 'sm4', surfaces: 'sf2', mates: 'mt4', assemblies: 'ax1', context: 'ct3', jigs: 'jg6', massprops: 'ms1', simulation: 'fe2', exam: 'p_mount', hardpoints: 'hp1', fsaeparts: 'tb1', asmjig: 'rj6', aarm: 'aa4', aarmjig: 'wj5' };
const thumbSvg = { setup: 'options', pdm: 'pdm', gdt: 'g_pos', gdtmods: 'gdt_rule1', sketch: 'sk3', relations: 'rel_tangent', tools: 'tool_pattern', drawings: 'sheet', tolerances: 'gdt', troubleshoot: 'sk4', loads: 'loads' };
const lessonImg = id => thumb[id] ? `<img class="shot" src="img/${thumb[id]}.webp" alt="" loading="lazy">` : `<img class="paper" src="draw/${thumbSvg[id]}.svg" alt="" loading="lazy">`;
const partImg = p => p.kind === 'part' || p.kind === 'asm' ? `<img class="shot" src="img/p_${p.id}.webp" alt="" loading="lazy">` : p.kind === 'sheet' ? '<img class="shot" src="img/sm3.webp" alt="" loading="lazy">' : p.kind === 'weld' ? '<img class="shot" src="img/wd3.webp" alt="" loading="lazy">' : p.kind === 'sim' ? '<img class="shot" src="img/fe1.webp" alt="" loading="lazy">' : `<img class="paper" src="draw/${p.draw}.svg" alt="" loading="lazy">`;
const levels = ['', 'Level 1: sketches and simple extrudes', 'Level 2: turned parts and patterns', 'Level 3: combined features', 'Level 4: advanced shapes, assemblies and analysis', 'Level 5: jigs and parts built off other parts', 'Level 6: Formula SAE'];
const fmtT = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/* ---------- progress: this browser first, then the viewer's own private record ---------- */
const KEY = 'lsw1';
let S = { l: {}, p: {}, d: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
let ref = null, ready = false, timer = 0;
const merge = (a, b) => {
  const o = { l: { ...b.l, ...a.l }, p: { ...(b.p || {}) }, d: a.d || {} };
  for (const k in a.p) { const x = a.p[k], y = o.p[k] || {}; o.p[k] = { a: x.a || y.a || 0, b: x.b || y.b || 0, t: Math.min(x.t || 1e9, y.t || 1e9) }; if (o.p[k].t === 1e9) delete o.p[k].t; }
  const x = a.w || {}, y = b.w || {}; o.w = { n: Math.max(x.n || 0, y.n || 0), s: x.s || 0, b: Math.max(x.b || 0, y.b || 0) };
  return o;
};
const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { local(); bar(); if (ref && ready) { clearTimeout(timer); timer = setTimeout(() => ref.set({ l: S.l, p: S.p, w: S.w || { n: 0, s: 0, b: 0 } }).catch(() => {}), 800); } };
(async () => {
  try {
    if (!window.claude || !claude.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    ref = db.doc(`data/users/${id}/progress`);
    const snap = await ref.get();
    if (snap.metadata && snap.metadata.fromCache && !snap.exists) return;
    const had = snap.exists ? snap.data() : { l: {}, p: {} }, before = JSON.stringify([S.l, S.p]);
    S = merge(S, had); ready = true; local(); bar();
    if (JSON.stringify([S.l, S.p]) !== before && ['home', 'lessons', 'practice'].includes(route())) draw();
    else if (route() === 'weight') draw();
    if (JSON.stringify([had.l || {}, had.p || {}, (had.w || {}).n || 0]) !== JSON.stringify([S.l, S.p, S.w.n])) save();
  } catch (e) {}
})();
const solved = p => S.p[p.id] && S.p[p.id].a;
const bar = () => { $('#prog').textContent = `${order.filter(i => S.l[i]).length} of ${order.length} lessons, ${P.filter(solved).length} of ${P.length} problems, ${(S.w || {}).n || 0} weights`; };

/* ---------- 3D viewer ---------- */
const views = [];
async function viewer(box, name, fallback) {
  const fail = () => { box.innerHTML = `<img class="fb" src="${fallback}" alt="Finished part">`; };
  let data; try { const r = await fetch(`mesh/${name}.json`); if (!r.ok) throw 0; data = await r.json(); } catch (e) { fail(); return null; }
  if (!window.THREE) { fail(); return null; }
  let R; try { R = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { fail(); return null; }
  if (!box.isConnected) { R.dispose(); return null; }
  box.innerHTML = '<span class="vt">Drag to rotate</span><div class="vb"><button data-v="iso">Iso</button><button data-v="front">Front</button><button data-v="top">Top</button><button data-v="right">Right</button><button data-v="in" aria-label="Zoom in">+</button><button data-v="out" aria-label="Zoom out">−</button></div>';
  box.prepend(R.domElement); R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -5000, 5000), g = new THREE.Group(); sc.add(g);
  sc.add(new THREE.AmbientLight(0xffffff, .5)); for (const [x, y, z, i] of [[-.35, .9, .8, .5], [.9, .25, .55, .32]]) { const d = new THREE.DirectionalLight(0xffffff, i); d.position.set(x, y, z); sc.add(d); }
  const last = data[data.length - 1], b = new THREE.Box3().setFromArray(last.p), c = b.getCenter(new THREE.Vector3()), rad = b.getSize(new THREE.Vector3()).length() / 2;
  const states = data.map(s => {
    const o = new THREE.Group(), pos = new THREE.Float32BufferAttribute(s.p, 3), nor = new THREE.Float32BufferAttribute(s.n, 3);
    for (const [idx, col] of [[s.t, 0xc3c8cd], [s.h, 0xff5a12]]) if (idx.length) { const q = new THREE.BufferGeometry(); q.setAttribute('position', pos); q.setAttribute('normal', nor); q.setIndex(idx); o.add(new THREE.Mesh(q, new THREE.MeshLambertMaterial({ color: col, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }))); }
    const seg = []; for (const e of s.e) for (let i = 0; i + 5 < e.length; i += 3) seg.push(e[i], e[i + 1], e[i + 2], e[i + 3], e[i + 4], e[i + 5]);
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3)); o.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x15171a })));
    o.position.set(-c.x, -c.y, -c.z); o.visible = false; g.add(o); return o;
  });
  let ry = -Math.PI / 4, rx = .53, zoom = 1, cur = states.length - 1; states[cur].visible = true;
  const paint = () => {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; R.setSize(w, h, false);
    const k = rad * 1.04 / zoom, a = w / h, m = a > 1 ? 1 : 1 / a; cam.left = -k * a * m; cam.right = k * a * m; cam.top = k * m; cam.bottom = -k * m; cam.updateProjectionMatrix();
    g.rotation.set(rx, ry, 0, 'XYZ'); R.render(sc, cam);
  };
  const ro = new ResizeObserver(paint); ro.observe(box);
  let drag = null; const el = R.domElement; el.setAttribute('role', 'img'); el.setAttribute('aria-label', '3D model you can rotate');
  el.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); if (e.button === 1) e.preventDefault(); });
  el.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
  el.addEventListener('pointermove', e => { if (!drag) return; ry += (e.clientX - drag[0]) * .01; rx = Math.max(-1.57, Math.min(1.57, rx + (e.clientY - drag[1]) * .01)); drag = [e.clientX, e.clientY]; paint(); });
  for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { drag = null; });
  $('.vb', box).addEventListener('click', e => { const v = e.target.dataset.v; if (!v) return; if (v === 'in') zoom = Math.min(5, zoom * 1.3); else if (v === 'out') zoom = Math.max(.6, zoom / 1.3); else [rx, ry] = { iso: [.53, -Math.PI / 4], front: [0, 0], top: [Math.PI / 2, 0], right: [0, -Math.PI / 2] }[v]; paint(); });
  paint();
  const api = { show(i) { states[cur].visible = false; cur = i; states[cur].visible = true; paint(); }, labels: data.map(s => s.l), kill() { ro.disconnect(); R.dispose(); R.forceContextLoss && R.forceContextLoss(); } };
  views.push(api); return api;
}

/* ---------- shared pieces ---------- */
const card = (href, img, t, d, st) => `<a class="card" href="${href}">${img}<h3>${t}</h3><p>${d}</p>${st ? `<span class="st">${st}</span>` : ''}</a>`;
const lessonCard = id => card(`#lesson-${id}`, lessonImg(id), L[id].title, L[id].blurb, S.l[id] ? 'Done' : '');
const what = p => p.kind === 'sketch' ? 'Find the area' : p.kind === 'asm' ? 'Three parts, three mates' : p.kind === 'sheet' ? 'Find the flat length' : p.kind === 'weld' ? 'Find the cut length' : p.kind === 'sim' ? 'Check against theory' : p.mat;
const partCard = p => { const s = S.p[p.id] || {}; return card(`#part-${p.id}`, partImg(p), p.title, what(p), s.a ? (s.b ? 'Solved, both parts' : 'Solved, change left') + (s.t ? `, best ${fmtT(s.t)}` : '') : ''); };
const pm = p => p ? `<div class="pm"><b>${p[0]}<i aria-hidden="true"><span style="color:var(--ok)">✓</span> <span style="color:#d5382b">×</span></i></b><dl>${p[1].map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl></div>` : '';
const pic = (src, alt, w) => `<img class="${/svg$/.test(src) ? 'paper' : 'shot'}${w ? ' wide' : ''}" src="${src}" alt="${alt || ''}" loading="lazy">`;
const step = (s, i) => `<div class="step${s.img ? '' : ' tx'}">${s.img ? pic(/\//.test(s.img) ? s.img : `img/${s.img}.webp`, `Step ${i + 1}: ${s.t || ''}`) : ''}<div>${s.t ? `<h3><span class="n">${i + 1}</span> ${s.t}</h3>` : `<span class="n">${i + 1}</span>`}<p>${s.d}</p>${pm(s.panel)}</div></div>`;
const block = b => b.p ? `<p>${b.p}</p>` : b.h ? `<h2>${b.h}</h2>`
  : b.fig ? `<figure>${/(ui|sheet|options|pdm|gdt_frame|gdt_rule1|loads)\.svg/.test(b.fig) ? `<button class="zoom" aria-label="Enlarge picture">${pic(b.fig, b.alt)}</button>` : pic(b.fig, b.alt)}<figcaption>${b.cap}</figcaption></figure>`
  : b.steps ? `<div>${b.steps.map(step).join('')}</div>`
  : b.grid ? `<div class="g">${b.grid.map(g => `<div>${pic(g.img, g.t)}<h3>${g.t}</h3><p>${g.d}</p></div>`).join('')}</div>`
  : b.list ? `<ul>${b.list.map(x => `<li>${x}</li>`).join('')}</ul>`
  : b.table ? `<div class="scroll"><table><thead><tr>${b.table.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  : b.model ? `<div class="model" data-m="${b.model}" data-f="${b.fallback}"><div class="view"><img class="fb" src="${b.fallback}" alt=""></div><div class="ro" style="margin-top:14px"><b></b><span class="mut">${b.say}</span></div><input type="range" id="md-${b.model}" min="0" value="0" step="1" aria-label="Build step"></div>`
  : b.chart ? chart() : b.mods ? mods() : b.calc ? calcBox() : b.tube ? tubeBox() : b.keys ? keys()
  : b.tip ? `<div class="tip"><h3>Tip</h3><p>${b.tip}</p></div>` : b.avoid ? `<div class="avoid"><h3>Watch out</h3><p>${b.avoid}</p></div>` : '';
const sideList = id => T.map(t => `<h3>${t.name}</h3>${t.lessons.map(l => `<a href="#lesson-${l}" class="${S.l[l] ? 'ok' : ''}"${l === id ? ' aria-current="page"' : ''}>${L[l].title}</a>`).join('')}`).join('');

/* ---------- GD&T chart, modifiers, calculator and keybinds (used in lessons and on the reference page) ---------- */
const GD = window.GDT, rowsAll = GD.flatMap(g => g.rows.map(r => ({ ...r, g: g.g })));
const ic = (id, big) => `<svg class="ic${big ? ' big' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${SYM[id]}"/></svg>`;
const full = r => r.n + (r.sub ? ' ' + r.sub : '');
const DAT = ['No datum', 'Needs a datum', 'Datum optional'];
const chart = () => GD.map(g => `<section class="gd"><h3 class="gh">${g.g}</h3><p class="mut">${g.note}</p>${g.rows.map(r => `<div class="step"><img class="paper" src="draw/g_${r.id}.svg" alt="${full(r)}: drawing callout and the zone it creates" loading="lazy"><div><h3>${ic(r.sym)} ${full(r)}</h3><p>${r.d}</p><p class="mut">${r.old ? '' : 'Good for: '}${r.use}.</p><p class="tags"><span>${DAT[r.dat]}</span><span>${r.mod ? 'M or L allowed' : 'No M or L'}</span>${r.old ? '<span class="old">Removed in ASME Y14.5-2018</span>' : ''}</p></div></div>`).join('')}</section>`).join('');
const mods = () => `<dl class="mods">${GMODS.map(m => `<div><dt><svg class="ic big" viewBox="0 0 24 24" aria-hidden="true">${m[0]}</svg></dt><dd><b>${m[1]}</b><br>${m[2]}</dd></div>`).join('')}</dl>`;
const keys = () => `<div class="ref">${TEAMKEYS.map(([h, r]) => `<section><h3 style="margin-bottom:8px">${h}</h3><table><tbody>${r.map(x => `<tr><td><kbd>${x[0]}</kbd></td><td>${x[1]}${x[2] ? `<br><span class="mut" style="font-size:14px">replaces ${x[2]}</span>` : ''}</td></tr>`).join('')}</tbody></table></section>`).join('')}</div>`;
const calcBox = () => `<form class="ans calc" id="gc"><div class="cg"><label>Feature<select id="gk"><option value="h">Hole or slot</option><option value="p">Pin or tab</option></select></label><label>Modifier<select id="gm"><option value="M">M (MMC)</option><option value="L">L (LMC)</option><option value="">None</option></select></label><label>Smallest allowed size<input id="g1" inputmode="decimal"></label><label>Biggest allowed size<input id="g2" inputmode="decimal"></label><label>Tolerance in the frame<input id="gt" inputmode="decimal"></label><label>Measured size<input id="ga" inputmode="decimal"></label></div><div id="go2" role="status"></div></form>`;
/* tube in push or pull, plus a bolt in double shear */
const TB = [['tO', 'Tube outside diameter (mm)', '16'], ['tW', 'Wall thickness (mm)', '1.5'], ['tL', 'Length, joint to joint (mm)', '322'], ['tF', 'Force in the tube (N)', '4000'], ['tS', 'Yield strength (MPa)', '305'], ['tE', 'Stiffness, E (GPa)', '200']];
const BOLT = { M6: 20.1, M8: 36.6, M10: 58 };
const tubeBox = () => `<form class="ans calc" id="tc"><div class="cg">${TB.map(t => `<label>${t[1]}<input id="${t[0]}" inputmode="decimal"></label>`).join('')}<label>Bolt, class 8.8<select id="tB">${Object.keys(BOLT).map(b => `<option>${b}</option>`).join('')}</select></label></div><div id="to2" role="status"></div></form>`;
/* mm, N, MPa. Johnson's formula for short tubes, Euler's for long ones */
function tubeCalc(D, w, L, F, Sy, E, bolt) {
  const d = D - 2 * w, A = Math.PI / 4 * (D * D - d * d), I = Math.PI / 64 * (D ** 4 - d ** 4), sl = L / Math.sqrt(I / A), cc = Math.sqrt(2 * Math.PI ** 2 * E * 1000 / Sy), long = sl > cc;
  const Pb = long ? Math.PI ** 2 * E * 1000 * I / (L * L) : A * Sy * (1 - Sy * sl * sl / (4 * Math.PI ** 2 * E * 1000)), Py = A * Sy, Ps = 2 * BOLT[bolt] * .6 * 800;
  return { A, I, s: F / A, Pb, Py, Ps, fy: Py / F, fb: Pb / F, fs: Ps / F, long, g: A * L * 7.85e-3 };
}
function wireTube() {
  if (!$('#tc')) return; const c = S.d._t = S.d._t || Object.fromEntries([...TB.map(t => [t[0], t[2]]), ['tB', 'M8']]), ids = Object.keys(c), n = x => Math.round(x).toLocaleString('en-US');
  const run = () => {
    for (const i of ids) c[i] = $('#' + i).value; local(); const v = TB.map(t => parseFloat(c[t[0]])), out = $('#to2');
    if (!v.every(x => isFinite(x) && x > 0)) { out.innerHTML = '<p>Fill in every box with a number above zero.</p>'; return; }
    if (v[1] * 2 > v[0]) { out.innerHTML = '<p class="fb2 n">The wall is thicker than half the tube.</p>'; return; }
    const r = tubeCalc(...v, c.tB), m = Math.min(r.fy, r.fb, r.fs), who = m === r.fs ? 'the bolt' : m === r.fb ? 'buckling' : 'yielding';
    out.innerHTML = `<div class="scroll"><table><thead><tr><th>Check</th><th>Fails at</th><th>Safety factor</th></tr></thead><tbody>${[['Tube yields', r.Py, r.fy], [`Tube buckles (${r.long ? 'long tube, Euler' : 'short tube, Johnson'})`, r.Pb, r.fb], [`${c.tB} bolt shears, double shear`, r.Ps, r.fs]].map(x => `<tr><td>${x[0]}</td><td style="white-space:nowrap">${n(x[1])} N</td><td>${x[2].toFixed(1)}</td></tr>`).join('')}</tbody></table></div><p class="fb2 ${m < 1 ? 'n' : ''}" style="margin-top:14px">${m < 1 ? `This fails: ${who} cannot carry the load.` : `The lowest safety factor is ${m.toFixed(1)}, from ${who}.`}</p><p class="mut" style="font-size:15px;margin-top:8px">Area ${r.A.toFixed(1)} mm², stress ${r.s.toFixed(1)} MPa, steel tube weighs ${r.g.toFixed(0)} g. The bolt check assumes threads in the cut.</p>`;
  };
  for (const i of ids) { $('#' + i).value = c[i]; $('#' + i).addEventListener('input', run); } $('#tc').onsubmit = e => e.preventDefault(); run();
}
const r3 = x => String(+x.toFixed(3));
/* k: 'h' or 'p'; returns the numbers behind bonus tolerance and virtual condition */
function geo(k, m, lo, hi, t, a) {
  const hole = k === 'h', mmc = hole ? lo : hi, lmc = hole ? hi : lo, bonus = m === 'M' ? Math.abs(a - mmc) : m === 'L' ? Math.abs(a - lmc) : 0;
  return { mmc, lmc, bonus, total: t + bonus, vc: m === 'M' ? (hole ? mmc - t : mmc + t) : m === 'L' ? (hole ? lmc + t : lmc - t) : null };
}
function wireCalc() {
  if (!$('#gc')) return; const c = S.d._c = S.d._c || { gk: 'h', gm: 'M', g1: '10', g2: '10.3', gt: '0.2', ga: '10.1' }, ids = ['gk', 'gm', 'g1', 'g2', 'gt', 'ga'];
  const run = () => {
    for (const i of ids) c[i] = $('#' + i).value; local(); const [lo, hi, t, a] = ['g1', 'g2', 'gt', 'ga'].map(i => parseFloat(c[i])), out = $('#go2');
    if (![lo, hi, t, a].every(isFinite)) { out.innerHTML = '<p>Fill in every box with a number.</p>'; return; }
    if (lo > hi) { out.innerHTML = '<p class="fb2 n">The smallest size is bigger than the biggest size.</p>'; return; }
    if (a < lo - 1e-9 || a > hi + 1e-9) { out.innerHTML = '<p class="fb2 n">The measured size is outside its limits, so the part fails on size alone.</p>'; return; }
    const g = geo(c.gk, c.gm, lo, hi, t, a), mx = g.total || 1;
    out.innerHTML = `<div class="tb"><i style="width:${t / mx * 100}%"></i><i class="bn" style="width:${g.bonus / mx * 100}%"></i></div><dl class="sp"><dt>Stated tolerance</dt><dd>${r3(t)}</dd><dt>Bonus</dt><dd>${r3(g.bonus)}</dd><dt>Total allowed</dt><dd>${r3(g.total)}</dd><dt>MMC, LMC</dt><dd>${r3(g.mmc)}, ${r3(g.lmc)}</dd><dt>Virtual condition</dt><dd>${g.vc === null ? 'Only fixed when you use M or L' : r3(g.vc)}</dd></dl>`;
  };
  for (const i of ids) { $('#' + i).value = c[i]; $('#' + i).addEventListener('input', run); } $('#gc').onsubmit = e => e.preventDefault(); run();
}

/* ---------- Drills: symbols, tolerance numbers and shortcuts ---------- */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const four = (right, pool) => shuffle([right, ...shuffle([...new Set(pool)].filter(x => x !== right)).slice(0, 3)]);
function askSymbol() {
  const r = pick(rowsAll), t = Math.floor(Math.random() * 5), names = [...new Set(rowsAll.map(x => x.n))];
  if (t === 0) return { q: 'What is this symbol called?', art: `<div class="bigsym">${ic(r.sym, 1)}</div>`, o: four(r.n, names), a: r.n, w: r.d };
  if (t === 1) return { q: 'Which control creates this zone?', art: `<img class="paper crop" src="draw/g_${r.id}.svg" alt="A tolerance zone">`, o: four(r.n, names), a: r.n, w: r.d };
  if (t === 2) { const s = [...new Set(rowsAll.map(x => x.sym))], id = r.sym; return { q: `Pick the symbol for ${r.n.toLowerCase()}.`, art: '', o: four(id, s), a: id, w: r.d, sym: 1 }; }
  if (t === 3) return { q: `Does ${full(r).toLowerCase()} use a datum?`, art: `<div class="bigsym">${ic(r.sym, 1)}</div>`, o: ['Never', 'Always', 'Optional'], a: ['Never', 'Always', 'Optional'][r.dat], w: r.dat === 0 ? 'Form controls compare a feature only with its own perfect shape.' : r.dat === 2 ? 'Without a datum, profile controls only shape. With datums, it also controls angle and location.' : 'It is always measured from a datum.' };
  return { q: `Can ${full(r).toLowerCase()} use M or L?`, art: `<div class="bigsym">${ic(r.sym, 1)}</div>`, o: ['Yes', 'No'], a: r.mod ? 'Yes' : 'No', w: r.mod ? 'It controls an axis or mid-plane of something with a size, so it can earn a bonus.' : 'It controls a surface, or the control does not allow material modifiers.' };
}
function askNumber() {
  const t = Math.floor(Math.random() * 4);
  if (t === 3) { const x = .02 + Math.floor(Math.random() * 14) * .01, y = .02 + Math.floor(Math.random() * 14) * .01; return { q: 'What is the position error, as a diameter?', art: `<ul class="chg"><li>Hole is off by ${r3(x)} mm in X</li><li>Hole is off by ${r3(y)} mm in Y</li></ul>`, v: 2 * Math.hypot(x, y), tol: .0025, u: 'mm', w: `2 x √(${r3(x)}² + ${r3(y)}²) = ${r3(2 * Math.hypot(x, y))}` }; }
  const k = pick(['h', 'p']), m = pick(['M', 'M', 'L']), nom = pick([6, 8, 10, 12, 16, 20, 25]), span = pick([.1, .15, .2, .3]), lo = k === 'h' ? nom : nom - span, hi = k === 'h' ? nom + span : nom, tol = pick([.05, .1, .2, .25]), n = Math.round(span * 100), a = lo + (1 + Math.floor(Math.random() * (n - 1))) * .01, g = geo(k, m, lo, hi, tol, a), f = k === 'h' ? 'Hole' : 'Pin';
  const frame = `<div class="fr"><span>${ic('pos')}</span><span>Ø${r3(tol)} <em>${m}</em></span><span>A</span><span>B</span><span>C</span></div>`, spec = `<ul class="chg"><li>${f} Ø${lo.toFixed(2)} to Ø${hi.toFixed(2)}</li>${t < 2 ? `<li>Measured size Ø${a.toFixed(2)}</li>` : ''}</ul>${frame}`;
  if (t === 0) return { q: 'What is the bonus tolerance?', art: spec, v: g.bonus, tol: .0011, u: 'mm', w: `${m === 'M' ? 'MMC' : 'LMC'} is ${r3(m === 'M' ? g.mmc : g.lmc)}. The measured size is ${r3(g.bonus)} away from it.` };
  if (t === 1) return { q: 'What is the total position tolerance for this part?', art: spec, v: g.total, tol: .0011, u: 'mm', w: `Stated ${r3(tol)} + bonus ${r3(g.bonus)} = ${r3(g.total)}. ${m === 'M' ? 'MMC' : 'LMC'} is ${r3(m === 'M' ? g.mmc : g.lmc)}.` };
  const plus = (m === 'M') !== (k === 'h'); return { q: 'What is the virtual condition?', art: spec, v: g.vc, tol: .0011, u: 'mm', w: `${m === 'M' ? 'MMC' : 'LMC'} ${r3(m === 'M' ? g.mmc : g.lmc)} ${plus ? '+' : '-'} tolerance ${r3(tol)} = ${r3(g.vc)}.` };
}
const KEYS = TEAMKEYS.flatMap(g => g[1]);
function askKey() { const k = pick(KEYS); return { q: `Press the key for ${k[1]}`, art: '<p class="mut">Use your keyboard, or click an answer.</p>', o: four(k[0], KEYS.map(x => x[0])), a: k[0], w: `${k[0]} is ${k[1]}.${k[2] ? ` It replaces the default: ${k[2]}.` : ''}`, key: 1 }; }
const MODES = { sym: ['GD&T symbols', askSymbol, 'Name the symbol, read the zone, and know which ones need a datum.', '#lesson-gdt'], num: ['Tolerance numbers', askNumber, 'Work out bonus tolerance, virtual condition and position error.', '#lesson-gdtmods'], key: ['Shortcuts', askKey, 'The optional team keybinds from the setup lesson, not the defaults.', '#lesson-setup'] };
let Q = null;
function drills() {
  const mode = MODES[S.d._m] ? S.d._m : 'sym', M = MODES[mode], sc = S.d._g = S.d._g || {}, my = sc[mode] = sc[mode] || { n: 0, s: 0, b: 0 }; Q = M[1](); let tries = 0, over = false;
  app.innerHTML = `<div class="band" style="background:var(--alu)"><div class="in"><h1>Drills</h1><p style="margin:16px 0 22px;font-size:18px">${M[2]}</p><div class="in2" id="dm" role="group" aria-label="Drill">${Object.entries(MODES).map(([k, v]) => `<button data-m="${k}" aria-pressed="${k === mode}">${v[0]}</button>`).join('')}</div></div></div>
  <div class="band"><div class="in drill"><h2 id="dq">${Q.q}</h2><div class="art">${Q.art}</div>${Q.o ? `<div class="q" style="border:0;padding:0"><div class="o" id="dopt">${Q.o.map(o => `<button data-v="${o}"${Q.sym ? ` aria-label="Symbol option"` : ''}>${Q.sym ? ic(o, 1) : Q.key ? `<kbd>${o}</kbd>` : o}</button>`).join('')}</div></div>` : `<form id="df" class="in2"><label for="dv" class="vh">Answer</label><input id="dv" inputmode="decimal" autocomplete="off"><span>${Q.u}</span><button class="pri">Check</button></form>`}
  <p class="fb2" role="status" id="dr"></p><div id="dn2"></div><p class="mut" id="ds" style="margin-top:24px"></p><p style="margin-top:8px"><a href="${M[3]}">Review the lesson</a></p></div></div>`;
  const out = $('#dr'), stats = () => { $('#ds').textContent = `${my.n} right, ${my.s} in a row on the first try, best run ${my.b}.`; }; stats();
  const say = (ok, m) => { out.className = 'fb2 ' + (ok ? 'y' : 'n'); out.textContent = m; };
  const win = () => { over = true; my.n++; my.s = tries ? 0 : my.s + 1; my.b = Math.max(my.b, my.s); local(); stats(); say(1, 'Correct. ' + Q.w); $('#dn2').innerHTML = '<button class="pri" id="dx">Next question</button>'; $('#dx').onclick = () => drills(); $('#dx').focus(); };
  const miss = m => { tries++; my.s = 0; local(); stats(); say(0, m); };
  $('#dm').onclick = e => { const m = e.target.dataset.m; if (m) { S.d._m = m; local(); drills(); } };
  if (Q.o) {
    const tryIt = v => { if (over) return; const b = [...app.querySelectorAll('#dopt button')].find(x => x.dataset.v === v); if (v === Q.a) { for (const x of app.querySelectorAll('#dopt button')) x.disabled = true; if (b) b.classList.add('good'); win(); } else { if (b) { b.classList.add('bad'); b.disabled = true; } miss(Q.key ? `${v} is not it. Try again.` : 'Not that one. Try again.'); } };
    $('#dopt').onclick = e => { const b = e.target.closest('button'); if (b) tryIt(b.dataset.v); }; Q.tryIt = tryIt;
  } else $('#df').onsubmit = e => { e.preventDefault(); if (over) return; const v = parseFloat($('#dv').value.replace(/[,Øø]/g, '')); if (!isFinite(v)) return say(0, 'Enter a number.'); if (Math.abs(v - Q.v) <= Q.tol) { $('#dv').disabled = true; win(); } else miss(tries ? `Here is how: ${Q.w} Type it in to go on.` : 'Not right. Check whether you used the biggest or smallest size, then try again.'); };
}
addEventListener('keydown', e => {
  if (route() !== 'drills' || !Q || !Q.key || !Q.tryIt || $('#dx') || e.altKey || e.metaKey) return;
  const k = /^Key[A-Z]$/.test(e.code) ? e.code[3] : /^F\d+$/.test(e.key) ? e.key : ''; if (!k) return;
  const s = (e.ctrlKey ? 'Ctrl + ' : '') + (e.shiftKey ? 'Shift + ' : '') + k; if (e.ctrlKey && !KEYS.some(x => x[0] === s)) return;
  e.preventDefault(); Q.tryIt(s);
});

/* ---------- My work: pictures you save with a problem ----------
   In Claude they are uploaded and listed in the viewer's private records. Anywhere else they stay in this browser (IndexedDB). */
const within = (p, ms) => Promise.race([Promise.resolve(p).catch(() => null), new Promise(r => setTimeout(() => r(null), ms))]);
const cloudPics = (async () => {
  if (!window.claude || !claude.use) return null;
  const [db, user, assets] = await within(Promise.all([claude.use('db'), claude.use('user'), claude.use('assets')]), 10000) || [];
  if (!db || !user || !assets) return null; const id = await within(user.id(), 5000); return id ? { col: db.collection(`data/users/${id}/lists/photos`), assets } : null;
})().catch(() => null);
let idb = null;
const store = () => idb = idb || new Promise((ok, no) => { const r = indexedDB.open('lsw-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('pics', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => { idb = null; no(r.error); }; });
const idbDo = async (mode, f) => { const d = await store(); return new Promise((ok, no) => { const t = d.transaction('pics', mode), q = f(t.objectStore('pics')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error || q.error); }); };
const urls = new Map();
async function listPics(part) {
  const out = []; let bad = false;
  try { for (const r of await idbDo('readonly', s => s.getAll())) { if (!urls.has(r.id)) urls.set(r.id, URL.createObjectURL(r.blob)); out.push({ id: r.id, p: r.p, t: r.t, url: urls.get(r.id) }); } } catch (e) { bad = !(await cloudPics); }
  const c = await cloudPics; if (c) { try { for (const d of (await c.col.get()).docs) { const v = d.data(); if (/^[\w-]+$/.test(v.a)) out.push({ id: d.id, p: v.p, t: +v.t || 0, a: v.a, url: '/_blob/' + v.a }); } } catch (e) { bad = true; } }
  const r = out.filter(x => partById[x.p] && (!part || x.p === part)).sort((a, b) => b.t - a.t); r.bad = bad; return r;
}
async function shrink(file) {
  const im = new Image(), u = URL.createObjectURL(file);
  try { im.src = u; await im.decode(); const k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); const b = await new Promise(r => c.toBlob(r, 'image/webp', .9)); if (!b) throw 0; return b; } finally { URL.revokeObjectURL(u); }
}
async function addPic(part, file) {
  const blob = await shrink(file), id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), c = await cloudPics, t = Date.now();
  if (c) { const a = await c.assets.upload(blob); try { await c.col.doc(id).set({ p: part, a: a.id, t }); } catch (e) { c.assets.delete(a.id).catch(() => {}); throw e; } }
  else { await idbDo('readwrite', s => s.put({ id, p: part, t, blob })); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); }
}
async function dropPic(x) {
  if (x.a) { const c = await cloudPics; await c.col.doc(x.id).delete(); await c.assets.delete(x.a).catch(() => {}); }
  else { await idbDo('readwrite', s => s.delete(x.id)); URL.revokeObjectURL(x.url); urls.delete(x.id); }
}
const when = t => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ', ' + new Date(t).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
const picCard = (x, i, named) => `<figure class="pc"><button class="zoom" aria-label="Enlarge your picture"><img src="${x.url}" alt="Your ${partById[x.p].title}, ${when(x.t)}" loading="lazy"></button><figcaption>${named ? `<a href="#part-${x.p}">${partById[x.p].title}</a><br>` : ''}${when(x.t)} <button class="lk" data-rm="${i}">Remove</button></figcaption></figure>`;
function wirePics(box, get, redraw) {
  box.onclick = async e => { const b = e.target.closest('[data-rm]'); if (!b) return; if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Click again to remove'; setTimeout(() => { if (b.isConnected) { delete b.dataset.ok; b.textContent = 'Remove'; } }, 4000); return; } b.disabled = true; try { await dropPic(get()[+b.dataset.rm]); } catch (x) { b.textContent = 'Could not remove. Try again'; b.disabled = false; return; } redraw(); };
}
const workBox = () => `<section id="wk" class="wk"><h2>My work</h2><div class="dz" id="dz"><label class="btn" for="pf">Add a picture</label><input type="file" id="pf" class="vh" accept="image/*" multiple><p class="mut">Or paste a screenshot with Ctrl + V, or drag one here.</p></div><p class="fb2" role="status" id="pm"></p><div class="pcs" id="pcs"></div><p class="mut" id="pn" style="font-size:14.5px;margin-top:12px"></p></section>`;
let takePics = null;
function wireWork(part) {
  const box = $('#pcs'), msg = $('#pm'), dz = $('#dz'), here = () => box.isConnected; let list = [], busy = false;
  const say = (ok, m) => { if (!here()) return; msg.className = 'fb2 ' + (ok ? 'y' : 'n'); msg.textContent = m; };
  const show = async () => { const l = await listPics(part); if (!here()) return; list = l; box.innerHTML = l.map((x, i) => picCard(x, i)).join(''); if (l.bad) say(0, 'Some pictures could not be loaded. Reload the page to try again.'); };
  cloudPics.then(c => { if (here()) $('#pn').textContent = c ? 'Pictures are saved with your copy of this page.' : 'Pictures are saved in this browser only. Clearing its site data deletes them, so keep your SolidWorks files too.'; });
  takePics = async files => {
    const f = [...files].filter(x => x.type.startsWith('image/') || !x.type); if (!f.length) return say(0, 'That is not a picture. Use a PNG or JPG.'); if (busy) return say(0, 'Still saving the last one. Try again in a moment.'); busy = true; let n = 0, why = '';
    for (const x of f) { say(1, `Saving picture ${n + 1} of ${f.length}.`); try { await addPic(part, x); n++; } catch (e) { why = e && /quota/i.test(e.name + e.message) ? 'There is no storage space left. Remove an older picture first.' : e && e.name === 'EncodingError' ? 'That file could not be opened. Use a PNG or JPG.' : 'The picture was not saved. Try again.'; } }
    busy = false; say(!why, why || (n === 1 ? 'Picture saved.' : `${n} pictures saved.`)); show();
  };
  $('#pf').onchange = e => { const f = [...e.target.files]; e.target.value = ''; if (f.length) takePics(f); };
  dz.ondragover = e => { e.preventDefault(); dz.classList.add('on'); }; dz.ondragleave = () => dz.classList.remove('on'); dz.ondrop = e => { e.preventDefault(); dz.classList.remove('on'); takePics(e.dataTransfer.files); };
  wirePics(box, () => list, show); show();
}
addEventListener('paste', e => { if (!$('#wk') || !takePics) return; const f = [...(e.clipboardData ? e.clipboardData.files : [])].filter(x => x.type.startsWith('image/')); if (f.length) { e.preventDefault(); $('#wk').scrollIntoView({ block: 'center' }); takePics(f); } });

/* ---------- pages ---------- */
function home() {
  const next = order.find(i => !S.l[i]) || order[0], fresh = !Object.keys(S.l).length;
  app.innerHTML = `<div class="band hero"><div class="in"><div class="top"><div><h1>Learn SolidWorks by building parts</h1><p>Short lessons with a picture for every step, then drawings to model yourself. Enter its weight and find out right away if the part is correct.</p><div class="row"><a class="btn pri" href="#lesson-${next}">${fresh ? 'Start with the first lesson' : 'Continue: ' + L[next].title}</a><a class="btn" href="#weight">Take the Weight Test</a></div></div><div class="view" id="hv"><img class="fb" src="img/p_mount.webp" alt="Motor mount"></div></div>
  <div class="scale"><div class="ro"><b id="hn">Cut-Extrude2</b><span class="mut" id="hc">Drag the rollback bar</span></div><input type="range" id="rb" min="0" max="6" value="6" step="1" aria-label="Rollback bar: step through the part’s features"><div class="tk" id="tk"></div></div></div></div>
  <section class="band" id="lessons-list"><div class="in"><h2 style="margin-bottom:24px">Lessons</h2>${T.map(t => `<div class="track"><h3>${t.name}</h3><div class="cards">${t.lessons.map(lessonCard).join('')}</div></div>`).join('')}</div></section>
  <section class="band dark"><div class="in"><h2>Practice parts</h2><p class="mut" style="margin:12px 0 26px">Each one has a dimensioned drawing, a model to rotate, an answer check and worked steps if you get stuck.</p><div class="cards">${['shaft', 'pillow', 'bellcrank', 'mount'].map(i => partCard(partById[i])).join('')}</div><p style="margin-top:28px"><a class="btn" href="#practice">See all ${P.length} problems</a></p></div></section>`;
  viewer($('#hv'), 'hero', 'img/p_mount.webp').then(v => {
    const r = $('#rb'), names = v ? v.labels : ['Boss-Extrude1', 'Boss-Extrude2', 'Fillet1', 'Mirror1', 'Cut-Extrude1', 'CirPattern1', 'Cut-Extrude2']; if (!r) return;
    const say = ['Base plate, 12 mm', 'Back plate added', 'Top corners rounded', 'Two gussets, one mirrored', 'Motor bore cut', 'Four bolt holes patterned', 'Base slots cut'];
    $('#tk').innerHTML = names.map(n => `<span>${n}</span>`).join('');
    const f = () => { const i = +r.value; v && v.show(i); $('#hn').textContent = names[i]; $('#hc').textContent = `${i + 1} of ${names.length}: ${say[i]}`; };
    r.addEventListener('input', f); r.value = 3; f();
  });
}
function lesson(id) {
  const l = L[id], i = order.indexOf(id), pr = P.filter(p => p.les.includes(id)), prev = order[i - 1], next = order[i + 1];
  app.innerHTML = `<div class="band"><div class="in les"><nav class="side" aria-label="All lessons">${sideList(id)}</nav><article class="body"><details class="mside"><summary>All lessons (${i + 1} of ${order.length})</summary><nav class="side">${sideList(id)}</nav></details><h1>${l.title}</h1><p class="lead">${l.blurb}</p>${l.blocks.map(block).join('')}
  <h2>Quick check</h2><div id="qz">${l.quiz.map((q, n) => `<div class="q" data-q="${n}"><h3>${q.q}</h3><div class="o">${q.o.map((o, k) => `<button data-o="${k}">${o}</button>`).join('')}</div><p class="w" role="status"></p></div>`).join('')}</div>
  ${pr.length ? `<h2>Practice this</h2><div class="cards">${pr.map(partCard).join('')}</div>` : ''}
  <div class="nav">${prev ? `<a class="btn" href="#lesson-${prev}">Back: ${L[prev].title}</a>` : '<span></span>'}<button id="dn">${S.l[id] ? 'Marked as done' : 'Mark as done'}</button>${next ? `<a class="btn pri" href="#lesson-${next}">Next: ${L[next].title}</a>` : '<a class="btn pri" href="#practice">Go to practice</a>'}</div></article></div></div>`;
  { const sd = $('.les > .side'), c = $('[aria-current]', sd); if (c) sd.scrollTop = c.offsetTop - sd.clientHeight / 2; }
  const done = v => { if (v) S.l[id] = 1; else delete S.l[id]; $('#dn').textContent = v ? 'Marked as done' : 'Mark as done'; for (const a of app.querySelectorAll(`.side a[href="#lesson-${id}"]`)) a.classList.toggle('ok', !!v); save(); };
  $('#dn').onclick = () => done(!S.l[id]);
  for (const m of app.querySelectorAll('.model')) viewer($('.view', m), m.dataset.m, m.dataset.f).then(v => {
    const r = $('input', m), n = $('b', m); if (!v) { r.remove(); n.remove(); return; }
    r.max = v.labels.length - 1; const f = () => { v.show(+r.value); n.textContent = v.labels[+r.value]; }; r.addEventListener('input', f); r.value = Math.min(2, v.labels.length - 1); f();
  });
  wireCalc(); wireTube();
  let right = 0;
  $('#qz').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const box = b.closest('.q'), q = l.quiz[+box.dataset.q], ok = +b.dataset.o === q.a;
    if (!ok) { b.classList.add('bad'); b.disabled = true; $('.w', box).textContent = 'Not that one. Try again.'; return; }
    for (const x of box.querySelectorAll('button')) x.disabled = true; b.classList.add('good'); $('.w', box).textContent = 'Correct. ' + q.w;
    if (++right === l.quiz.length) done(1);
  };
}
function practice() {
  app.innerHTML = `<div class="band" style="background:var(--alu)"><div class="in"><h1>Practice</h1><p style="margin:16px 0 22px;font-size:18px">Model the part from its drawing, set the material, and enter its weight from Evaluate, Mass Properties. A part only counts as solved when the weight is right. All dimensions are in millimeters.</p><div class="row"><button class="pri" id="rnd">Pick one I have not solved</button><a class="btn" href="#weight">Take the Weight Test</a><a class="btn" href="#drills">Drills: GD&T and shortcuts</a></div></div></div><div class="band"><div class="in">${[1, 2, 3, 4, 5, 6].map(n => `<div class="track"><h3>${levels[n]}</h3><div class="cards">${P.filter(p => p.level === n).map(partCard).join('')}</div></div>`).join('')}<div id="mw"></div></div></div>`;
  const mw = $('#mw'), all = async () => { const l = await listPics(); if (!mw.isConnected) return; mw.innerHTML = l.length ? `<div class="track"><h3>My work</h3><div class="pcs">${l.map((x, i) => picCard(x, i, 1)).join('')}</div></div>` : ''; wirePics(mw, () => l, all); }; all();
  $('#rnd').onclick = () => { const left = P.filter(p => !solved(p)), a = left.length ? left : P; location.hash = 'part-' + a[Math.floor(Math.random() * a.length)].id; };
}
const DENS = [['AISI 1020', 7900], ['1060 or 6061 Alloy', 2700], ['Plain Carbon Steel', 7800], ['ABS', 1020], ['AISI 304', 8000], ['AISI 4130 Steel', 7850], ['no material (1000 kg/m³)', 1000]];
function judge(p, v, which) {
  const t = which === 'a' ? p.a : p.b, tol = (p.tol || .5) / 100, near = Math.max(Math.abs(t) * tol, which === 'b' && p.kind === 'asm' ? .05 : 0);
  if (Math.abs(v - t) <= near) return [1, 'Correct.'];
  const f = (x, y) => Math.abs(x / y - 1) < .004;
  if (p.hint && p.hint.some(h => h[1] === which && Math.abs(v / h[0] - 1) < .0012)) return [0, p.hintt];
  if (f(v * 1000, t)) return [0, 'That looks like kilograms. Enter grams.'];
  if (p.rho && (which === 'a' || p.kind === 'part')) for (const [n, d] of DENS) if (d !== p.rho && f(v * p.rho / d, t)) return [0, `Your shape is right, but the density matches ${n}. Set the material to ${p.mat}.`];
  if (p.kind === 'part' && which === 'a') {
    for (let i = 0; i < p.steps.length - 1; i++) if (f(v, p.steps[i].m)) return [0, `That matches the part before “${p.steps[i + 1].t}”. Check that step and anything after it.`];
    for (let i = 1; i < p.steps.length; i++) { const dm = p.steps[i].m - p.steps[i - 1].m; if (Math.abs(dm) > t * .006 && f(v, t - dm)) return [0, `The difference equals one step: “${p.steps[i].t}”. Is it missing or the wrong depth?`]; }
  }
  if (which === 'b' && f(v, p.a)) return [0, 'That is the answer from before the change. Rebuild with Ctrl + B and read it again.'];
  const pc = (v / t - 1) * 100, many = p.kind === 'part' || p.kind === 'asm' && which === 'a';
  return [0, Math.abs(pc) < 3 ? `Close: ${Math.abs(pc).toFixed(1)}% too ${pc > 0 ? 'high' : 'low'}. Look for a small feature such as a fillet, chamfer or hole depth.` : `Too ${pc > 0 ? 'high' : 'low'}${Math.abs(pc) < 400 ? ` by ${Math.abs(pc).toFixed(0)}%` : ''}. ${many ? 'Check the material first, then the overall sizes.' : 'Check the overall sizes first.'}`];
}
let tick = 0;
const ask = p => p.ask === 'Mass' ? 'Weight' : p.ask === 'Total mass' ? 'Total weight' : p.ask;
function part(id) {
  const p = partById[id], i = P.indexOf(p), st = S.p[id] || {}, dr = S.d[id] || {}, same = !p.askb;
  const les = p.les.map(l => `<a href="#lesson-${l}">${L[l].title}</a>`).join(', ');
  app.innerHTML = `<div class="band"><div class="in"><h1>${p.title}</h1><p class="lead" style="margin:10px 0 24px">${levels[p.level].split(':')[0]}. Uses ${les}.</p><div class="part"><div><button class="zoom" aria-label="Enlarge drawing"><img class="paper" src="draw/${p.draw}.svg" alt="Dimensioned drawing of ${p.title}"></button><p class="mut" style="font-size:14.5px;margin-top:8px">Click the drawing to enlarge it.</p>${p.id === 'assembly' ? '<p class="mut" style="margin-top:10px">The clevis is the <a href="#part-clevis">Clevis end</a> problem.</p>' : ''}
  ${p.note ? `<div class="tip" style="margin-top:16px"><h3>Before you start</h3><p>${p.note}</p></div>` : ''}${p.mesh ? `<h2 style="margin:32px 0 14px">What it should look like</h2><div class="view" id="pv"><img class="fb" src="img/p_${p.id}.webp" alt="${p.title}"></div>` : ''}</div>
  <div><div class="ans"><dl class="sp">${p.mat ? `<dt>Material</dt><dd>${p.mat}</dd>` : ''}${p.rho ? `<dt>Density</dt><dd>${p.rho.toLocaleString('en-US')} kg/m³</dd>` : ''}<dt>Units</dt><dd>mm${p.unit === 'g' ? ', grams' : ''}</dd></dl>
  <form id="fa"><label for="ia">${ask(p)}</label><div class="in2"><input id="ia" inputmode="decimal" autocomplete="off"><span>${p.unit}</span><button class="pri">Check</button></div><p class="fb2" role="status" id="ra"></p></form>
  <form id="fb"><h3>${same ? 'Now change it' : 'Second question'}</h3><p style="margin:6px 0 12px">${p.vary}</p><label for="ib">${p.askb || 'New ' + ask(p).toLowerCase()}</label><div class="in2"><input id="ib" inputmode="decimal" autocomplete="off"><span>${p.unitb || p.unit}</span><button>Check</button></div><p class="fb2" role="status" id="rb2"></p></form>
  <div class="tm"><b id="tv">0:00</b><button id="ts">Start timer</button><span class="mut" id="tb"></span></div></div>
  <p class="mut" style="margin-top:14px;font-size:14.5px">Answers within ${p.tol || .5}% count as correct.</p></div></div>
  ${workBox()}
  <h2 style="margin:44px 0 8px">Worked steps</h2><p class="mut">Try it alone first. Then open one step at a time.</p><div id="ws" style="margin-top:12px"></div><button id="ms">Show the first step</button>
  <div class="nav">${i ? `<a class="btn" href="#part-${P[i - 1].id}">Back: ${P[i - 1].title}</a>` : '<span></span>'}${P[i + 1] ? `<a class="btn pri" href="#part-${P[i + 1].id}">Next: ${P[i + 1].title}</a>` : '<a class="btn" href="#practice">All problems</a>'}</div></div></div>`;
  if (p.mesh) viewer($('#pv'), p.id, `img/p_${p.id}.webp`);
  wireWork(id);
  $('#ia').value = dr.a || ''; $('#ib').value = dr.b || '';
  for (const k of ['a', 'b']) {
    const inp = $('#i' + k), out = $(k === 'a' ? '#ra' : '#rb2');
    if (st[k]) { out.className = 'fb2 y'; out.textContent = 'Solved earlier.'; }
    inp.oninput = () => { S.d[id] = { ...(S.d[id] || {}), [k]: inp.value }; local(); };
    $('#f' + k).onsubmit = e => {
      e.preventDefault(); const v = parseFloat(inp.value.replace(/,/g, '')); if (!isFinite(v)) { out.className = 'fb2 n'; out.textContent = 'Enter a number.'; return; }
      const [ok, msg] = judge(p, v, k); out.className = 'fb2 ' + (ok ? 'y' : 'n'); let extra = '';
      if (ok) { const o = S.p[id] = { ...(S.p[id] || {}) }; o[k] = 1; if (k === 'a' && S.d[id] && S.d[id].s) { const el = Math.round((Date.now() - S.d[id].s) / 1000); extra = ` Time ${fmtT(el)}.`; if (!o.t || el < o.t) { o.t = el; extra += ' That is your best so far.'; } S.d[id].s = 0; clock(); } save(); }
      out.textContent = msg + extra;
    };
  }
  let shown = 0; $('#ms').onclick = () => { $('#ws').insertAdjacentHTML('beforeend', step(p.steps[shown], shown)); if (++shown === p.steps.length) $('#ms').remove(); else $('#ms').textContent = `Show step ${shown + 1} of ${p.steps.length}`; };
  const clock = () => { clearInterval(tick); const s = S.d[id] && S.d[id].s, o = S.p[id] || {}; if (!$('#tv')) return; $('#tb').textContent = o.t ? `Best ${fmtT(o.t)}` : ''; $('#ts').textContent = s ? 'Reset' : 'Start timer'; const f = () => { const e = $('#tv'); if (!e) return clearInterval(tick); e.textContent = s ? fmtT(Math.max(0, Math.round((Date.now() - s) / 1000))) : '0:00'; }; f(); if (s) tick = setInterval(f, 1000); };
  $('#ts').onclick = () => { S.d[id] = { ...(S.d[id] || {}) }; S.d[id].s = S.d[id].s ? 0 : Date.now(); local(); clock(); }; clock();
}
/* ---------- Weight Test: change a dimension and the material, then enter the right weight to move on ---------- */
const V = window.VARIANTS, UN = { g: 1, kg: 1000, lb: 453.59237 };
const MATS = [['AISI 1020', 7900], ['6061 Alloy', 2700], ['Plain Carbon Steel', 7800], ['AISI 304', 8000], ['ABS', 1020], ['1060 Alloy', 2700], ['AISI 4130 Steel', 7850]];
const pick = a => a[Math.floor(Math.random() * a.length)];
function newRound(lv, avoid) {
  const all = Object.keys(V).filter(k => partById[k] && (!lv || partById[k].level === lv)), ids = all.filter(k => k !== avoid), id = pick(ids.length ? ids : all);
  S.d._w = { lv, id, c: Math.floor(Math.random() * V[id].c.length), m: Math.floor(Math.random() * MATS.length), n: 0, ok: 0, v: '', u: (S.d._w || {}).u || 'g' }; local();
}
function weigh(r, grams) {
  const v = V[r.id], rho = MATS[r.m][1] / 1e6, t = v.c[r.c][1] * rho, f = (x, y) => Math.abs(x / y - 1) <= .005;
  if (f(grams, t)) return [1, ''];
  if (f(grams, v.v0 * rho)) return [0, 'That is the weight of the part as drawn. Make the change, press Ctrl + B, and read it again.'];
  for (const [n, d] of DENS) if (d !== MATS[r.m][1] && f(grams, v.c[r.c][1] * d / 1e6)) return [0, `Your shape is right, but that density matches ${n}. Set the material to ${MATS[r.m][0]}.`];
  for (const [n, k] of [['grams', 1 / 1000], ['kilograms', 1000], ['pounds', 453.59237], ['grams', 1 / 453.59237]]) if (f(grams * k, t)) return [0, `Check the unit. That number looks like ${n}.`];
  const pc = Math.abs(grams / t - 1), way = grams > t ? 'heavy' : 'light';
  return [0, pc < .03 ? `Very close, but slightly too ${way}. Look for a small feature such as a fillet, chamfer or hole depth.` : `Not right yet. Your part is too ${way}.`];
}
function weight() {
  if (!S.d._w || !V[S.d._w.id] || !V[S.d._w.id].c[S.d._w.c] || !MATS[S.d._w.m]) newRound(0);
  const r = S.d._w, p = partById[r.id], [mat, rho] = MATS[r.m], w = S.w = S.w || { n: 0, s: 0, b: 0 };
  app.innerHTML = `<div class="band" style="background:var(--alu)"><div class="in"><h1>Weight Test</h1><p style="margin:16px 0 22px;font-size:18px">Model the part with the changes listed, then type in its weight. You can only move on when the weight is right.</p>
  <div class="in2" id="lv" role="group" aria-label="Level">${['All levels', 'Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 'Level 6'].map((t, i) => `<button data-l="${i}" aria-pressed="${i === r.lv}">${t}</button>`).join('')}</div></div></div>
  <div class="band"><div class="in"><div class="part"><div><h2 style="margin-bottom:14px">${p.title}</h2><button class="zoom" aria-label="Enlarge drawing"><img class="paper" src="draw/${p.draw}.svg" alt="Dimensioned drawing of ${p.title}"></button><p class="mut" style="font-size:14.5px;margin-top:8px">Click the drawing to enlarge it.</p>${p.note ? `<div class="tip" style="margin-top:16px"><h3>Before you start</h3><p>${p.note}</p></div>` : ''}</div>
  <div><div class="ans"><h3>Build it as drawn, except</h3><ul class="chg"><li>${V[r.id].c[r.c][0]}</li><li>Material ${mat}, ${rho.toLocaleString('en-US')} kg/m³</li></ul>
  <form id="fw"><label for="iw">Weight</label><div class="in2"><input id="iw" inputmode="decimal" autocomplete="off"><select id="uw" aria-label="Unit">${Object.keys(UN).map(u => `<option${u === r.u ? ' selected' : ''}>${u}</option>`).join('')}</select><button class="pri" id="cw">Check weight</button></div><p class="fb2" role="status" id="rw"></p></form>
  <div id="nw"></div></div><p class="mut" style="margin-top:14px;font-size:14.5px">In SolidWorks: Evaluate, Mass Properties, Mass. Answers within 0.5% count. If your library lists a different density, use the one shown here.</p>
  <dl class="sp" style="margin-top:20px"><dt>Correct weights</dt><dd id="wn"></dd><dt>Right on the first try, in a row</dt><dd id="ws2"></dd><dt>Best run</dt><dd id="wb"></dd></dl></div></div>${workBox()}</div></div>`;
  wireWork(r.id);
  const inp = $('#iw'), out = $('#rw'), next = $('#nw');
  const stats = () => { $('#wn').textContent = w.n; $('#ws2').textContent = w.s; $('#wb').textContent = w.b; };
  const foot = () => { next.innerHTML = r.ok ? '<button class="pri" id="go">Next part</button>' : `<p class="mut" style="font-size:15px">${r.n >= 3 ? `Stuck? <a href="#part-${r.id}">See the worked steps</a> for this part as drawn. ` : ''}<button class="lk" id="sk">Skip this part</button> (no credit)</p>`; };
  const lock = () => { inp.disabled = $('#uw').disabled = $('#cw').disabled = !!r.ok; };
  const show = (ok, m) => { out.className = 'fb2 ' + (ok ? 'y' : 'n'); out.textContent = m; };
  inp.value = r.v; stats(); foot(); lock(); if (r.ok) show(1, 'Correct. That is the right weight.');
  inp.oninput = () => { r.v = inp.value; local(); }; $('#uw').onchange = e => { r.u = e.target.value; local(); };
  $('#fw').onsubmit = e => {
    e.preventDefault(); if (r.ok) return; const v = parseFloat(inp.value.replace(/,/g, '')); if (!(v > 0)) return show(0, 'Enter the weight as a number.');
    const [ok, m] = weigh(r, v * UN[r.u]); r.n++;
    if (ok) { r.ok = 1; w.n++; w.s = r.n === 1 ? w.s + 1 : 0; w.b = Math.max(w.b, w.s); show(1, r.n === 1 ? 'Correct on the first try.' : `Correct after ${r.n} tries.`); } else { w.s = 0; show(0, m); }
    save(); stats(); foot(); lock(); if (ok) $('#go').focus();
  };
  next.onclick = e => { const id = e.target.id; if (id !== 'go' && id !== 'sk') return; if (id === 'sk') w.s = 0; newRound(r.lv, r.id); save(); weight(); scrollTo(0, 0); };
  $('#lv').onclick = e => { const l = e.target.dataset.l; if (l === undefined || +l === r.lv) return; newRound(+l, r.id); weight(); };
}
function reference() {
  bar();
  app.innerHTML = `<div class="band" style="background:var(--alu)"><div class="in"><h1>Reference</h1><p style="margin-top:16px;font-size:18px">Default shortcuts, material densities, drill sizes, GD&T symbols and terms. Keep it open on a second screen.</p></div></div><div class="band"><div class="in"><div class="ref">${SHORTCUTS.map(([h, r]) => `<section><h2 style="font-size:22px;margin-bottom:10px">${h}</h2><table><tbody>${r.map(x => `<tr><td><kbd>${x[0]}</kbd></td><td>${x[1]}</td></tr>`).join('')}</tbody></table></section>`).join('')}
  <section><h2 style="font-size:22px;margin-bottom:10px">Densities used here</h2><table><tbody>${[['1060 and 6061 Alloy', '2,700'], ['AISI 1020', '7,900'], ['AISI 304', '8,000'], ['AISI 4130 Steel', '7,850'], ['Plain Carbon Steel', '7,800'], ['ABS', '1,020']].map(r => `<tr><td>${r[0]}</td><td>${r[1]} kg/m³</td></tr>`).join('')}</tbody></table><p class="mut" style="margin-top:10px;font-size:15px">If your library shows a different density, trust the number on the problem page. Copy the material into a custom library and edit the density.</p></section>
  <section><h2 style="font-size:22px;margin-bottom:10px">Metric clearance and tap drills</h2><table><thead><tr><th>Thread</th><th>Clearance</th><th>Tap drill</th></tr></thead><tbody>${[['M3 x 0.5', '3.4', '2.5'], ['M4 x 0.7', '4.5', '3.3'], ['M5 x 0.8', '5.5', '4.2'], ['M6 x 1', '6.6', '5.0'], ['M8 x 1.25', '9.0', '6.8'], ['M10 x 1.5', '11.0', '8.5'], ['M12 x 1.75', '13.5', '10.2']].map(r => `<tr><td>${r[0]}</td><td>${r[1]} mm</td><td>${r[2]} mm</td></tr>`).join('')}</tbody></table></section></div>
  <h2 style="margin:52px 0 6px">GD&T symbols</h2><p class="mut" style="margin-bottom:16px">Pictures and details are in <a href="#lesson-gdt">the GD&T lesson</a>.</p><div class="symg">${GD.map(g => `<section><h3>${g.g}</h3>${[...new Map(g.rows.map(r => [r.sym, r])).values()].map(r => `<div>${ic(r.sym)} ${r.n}${r.old ? ' <span class="mut">(removed 2018)</span>' : ''}</div>`).join('')}</section>`).join('')}</div>
  <h2 style="margin:52px 0 6px">Team shortcuts (optional)</h2><p class="mut" style="margin-bottom:16px">A custom set, not the defaults above. <a href="#lesson-setup">How to load it</a>.</p>${keys()}
  <h2 style="margin:52px 0 12px">Terms</h2><label for="gs" class="mut">Find a term</label><div class="in2"><input id="gs" type="search" style="width:min(100%,320px)"></div><dl class="sp" id="gl" style="margin-top:18px"></dl>
  <div style="margin-top:52px"><h2 style="font-size:22px;margin-bottom:12px">Your progress</h2><p id="rp"></p><p style="margin-top:12px"><button id="rs">Reset progress</button></p><p class="mut" style="margin-top:10px;font-size:15px">Resetting keeps your saved pictures.</p></div></div></div>`;
  const gl = () => { const q = $('#gs').value.toLowerCase(), r = GLOSSARY.filter(g => (g[0] + g[1]).toLowerCase().includes(q)); $('#gl').innerHTML = r.length ? r.map(g => `<dt style="color:var(--ink);font-weight:500">${g[0]}</dt><dd style="font-weight:400">${g[1]}</dd>`).join('') : '<dt>No match</dt>'; }; $('#gs').oninput = gl; gl();
  $('#rp').textContent = $('#prog').textContent + '.';
  let arm = 0; $('#rs').onclick = () => { if (!arm) { arm = 1; $('#rs').textContent = 'Click again to erase everything'; return; } S = { l: {}, p: {}, d: {} }; save(); reference(); };
}

$('#zc').onclick = () => $('#zm').close();
$('#zm').onclick = e => { if (e.target.id === 'zm') e.target.close(); };
app.addEventListener('click', e => { const z = e.target.closest('.zoom'); if (!z) return; const i = $('img', z), d = $('#zm img'); d.src = i.src; d.alt = i.alt; $('#zm').showModal(); });

/* ---------- routing on the hash ---------- */
const route = () => (location.hash || '#home').slice(1);
let lastR = null;
function draw() {
  const r = route(); clearInterval(tick); while (views.length) views.pop().kill();
  const [k, id] = [r.split('-')[0], r.slice(r.indexOf('-') + 1)]; let nav = '';
  if (k === 'lesson' && L[id]) { lesson(id); nav = 'lessons'; } else if (k === 'part' && partById[id]) { part(id); nav = 'practice'; }
  else if (r === 'practice') { practice(); nav = r; } else if (r === 'drills') { drills(); nav = r; } else if (r === 'weight') { weight(); nav = r; } else if (r === 'reference') { reference(); nav = r; }
  else { home(); if (r === 'lessons') nav = r; }
  for (const a of document.querySelectorAll('header a[data-n]')) a.dataset.n === nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  bar(); if (r !== lastR) { if (r === 'lessons') $('#lessons-list').scrollIntoView(); else scrollTo(0, 0); } lastR = r;
}
addEventListener('hashchange', draw); draw();
}

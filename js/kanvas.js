// ---- Kanvas araçları: seçenekler çubuğu (seçim, hizala, renk, matris, yakınlaştırma), kaydırma, daraltılabilir gruplar ----
const optbar = document.getElementById("optbar");
const ob = {};   // seçenek çubuğu öğeleri

function obBtn(key, text, title, onclick) {
  const b = document.createElement("button");
  b.textContent = text; b.title = title;
  b.addEventListener("mousedown", e => e.preventDefault());
  b.onclick = onclick;
  optbar.appendChild(b);
  if (key) ob[key] = b;
  return b;
}
const obSep = () => { const s = document.createElement("span"); s.className = "sep"; optbar.appendChild(s); };
const obText = key => { const s = document.createElement("span"); optbar.appendChild(s); ob[key] = s; return s; };

// Seçim bilgisi
obText("info");
obSep();

// Hizala ve dağıt (en az 2 kutu)
const HIZA = [
  ["⇤", "Sola hizala", ts => { const x = Math.min(...ts.map(b => b.x)); ts.forEach(b => b.x = x); }],
  ["⇹", "Yatay ortala", ts => { const c = ts.reduce((a, b) => a + b.x + b.el.offsetWidth / 2, 0) / ts.length; ts.forEach(b => b.x = Math.round(c - b.el.offsetWidth / 2)); }],
  ["⇥", "Sağa hizala", ts => { const r = Math.max(...ts.map(b => b.x + b.el.offsetWidth)); ts.forEach(b => b.x = r - b.el.offsetWidth); }],
  ["⤒", "Üste hizala", ts => { const y = Math.min(...ts.map(b => b.y)); ts.forEach(b => b.y = y); }],
  ["⤓", "Alta hizala", ts => { const r = Math.max(...ts.map(b => b.y + b.el.offsetHeight)); ts.forEach(b => b.y = r - b.el.offsetHeight); }],
  ["↔", "Yatayda eşit aralık", ts => {
    ts.sort((a, b) => a.x - b.x);
    const total = ts.reduce((a, b) => a + b.el.offsetWidth, 0), span = ts.at(-1).x + ts.at(-1).el.offsetWidth - ts[0].x;
    const gap = Math.max(12, (span - total) / (ts.length - 1)); let x = ts[0].x;
    for (const b of ts) { b.x = Math.round(x); x += b.el.offsetWidth + gap; } }],
  ["↕", "Dikeyde eşit aralık", ts => {
    ts.sort((a, b) => a.y - b.y);
    const total = ts.reduce((a, b) => a + b.el.offsetHeight, 0), span = ts.at(-1).y + ts.at(-1).el.offsetHeight - ts[0].y;
    const gap = Math.max(10, (span - total) / (ts.length - 1)); let y = ts[0].y;
    for (const b of ts) { b.y = Math.round(y); y += b.el.offsetHeight + gap; } }],
];
ob.hiza = HIZA.map(([t, title, f]) => obBtn(null, t, title, () => { const ts = targets(); if (ts.length < 2) return; f(ts); ts.forEach(place); render(); }));
obSep();

// Renk paleti (seçili kutulara)
const RENKLER = ["#e5484d", "#f76b15", "#ffc53d", "#30a46c", "#12a594", "#0090ff", "#8e4ec6", "#d6409f"];
ob.renk = RENKLER.map(c => { const b = obBtn(null, "", "Kutu rengi", () => { targets().forEach(t => setColor(t, c)); render(); });
  b.className = "sw"; b.style.background = c; return b; });
ob.renk.push(obBtn(null, "∅", "Rengi kaldır", () => { targets().forEach(t => setColor(t, null)); render(); }));
obSep();

// Matris: satır × sütun kutu ızgarası
const mInput = (v, title) => { const i = document.createElement("input"); i.type = "number"; i.min = 1; i.max = 12; i.value = v; i.title = title; optbar.appendChild(i); return i; };
const mR = mInput(3, "Satır"), mx = document.createElement("span"); mx.textContent = "×"; optbar.appendChild(mx);
const mC = mInput(3, "Sütun");
obBtn("matris", "▦ Matris", "Satır × sütun metin kutusu ızgarası ekle (M)", () => matrisEkle(+mR.value || 3, +mC.value || 3));
ob.satir = obBtn("satir", "Satırı seç", "Matristeki bu satırın bütün kutularını seç", () => matrisSec("r"));
ob.sutun = obBtn("sutun", "Sütunu seç", "Matristeki bu sütunun bütün kutularını seç", () => matrisSec("c"));
ob.hepsi = obBtn("hepsi", "Matrisi seç", "Bu matrisin bütün kutularını seç", () => matrisSec(null));
ob.akros = obBtn("akros", "Baş harfler", "Akrostiş: matrisin satır, sütun ve köşegenlerindeki baş harfleri okur (çağrışım paneli onları arar)", () => matrisOku());
ob.akac = obBtn("akac", "Harflere aç", "Seçili kutudaki kelimeyi harflerine böler: her harf bir matris hücresi (akrostiş kurmak için)", () => harflereAc());
obSep();

// El aracı (H): boşluk tutmadan sürükleyerek kaydır
ob.el = obBtn("el", "✋", "El aracı: sürükleyerek kaydır (H)", () => setEl(!elModu));
obSep();
// Yakınlaştırma
obBtn(null, "−", "Uzaklaştır (⌘−)", () => setZoom(zoom / 1.2));
ob.zoom = obBtn(null, "100%", "Gerçek boyut (⌘0)", () => setZoom(1));
obBtn(null, "+", "Yakınlaştır (⌘+)", () => setZoom(zoom * 1.2));

function matrisEkle(R, C) {
  R = Math.max(1, Math.min(12, R)); C = Math.max(1, Math.min(12, C));
  const o = viewOrigin(), id = "m" + Date.now().toString(36), W = 200, GX = 24, GY = 18;
  const prev = boxes.get(selected); if (prev) commitTyping(prev);
  multi.clear();
  let first = null;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const b = buildBox({ id: nextId++, x: Math.round(o.x + 40 + c * (W + GX)), y: Math.round(o.y + 40 + r * (60 + GY)),
      steps: [], ptr: -1, w: W, grid: { id, r, c } });
    record(b, { label: `Matris ${r + 1}·${c + 1}`, icon: "▦", text: "" });
    multi.add(b.id); first ??= b;
  }
  selected = first.id;
  render();
  first.ta.focus();
}

function matrisSec(axis) {
  const b = boxes.get(selected);
  if (!b || !b.grid) return;
  multi.clear();
  for (const x of boxes.values())
    if (visible(x) && x.grid && x.grid.id === b.grid.id && (!axis || x.grid[axis] === b.grid[axis])) multi.add(x.id);
  render();
}

// Matristeki baş harfler: her satır, her sütun ve iki köşegen
function matrisOku() {
  const b = boxes.get(selected); if (!b || !b.grid) return;
  const cells = [...boxes.values()].filter(x => visible(x) && x.grid && x.grid.id === b.grid.id);
  commitTyping(b);
  const R = Math.max(...cells.map(x => x.grid.r)) + 1, C = Math.max(...cells.map(x => x.grid.c)) + 1;
  const at = (r, c) => { const x = cells.find(x => x.grid.r === r && x.grid.c === c); return x ? ([...x.ta.value.trim()][0] || "·") : "·"; };
  const satir = [...Array(R)].map((_, r) => [...Array(C)].map((_, c) => at(r, c)).join(""));
  const sutun = [...Array(C)].map((_, c) => [...Array(R)].map((_, r) => at(r, c)).join(""));
  const n = Math.min(R, C), k1 = [...Array(n)].map((_, i) => at(i, i)).join(""), k2 = [...Array(n)].map((_, i) => at(i, C - 1 - i)).join("");
  const text = "Satırlar: " + satir.join(" ") + "\nSütunlar: " + sutun.join(" ") + "\nKöşegen: " + k1 + " " + k2;
  const right = Math.max(...cells.map(x => x.x + x.el.offsetWidth)), top = Math.min(...cells.map(x => x.y));
  const c = buildBox({ id: nextId++, x: right + 60, y: top, steps: [], ptr: -1, parent: b.id });
  record(c, { label: "Baş harfler (akrostiş)", icon: "▦", text });
  multi.clear(); selected = c.id; render();
  document.querySelector('[data-tab="cag"]')?.click();
}
// Kelimeyi harflerine böl: her harf bir hücre (1 satır)
function harflereAc() {
  const b = boxes.get(selected); if (!b) return;
  commitTyping(b);
  const hs = [...b.ta.value.replace(/\s+/g, "")].slice(0, 12);
  if (!hs.length) return;
  const id = "m" + Date.now().toString(36), W = 120;
  multi.clear(); let first = null;
  hs.forEach((h, c) => {
    const x = buildBox({ id: nextId++, x: b.x + c * (W + 16), y: b.y + b.el.offsetHeight + 50, steps: [], ptr: -1, w: W, grid: { id, r: 0, c }, parent: c ? null : b.id });
    record(x, { label: "Harf " + (c + 1) + ": " + h, icon: "▦", text: h + " " });
    multi.add(x.id); first ??= x;
  });
  selected = first.id; render();
}

let elModu = false;
function setEl(v) { elModu = v; ob.el.classList.toggle("on", v); canvas.style.cursor = v ? "grab" : ""; }

function setZoom(z) {
  const r = canvas.getBoundingClientRect(), cx = (canvas.scrollLeft + r.width / 2) / zoom, cy = (canvas.scrollTop + r.height / 2) / zoom;
  zoom = Math.max(0.3, Math.min(3, Math.round(z * 100) / 100));
  layer.style.transform = zoom === 1 ? "" : `scale(${zoom})`;
  canvas.scrollLeft = cx * zoom - r.width / 2; canvas.scrollTop = cy * zoom - r.height / 2;
  ob.zoom.textContent = Math.round(zoom * 100) + "%";
  runHooks("drag");
}

// Seçenek çubuğunu duruma göre güncelle
hooks.render.push(() => {
  const ts = targets(), b = boxes.get(selected);
  ob.info.innerHTML = ts.length ? `<b>${ts.length}</b> kutu seçili` : "Seçim yok · sürükleyerek seçin";
  ob.hiza.forEach(x => x.disabled = ts.length < 2);
  ob.renk.forEach(x => x.disabled = !ts.length);
  for (const k of ["satir", "sutun", "hepsi", "akros"]) ob[k].disabled = !(b && b.grid);
  ob.akac.disabled = !b;
});

// ---- Boşluk + sürükle: kanvası kaydır ----
const typing = () => /^(TEXTAREA|INPUT|SELECT)$/.test(document.activeElement?.tagName);
addEventListener("keydown", e => {
  if (e.code === "Space" && !typing() && !panReady) { panReady = true; canvas.style.cursor = "grab"; e.preventDefault(); }
});
addEventListener("keyup", e => { if (e.code === "Space") { panReady = false; canvas.style.cursor = elModu ? "grab" : ""; } });
canvas.addEventListener("mousedown", e => {
  if (!panReady && !(elModu && (e.target === canvas || e.target === layer || e.target === linksEl))) return;
  e.preventDefault(); e.stopPropagation();
  const sx = e.clientX, sy = e.clientY, l = canvas.scrollLeft, t = canvas.scrollTop;
  canvas.style.cursor = "grabbing";
  const move = ev => { canvas.scrollLeft = l - (ev.clientX - sx); canvas.scrollTop = t - (ev.clientY - sy); };
  const up = () => { removeEventListener("mousemove", move); removeEventListener("mouseup", up); canvas.style.cursor = panReady || elModu ? "grab" : ""; };
  addEventListener("mousemove", move); addEventListener("mouseup", up);
}, true);

// ---- Kısayollar: ⌘A tümünü seç, ⌘+ / ⌘− / ⌘0 yakınlaştırma, M matris ----
addEventListener("keydown", e => {
  const mod = e.metaKey || e.ctrlKey;
  if (mod && (e.key === "+" || e.key === "=")) { e.preventDefault(); setZoom(zoom * 1.2); return; }
  if (mod && e.key === "-") { e.preventDefault(); setZoom(zoom / 1.2); return; }
  if (mod && e.key === "0") { e.preventDefault(); setZoom(1); return; }
  if (typing()) return;
  if (mod && e.key.toLowerCase() === "a") {
    e.preventDefault(); multi.clear();
    for (const b of boxes.values()) if (visible(b)) multi.add(b.id);
    if (selected == null && multi.size) selected = [...multi][0];
    render(); return;
  }
  if (!mod && !e.altKey && e.key.toLowerCase() === "m") { e.preventDefault(); matrisEkle(+mR.value || 3, +mC.value || 3); }
  if (!mod && !e.altKey && e.key.toLowerCase() === "h") { e.preventDefault(); setEl(!elModu); }
  if (!mod && !e.altKey && e.key.toLowerCase() === "f") {      // odak modu: araç çubuklarını gizle, kanvas + çağrışım kalsın
    e.preventDefault(); document.querySelector(".app").classList.toggle("odak"); drawMini();
    if (document.querySelector(".app").classList.contains("odak")) document.querySelector('[data-tab="cag"]')?.click();
  }
});

// ---- Sol çubukta grup başlığına tık: grubu daralt / aç (tercih tarayıcıda saklanır) ----
const KAPALI = "kod-mutasyon.kapali";
let kapali = [];
try { kapali = JSON.parse(localStorage.getItem(KAPALI) || "[]"); } catch {}
function grupUyesi(g) {       // başlıktan sonraki, bir sonraki ayraca kadar olan öğeler
  const out = [];
  for (let n = g.nextElementSibling; n && n.tagName !== "HR"; n = n.nextElementSibling) out.push(n);
  return out;
}
for (const g of document.querySelectorAll("#tools .grp")) {
  const set = k => { g.classList.toggle("kapali", k); grupUyesi(g).forEach(n => n.style.display = k ? "none" : ""); };
  set(kapali.includes(g.textContent));
  g.title = "Tıkla: grubu daralt / aç";
  g.addEventListener("mousedown", e => e.preventDefault());
  g.onclick = () => {
    const k = !g.classList.contains("kapali");
    set(k);
    kapali = k ? [...new Set([...kapali, g.textContent])] : kapali.filter(x => x !== g.textContent);
    try { localStorage.setItem(KAPALI, JSON.stringify(kapali)); } catch {}
  };
}

// ---- Mini harita: sağ altta bütün kutular ve görünür alan; tık / sürükle o bölgeye gider ----
const mini = document.createElement("canvas");
mini.id = "mini"; mini.width = 180; mini.height = 120; mini.title = "Mini harita: tıkla ya da sürükle";
document.querySelector(".stage").appendChild(mini);
let miniOlcek = 1;
function drawMini() {
  const vis = [...boxes.values()].filter(visible);
  mini.hidden = vis.length < 2;
  if (mini.hidden) return;
  const r = canvas.getBoundingClientRect();
  const W = Math.max(...vis.map(b => b.x + b.el.offsetWidth), (canvas.scrollLeft + r.width) / zoom) + 40;
  const H = Math.max(...vis.map(b => b.y + b.el.offsetHeight), (canvas.scrollTop + r.height) / zoom) + 40;
  miniOlcek = Math.min(mini.width / W, mini.height / H);
  const g = mini.getContext("2d"), cs = getComputedStyle(document.documentElement);
  g.clearRect(0, 0, mini.width, mini.height);
  for (const b of vis) {
    g.fillStyle = b.color || (b.id === selected ? cs.getPropertyValue("--acc") : "#999");
    g.globalAlpha = multi.has(b.id) || b.id === selected ? 1 : 0.6;
    g.fillRect(b.x * miniOlcek, b.y * miniOlcek, Math.max(2, b.el.offsetWidth * miniOlcek), Math.max(2, b.el.offsetHeight * miniOlcek));
  }
  g.globalAlpha = 1; g.strokeStyle = cs.getPropertyValue("--acc") || "#0090ff"; g.lineWidth = 1.5;
  g.strokeRect(canvas.scrollLeft / zoom * miniOlcek, canvas.scrollTop / zoom * miniOlcek, r.width / zoom * miniOlcek, r.height / zoom * miniOlcek);
}
function miniGit(e) {
  const m = mini.getBoundingClientRect(), r = canvas.getBoundingClientRect();
  canvas.scrollLeft = (e.clientX - m.left) / miniOlcek * zoom - r.width / 2;
  canvas.scrollTop = (e.clientY - m.top) / miniOlcek * zoom - r.height / 2;
}
mini.addEventListener("mousedown", e => {
  e.preventDefault(); e.stopPropagation(); miniGit(e);
  const up = () => { removeEventListener("mousemove", miniGit); removeEventListener("mouseup", up); };
  addEventListener("mousemove", miniGit); addEventListener("mouseup", up);
});
hooks.render.push(drawMini); hooks.drag.push(drawMini);
canvas.addEventListener("scroll", () => requestAnimationFrame(drawMini));
addEventListener("resize", drawMini);

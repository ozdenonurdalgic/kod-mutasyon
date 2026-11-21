// Uygulama çekirdeği: kutular, geçmiş, araç çubukları, kanvas
// ---- Durum ----
// Her kutunun kendi adımları (steps) ve imleci (ptr) var.
// Genel geçmiş = tüm kutulardaki adımlara sırayla işaret eden liste: {boxId, step}.
// Bir adım: {label, icon, text, deleted?}
const boxes = new Map();   // id -> {id, name, x, y, steps, ptr, el, ta}
let global = [];
let gptr = -1;
let selected = null;       // seçili kutu id'si; null = kanvas (genel geçmiş)
let nextId = 1;

const canvas = document.getElementById("canvas");
// Kutular ölçeklenebilir bir katmanın içinde (yakınlaştırma = katmana scale)
const layer = document.createElement("div");
layer.id = "layer";
canvas.appendChild(layer);
let zoom = 1;
const multi = new Set();   // çoklu seçim (Shift + tık, sürükle-seç); selected birincil kutudur
// Fare konumu → katman koordinatı
function canvasPoint(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left + canvas.scrollLeft) / zoom, y: (e.clientY - r.top + canvas.scrollTop) / zoom };
}
// Görünen alanın sol üstü (katman koordinatında)
const viewOrigin = () => ({ x: canvas.scrollLeft / zoom, y: canvas.scrollTop / zoom });
// İşlemin uygulanacağı kutular: çoklu seçim varsa hepsi, yoksa seçili kutu
function targets() {
  const ids = new Set(multi); if (selected != null) ids.add(selected);
  return [...ids].map(id => boxes.get(id)).filter(b => b && visible(b));
}
const historyEl = document.getElementById("history");
const htitle = document.getElementById("htitle");

const cur = b => b.steps[b.ptr];
const visible = b => b.ptr >= 0 && !cur(b).deleted;

// Yeni işlem kaydı. Önce geri alınmış (ileri) adımları atar.
function record(b, step) {
  // 1) Genel geçmişte geride isek, sonrasını sil.
  if (gptr < global.length - 1) {
    global = global.slice(0, gptr + 1);
    trimBoxesToGlobal(b);
  }
  // 2) Bu kutunun kendi geçmişinde geride isek, onun ileri adımlarını sil.
  if (b.ptr < b.steps.length - 1) {
    global = global.filter(g => g.boxId !== b.id || g.step <= b.ptr);
    b.steps.length = b.ptr + 1;
  }
  b.steps.push(step);
  b.ptr = b.steps.length - 1;
  global.push({ boxId: b.id, step: b.ptr });
  gptr = global.length - 1;
}

// Genel listede artık referansı kalmayan kutu adımlarını sil.
function trimBoxesToGlobal(keep) {
  for (const b of boxes.values()) {
    let max = -1;
    for (const g of global) if (g.boxId === b.id && g.step > max) max = g.step;
    b.steps.length = max + 1;
    b.ptr = Math.min(b.ptr, max);
    if (max < 0 && b !== keep) { b.el.remove(); boxes.delete(b.id); }
  }
}

// Elle yazılanı (henüz kaydedilmemişse) bir adım olarak kaydet.
function commitTyping(b) {
  if (!b || !visible(b) || b.ta.value === cur(b).text) return false;
  record(b, { label: "Elle düzenleme", icon: "✎", text: b.ta.value });
  return true;
}

// ---- Kutular ----
function createBox(x, y) {
  const b = buildBox({ id: nextId++, x, y, steps: [], ptr: -1 });
  record(b, { label: "Oluşturuldu", icon: "◻", text: "" });
  selected = b.id;
  render();
  b.ta.focus();
}

// Kutunun DOM'unu kur (yeni kutu ya da kayıttan yükleme)
function buildBox(d) {
  const id = d.id;
  const el = document.createElement("div");
  el.className = "box";
  el.innerHTML = '<button class="del" title="Sil (Delete)">×</button><button class="copy" title="Metni kopyala">⎘</button>' +
    '<textarea rows="1" spellcheck="false"></textarea>';
  const b = { id, name: d.ad || "Metin " + id, ad: d.ad || null, x: d.x, y: d.y, steps: d.steps, ptr: d.ptr, parent: d.parent ?? null,
    el, ta: el.querySelector("textarea") };
  b.w = d.w;
  b.link = d.link || null;            // bağlantı etiketi (harita: çağrışım kanalı)
  if (d.w) b.ta.style.width = d.w + "px";
  b.grid = d.grid || null;            // matris hücresi: {id, r, c}
  setColor(b, d.color || null);
  if (b.grid) b.ta.placeholder = `${b.grid.r + 1}·${b.grid.c + 1}`;
  if (!d.grid) b.ta.placeholder = b.name;
  b.ta.addEventListener("input", () => grow(b));
  boxes.set(id, b);
  layer.appendChild(el);

  el.addEventListener("mousedown", e => {
    e.stopPropagation();
    if (e.shiftKey) {                 // Shift + tık: çoklu seçime ekle/çıkar
      if (selected != null && selected !== id) multi.add(selected);
      if (multi.has(id) && (e.target === el || document.activeElement !== b.ta)) { multi.delete(id); if (selected === id) { selected = [...multi].pop() ?? null; } render(); return; }
      multi.add(id);
    } else if (!multi.has(id)) multi.clear();
    select(id);
    if (e.shiftKey) render();
  });
  b.ta.addEventListener("blur", () => { if (commitTyping(b)) render(); });
  el.querySelector(".del").addEventListener("click", () => {
    commitTyping(b);
    record(b, { label: "Silindi", icon: "×", text: cur(b).text, deleted: true });
    selected = null;
    render();
  });
  el.querySelector(".copy").addEventListener("mousedown", e => e.preventDefault());
  el.querySelector(".copy").addEventListener("click", () => {
    commitTyping(b);
    navigator.clipboard?.writeText(b.ta.value).then(() => toast("Kopyalandı", b.name + " panoya alındı.", "ok"),
      () => toast("Kopyalanamadı", "Tarayıcı panoya yazmaya izin vermedi."));
  });
  drag(b, el);
  b.ta.addEventListener("mouseup", save); // genişlik değişmiş olabilir
  return b;
}

function drag(b, handle) {
  handle.addEventListener("mousedown", e => {
    if (e.target !== handle) return; // yalnız kutunun kenarından sürükle
    e.preventDefault();
    // çoklu seçimdeyse seçili bütün kutular birlikte taşınır
    const group = multi.has(b.id) ? targets() : [b];
    const start = group.map(g => [g, g.x, g.y]);
    const move = ev => {
      const dx = (ev.clientX - e.clientX) / zoom, dy = (ev.clientY - e.clientY) / zoom;
      for (const [g, x, y] of start) { g.x = Math.max(0, Math.round(x + dx)); g.y = Math.max(0, Math.round(y + dy)); place(g); }
      runHooks("drag");
    };
    const up = () => { removeEventListener("mousemove", move); removeEventListener("mouseup", up); save(); };
    addEventListener("mousemove", move);
    addEventListener("mouseup", up);
  });
}

// Metin alanı içerik kadar uzasın
function grow(b) { b.ta.style.height = "auto"; b.ta.style.height = b.ta.scrollHeight + "px"; }

function place(b) { b.el.style.left = b.x + "px"; b.el.style.top = b.y + "px"; }

// Kutu rengi (renk paleti): kenar ve hafif zemin
function setColor(b, c) {
  b.color = c;
  b.el.classList.toggle("renkli", !!c);
  if (c) b.el.style.setProperty("--kc", c); else b.el.style.removeProperty("--kc");
}

function select(id) {
  if (selected === id) return;
  const prev = boxes.get(selected);
  if (prev) commitTyping(prev);
  selected = id;
  render();
}

// ---- Mutasyon uygula ----
let decodeMode = false;

// Bir işlemi bir kutuya uygula. Başarısızsa hata mesajını döndürür (kayıt yapılmaz).
// P verilirse onu kullanır (tarifler kaydedilmiş ayarları yeniden oynatır).
function applyTo(b, m, decode = false, P = params()) {
  commitTyping(b);
  let out;
  try { out = (decode ? m.dec : m.run)(b.ta.value, P); }
  catch (e) { return e.message; }
  const name = m.tag ? m.tag(P) : m.label;
  record(b, { label: decode ? name + " çöz" : name, icon: m.icon, text: out,
    op: { set: m.set, label: m.label, dec: decode, P } });
  b.ta.value = out;
  return null;
}

function apply(m, decode = false) {
  hideToast();
  const ts = targets();
  if (!ts.length) return;
  const errs = [];
  for (const b of ts) { const err = applyTo(b, m, decode); if (err) errs.push([b, err]); }
  if (errs.length) toast(decode ? "Çözülemedi" : "Uygulanamadı",
    ts.length === 1 ? errs[0][1] : `${errs.length}/${ts.length} kutuda olmadı (${errs.map(e => e[0].name).join(", ")}): ${errs[0][1]}`);
  render();
}

// Diğer dosyaların render/sürükleme anına bağlanması için
const hooks = { render: [], drag: [] };
function runHooks(k) { for (const f of hooks[k]) f(); }

// ---- Uyarı kutusu: birkaç saniye sonra ya da başka işleme basınca söner ----
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(title, msg, kind = "") {
  toastEl.className = kind;
  toastEl.innerHTML = "<b></b><span></span>";
  toastEl.querySelector("b").textContent = title;
  toastEl.querySelector("span").textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 4500);
}
function hideToast() { clearTimeout(toastTimer); toastEl.classList.remove("show"); }

// ---- Kodla / Çöz anahtarı (sağ çubuk) ----
function setMode(dec) {
  decodeMode = dec;
  document.getElementById("m-enc").classList.toggle("on", !dec);
  document.getElementById("m-dec").classList.toggle("on", dec);
  document.getElementById("ciphers").classList.toggle("dec", dec);
}
document.getElementById("m-enc").onclick = () => setMode(false);
document.getElementById("m-dec").onclick = () => setMode(true);
for (const id of ["m-enc", "m-dec"]) document.getElementById(id).addEventListener("mousedown", e => e.preventDefault());

// ---- Geçmişe dön ----
function jumpGlobal(i) {
  const prev = boxes.get(selected);
  if (prev) commitTyping(prev);
  gptr = i;
  for (const b of boxes.values()) {
    let p = -1;
    for (let k = 0; k <= i; k++) if (global[k].boxId === b.id && global[k].step > p) p = global[k].step;
    b.ptr = p;
  }
  render();
}

function jumpBox(b, j) {
  commitTyping(b);
  b.ptr = j;
  render();
}

// ---- Çizim ----
function render() {
  save();
  for (const b of boxes.values()) {
    const v = visible(b);
    b.el.style.display = v ? "" : "none";
    b.el.classList.toggle("sel", b.id === selected);
    b.el.classList.toggle("msel", multi.has(b.id) && b.id !== selected);
    if (v && b.ta.value !== cur(b).text) b.ta.value = cur(b).text;
    place(b);
    if (v) grow(b);
  }
  const sb = boxes.get(selected);
  if (sb && !visible(sb)) selected = null;
  for (const id of multi) { const mb = boxes.get(id); if (!mb || !visible(mb)) multi.delete(id); }

  for (const btn of document.querySelectorAll(".tools button[data-mut]")) btn.disabled = !boxes.get(selected);

  historyEl.innerHTML = "";
  const b = boxes.get(selected);
  if (b) {
    htitle.textContent = "Geçmiş — " + b.name;
    b.steps.forEach((s, j) => addItem(s.icon, s.label, "", j === b.ptr, j > b.ptr, () => jumpBox(b, j)));
  } else {
    htitle.textContent = "Geçmiş — Genel";
    global.forEach((g, i) => {
      const gb = boxes.get(g.boxId), s = gb.steps[g.step];
      addItem(s.icon, s.label, gb.name, i === gptr, i > gptr, () => jumpGlobal(i));
    });
    if (!global.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = "Kanvasa çift tıklayarak ya da soldaki + Metin ile kutu ekleyin.";
      historyEl.appendChild(li);
    }
  }
  runHooks("render");
}

function addItem(icon, label, who, active, after, onclick) {
  const li = document.createElement("li");
  const ico = document.createElement("span"); ico.className = "ico"; ico.textContent = icon;
  const w = document.createElement("span"); w.className = "who"; w.textContent = who;
  li.append(ico, label, w);
  if (active) li.className = "active"; else if (after) li.className = "after";
  // mousedown + preventDefault: yazılan kutu odağını kaybetmeden önce tık işlensin
  li.addEventListener("mousedown", e => { e.preventDefault(); onclick(); });
  historyEl.appendChild(li);
}

// ---- Araç çubuğu ----
function toolButton(icon, label, onclick, isMut, container = "tools") {
  const btn = document.createElement("button");
  btn.title = label;
  btn.innerHTML = '<span class="ico"></span><span class="lbl"></span>';
  btn.querySelector(".ico").textContent = icon;
  btn.querySelector(".lbl").textContent = label;
  if (isMut) btn.dataset.mut = "1";
  btn.addEventListener("mousedown", e => e.preventDefault()); // seçili kutunun odağı kaybolmasın
  btn.onclick = onclick;
  document.getElementById(container).appendChild(btn);
}

toolButton("+", "Metin", () => {
  const n = boxes.size, o = viewOrigin();
  createBox(40 + (n % 8) * 24 + o.x, 40 + (n % 8) * 24 + o.y);
});
function toolGroup(name, container = "tools") {
  const c = document.getElementById(container);
  c.appendChild(document.createElement("hr"));
  const g = document.createElement("div"); g.className = "grp"; g.textContent = name; c.appendChild(g);
}
toolGroup("Mutasyon");
for (const m of MUTATIONS) { m.set = "m"; toolButton(m.icon, m.label, () => apply(m), true); }
for (const m of CIPHERS) { m.set = "c"; toolButton(m.icon, m.label, () => apply(m, decodeMode), true, "ciphers"); }
const findOp = (set, label) => (set === "c" ? CIPHERS : MUTATIONS).find(m => m.label === label);

// Boş kanvasa tık = seçimi kaldır (genel geçmiş). Sürükle = kement ile çoklu seçim. Çift tık = oraya kutu ekle.
const isBg = t => t === canvas || t === layer;
canvas.addEventListener("mousedown", e => {
  if (!isBg(e.target) || e.button !== 0) return;
  if (panReady) return;                              // boşluk basılıyken kaydırma (kanvas.js)
  const p0 = canvasPoint(e);
  let rect = null;
  const move = ev => {
    const p = canvasPoint(ev);
    if (!rect) {
      if (Math.hypot(p.x - p0.x, p.y - p0.y) * zoom < 5) return;
      rect = document.createElement("div"); rect.className = "kement"; layer.appendChild(rect);
    }
    const x = Math.min(p.x, p0.x), y = Math.min(p.y, p0.y), w = Math.abs(p.x - p0.x), h = Math.abs(p.y - p0.y);
    Object.assign(rect.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
    rect.box = { x, y, w, h };
  };
  const up = () => {
    removeEventListener("mousemove", move); removeEventListener("mouseup", up);
    if (!rect) { multi.clear(); select(null); render(); return; }
    const { x, y, w, h } = rect.box; rect.remove();
    if (!e.shiftKey) multi.clear();
    for (const b of boxes.values()) {
      if (!visible(b)) continue;
      const bw = b.el.offsetWidth, bh = b.el.offsetHeight;
      if (b.x < x + w && b.x + bw > x && b.y < y + h && b.y + bh > y) multi.add(b.id);
    }
    const prev = boxes.get(selected); if (prev) commitTyping(prev);
    selected = multi.size ? [...multi][0] : null;
    render();
  };
  addEventListener("mousemove", move); addEventListener("mouseup", up);
});
let panReady = false;
canvas.addEventListener("dblclick", e => {
  if (!isBg(e.target)) return;
  const p = canvasPoint(e);
  createBox(p.x, p.y);
});

// ---- Kanvas deseni: soluk, seçilemez Eûzü besmelesi (arka plan resmi olarak) ----
function watermark() {
  const color = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim();
  const W = 1200, H = 720, cw = 300, ch = 120, items = [];
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const ar = "أَعُوذُ بِٱللَّهِ مِنَ ٱلشَّيۡطَٰنِ ٱلرَّجِيمِ", tr = "Eûzü billâhi mine'ş-şeytâni'r-racîm";
  const ar2 = "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ", tr2 = "Bismillâhirrahmânirrahîm";
  for (let y = 0; y < H; y += ch) for (let x = 0; x < W; x += cw) {
    const px = x + 10 + Math.random() * (cw - 190), py = y + 22 + Math.random() * (ch - 72);
    const rot = (Math.random() * 16 - 8).toFixed(1);
    items.push(`<g transform="translate(${px.toFixed(0)} ${py.toFixed(0)}) rotate(${rot})">` +
      `<text font-family="Geeza Pro, Amiri, serif" font-size="13" text-anchor="middle" x="80">${esc(ar)}</text>` +
      `<text font-family="system-ui, sans-serif" font-size="9" text-anchor="middle" x="80" y="15">${esc(tr)}</text>` +
      `<text font-family="Geeza Pro, Amiri, serif" font-size="13" text-anchor="middle" x="80" y="35">${esc(ar2)}</text>` +
      `<text font-family="system-ui, sans-serif" font-size="9" text-anchor="middle" x="80" y="50">${esc(tr2)}</text></g>`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" fill="${color}" opacity=".22">${items.join("")}</svg>`;
  canvas.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}"), radial-gradient(var(--line) 1px, transparent 1px)`;
  canvas.style.backgroundSize = `${W}px ${H}px, 20px 20px`;
}

// ---- Projeler: tarayıcıda (localStorage) geçmişle birlikte otomatik kaydedilir ----
const STORE = "kod-mutasyon.projeler";
let store = { current: null, list: {} };   // list: id -> { name, state }
let loading = false;

function snapshot() {
  return { nextId, gptr, global,
    boxes: [...boxes.values()].map(b => ({ id: b.id, parent: b.parent, x: b.x, y: b.y, w: b.ta.offsetWidth || b.w || null, steps: b.steps, ptr: b.ptr,
      ...(b.grid ? { grid: b.grid } : {}), ...(b.color ? { color: b.color } : {}), ...(b.ad ? { ad: b.ad } : {}), ...(b.link ? { link: b.link } : {}) })) };
}

function save() {
  if (loading || !store.current) return;
  store.list[store.current].state = snapshot();
  try { localStorage.setItem(STORE, JSON.stringify(store)); kayitUyari = false; }
  catch (e) {        // tarayıcı deposu doldu: bir kez uyar
    if (!kayitUyari && typeof toast === "function") toast("Kaydedilemedi", "Tarayıcı deposu dolu. ⤓ ile projeyi dosyaya yedekleyin, eski projeleri silin.");
    kayitUyari = true;
  }
}
let kayitUyari = false;

function loadState(st) {
  loading = true;
  for (const b of boxes.values()) b.el.remove();
  multi.clear();
  boxes.clear();
  st = st || { nextId: 1, gptr: -1, global: [], boxes: [] };
  nextId = st.nextId; gptr = st.gptr; global = st.global;
  for (const d of st.boxes) buildBox(d);
  selected = null;
  hideToast();
  render();
  loading = false;
}

function switchProject(id) {
  const b = boxes.get(selected);
  if (b) commitTyping(b);
  save();
  store.current = id;
  loadState(store.list[id].state);
  save();
  fillProjects();
}

function newProject(name, state = null) {
  const id = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  store.list[id] = { name, state };
  switchProject(id);
}

function fillProjects() {
  const sel = document.getElementById("proj");
  sel.innerHTML = "";
  for (const [id, p] of Object.entries(store.list)) sel.add(new Option(p.name, id, false, id === store.current));
}

document.getElementById("proj").onchange = e => switchProject(e.target.value);
document.getElementById("p-ren").onclick = () => {
  const p = store.list[store.current];
  const name = prompt("Projenin yeni adı:", p.name);
  if (name && name.trim()) { p.name = name.trim(); save(); fillProjects(); }
};
document.getElementById("p-del").onclick = () => {
  const p = store.list[store.current];
  if (!confirm(`"${p.name}" projesi geçmişiyle birlikte silinsin mi? Bu geri alınamaz.`)) return;
  delete store.list[store.current];
  const rest = Object.keys(store.list);
  if (!rest.length) { store.current = null; newProject("Proje 1"); return; }
  store.current = rest[0];
  loadState(store.list[store.current].state);
  save(); fillProjects();
};
document.getElementById("p-new").onclick = () => {
  const name = prompt("Yeni projenin adı:", "Proje " + (Object.keys(store.list).length + 1));
  if (name && name.trim()) newProject(name.trim());
};
document.getElementById("p-exp").onclick = () => {
  save();
  const p = store.list[store.current];
  const blob = new Blob([JSON.stringify({ kodMutasyon: 1, name: p.name, state: p.state }, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = p.name.replace(/[\\/:*?"<>|]+/g, "_") + ".json";
  a.click();
  URL.revokeObjectURL(a.href);
};
const fileIn = document.getElementById("p-file");
document.getElementById("p-imp").onclick = () => fileIn.click();
fileIn.onchange = async () => {
  const f = fileIn.files[0];
  fileIn.value = "";
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d || !d.state || !Array.isArray(d.state.global) || !Array.isArray(d.state.boxes)) throw 0;
    newProject(d.name || f.name.replace(/\.json$/i, ""), d.state);
  } catch { toast("Açılamadı", "Bu dosya bir Kod Mutasyon projesi değil ya da bozuk."); }
};
addEventListener("beforeunload", () => { const b = boxes.get(selected); if (b) commitTyping(b); save(); });

function initProjects() {
  try { const d = JSON.parse(localStorage.getItem(STORE)); if (d && d.list && Object.keys(d.list).length) store = d; } catch {}
  if (!store.current || !store.list[store.current]) {
    if (!Object.keys(store.list).length) store.list.p1 = { name: "Proje 1", state: null };
    store.current = Object.keys(store.list)[0];
  }
  loadState(store.list[store.current].state);
  save();
  fillProjects();
  renderRecipes();
}

// Tema seçimi: Oto (sistem), Gün, Sepya, Gece, Kehribar (gece için en az mavi ışık); tarayıcıda saklanır
const temaSel = document.getElementById("tema");
try { temaSel.value = localStorage.getItem("kod-mutasyon.tema") || "oto"; } catch {}
function temaUygula(t) {
  temaSel.value = t;
  if (t === "oto") delete document.documentElement.dataset.tema; else document.documentElement.dataset.tema = t;
  try { localStorage.setItem("kod-mutasyon.tema", t); } catch {}
  watermark(); runHooks("render");
}
temaSel.onchange = () => temaUygula(temaSel.value);
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { if (temaSel.value === "oto") watermark(); });
watermark();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", watermark);

initProjects();

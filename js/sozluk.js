// ---- Alt menü: 99 İsim, Sûreler, Sözlükler (aramalı) ----
const dock = document.getElementById("dock");
const sozluk = id => SOZLUK.find(d => d.id === id);

// Bir hücre: numaralı sözlüklerde "sıra + anahtar", diğerlerinde "anahtar + anlam"
function cell(d, r, i, showDict) {
  const c = document.createElement("div");
  c.className = "cell";
  c.title = [r[0], r[1], r[2], showDict ? d.ad : ""].filter(Boolean).join(" — ") + "\nTıkla: seçili kutuya ekle";
  if (d.numarali && !showDict) {
    c.innerHTML = "<small></small><span></span>";
    c.querySelector("small").textContent = i + 1;
    c.querySelector("span").textContent = r[0];
  } else {
    c.innerHTML = "<b></b><span></span>";
    c.querySelector("b").textContent = r[0];
    c.querySelector("span").textContent = (showDict ? d.ad + ": " : "") + r[1];
  }
  c.addEventListener("mousedown", e => { e.preventDefault(); insertText(r[0]); });
  return c;
}

const drawers = [];
function makeDrawer(label, build) {
  const el = document.createElement("div");
  el.className = "drawer";
  document.body.appendChild(el);
  const btn = document.createElement("button");
  btn.textContent = label;
  btn.addEventListener("mousedown", e => e.preventDefault());
  dock.appendChild(btn);
  let built = false;
  btn.onclick = () => {
    const open = !btn.classList.contains("on");
    for (const o of drawers) { o.btn.classList.toggle("on", o.btn === btn && open); o.el.classList.toggle("open", o.btn === btn && open); }
    if (open && !built) { build(el); built = true; }
  };
  drawers.push({ btn, el });
}

// Basit sözlük: tek ızgara
function simpleDrawer(label, id) {
  makeDrawer(label, el => {
    const d = sozluk(id), g = document.createElement("div");
    g.className = "grid" + (d.numarali ? " narrow" : "");
    d.kayitlar.forEach((r, i) => g.appendChild(cell(d, r, i, false)));
    el.appendChild(g);
  });
}
simpleDrawer("99 İsim", "esma");
simpleDrawer("Sûreler", "sure");

// Sözlük grupları (menüde satır satır); listede olmayan yeni sözlük "Diğer"e düşer
const GRUPLAR = [
  ["Kur'an", ["konu", "kissa", "mesel", "dua", "kok", "surebilgi", "kuranisim", "mukattaa", "peygamber", "esmaebced"]],
  ["İslami", ["harf", "hicri", "ilim-kisaltma", "ilim-terim", "ilim-alim", "ilim-hadis", "ilim-mezhep", "sahabe", "halife", "arapcasoz"]],
  ["Bilim", ["bio", "biotaksonomi", "element", "formul", "birim", "onek", "sabit", "sembol", "yunan", "amino", "kodon", "roma"]],
  ["Gök", ["gokcisim", "takimyildiz", "burc"]],
  ["Kodlar", ["kisaltma", "ulke", "telkodu", "alankodu", "plaka", "para", "parasembol", "kripto", "tarihipara", "dil", "iata", "http", "nato", "trfon"]],
  ["Bilişim", ["uzanti", "proglang", "bilkavram", "unix", "git", "regex", "kisayol", "port", "ascii", "chmod"]],
  ["Kültür", ["makam", "usul", "nota", "renk", "ay", "gun", "yon"]],
  ["Tarih", ["tarih", "padisah", "turkdevlet", "savas", "il", "cografya"]],
  ["Dil", ["deyim", "atasozu", "vecize", "ingdeyim", "etimar", "etimfa", "etimbati", "etimtr", "edb-sanat", "edb-aruz", "edb-nazim", "edb-terim", "edb-sair"]],
  ["Ses", ["sesteş", "dillerarasi", "yalanci", "yansima", "arapses", "ipa", "ipatr", "telaffuz", "harfadi", "majortr", "majoren", "teknik", "akrostis"]],
  ["Semboller & yorum", ["ruya", "ruyaek", "kahve", "kahveek", "tarot", "tarotek", "astro", "astrokural", "simya", "bliss", "esperanto", "solresol", "isotip",
    "cicekdili", "hayvansembol", "renksembol", "sayisembol", "motif", "hatyazi", "geometri"]],
  ["Yön & yol", ["trafik", "sancak", "harita", "yonbul"]],
  ["Matematik", ["matkisa", "matkavram", "simetri", "matsabit"]],
  ["Mühendislik", ["opt", "ie"]],
  ["Psikoloji", ["psiyaklasim", "psikavram", "kisilik", "psikisalt"]],
  ["Sayı & işaret", ["sayi", "emoji"]],
];
function gruplu(skip = []) {
  const ids = new Set(skip), out = [];
  for (const [ad, list] of GRUPLAR) {
    const ds = list.map(id => SOZLUK.find(d => d.id === id)).filter(d => d && !ids.has(d.id));
    ds.forEach(d => ids.add(d.id));
    if (ds.length) out.push([ad, ds]);
  }
  const rest = SOZLUK.filter(d => !ids.has(d.id));
  if (rest.length) out.push(["Diğer", rest]);
  return out;
}

// Bütün sözlükler: üstte arama + gruplu sözlük çipleri
makeDrawer("Sözlükler", el => {
  const head = document.createElement("div"); head.className = "head";
  const q = document.createElement("input"); q.placeholder = "Ara (hepsinde)…"; q.spellcheck = false;
  head.appendChild(q);
  const grid = document.createElement("div"); grid.className = "grid";
  let current = SOZLUK.find(d => d.id === "element");
  const chips = [];
  const rows = document.createElement("div"); rows.className = "groups";
  for (const [gad, ds] of gruplu(["esma", "sure"])) {
   const row = document.createElement("div"); row.className = "grow";
   const lb = document.createElement("span"); lb.className = "glabel"; lb.textContent = gad;
   const box = document.createElement("div"); box.className = "gchips";
   row.append(lb, box); rows.appendChild(row);
   for (const d of ds) {
    const c = document.createElement("button"); c.className = "chip";
    c.innerHTML = "<span></span><small></small>";
    c.querySelector("span").textContent = d.ad;
    c.querySelector("small").textContent = d.kayitlar.length;
    c.addEventListener("mousedown", e => e.preventDefault());
    c.onclick = () => { current = d; q.value = ""; show(); };
    chips.push([c, d]); box.appendChild(c);
   }
  }
  el.append(head, rows, grid);
  function show() {
    grid.innerHTML = "";
    const query = fold(q.value.trim());
    for (const [c, d] of chips) c.classList.toggle("on", !query && d === current);
    if (!query) {
      grid.className = "grid" + (current.numarali ? " narrow" : "");
      current.kayitlar.forEach((r, i) => grid.appendChild(cell(current, r, i, false)));
      return;
    }
    grid.className = "grid";
    // en yakın önce: anahtar birebir > anahtar başı > anahtar içinde > anlam/not içinde
    const found = [];
    for (const d of SOZLUK) for (const r of d.kayitlar) {
      const keys = [r[0], ...(r[3] || [])].filter(Boolean).map(fold), m = fold(r[1] || ""), note = fold(r[2] || "");
      const p = keys.includes(query) ? 0 : keys.some(k => k.startsWith(query)) ? 1 : keys.some(k => k.includes(query)) ? 2
        : m === query ? 0.5 : m.startsWith(query) ? 3 : m.includes(query) ? 4 : note.includes(query) ? 5 : -1;
      if (p >= 0) found.push([p, d, r]);
    }
    found.sort((a, b) => a[0] - b[0]);
    for (const [, d, r] of found.slice(0, 400)) grid.appendChild(cell(d, r, 0, true));
    const n = found.length;
    if (n > 400) { const p = document.createElement("p"); p.textContent = `… ${n - 400} sonuç daha; aramayı daraltın.`; p.style.color = "var(--muted)"; grid.appendChild(p); }
    if (!n) { const p = document.createElement("p"); p.textContent = "Sonuç yok."; p.style.color = "var(--muted)"; grid.appendChild(p); }
  }
  q.addEventListener("input", show);
  show();
});

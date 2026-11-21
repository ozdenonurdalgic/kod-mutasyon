// ---- Çağrışım araçları: harita, köprü, ilham, seslendir, hafıza sarayı · Kutular paneli ----

const kisa = (s, n = 90) => (s = String(s || "").replace(/\s+/g, " ").trim()).length > n ? s.slice(0, n - 1) + "…" : s;
const kayitMetni = r => r[1] && fold(r[1]) !== fold(r[0]) ? kisa(r[0] + " — " + r[1]) : kisa(r[0]);
// Sözlüğün menüdeki grubuna göre renk (aynı gruptan gelenler aynı renk)
const grupRengi = d => { const i = GRUPLAR.findIndex(g => g[1].includes(d.id)); return RENKLER[(i < 0 ? 7 : i) % RENKLER.length]; };

// Yeni çağrışım kutusu (ebeveyne bağlı ya da serbest)
function cagKutusu(x, y, text, label, icon, parent = null, color = null) {
  const c = buildBox({ id: nextId++, x: Math.max(10, Math.round(x)), y: Math.max(10, Math.round(y)), steps: [], ptr: -1, parent, color });
  record(c, { label, icon, text });
  return c;
}

toolGroup("Çağrışım");

// ✺ Harita: seçili kutunun en yakın 8 çağrışımı etrafına daire biçiminde dizilir (zihin haritası)
toolButton("✺", "Harita", () => {
  const b = selBox(); if (!b) return;
  commitTyping(b);
  const top = enYakin(cagrisimlar(b.ta.value), 8, 2);
  if (!top.length) return toast("Harita kurulamadı", "Bu metnin sözlüklerde çağrışımı yok.");
  const cx = b.x + b.el.offsetWidth / 2, cy = b.y + b.el.offsetHeight / 2, R = 230 + 12 * top.length;
  const W = 190, pos = top.map((_, k) => { const a = -Math.PI / 2 + (2 * Math.PI * k) / top.length;
    return [cx + R * Math.cos(a) - W / 2, cy + 0.62 * R * Math.sin(a) - 20]; });
  // harita kanvasın sol/üst kenarından taşarsa ebeveyniyle birlikte içeri kaydır
  const dx = Math.max(0, 20 - Math.min(...pos.map(p => p[0]))), dy = Math.max(0, 20 - Math.min(...pos.map(p => p[1])));
  b.x += dx; b.y += dy;
  top.forEach(({ g, h }, k) => {
    const c = cagKutusu(pos[k][0] + dx, pos[k][1] + dy, kayitMetni(h.r), h.d.ad + " · " + g.kind + " (" + h.s + ")", "✺", b.id, grupRengi(h.d));
    c.ta.style.width = W + "px"; c.link = g.kind + " · " + h.d.ad;
  });
  render();
}, true);

// ⇄ Köprü: iki (ya da daha çok) seçili kutunun ortak çağrışımları — aynı kayda ya da aynı sözlüğe düşenler
toolButton("⇄", "Köprü", () => {
  hideToast();
  const ts = targets();
  if (ts.length < 2) return toast("Köprü için iki kutu seçin", "Shift + tık ya da sürükleyerek iki ya da daha çok kutu seçin.");
  ts.forEach(commitTyping);
  const maps = ts.map(t => {
    const m = new Map();
    for (const g of cagrisimlar(t.ta.value)) for (const h of g.hits) {
      const k = h.d.id + "|" + h.i;
      if (!m.has(k) || m.get(k).s < h.s) m.set(k, h);
    }
    return m;
  });
  const [first, ...rest] = maps;
  const ortak = [...first.keys()].filter(k => rest.every(m => m.has(k)))
    .map(k => ({ h: first.get(k), s: maps.reduce((a, m) => a + m.get(k).s, 0) })).sort((a, b) => b.s - a.s);
  let lines;
  if (ortak.length) lines = ortak.slice(0, 6).map(({ h }) => "• " + kayitMetni(h.r) + "  [" + h.d.ad + "]");
  else {                         // ortak kayıt yoksa ortak sözlükler
    const dicts = maps.map(m => new Set([...m.values()].map(h => h.d.ad)));
    const ad = [...dicts[0]].filter(x => dicts.every(s => s.has(x)));
    if (!ad.length) return toast("Ortak çağrışım yok", "Seçili kutuların metinleri hiçbir ortak sözlüğe düşmüyor.");
    lines = ["Ortak sözlükler: " + ad.slice(0, 8).join(", ")];
  }
  const xs = ts.map(t => t.x + t.el.offsetWidth / 2), maxY = Math.max(...ts.map(t => t.y + t.el.offsetHeight));
  const c = cagKutusu(xs.reduce((a, x) => a + x, 0) / xs.length - 140, maxY + 70, lines.join("\n"),
    "Köprü: " + ts.map(t => t.name).join(" ⇄ "), "⇄", ts[0].id, "#8e4ec6");
  c.ta.style.width = "280px";
  multi.clear(); selected = c.id; render();
});

// 💡 İlham: rastgele bir sözlükten rastgele bir kayıt (ilgi gösterdiğin sözlükler biraz daha sık)
toolButton("💡", "İlham", () => {
  hideToast();
  const ilgi = (store && store.ilgi) || {};
  const ds = SOZLUK.filter(d => d.kayitlar.length);
  const w = ds.map(d => 1 + Math.min(6, ilgi[d.id] || 0));
  let r = Math.random() * w.reduce((a, x) => a + x, 0), i = 0;
  while ((r -= w[i]) > 0) i++;
  const d = ds[i], rec = d.kayitlar[Math.floor(Math.random() * d.kayitlar.length)];
  const p = selBox(), o = viewOrigin();
  const c = p ? childOf(p, "İlham", "💡") : cagKutusu(o.x + 60, o.y + 60, "", "İlham", "💡");
  record(c, { label: "İlham: " + d.ad, icon: "💡", text: kayitMetni(rec) });
  setColor(c, grupRengi(d));
  multi.clear(); selected = c.id; render();
});

// 🔊 Seslendir: metni tarayıcının sesiyle oku (Arapça harf varsa Arapça; Shift + tık İngilizce)
toolButton("🔊", "Seslendir", e => {
  const b = selBox(); if (!b) return;
  if (!("speechSynthesis" in window)) return toast("Seslendirilemiyor", "Bu tarayıcı konuşma sentezini desteklemiyor.");
  speechSynthesis.cancel();
  const t = b.ta.selectionStart !== b.ta.selectionEnd ? b.ta.value.slice(b.ta.selectionStart, b.ta.selectionEnd) : b.ta.value;
  if (!t.trim()) return;
  const u = new SpeechSynthesisUtterance(t);
  u.lang = /[؀-ۿ]/.test(t) ? "ar-SA" : e && e.shiftKey ? "en-US" : "tr-TR";
  u.rate = 0.9;
  speechSynthesis.speak(u);
}, true);

// 🏛 Hafıza sarayı: maddeleri bilinen bir evin noktalarına (loci) sırayla yerleştirir; her maddeye bir imge ipucu
const LOCI = ["Kapı", "Paspas", "Ayakkabılık", "Askılık", "Koridor", "Halı", "Kanepe", "Sehpa", "Televizyon", "Pencere",
  "Perde", "Kitaplık", "Yemek masası", "Mutfak tezgâhı", "Buzdolabı", "Ocak", "Lavabo", "Banyo aynası", "Küvet", "Yatak",
  "Gardırop", "Çalışma masası", "Balkon", "Çatı"];
toolButton("🏛", "Saray", () => {
  hideToast();
  const ts = targets().sort((a, b) => a.y - b.y || a.x - b.x);
  if (!ts.length) return;
  ts.forEach(commitTyping);
  // tek kutuysa satırları (ya da virgülle ayrılanları), çok kutuysa her kutu bir madde
  const items = ts.length > 1 ? ts.map(t => t.ta.value.trim()).filter(Boolean)
    : ts[0].ta.value.split(/\n|,|;/).map(s => s.trim()).filter(Boolean);
  if (!items.length) return toast("Madde yok", "Satır satır ya da virgülle ayrılmış maddeler yazın.");
  const lines = items.slice(0, LOCI.length).map((it, k) => {
    const top = enYakin(cagrisimlar(it), 1, 1)[0];
    const mj = /^\d+$/.test(it) ? null : majorSayi(it);
    const ipucu = top ? kisa(top.h.r[0] === it ? top.h.r[1] : top.h.r[0], 40) : "";
    return `${k + 1}. ${LOCI[k]} ← ${it}` + (ipucu ? `  (imge: ${ipucu})` : "") + (mj && mj.length >= 2 && mj.length <= 4 ? `  [${mj}]` : "");
  });
  if (items.length > LOCI.length) lines.push(`… ${items.length - LOCI.length} madde sığmadı (en çok ${LOCI.length} nokta)`);
  const p = ts[0], c = cagKutusu(Math.max(...ts.map(t => t.x + t.el.offsetWidth)) + 60, p.y, lines.join("\n"),
    "Hafıza sarayı (" + Math.min(items.length, LOCI.length) + " madde)", "🏛", p.id, "#12a594");
  c.ta.style.width = "340px";
  multi.clear(); selected = c.id; render();
});

// ---- Kutular paneli (katmanlar gibi): bütün kutular listede; tık seç ve göster, Shift + tık çoklu, çift tık yeniden adlandır ----
const kutularEl = document.getElementById("kutular"), kAra = document.getElementById("k-ara");
function kutuGoster(b) {
  const r = canvas.getBoundingClientRect();
  canvas.scrollLeft = (b.x + b.el.offsetWidth / 2) * zoom - r.width / 2;
  canvas.scrollTop = (b.y + b.el.offsetHeight / 2) * zoom - r.height / 2;
}
function updateKutular() {
  if (activeTab !== "kutular") return;
  const q = fold(kAra.value.trim());
  const list = [...boxes.values()].filter(visible).sort((a, b) => a.y - b.y || a.x - b.x)
    .filter(b => !q || fold(b.name + " " + b.ta.value).includes(q));
  kutularEl.innerHTML = "";
  if (!list.length) { const li = document.createElement("li"); li.className = "empty"; li.textContent = q ? "Eşleşen kutu yok." : "Kanvas boş."; kutularEl.appendChild(li); }
  for (const b of list) {
    const li = document.createElement("li");
    li.className = (b.id === selected ? "active" : "") + (multi.has(b.id) && b.id !== selected ? " msel" : "");
    li.innerHTML = '<span class="dot"></span><span class="nm"></span><span class="tx"></span>';
    if (b.color) li.querySelector(".dot").style.background = b.color;
    li.querySelector(".nm").textContent = b.name + (b.grid ? ` ▦${b.grid.r + 1}·${b.grid.c + 1}` : "");
    li.querySelector(".tx").textContent = kisa(b.ta.value, 60) || "—";
    li.title = b.ta.value;
    li.addEventListener("mousedown", e => {
      e.preventDefault();
      if (e.shiftKey) { if (selected != null) multi.add(selected); multi.has(b.id) && b.id !== selected ? multi.delete(b.id) : multi.add(b.id); }
      else multi.clear();
      const prev = boxes.get(selected); if (prev && prev !== b) commitTyping(prev);
      selected = b.id; kutuGoster(b); render();
    });
    li.addEventListener("dblclick", () => {
      const ad = prompt("Kutunun adı:", b.name);
      if (ad && ad.trim()) { b.name = b.ad = ad.trim(); if (!b.grid) b.ta.placeholder = b.name; render(); }
    });
    kutularEl.appendChild(li);
  }
}
kAra.addEventListener("input", updateKutular);
hooks.render.push(updateKutular);

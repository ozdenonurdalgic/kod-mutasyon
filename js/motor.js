// ---- Motor: ekleme, çoğaltma, evrim, rastgele mutasyon, tarifler, soy çizgileri ----

// Sözlükten/çağrışımdan gelen metni seçili kutunun sonuna ekle; kutu yoksa yeni kutu aç
function insertText(t) {
  hideToast();
  let b = boxes.get(selected);
  if (!b || !visible(b)) {
    b = buildBox({ id: nextId++, x: 40 + viewOrigin().x, y: 40 + viewOrigin().y, steps: [], ptr: -1 });
    record(b, { label: "Oluşturuldu", icon: "◻", text: "" });
    selected = b.id;
  }
  const s0 = b.ta.selectionStart, s1 = b.ta.selectionEnd, secili = document.activeElement === b.ta && s1 > s0;
  commitTyping(b);
  const v = b.ta.value;
  if (secili) {                       // seçili kısım varsa onu çağrışımla değiştir
    record(b, { label: "Değiştir: " + v.slice(s0, s1) + " → " + t, icon: "⇆", text: v.slice(0, s0) + t + v.slice(s1) });
    render(); b.ta.focus(); b.ta.setSelectionRange(s0, s0 + t.length); return;
  }
  record(b, { label: "Ekle: " + t, icon: "+", text: v + (v && !/\s$/.test(v) ? " " : "") + t });
  render();
}

// Ebeveynin sağına, kardeşlerinin altına yeni çocuk kutu
function childOf(p, label, icon) {
  commitTyping(p);
  const kids = [...boxes.values()].filter(b => b.parent === p.id && visible(b)).length;
  const c = buildBox({ id: nextId++, x: p.x + p.el.offsetWidth + 60, y: p.y + kids * 80, steps: [], ptr: -1, parent: p.id });
  if (p.ta.style.width) c.ta.style.width = p.ta.style.width;
  record(c, { label: label + " ← " + p.name, icon, text: cur(p).text });
  c.ta.value = cur(p).text;
  return c;
}

// Evrim ve rastgele için işlem havuzu (metni aşırı uzatan kodlamalar hariç)
const POOL_C = ["Sezar", "ROT13", "Atbash", "Ters", "Vigenère", "Ray", "Yunan", "Klavye", "Q→F", "Roma"];
const POOL = [...MUTATIONS, ...CIPHERS.filter(m => POOL_C.includes(m.label))];
const pick = a => a[Math.floor(Math.random() * a.length)];

// Rastgele bir işlem uygula; uygulanamayanı atla (en çok 15 deneme)
function randomOp(b) {
  for (let k = 0; k < 15; k++) if (!applyTo(b, pick(POOL))) return true;
  return false;
}

function selBox() {
  hideToast();
  const b = boxes.get(selected);
  return b && visible(b) ? b : null;
}

toolGroup("Motor");
toolButton("⧉", "Çoğalt", () => { const b = selBox(); if (!b) return; childOf(b, "Çoğaltıldı", "⧉"); render(); }, true);
toolButton("🎲", "Rastgele", () => {
  const b = selBox(); if (!b) return;
  if (!randomOp(b)) toast("Uygulanamadı", "Bu metne uygulanabilecek rastgele bir işlem bulunamadı.");
  render();
}, true);
toolButton("🧬", "Evrim", () => {
  const b = selBox(); if (!b) return;
  for (let i = 0; i < 4; i++) {
    const c = childOf(b, "Evrim", "🧬");
    const n = 1 + Math.floor(Math.random() * 3);
    for (let k = 0; k < n; k++) randomOp(c);
  }
  render();
}, true);

// Çağrışım zinciri: her halka bir öncekinin çağrışımı (en çok 5 halka, çağrışım bitince durur)
toolButton("⛓", "Zincir", () => {
  let b = selBox(); if (!b) return;
  const cag = MUTATIONS.find(m => m.label === "Çağrıştır");
  let n = 0;
  for (; n < 5; n++) {
    const c = childOf(b, "Zincir " + (n + 1), "⛓");
    if (applyTo(c, cag) || cur(c).text === cur(b).text) { c.ta.value = cur(b).text; record(c, { label: "Silindi", icon: "✕", text: cur(b).text, deleted: true }); break; }
    b = c;
  }
  if (!n) toast("Zincir kurulamadı", "Bu metnin sözlüklerde çağrışımı yok.");
  else selected = b.id;
  render();
}, true);

// ---- Tarifler: bir kutunun geçmişindeki işlem zinciri; tek tıkla başka kutuya uygulanır ----
toolButton("📜", "Tarif kaydet", () => {
  const b = selBox(); if (!b) return;
  commitTyping(b);
  const ops = b.steps.slice(0, b.ptr + 1).filter(s => s.op).map(s => s.op);
  if (!ops.length) { toast("Tarif kaydedilemedi", "Bu kutunun geçmişinde mutasyon ya da şifreleme adımı yok."); render(); return; }
  const name = prompt(`Tarifin adı (${ops.length} adım):`, "Tarif " + ((store.recipes || []).length + 1));
  if (!name || !name.trim()) return;
  (store.recipes = store.recipes || []).push({ name: name.trim(), ops });
  renderRecipes();
  render();
}, true);
toolGroup("Tarifler");
const recipesEl = document.createElement("div");
recipesEl.id = "recipes";
recipesEl.style.cssText = "display:flex; flex-direction:column; gap:4px";
document.getElementById("tools").appendChild(recipesEl);

function renderRecipes() {
  recipesEl.innerHTML = "";
  const list = store.recipes || [];
  if (!list.length) {
    const p = document.createElement("div"); p.className = "grp"; p.style.textTransform = "none";
    p.textContent = "Henüz yok"; recipesEl.appendChild(p);
  }
  list.forEach((r, idx) => {
    toolButton("▶", r.name, e => {
      if (e.altKey) {
        if (confirm(`"${r.name}" tarifi silinsin mi?`)) { list.splice(idx, 1); renderRecipes(); save(); }
        return;
      }
      runRecipe(r);
    }, true, "recipes");
    recipesEl.lastChild.title = r.name + ":\n" + r.ops.map((o, i) => `${i + 1}. ${o.label}${o.dec ? " çöz" : ""}`).join("\n") +
      "\n\nAlt (⌥) + tık: sil";
  });
  render();
}

function runRecipe(r) {
  const b = selBox(); if (!b) return;
  for (let i = 0; i < r.ops.length; i++) {
    const o = r.ops[i], m = findOp(o.set, o.label);
    const err = m ? applyTo(b, m, o.dec, o.P) : `"${o.label}" işlemi artık yok.`;
    if (err) { toast(`"${r.name}" tarifi ${i + 1}. adımda durdu`, err); break; }
  }
  render();
}

// ---- Soy çizgileri: çoğaltılan/evrimleşen kutuyu ebeveynine bağlar ----
const SVGNS = "http://www.w3.org/2000/svg";
const linksEl = document.createElementNS(SVGNS, "svg");
linksEl.id = "links";
layer.prepend(linksEl);
function drawLinks() {
  let W = 0, H = 0;
  for (const b of boxes.values()) if (visible(b)) { W = Math.max(W, b.x + b.el.offsetWidth); H = Math.max(H, b.y + b.el.offsetHeight); }
  linksEl.setAttribute("width", W + 200);
  linksEl.setAttribute("height", H + 200);
  linksEl.innerHTML = "";
  for (const b of boxes.values()) {
    const p = boxes.get(b.parent);
    if (!p || !visible(b) || !visible(p)) continue;
    const pw = p.el.offsetWidth, ph = p.el.offsetHeight, bw = b.el.offsetWidth, bh = b.el.offsetHeight;
    const pcx = p.x + pw / 2, bcx = b.x + bw / 2;
    let x1, y1, x2, y2, d;
    if (b.x >= p.x + pw) { x1 = p.x + pw; x2 = b.x; }             // sağda
    else if (b.x + bw <= p.x) { x1 = p.x; x2 = b.x + bw; }        // solda
    else { x1 = pcx; x2 = bcx; }                                    // üstte / altta
    if (x1 === pcx) {
      const below = b.y > p.y; y1 = below ? p.y + ph : p.y; y2 = below ? b.y : b.y + bh;
      const my = (y1 + y2) / 2; d = `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
    } else {
      y1 = p.y + ph / 2; y2 = b.y + bh / 2;
      const mx = (x1 + x2) / 2; d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
    }
    const path = document.createElementNS(SVGNS, "path");
    path.setAttribute("d", d);
    if (b.color) path.style.stroke = b.color;
    linksEl.appendChild(path);
    if (b.link) {                     // çizginin ortasına çağrışım kanalı etiketi
      const t = document.createElementNS(SVGNS, "text");
      t.setAttribute("x", (x1 + x2) / 2); t.setAttribute("y", (y1 + y2) / 2 - 3); t.setAttribute("text-anchor", "middle");
      t.textContent = b.link; linksEl.appendChild(t);
    }
  }
}

hooks.render.push(drawLinks);
hooks.drag.push(drawLinks);

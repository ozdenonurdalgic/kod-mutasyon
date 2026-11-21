// ---- Hafıza kartları + aralıklı tekrar (Leitner, 5 kutu) ----
// Ön yüz: kutunun metni · arka yüz: bağlı kutular (harita/dallar) ve en yakın çağrışımlar.
const LEITNER_GUN = [0, 1, 3, 7, 16];          // kutu 1–5 için bir sonraki tekrar (gün)
const kartAnahtar = id => store.current + ":" + id;
const kartlar = () => (store.kartlar ||= {});
const kartMi = b => !!kartlar()[kartAnahtar(b.id)];

toolButton("🃏", "Kart", () => {
  hideToast();
  const ts = targets(); if (!ts.length) return;
  const ekle = ts.some(b => !kartMi(b));
  for (const b of ts) {
    commitTyping(b);
    if (ekle) kartlar()[kartAnahtar(b.id)] ??= { k: 1, vade: Date.now() };
    else delete kartlar()[kartAnahtar(b.id)];
  }
  toast(ekle ? "Karta çevrildi" : "Kart kaldırıldı", ekle ? ts.length + " kutu tekrar destesinde. Alttaki Tekrar çekmecesinden çalışın." : "", "ok");
  render(); tekrarSayac();
}, true);

hooks.render.push(() => { for (const b of boxes.values()) b.el.classList.toggle("kart", kartMi(b)); });

function kartArka(b) {
  const dallar = [...boxes.values()].filter(x => x.parent === b.id && visible(x)).map(x => x.ta.value.trim()).filter(Boolean);
  const cag = enYakin(cagrisimlar(b.ta.value), 4, 1).map(({ h }) => kayitMetni(h.r));
  return { dallar, cag };
}
function vadeli() {
  const now = Date.now();
  return Object.entries(kartlar()).filter(([k, v]) => k.startsWith(store.current + ":") && v.vade <= now)
    .map(([k, v]) => ({ b: boxes.get(+k.split(":")[1]), v, k })).filter(x => x.b && visible(x.b));
}
let tekrarEl = null;
function tekrarSayac() {
  const d = drawers.find(o => o.btn.dataset.tekrar);
  if (d) d.btn.textContent = "Tekrar" + (vadeli().length ? " (" + vadeli().length + ")" : "");
}
function tekrarCiz() {
  if (!tekrarEl) return;
  tekrarEl.innerHTML = "";
  const kutu = document.createElement("div"); kutu.className = "tekrar";
  tekrarEl.appendChild(kutu);
  const hepsi = Object.entries(kartlar()).filter(([k]) => k.startsWith(store.current + ":"));
  const sayim = [1, 2, 3, 4, 5].map(n => hepsi.filter(([, v]) => v.k === n).length);
  const ozet = document.createElement("p"); ozet.className = "ozet";
  ozet.textContent = "Leitner kutuları: " + sayim.map((n, i) => (i + 1) + "→" + n).join(" · ") + " — kutu 1 hemen, 2: 1 gün, 3: 3 gün, 4: 7 gün, 5: 16 gün sonra sorulur.";
  const q = vadeli();
  if (!q.length) {
    const p = document.createElement("p"); p.className = "bos";
    const sonraki = hepsi.map(([, v]) => v.vade).sort((a, b) => a - b)[0];
    p.textContent = hepsi.length ? "Vadesi gelen kart yok. Sıradaki: " + new Date(sonraki).toLocaleString("tr-TR") + "."
      : "Henüz kart yok. Bir kutuyu seçip soldaki 🃏 Kart düğmesine basın; arka yüzüne dalları ve çağrışımları gelir.";
    kutu.append(p, ozet); return;
  }
  const { b, v, k } = q[0], { dallar, cag } = kartArka(b);
  const on = document.createElement("div"); on.className = "on-yuz"; on.textContent = b.ta.value || "(boş)";
  const arka = document.createElement("div"); arka.className = "arka-yuz"; arka.hidden = true;
  arka.innerHTML = (dallar.length ? "<b>Dallar</b><br>" : "") + dallar.map(t => "• " + escapeHtml(t)).join("<br>") +
    (cag.length ? "<br><b>Çağrışımlar</b><br>" + cag.map(t => "• " + escapeHtml(t)).join("<br>") : "");
  const bar = document.createElement("div"); bar.className = "tekbar";
  const btn = (t, f, cls = "") => { const x = document.createElement("button"); x.textContent = t; x.className = cls;
    x.addEventListener("mousedown", e => e.preventDefault()); x.onclick = f; bar.appendChild(x); return x; };
  const goster = btn("Göster (boşluk)", () => { arka.hidden = false; goster.remove(); bil.hidden = bilme.hidden = false; });
  const bilme = btn("Bilemedim", () => cevap(false), "kotu"), bil = btn("Bildim", () => cevap(true), "iyi");
  bil.hidden = bilme.hidden = true;
  btn("🔊", () => { const u = new SpeechSynthesisUtterance(b.ta.value); u.lang = /[؀-ۿ]/.test(b.ta.value) ? "ar-SA" : "tr-TR"; speechSynthesis.speak(u); });
  btn("Kutuya git", () => { selected = b.id; kutuGoster(b); render(); });
  function cevap(ok) {
    v.k = ok ? Math.min(5, v.k + 1) : 1;
    v.vade = Date.now() + (ok ? LEITNER_GUN[v.k - 1] * 864e5 : 60e3);
    save(); tekrarSayac(); tekrarCiz();
  }
  const sira = document.createElement("p"); sira.className = "ozet"; sira.textContent = q.length + " kart bekliyor · bu kart kutu " + v.k + "'de";
  kutu.append(sira, on, arka, bar, ozet);
}
const escapeHtml = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

makeDrawer("Tekrar", el => { tekrarEl = el; });
{
  const d = drawers.at(-1);
  d.btn.dataset.tekrar = "1";
  d.btn.addEventListener("click", () => { if (document.activeElement?.closest?.(".box")) document.activeElement.blur(); setTimeout(tekrarCiz); });
}
addEventListener("keydown", e => {        // tekrar açıkken: boşluk göster, 1 bilemedim, 2 bildim
  if (!tekrarEl || !tekrarEl.classList.contains("open") || /^(TEXTAREA|INPUT|SELECT)$/.test(document.activeElement?.tagName)) return;
  const bs = [...tekrarEl.querySelectorAll(".tekbar button")].filter(x => !x.hidden);
  const f = t => bs.find(x => x.textContent.startsWith(t));
  if (e.code === "Space" && f("Göster")) { e.preventDefault(); e.stopImmediatePropagation(); f("Göster").click(); }
  else if (e.key === "1" && f("Bilemedim")) f("Bilemedim").click();
  else if (e.key === "2" && f("Bildim")) f("Bildim").click();
}, true);
hooks.render.push(tekrarSayac);
tekrarSayac();

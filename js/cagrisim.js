// ---- Çağrışım motoru: metnin parçalarını bütün sözlüklerde arar ----

// Karşılaştırma için sadeleştir: küçük harf, şapka/nokta/çengel at, ı→i, Arapça harekeleri sil
function fold(s) {
  return s.toLocaleLowerCase("tr").normalize("NFD")
    .replace(/[̀-ًͯ-ٰٟۖ-ۭ]/g, "").replace(/ı/g, "i")
    .replace(/[ٱأإآ]/g, "ا");
}

// Dizin: sadeleştirilmiş anahtar → [{ d: sözlük, r: kayıt, i: sıra }]
const INDEX = new Map();
for (const d of SOZLUK) {
  d.kayitlar.forEach((r, i) => {
    const keys = new Set([r[0], ...(r[3] || [])].filter(Boolean).map(fold));
    for (const k of [...keys]) if (/[-'’`]/.test(k) && /\p{L}[-'’`\s]+\p{L}/u.test(k)) keys.add(k.replace(/[-'’`]+/g, " ").replace(/\s+/g, " ").trim());   // Ashâb-ı Kehf ↔ "ashab i kehf"
    for (const k of keys) {
      if (!INDEX.has(k)) INDEX.set(k, []);
      INDEX.get(k).push({ d, r, i });
    }
  });
}
// ---- Ses ve görüntü kanalları ----
// Ses anahtarı: nasıl okunduğuna göre (Türkçe + İngilizce kurallar), philosophy ≈ filozofi
function sesAnahtari(w) {
  let s = fold(w).replace(/[^a-z]/g, "");
  s = s.replace(/^kn/, "n").replace(/^wr/, "r").replace(/gh/g, "").replace(/ph/g, "f").replace(/sh|sch/g, "s").replace(/ch|tch/g, "c")
    .replace(/th/g, "t").replace(/ck/g, "k").replace(/qu/g, "kv").replace(/q/g, "k").replace(/w/g, "v").replace(/x/g, "ks")
    .replace(/ee|ea|ie/g, "i").replace(/oo|ou/g, "u").replace(/y$/, "i").replace(/y(?=[^aeiou]|$)/g, "i").replace(/z/g, "s")
    .replace(/j/g, "c").replace(/(.)\1+/g, "$1");
  return s;
}
// Kafiye anahtarı: son sesli harften sona (bülbül → ül)
function kafiyeAnahtari(w) {
  const s = sesAnahtari(w), m = /[aeiou][^aeiou]*$/.exec(s);
  return m && s.length >= 3 ? m[0] : null;
}
// Görsel benzerlik: birbirine benzeyen işaretler aynı kabul edilir (T8MM ≈ TBMM, he11o ≈ hello)
function gorselAnahtari(w) {
  return fold(w).replace(/rn/g, "m").replace(/vv/g, "w").replace(/[0]/g, "o").replace(/[1|!i]/g, "l").replace(/5|\$/g, "s")
    .replace(/8/g, "b").replace(/3/g, "e").replace(/4|@/g, "a").replace(/7/g, "t").replace(/9/g, "g").replace(/2/g, "z");
}
// Major sistemi (Türkçe): 0 s z · 1 t d · 2 n · 3 m · 4 r · 5 l · 6 ş c ç j · 7 k g · 8 f v · 9 p b
const MAJOR = { s: 0, z: 0, t: 1, d: 1, n: 2, m: 3, r: 4, l: 5, ş: 6, c: 6, ç: 6, j: 6, k: 7, g: 7, f: 8, v: 8, p: 9, b: 9 };
function majorSayi(w) {
  return [...w.toLocaleLowerCase("tr").replace(/(.)\1+/g, "$1")].map(c => MAJOR[c] ?? "").join("");
}
const SES = new Map(), KAFIYE = new Map(), GORSEL = new Map(), ANLAM = new Map();
const push = (m, k, v) => { if (!m.has(k)) m.set(k, []); m.get(k).push(v); };
for (const k of INDEX.keys()) {
  if (/^\p{L}{3,}$/u.test(k) && /^[a-z]/.test(k)) {
    push(SES, sesAnahtari(k), k);
    const kf = kafiyeAnahtari(k); if (kf && kf.length >= 2 && k.length <= 14) push(KAFIYE, kf, k);
  }
  if (k.length >= 2 && k.length <= 12) push(GORSEL, gorselAnahtari(k), k);
}
// Ters Major: kelimenin Major sayısı → kelime (yalnız tek kelimelik, harfli anahtarlar; kısa olan önce)
const MAJORK = new Map();
for (const d of SOZLUK) if (!/^major/.test(d.id)) d.kayitlar.forEach((r, i) => {
  const w = String(r[0]);
  if (d.id === "kok" || /^[A-Z]+$/.test(w) || !/^\p{L}{3,12}$/u.test(w) || !/[aeıioöuüâîû]/i.test(w) || /[\u0600-\u06FF]/.test(w)) return;
  const n = majorSayi(w);
  if (n.length >= 2 && n.length <= 6) push(MAJORK, n, { d, r, i });
});
for (const v of MAJORK.values()) v.sort((a, b) => a.r[0].length - b.r[0].length);
// Ters yön: kısa anlamlar → kayıt (demir → Fe)
for (const d of SOZLUK) d.kayitlar.forEach((r, i) => {
  const m = fold(String(r[1] || "").split(/ — |\(|;|,/)[0]).replace(/^(e[lrsşdtnz])-/, "").trim();
  if (m && m.split(/\s+/).length <= 3 && m.length <= 30 && m !== fold(r[0])) push(ANLAM, m, { d, r, i });
});

// Ünsüz iskeleti ile eşleşmesi anlamlı olan sözlükler
const KOK_SOZLUK = new Set(["esma", "peygamber", "mukattaa", "kok", "kuranisim"]);
const VOWELS = /[aeiouâêîôû]/g;

// ---- Yakınlık puanı: "en yakın çağrışım" sıralaması ----
// Eşleşme türü + anahtarın uzunluğu + kelimeyi kapsama oranı + kelime başı olması
// + ana anahtar mı (takma ad değil) + büyük/küçük harfin birebir tutması + sözlüğe özgü ağırlık.
const MAJOR_D = { id: "major", ad: "Major sistemi" };
const CAG_EK = [];   // ek çağrışım kaynakları (Kur'an vb.): f(text, words, put)
const TUR_PUAN = { anlam: 46, ses: 40, major: 6, "major←": 22, görsel: 24, kafiye: 16, künye: 70, "Kur'an": 44, okunuş: 40, benzer: 36, ebced: 42, meal: 30, kelime: 50, ünsüz: 34, işaret: 26, parça: 18, harf: 8 };
const SOZ_PUAN = { esma: 8, sure: 6, konu: 6, kissa: 6, dua: 5, mesel: 5, sahabe: 4, padisah: 3, ayet: 8, kuranar: 6, kuranmeal: 3, "ilim-kisaltma": 6, "ilim-terim": 5, "ilim-alim": 5, "ilim-hadis": 5, "ilim-mezhep": 5, makam: 3, kok: 4, peygamber: 7, mukattaa: 6, kuranisim: 6, element: 4, kisaltma: 3, ulke: 3,
  plaka: 3, tarih: 3, birim: 2, sabit: 2, sembol: 3 };
function skor(g, h, ctx) {
  const r = h.r;
  let s = (ctx ? Math.min(12, 4 * ((ctx.get(h.d.id) || 1) - 1)) : 0)            // bağlam: metnin başka yerleri de bu sözlüğe düşüyor
    + Math.min(6, ((typeof store !== "undefined" && store.ilgi) || {})[h.d.id] || 0) // ilgi: bu sözlükten seçtikleriniz
    + TUR_PUAN[g.kind] + Math.min(30, 6 * g.tok.length) + Math.round(20 * g.cover) + (g.start ? 8 : 0);
  const k0 = fold(r[0]);
  if (k0 === g.tok || (g.tok.includes(" ") && k0.replace(/[-'’`]+/g, " ").replace(/\s+/g, " ") === g.tok)) s += 10;   // ana anahtar
  if (g.kind === "kelime" && g.tok.includes(" ")) s += 14;  // çok kelimeli tam eşleşme (hafıza sarayı) tek kelimeden önce
  if (g.raw && r[0] === g.raw) s += 8;                     // büyük/küçük harf de aynı (Fe ≠ FE)
  if (fold(r[1]).replace(/^(e[lrsşdtnz]|zu'l|maliku'l)-/, "") === g.tok) s += 10;  // anlamı da birebir (Ankara, Er-Rahmân)
  s += SOZ_PUAN[h.d.id] || 0;
  if (typeof store !== "undefined" && store.yildiz && store.yildiz.includes(h.d.id + "|" + h.i)) s += 20;   // yıldızladıklarınız
  if (h.d.id === "kok") { const m = /(\d+) kez/.exec(r[2] || ""); if (m) s += Math.min(10, Math.round(Math.log2(+m[1]))); }
  if (h.d.id === "kisaltma" && /^TR/.test(r[2] || "")) s += 3;
  return s;
}

// Puanın parçaları (sonucun ipucunda "neden yakın")
function skorAciklama(g, h) {
  const r = h.r, p = [g.kind + " " + TUR_PUAN[g.kind], "uzunluk " + Math.min(30, 6 * g.tok.length), "kapsama " + Math.round(20 * g.cover)];
  if (g.start) p.push("kelime başı 8");
  if (fold(r[0]) === g.tok) p.push("ana anahtar 10");
  if (g.kind === "kelime" && g.tok.includes(" ")) p.push("çok kelime 14");
  if (g.raw && r[0] === g.raw) p.push("harfi harfine 8");
  if (SOZ_PUAN[h.d.id]) p.push("sözlük " + SOZ_PUAN[h.d.id]);
  if (typeof store !== "undefined" && store.yildiz && store.yildiz.includes(h.d.id + "|" + h.i)) p.push("yıldız 20");
  return p.join(" + ");
}

// İki dizge arasında tam bir harf farkı var mı (değiştirme, ekleme ya da silme)
function tekFark(a, b) {
  if (a === b) return false;
  if (a.length > b.length) [a, b] = [b, a];
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.length === b.length ? a.slice(i + 1) === b.slice(i + 1) : a.slice(i) === b.slice(i + 1);
}

// Bir metin için çağrışımlar: [{ tok, kind, hits:[{d,r,i,s}], best }] — puana göre sıralı
// Aynı metin için sonuç önbellekten (ilgi değişince önbellek boşalır)
const CAG_ONBELLEK = new Map();
function cagrisimlar(text) {
  text = text.slice(0, 400);
  const k = (typeof store !== "undefined" ? JSON.stringify([store.ilgi || {}, store.yildiz || []]) : "") + "\u0000" + text;
  if (CAG_ONBELLEK.has(k)) return CAG_ONBELLEK.get(k);
  if (CAG_ONBELLEK.size > 200) CAG_ONBELLEK.clear();
  const v = cagrisimlarHesapla(text);
  CAG_ONBELLEK.set(k, v);
  return v;
}
function cagrisimlarHesapla(text) {
  const groups = new Map();
  const add = (tok, kind, info, filter) => {
    const hits = INDEX.get(tok);
    if (!hits) return;
    const h = filter ? hits.filter(x => filter(x.d)) : hits;
    if (!h.length) return;
    const key = kind + ":" + tok;
    const g = groups.get(key);
    if (!g || info.cover > g.cover || (info.start && !g.start)) groups.set(key, { tok, kind, ...info, hits: h });
  };
  const short = text.trim().length <= 3;
  const words = text.match(/[\p{L}\p{N}]+/gu) || [];
  for (const w0 of words) {
    const w = fold(w0), same = w.length === w0.length;   // ham harfler hizalıysa büyük/küçük karşılaştırılabilir
    const raw = (i, n) => same ? w0.slice(i, i + n) : null;
    if (w.length <= 40) add(w, "kelime", { cover: 1, start: true, raw: w0 });
    for (let n = Math.min(4, w.length - 1); n >= (short ? 1 : 2); n--)
      for (let i = 0; i + n <= w.length; i++) add(w.slice(i, i + n), "parça", { cover: n / w.length, start: i === 0, raw: raw(i, n) });
    if (w.length === 1) add(w, "harf", { cover: 1, start: true, raw: w0 });
    // ünsüz iskeleti: kök sözlüklerinde ara
    const sk = w.replace(VOWELS, "");
    if (sk.length >= 2 && sk !== w)
      for (let n = Math.min(5, sk.length); n >= 2; n--)
        for (let i = 0; i + n <= sk.length; i++)
          add(sk.slice(i, i + n), "ünsüz", { cover: n / sk.length, start: i === 0, raw: null }, d => KOK_SOZLUK.has(d.id));
  }
  // ondalık sayılar (3.14159, 9,81) ve önekli kodlar (+90, #FF0000) bütün olarak
  for (const m of text.match(/[+#]?\d+(?:[.,]\d+)+|[+#][\p{L}\p{N}]+|\p{L}+-\d+\p{L}?/gu) || [])
    add(fold(m), "kelime", { cover: 1, start: true, raw: m });
  // çok kelimeli anahtarlar: yan yana 2–3 kelime (aile dizimi, hafıza sarayı, The Fool)
  for (let i = 0; i < words.length; i++) for (let n = 2; n <= 3 && i + n <= words.length; n++) {
    const ph = words.slice(i, i + n).join(" ");
    add(fold(ph), "kelime", { cover: 1, start: true, raw: ph });
  }
    // harf/rakam dışı işaretler ve işaret grupları (∑, ->, <=> …)
  for (const chunk of text.match(/[^\p{L}\p{N}\s]+/gu) || []) {
    add(fold(chunk), "işaret", { cover: 1, start: true, raw: chunk });
    for (const c of chunk) add(c, "işaret", { cover: 1 / [...chunk].length, start: false, raw: c });
  }
  // Yakın yazım: tam eşleşmesi olmayan kelimeye bir harf farkla en yakın anahtarlar (kitab → kitap)
  for (const w0 of words) {
    const w = fold(w0);
    if (w.length < 4 || w.length > 16 || INDEX.has(w) || !/^\p{L}+$/u.test(w)) continue;
    const near = [];
    for (const k of INDEX.keys()) if (Math.abs(k.length - w.length) <= 1 && k[0] === w[0] && tekFark(w, k)) near.push(k);
    for (const k of near.slice(0, 6))
      groups.set("benzer:" + k, { tok: k, kind: "benzer", cover: 0.9, start: true, raw: null, hits: INDEX.get(k) });
  }
  // Ses, kafiye, görsel benzerlik, Major, ters yön
  for (const w0 of words) {
    const w = fold(w0);
    if (/^\p{L}{3,}$/u.test(w)) {
      for (const k of (SES.get(sesAnahtari(w)) || []).filter(k => k !== w).slice(0, 6))
        groups.set("ses:" + k, { tok: k, kind: "ses", cover: 0.95, start: true, raw: null, hits: INDEX.get(k) });
      const kf = kafiyeAnahtari(w);
      if (kf && kf.length >= 2) {
        const sk = sesAnahtari(w), ortak = k => { const a = sesAnahtari(k); let n = 0; while (n < a.length && n < sk.length && a[a.length - 1 - n] === sk[sk.length - 1 - n]) n++; return n; };
        const ks = (KAFIYE.get(kf) || []).filter(k => k !== w && !k.endsWith(w) && !w.endsWith(k)).sort((a, b) => ortak(b) - ortak(a)).slice(0, 6);
        for (const k of ks) groups.set("kafiye:" + k, { tok: k, kind: "kafiye", cover: Math.min(1, ortak(k) / sk.length), start: false, raw: null, hits: INDEX.get(k) });
      }
      const an = ANLAM.get(w);
      if (an) groups.set("anlam:" + w, { tok: w, kind: "anlam", cover: 1, start: true, raw: null, hits: an.slice(0, 30) });
      const mj = majorSayi(w0);
      if (mj.length >= 2 && mj.length <= 4) {
        const hits = [{ d: MAJOR_D, i: +mj, r: [mj, "Major sistemi: " + w0 + " = " + mj, "ünsüzler sayıya: s z 0 · t d 1 · n 2 · m 3 · r 4 · l 5 · ş c ç j 6 · k g 7 · f v 8 · p b 9"] },
          ...(INDEX.get(mj) || []).filter(h => /^major|^sayi$|^plaka$|^sure$/.test(h.d.id))];
        groups.set("major:" + w, { tok: w0 + " = " + mj, kind: "major", cover: 1, start: true, raw: null, hits });
      }
    }
    if (w.length >= 2 && w.length <= 12 && /[\d|$@!]/.test(w0) && /\p{L}/u.test(w0)) {
      const gk = gorselAnahtari(w);
      for (const k of (GORSEL.get(gk) || []).filter(k => k !== w).slice(0, 4))
        groups.set("görsel:" + k, { tok: k, kind: "görsel", cover: 1, start: true, raw: null, hits: INDEX.get(k) });
    }
  }
  // Ters Major: sayı → o sayıyı veren kelimeler (1453 → t-r-l-m: "tırlam"… sözlüklerdeki kelimeler)
  for (const w0 of words) if (/^\d{2,6}$/.test(w0) && MAJORK.has(w0))
    groups.set("major←:" + w0, { tok: w0, kind: "major←", cover: 1, start: true, raw: null, hits: MAJORK.get(w0).slice(0, 40), total: MAJORK.get(w0).length });
  for (const f of CAG_EK) f(text, words, g => groups.set(g.kind + ":" + g.tok, g));
  const gs = [...groups.values()];
  // bağlam: her sözlüğün kaç farklı parçadan eşleşme aldığı
  const ctx = new Map();
  for (const g of gs) for (const id of new Set(g.hits.map(h => h.d.id))) ctx.set(id, (ctx.get(id) || 0) + 1);
  for (const g of gs) {
    g.hits = g.hits.map(h => ({ ...h, s: skor(g, h, ctx) })).sort((a, b) => b.s - a.s);
    g.best = g.hits[0].s;
  }
  return gs.sort((a, b) => b.best - a.best).slice(0, 80);
}

// Bütün eşleşmeleri tek listede, puana göre (aynı kaydı bir kez)
function enYakin(gs, n = 8, perDict = 3) {
  const seen = new Set(), out = [], per = new Map();
  for (const { g, h } of gs.flatMap(g => g.hits.map(h => ({ g, h }))).sort((a, b) => b.h.s - a.h.s)) {
    const k = h.d.id + "|" + h.i;
    if (seen.has(k) || (per.get(h.d.id) || 0) >= perDict) continue;   // çeşitlilik: bir sözlükten en çok perDict
    seen.add(k); per.set(h.d.id, (per.get(h.d.id) || 0) + 1); out.push({ g, h });
    if (out.length >= n) break;
  }
  return out;
}

// ---- Sağ panel sekmeleri ----
let activeTab = "gecmis";
for (const t of document.querySelectorAll(".tabs button")) {
  t.addEventListener("mousedown", e => e.preventDefault());
  t.onclick = () => {
    activeTab = t.dataset.tab;
    for (const o of document.querySelectorAll(".tabs button")) o.classList.toggle("on", o === t);
    for (const p of document.querySelectorAll('[id^="pane-"]')) p.hidden = p.id !== "pane-" + activeTab;
    updateCagrisim();
    if (typeof updateKutular === "function") updateKutular();
  };
}

const cagEl = document.getElementById("cag"), ctitle = document.getElementById("ctitle");
const acikGruplar = new Set();   // "daha fazla" ile açılan gruplar
function updateCagrisim() {
  if (activeTab !== "cag") return;
  const b = boxes.get(selected);
  const kaydir = cagEl.closest(".side") || cagEl, eskiMetin = cagEl.dataset.metin, eskiY = kaydir.scrollTop;
  requestAnimationFrame(() => { if (cagEl.dataset.metin === eskiMetin) kaydir.scrollTop = eskiY; });
  cagEl.innerHTML = "";
  const note = t => { const p = document.createElement("p"); p.className = "empty"; p.textContent = t; cagEl.appendChild(p); };
  if (!b) { ctitle.textContent = "Çağrışım"; return note("Bir kutu seçin; metnindeki harf grupları bütün sözlüklerde aranır."); }
  const ta = b.ta, hasSel = document.activeElement === ta && ta.selectionStart !== ta.selectionEnd;
  const ts = targets(), cok = !hasSel && ts.length > 1;      // çoklu seçimde bütün seçili kutuların metni birlikte
  const text = hasSel ? ta.value.slice(ta.selectionStart, ta.selectionEnd) : cok ? ts.map(x => x.ta.value).join(" ") : ta.value;
  ctitle.textContent = "Çağrışım — " + (hasSel ? "seçili kısım" : cok ? ts.length + " kutu" : b.name);
  cagEl.dataset.metin = text;
  if (!text.trim()) return note("Kutu boş.");
  const all = cagrisimlar(text);
  if (!all.length) return note("Hiçbir sözlükte karşılığı bulunamadı.");
  // Süzgeç: sonuç veren sözlükler çip olarak; tıklayınca gizle/göster
  const hidden = new Set(store.cagGizli || []), counts = new Map();
  for (const g of all) for (const h of g.hits) counts.set(h.d, (counts.get(h.d) || 0) + 1);
  const bar = document.createElement("div"); bar.className = "cagbar";
  // çipler sözlük menüsündeki grup sırasıyla (Kur'an araması en başta)
  const sira = ["esma", "sure", ...GRUPLAR.flatMap(g => g[1])];
  const pos = d => { const i = sira.indexOf(d.id); return i < 0 && /^(ayet|kuran|okunus)/.test(d.id) ? -1 : i < 0 ? 999 : i; };
  for (const [d, n] of [...counts].sort((a, b) => pos(a[0]) - pos(b[0]))) {
    const c = document.createElement("button"); c.className = "chip" + (hidden.has(d.id) ? "" : " on");
    c.innerHTML = "<span></span><small></small>";
    c.querySelector("span").textContent = d.ad; c.querySelector("small").textContent = n;
    c.addEventListener("mousedown", e => {
      e.preventDefault();
      hidden.has(d.id) ? hidden.delete(d.id) : hidden.add(d.id);
      store.cagGizli = [...hidden]; save(); updateCagrisim();
    });
    bar.appendChild(c);
  }
  // Hazır süzgeçler: tek tıkla bir grup ailesini göster
  const ONAYAR = [["Hepsi", null], ["Fonetik", ["Ses"]], ["İslami", ["Kur'an", "İslami"]], ["Bilim", ["Bilim", "Gök", "Matematik", "Mühendislik", "Bilişim"]],
    ["Semboller", ["Semboller & yorum", "Yön & yol", "Sayı & işaret"]], ["Kültür", ["Kültür", "Tarih", "Dil", "Psikoloji"]]];
  const pre = document.createElement("div"); pre.className = "cagpre";
  for (const [ad, gr] of ONAYAR) {
    const p = document.createElement("button"); p.textContent = ad;
    p.title = gr ? "Yalnız şu gruplar: " + gr.join(", ") : "Bütün sözlükler";
    p.addEventListener("mousedown", e => {
      e.preventDefault();
      const izin = gr ? new Set(GRUPLAR.filter(g => gr.includes(g[0])).flatMap(g => g[1])) : null;
      if (izin && gr.includes("Kur'an")) for (const d of counts.keys()) if (/^(ayet|kuran|okunus|ebced)/.test(d.id)) izin.add(d.id);
      store.cagGizli = izin ? [...counts.keys()].map(d => d.id).filter(id => !izin.has(id)) : [];
      save(); updateCagrisim();
    });
    pre.appendChild(p);
  }
  cagEl.appendChild(pre);
  if ((store.iz || []).length) {      // çağrışım izi: panelden seçtikleriniz sırayla; tık: tekrar ekle, ✕: izi sil
    const iz = document.createElement("div"); iz.className = "cagiz"; iz.textContent = "İz: ";
    store.iz.forEach((t, k) => {
      if (k) iz.append(" → ");
      const a = document.createElement("a"); a.textContent = t; a.title = "Tık: ekle";
      a.addEventListener("mousedown", e => { e.preventDefault(); insertText(t); });
      iz.appendChild(a);
    });
    const x = document.createElement("a"); x.textContent = " ✕"; x.title = "İzi temizle";
    x.addEventListener("mousedown", e => { e.preventDefault(); store.iz = []; save(); updateCagrisim(); });
    const w = document.createElement("a"); w.textContent = " ⤓"; w.title = "İzi yeni kutuya yaz (hikâye zinciri)";
    w.addEventListener("mousedown", e => { e.preventDefault(); const o = viewOrigin();
      const c = buildBox({ id: nextId++, x: o.x + 60, y: o.y + 60, steps: [], ptr: -1 });
      record(c, { label: "Çağrışım izi", icon: "⤓", text: store.iz.join(" → ") }); selected = c.id; render(); });
    iz.append(w, x);
    cagEl.appendChild(iz);
  }
  cagEl.appendChild(bar);
  const gs = all.map(g => ({ ...g, hits: g.hits.filter(h => !hidden.has(h.d.id)) })).filter(g => g.hits.length)
    .sort((x, y) => y.hits[0].s - x.hits[0].s);
  if (!gs.length) return note("Seçili sözlüklerde sonuç yok; yukarıdaki çiplerden açabilirsiniz.");
  const yildiz = new Set(store.yildiz || []);
  const hitEl = (d, r, sc, tok, g, i) => {
    const e = document.createElement("div"); e.className = "hit";
    e.title = r[1] + (r[2] ? "\n" + r[2] : "") + "\n\nTık: anahtarı ekle (seçili kısım varsa onu değiştirir) · Shift + tık: anlamını ekle · ⌥ + tık: yeni dalda aç · ☆ yıldızla\nyakınlık puanı: " + sc
      + (g ? " = " + skorAciklama(g, { d, r, i }) + " …" : "");
    e.innerHTML = "<u></u><em></em><i></i><b></b> <span></span> <small></small>";
    const yk = d.id + "|" + i, st = e.querySelector("u");
    st.textContent = yildiz.has(yk) ? "★" : "☆"; st.title = "Yıldızla: bu kayıt hep öne çıksın";
    st.addEventListener("mousedown", ev => {
      ev.preventDefault(); ev.stopPropagation();
      store.yildiz = yildiz.has(yk) ? [...yildiz].filter(x => x !== yk) : [...yildiz, yk];
      save(); updateCagrisim();
    });
    e.querySelector("em").textContent = sc;
    e.querySelector("i").textContent = d.ad + (tok ? " · " + tok : "");
    e.querySelector("b").textContent = r[0];
    e.querySelector("span").textContent = r[1];
    e.querySelector("small").textContent = r[2] ? "· " + r[2] : "";
    e.addEventListener("mousedown", ev => {
      ev.preventDefault();
      (store.ilgi ||= {})[d.id] = (store.ilgi[d.id] || 0) + 1;   // ilgi: bu sözlük sonraki aramalarda biraz öne çıkar
      store.iz = [...(store.iz || []), r[0]].slice(-12);         // çağrışım izi
      const pb = boxes.get(selected);
      if (ev.altKey && pb && visible(pb)) {           // ⌥ + tık: çağrışımı yeni dal olarak aç
        const c = childOf(pb, "Çağrışım: " + r[0], "≈");
        record(c, { label: r[1], icon: "≈", text: r[1] });
        selected = c.id; render(); return;
      }
      insertText(ev.shiftKey ? r[1] : r[0]);
    });
    return e;
  };
  // En yakın çağrışımlar: bütün gruplardan puanı en yüksek olanlar
  const top = document.createElement("div"); top.className = "tok top";
  top.innerHTML = "<span>En yakın</span><small>yakınlık puanına göre</small>";
  cagEl.appendChild(top);
  for (const { g, h } of enYakin(gs)) cagEl.appendChild(hitEl(h.d, h.r, h.s, g.tok, g, h.i));
  for (const g of gs) {
    const h = document.createElement("div"); h.className = "tok";
    h.innerHTML = "<span></span><small></small>";
    h.querySelector("span").textContent = g.tok;
    h.querySelector("small").textContent = g.kind + " · " + (g.total ?? g.hits.length) + (g.total > g.hits.length ? " (ilk " + g.hits.length + ")" : "");
    cagEl.appendChild(h);
    const acik = acikGruplar.has(g.kind + ":" + g.tok), lim = acik ? 200 : 8;
    for (const { d, r, s: sc, i } of g.hits.slice(0, lim)) cagEl.appendChild(hitEl(d, r, sc, null, g, i));
    if (g.hits.length > lim) { const m = document.createElement("div"); m.className = "hit more"; m.innerHTML = "<small></small>";
      m.querySelector("small").textContent = "… " + (g.hits.length - lim) + " tane daha — göster";
      m.addEventListener("mousedown", ev => { ev.preventDefault(); acikGruplar.add(g.kind + ":" + g.tok); updateCagrisim(); });
      cagEl.appendChild(m); }
  }
}
hooks.render.push(updateCagrisim);

// Yazarken ve seçim değişirken güncelle (kısa gecikmeyle)
let cagTimer;
const cagSoon = () => { clearTimeout(cagTimer); cagTimer = setTimeout(updateCagrisim, 150); };
canvas.addEventListener("input", cagSoon);
document.addEventListener("selectionchange", () => { if (document.activeElement?.closest?.(".box")) cagSoon(); });

// Klavyeyle gezinme (yazarken bile): ⌥↓ / ⌥↑ sonuçlar arasında, ⌥Enter ekle (⌥⇧Enter anlamını ekle)
let cagSec = -1;
addEventListener("keydown", e => {
  if (activeTab !== "cag" || !e.altKey || !["ArrowDown", "ArrowUp", "Enter"].includes(e.key)) return;
  const hs = [...cagEl.querySelectorAll(".hit:not(.more)")];
  if (!hs.length) return;
  e.preventDefault();
  if (e.key === "Enter") {
    const h = hs[cagSec]; if (!h) return;
    h.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, shiftKey: e.shiftKey }));
    cagSec = -1; return;
  }
  cagSec = Math.max(0, Math.min(hs.length - 1, cagSec + (e.key === "ArrowDown" ? 1 : -1)));
  hs.forEach((h, i) => h.classList.toggle("kb", i === cagSec));
  hs[cagSec].scrollIntoView({ block: "nearest" });
});
hooks.render.push(() => { cagSec = -1; });

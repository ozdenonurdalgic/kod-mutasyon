// ---- Kullanım kolaylığı: düğme açıklamaları, klavye kısayolları, komut paleti (⌘K), yardım ----

const ACIKLAMA = {
  "Rakam TR": "Rakamları Türkçe adlarının baş harfiyle değiştirir (2 → i, 9 → d).",
  "Rakam EN": "Rakamları İngilizce adlarının baş harfiyle değiştirir (2 → t, 9 → n).",
  "İşaret TR": "Noktalama işaretlerini Türkçe adlarının baş harfiyle değiştirir (. → n).",
  "İşaret EN": "Noktalama işaretlerini İngilizce adlarının baş harfiyle değiştirir (. → d).",
  "Okunuş": "Harfleri İngilizce okunuşlarıyla yazar (CAR → SIEYAR).",
  "Fonetik": "The Memory Book fonetik rakam sistemi: 0 s, 1 t, 2 n, 3 m, 4 r, 5 l, 6 j, 7 k, 8 f, 9 p.",
  "Sıra": "Harfleri alfabedeki sırasıyla değiştirir (E → #5).",
  "Maymun": "Metnin sonuna 0–10 rastgele klavye tuşu ekler.",
  "Kök": "Sesli harfleri siler; ünsüz iskeletini bırakır (rahman → rhmn).",
  "Element": "Kelimeleri element sembolleriyle yazar (canine → CaNiNe).",
  "Ebced": "Arapça kelimeleri ebced değerine çevirir (رحمن → 298).",
  "Arap harfi": "Latin harfleri Arap harflerine çevirir (Osmanlıca usulü, basit).",
  "Leet": "Bazı harfleri rakama benzetir (test → 7357).",
  "Ters yüz": "Metni baş aşağı çevirir (hello → ollǝɥ).",
  "Karıştır": "Her kelimenin harflerini rastgele karıştırır.",
  "Âyet": "Sûre:âyet künyesini (2:255) âyetin Arapça metniyle değiştirir.",
  "Meal": "Sûre:âyet künyesini (2:255) âyetin Diyanet mealiyle değiştirir.",
  "Zincir": "Çağrıştır'ı art arda uygular: her halka bir öncekinin çağrışımıdır (en çok 5 dal).",
  "Hece": "Türkçe heceler ve aruz taraması: açık hece . (ünlüyle biter), kapalı ya da uzun ünlülü hece – (Aruz sözlüğündeki kalıplarla karşılaştırın).",
  "Cinas": "Her kelimeyi aynı ya da yakın okunan başka bir kelimeyle değiştirir (fil → feel, kuvet → kuvvet). Ses benzerliğiyle çağrışım için.",
  "Harita": "Zihin haritası: seçili kutunun en yakın 8 çağrışımını etrafına daire biçiminde dizer; renkler sözlük grubunu gösterir.",
  "Köprü": "İki ya da daha çok seçili kutunun ortak çağrışımlarını (aynı kayıt ya da aynı sözlük) yeni bir kutuya yazar.",
  "İlham": "Rastgele bir sözlükten rastgele bir kayıt getirir; sık tıkladığınız sözlükler biraz daha sık gelir.",
  "Seslendir": "Metni tarayıcının sesiyle okur: Türkçe, Arapça harf varsa Arapça; Shift + tık İngilizce. Fonetik çağrışım için.",
  "Kart": "Seçili kutuları hafıza kartına çevirir (tekrar basınca kaldırır). Alttaki Tekrar çekmecesi Leitner usulü sorar: boşluk göster, 1 bilemedim, 2 bildim.",
  "Saray": "Hafıza sarayı: maddeleri (satırlar ya da seçili kutular) bir evin noktalarına sırayla yerleştirir, her birine imge ipucu ve Major sayısı ekler.",
  "IPA": "Türkçe metni yaklaşık IPA (Uluslararası Fonetik Alfabe) yazımına çevirir: şeker → [ʃekeɾ].",
  "Ses": "Kelimeleri okunuşa göre ses anahtarına indirir; aynı okunanlar aynı yazılır: philosophy → filosofi.",
  "Major": "Major sistemiyle kelimeyi sayıya çevirir (s z 0, t d 1, n 2, m 3, r 4, l 5, ş c ç j 6, k g 7, f v 8, p b 9): demir → 134.",
  "Çağrıştır": "Her kelimeyi sözlüklerden rastgele bir çağrışımının anlamıyla değiştirir.",
  "Mors": "Mors alfabesi. Çöz: noktalı-çizgili kodu metne çevirir.",
  "Binary": "Her karakteri 8 bitlik ikili koda çevirir.",
  "Hex": "Her karakteri onaltılık koda çevirir.",
  "ASCII": "Her karakteri onluk kod numarasına çevirir.",
  "Base64": "Base64 kodlaması.",
  "URL": "URL kodlaması (%20 gibi).",
  "Sezar": "Harfleri Kaydırma kadar kaydırır.",
  "ROT13": "Harfleri 13 kaydırır; iki kez uygulanınca geri döner.",
  "Atbash": "Alfabeyi ters çevirir (A ↔ Z).",
  "Ters": "Metni sondan başa yazar.",
  "Vigenère": "Anahtar kelimeyle Vigenère şifresi.",
  "XOR": "Anahtarla XOR yapar; sonucu onaltılık yazar.",
  "Ray": "Ray (rail fence) zikzak şifresi; satır sayısı Ray ayarından.",
  "Polybius": "Her harfi 5×5 karedeki satır-sütun numarasıyla yazar.",
  "Bacon": "Her harfi 5 harflik A/B dizisiyle yazar.",
  "NATO": "Harfleri NATO alfabesiyle yazar (A → Alfa).",
  "TR fonetik": "Harfleri Türk fonetik alfabesiyle yazar (A → Adana).",
  "Roma": "Sayıları Roma rakamına çevirir (2026 → MMXXVI).",
  "Yunan": "Harfleri Yunan klavyesindeki karşılığına çevirir (pi → πι).",
  "Klavye": "Her tuşu QWERTY satırında Kaydırma kadar yana kaydırır.",
  "Q→F": "Türkçe Q klavyede basılanı Türkçe F klavyedeki harfe çevirir.",
};

// Düğmelere açıklama + kısayol ipucu
for (const btn of document.querySelectorAll(".tools button[data-mut]")) {
  const d = ACIKLAMA[btn.title];
  if (d) btn.title = btn.title + "\n" + d;
}

// ---- Komut paleti ----
const palEl = document.getElementById("palette"), palIn = palEl.querySelector("input"), palList = palEl.querySelector("ul");
let palItems = [], palSel = 0;

function commands() {
  const c = [];
  for (const m of MUTATIONS) c.push({ icon: m.icon, label: m.label, grup: "Mutasyon", run: () => apply(m) });
  for (const m of CIPHERS) {
    c.push({ icon: m.icon, label: m.label, grup: "Şifre · kodla", run: () => apply(m, false) });
    c.push({ icon: m.icon, label: m.label + " çöz", grup: "Şifre · çöz", run: () => apply(m, true) });
  }
  for (const btn of document.querySelectorAll("#tools button[data-mut]")) {
    const l = btn.querySelector(".lbl").textContent;
    if (!MUTATIONS.some(m => m.label === l)) c.push({ icon: btn.querySelector(".ico").textContent, label: l,
      grup: btn.closest("#recipes") ? "Tarif" : "Motor", run: () => btn.click() });
  }
  c.push({ icon: "+", label: "Yeni kutu", grup: "Kanvas", free: true, run: newBoxShortcut });
  return c;
}

function openPalette() {
  palEl.classList.add("open");
  palIn.value = "";
  palFilter();
  palIn.focus();
}
function closePalette() { palEl.classList.remove("open"); }
function palFilter() {
  const q = fold(palIn.value.trim());
  const all = commands();
  if (!q) palItems = all;
  else {
    // önce adı sorguyla başlayanlar, sonra adında geçenler; hiç yoksa grup adına bak
    const by = all.map(c => [c, fold(c.label)]);
    palItems = [...by.filter(([, l]) => l.startsWith(q)), ...by.filter(([, l]) => !l.startsWith(q) && l.includes(q))].map(x => x[0]);
    if (!palItems.length) palItems = all.filter(c => fold(c.grup).includes(q));
  }
  palSel = 0;
  palRender();
}
function palRender() {
  palList.innerHTML = "";
  palItems.slice(0, 60).forEach((c, i) => {
    const li = document.createElement("li");
    if (i === palSel) li.className = "on";
    li.innerHTML = "<span class='ico'></span><span></span><small></small>";
    li.children[0].textContent = c.icon; li.children[1].textContent = c.label;
    li.children[2].textContent = c.grup;
    li.title = ACIKLAMA[c.label.replace(/ çöz$/, "")] || "";
    li.addEventListener("mousedown", e => { e.preventDefault(); palRun(i); });
    palList.appendChild(li);
  });
  palList.children[palSel]?.scrollIntoView({ block: "nearest" });
}
function palRun(i) {
  const c = palItems[i];
  if (!c) return;
  closePalette();
  if (!c.free && !boxes.get(selected)) { toast("Önce bir kutu seçin", "İşlemler seçili kutuya uygulanır."); return; }
  c.run();
}
palIn.addEventListener("input", palFilter);
palIn.addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { palSel = Math.min(palSel + 1, Math.min(palItems.length, 60) - 1); palRender(); e.preventDefault(); }
  else if (e.key === "ArrowUp") { palSel = Math.max(palSel - 1, 0); palRender(); e.preventDefault(); }
  else if (e.key === "Enter") { palRun(palSel); e.preventDefault(); }
  else if (e.key === "Escape") { closePalette(); e.preventDefault(); }
});
palEl.addEventListener("mousedown", e => { if (e.target === palEl) closePalette(); });

// ---- Yardım ----
const helpEl = document.getElementById("help");
helpEl.querySelector(".help").innerHTML = `<h3>Kısayollar <small style="font-weight:400;color:var(--muted)">· kaydırılabilir · Esc ya da dışarı tık: kapat</small></h3><table>
<tr><td>Tema</td><td>Sağ üstteki seçici: Oto (sistem), ☀ Gün, 📜 Sepya, ☾ Gece, 🕯 Kehribar (gece için en az mavi ışık). Hepsinde saf beyaz/siyah yok, kontrast ölçülü.</td></tr>
<tr><td><kbd>⌘K</kbd> / <kbd>Ctrl K</kbd></td><td>Komut paleti: işlemi adıyla ara, Enter ile seçili kutuya uygula</td></tr>
<tr><td><kbd>N</kbd></td><td>Yeni kutu</td></tr>
<tr><td><kbd>⌘Z</kbd> · <kbd>⇧⌘Z</kbd></td><td>Geri al · yinele (kutu seçiliyse o kutunun, değilse genel geçmiş)</td></tr>
<tr><td><kbd>⌘D</kbd></td><td>Seçili kutuyu çoğalt</td></tr>
<tr><td><kbd>Delete</kbd></td><td>Seçili kutu(ları) sil (geçmişten geri alınabilir)</td></tr>
<tr><td><kbd>⌘C</kbd></td><td>Seçili kutunun metnini kopyala (kutunun içinde değilken)</td></tr>
<tr><td><kbd>Tab</kbd></td><td>Sıradaki kutuyu seç</td></tr>
<tr><td><kbd>⌥F</kbd></td><td>Seçili kutunun metnini (ya da içindeki seçili kısmı) Google'da yandaki pencerede ara</td></tr>
<tr><td><kbd>⌥D</kbd></td><td>Anlam için ara: tek kelimeye "anlamı", birden çok kelimeye "nedir" eklenir</td></tr>
<tr><td><kbd>⌥S</kbd> · <kbd>⇧⌥S</kbd></td><td>Terimlerin hepsinin geçtiği sayfalar ("a" "b") · birbirine yakın geçtiği sayfalar (a AROUND(10) b). Terim: çok satırlıysa her satır, değilse her kelime</td></tr>
<tr><td><kbd>G</kbd> · <kbd>Ç</kbd></td><td>Sağ panelde Geçmiş · Çağrışım sekmesi</td></tr>
<tr><td><kbd>Esc</kbd></td><td>Kutudan çık / seçimi kaldır / menüyü kapat</td></tr>
<tr><td><kbd>?</kbd></td><td>Bu yardım</td></tr>
</table>
<h3 style="margin-top:14px">İpuçları</h3><table>
<tr><td>Çağrışım</td><td>Kutuda bir kısmı seçerseniz yalnız o aranır. Sonuca tık: anahtarı ekler; Shift + tık: anlamını ekler; ⌥ + tık: anlamı yeni dalda açar. Sonuçlar yakınlık puanına göre sıralıdır.</td></tr>
<tr><td>Kodla / Çöz</td><td>Sağ çubuğun üstündeki anahtarla seçilir; çözülemezse nedeni yazılır.</td></tr>
<tr><td>Tarif</td><td>Bir kutunun işlem zincirini kaydedin, ▶ ile başka kutuya uygulayın. ⌥ + tık siler.</td></tr>
<tr><td>Kur'an</td><td>Künye (2:255) âyeti; Arapça kelime geçtiği âyetleri; Türkçe kelime mealde, Latin okunuş (bismillah) okunuşta geçtiği âyetleri çağrıştırır. Bir harf yanlış yazılan kelimeler (Ankra) en yakın anahtarla eşleşir. Arapça kelimenin ebced değeri aynı değerli Esmâ'yı çağrıştırır (رحمن = 298 = Es-Sabûr).</td></tr>
<tr><td>Çağrışım kanalları</td><td>kelime · parça · ünsüz · benzer yazım · <b>ses</b> (aynı okunan) · <b>kafiye</b> · <b>görsel</b> (T8MM ≈ TBMM) · <b>anlam</b> (demir → Fe) · <b>Major</b> (kelime → sayı) · ebced · Kur'an. Metnin başka yerleri de aynı sözlüğe düşüyorsa o sözlük öne çıkar; sık tıkladığınız sözlükler de biraz öne gelir. "En yakın" listesinde her sözlükten en çok 3 sonuç. Kaynak: Tanzil metni ve okunuşu, Diyanet meali.</td></tr>
<tr><td>Çağrışım araçları</td><td>✺ Harita (radyal zihin haritası) · ⇄ Köprü (iki kutunun ortak çağrışımı) · 💡 İlham · 🔊 Seslendir · 🏛 Hafıza sarayı · sağda <b>Kutular</b> sekmesi: bütün kutular listede, tık git, Shift + tık çoklu, çift tık yeniden adlandır</td></tr>
<tr><td>Kanvas</td><td>Shift + tık ya da boş yerde sürükle: çoklu seçim (işlemler hepsine uygulanır, ⌘Z hepsini geri alır) · ⌘A tümü · <kbd>M</kbd> matris (satır × sütun üstteki çubukta) · Satırı/Sütunu seç · hizala ⇤ ⇹ ⇥ ⤒ ⤓ ↔ ↕ · renk · ⌘+ / ⌘− / ⌘0 yakınlaştır · Boşluk + sürükle kaydır · soldaki grup başlığına tık: daralt · <kbd>H</kbd> el aracı (sürükleyip kaydır) · Baş harfler: matrisin satır/sütun/köşegen akrostişi · Harflere aç: kelimeyi hücrelere böl · sağ altta mini harita · <kbd>F</kbd> odak modu (araç çubukları gizlenir, kanvas + çağrışım kalır)</td></tr>
<tr><td>Hafıza kartları</td><td>🃏 Kart: kutu karta döner; arka yüz = dalları + en yakın çağrışımlar. Alttaki <b>Tekrar</b> çekmecesi: boşluk göster, <kbd>1</kbd> bilemedim, <kbd>2</kbd> bildim. Leitner 5 kutu: hemen, 1, 3, 7, 16 gün.</td></tr>
<tr><td>Çağrışım paneli</td><td>Hazır süzgeçler (Hepsi, Fonetik, İslami…) · ☆ yıldızla: kayıt hep öne çıkar · seçili kısım varsa tık onu değiştirir · İz: tıkladığınız çağrışımlar sırayla (⤓ kutuya yaz) · puanın üzerine gelince nasıl hesaplandığı · "daha fazla" satırı açılır · sayı yazınca Major kelimeleri (major←) · ⌥↓ / ⌥↑ sonuçlarda gez, ⌥Enter ekle (⌥⇧Enter anlamı)</td></tr>
<tr><td>Projeler</td><td>Her değişiklik kendiliğinden kaydedilir. Yedek için ⤓.</td></tr>
</table>`;
const openHelp = () => helpEl.classList.add("open");
document.getElementById("help-btn").addEventListener("mousedown", e => e.preventDefault());
document.getElementById("help-btn").onclick = openHelp;
helpEl.addEventListener("mousedown", e => { if (e.target === helpEl) helpEl.classList.remove("open"); });   // içeride tık/kaydırma çubuğu kapatmasın

// ---- Klavye kısayolları ----
function newBoxShortcut() {
  const n = boxes.size;
  const o = viewOrigin();
  createBox(40 + (n % 8) * 24 + o.x, 40 + (n % 8) * 24 + o.y);
}
function undoRedo(dir) {
  const ts = targets();
  if (ts.length > 1) {                 // çoklu seçim: seçili kutuların hepsi birlikte bir adım
    for (const x of ts) { commitTyping(x); const j = x.ptr + dir; if (j >= 0 && j < x.steps.length) x.ptr = j; }
    render(); return;
  }
  const b = boxes.get(selected);
  if (b) { const j = b.ptr + dir; if (j >= 0 && j < b.steps.length) jumpBox(b, j); }
  else { const i = gptr + dir; if (i >= 0 && i < global.length) jumpGlobal(i); }
}
function closeAll() {
  closePalette(); helpEl.classList.remove("open");
  for (const o of drawers) { o.btn.classList.remove("on"); o.el.classList.remove("open"); }
}

// ⌥F düz · ⌥D anlam · ⌥S hepsi birlikte · ⌥⇧S yakın: seçili kutunun metni (ya da içindeki seçili kısım)
// sağdaki tek pencerede Google'da aranır. Terimler: çok satırlıysa her satır, değilse her kelime.
function googleAra(tur) {
  const b = boxes.get(selected);
  if (!b || !visible(b)) return;
  const ta = b.ta, secim = ta.selectionStart !== ta.selectionEnd && document.activeElement === ta;
  const ham = secim ? ta.value.slice(ta.selectionStart, ta.selectionEnd) : ta.value;
  const tek = x => x.replace(/\s+/g, " ").trim();
  let q = tek(ham);
  if (!q) return;
  const satirlar = ham.split("\n").map(tek).filter(Boolean);
  const terimler = satirlar.length > 1 ? satirlar : q.split(" ");
  if (tur === "tanim") q += q.includes(" ") ? " nedir" : " anlamı";   // tek kelime: sözlük kartı; terim öbeği: tanım
  else if (tur === "hepsi") q = terimler.map(x => `"${x}"`).join(" ");  // tırnak: Google hiçbir terimi atmaz
  else if (tur === "yakin") q = terimler.map(x => x.includes(" ") ? `"${x}"` : x).join(" AROUND(10) ");
  const w = Math.round(screen.availWidth * 0.4), h = screen.availHeight;
  const l = (screen.availLeft || 0) + screen.availWidth - w, t = screen.availTop || 0;
  const pen = window.open("https://www.google.com/search?q=" + encodeURIComponent(q), "km-google",
    `popup,width=${w},height=${h},left=${l},top=${t}`);
  if (pen) pen.focus();
}

addEventListener("keydown", e => {
  const mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
  if (e.altKey && !e.metaKey && !e.ctrlKey) {     // ⌥ harfleri kutuya özel karakter (ƒ ∂ ß) yazmasın diye e.code
    const tur = e.code === "KeyF" && !e.shiftKey ? "duz" : e.code === "KeyD" && !e.shiftKey ? "tanim"
      : e.code === "KeyS" ? (e.shiftKey ? "yakin" : "hepsi") : null;
    if (tur) { e.preventDefault(); googleAra(tur); return; }
  }
  if (mod && k === "k") { e.preventDefault(); palEl.classList.contains("open") ? closePalette() : openPalette(); return; }
  const t = e.target, typing = t.tagName === "TEXTAREA" || t.tagName === "INPUT" || t.tagName === "SELECT";
  if (e.key === "Escape") {
    if (typing && t.closest(".box")) { t.blur(); return; }
    if (palEl.classList.contains("open") || helpEl.classList.contains("open") || drawers.some(o => o.el.classList.contains("open"))) closeAll();
    else select(null);
    return;
  }
  if (typing) return;  // yazarken tarayıcının kendi geri alması vb. çalışsın
  const b = boxes.get(selected);
  if (mod && k === "z") { e.preventDefault(); undoRedo(e.shiftKey ? 1 : -1); }
  else if (mod && k === "y") { e.preventDefault(); undoRedo(1); }
  else if (mod && k === "d") { e.preventDefault(); if (b && visible(b)) { childOf(b, "Çoğaltıldı", "⧉"); render(); } }
  else if (mod && k === "c") { if (b && visible(b)) { e.preventDefault(); b.el.querySelector(".copy").click(); } }
  else if (mod) return;
  else if (k === "n") { e.preventDefault(); newBoxShortcut(); }
  else if ((e.key === "Delete" || e.key === "Backspace") && b && visible(b)) {
    e.preventDefault();
    for (const x of targets()) { commitTyping(x); record(x, { label: "Silindi", icon: "×", text: cur(x).text, deleted: true }); }
    selected = null; multi.clear(); render();
  }
  else if (e.key === "Tab") {
    e.preventDefault();
    const vis = [...boxes.values()].filter(visible);
    if (!vis.length) return;
    const i = vis.findIndex(x => x.id === selected);
    select(vis[(i + (e.shiftKey ? -1 : 1) + vis.length) % vis.length].id);
  }
  else if (k === "g" || k === "ç") document.querySelector(`.tabs button[data-tab=${k === "g" ? "gecmis" : "cag"}]`).click();
  else if (e.key === "?") openHelp();
});

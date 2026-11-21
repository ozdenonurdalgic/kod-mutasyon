// Sol çubuk: çağrışım mutasyonları (çoğu kayıplı, yalnız kodlama yönü)
// Her mutasyon bir buton. Yeni mutasyon = bu listeye yeni satır.
const MUTATIONS = [
  { label: "Rakam TR", icon: "9→d", run: text => {
      const map = { "0":"s","1":"b","2":"i","3":"u","4":"d","5":"b","6":"a","7":"y","8":"s","9":"d" };
      return text.replace(/[0-9]/g, d => map[d]);
  } },
  { label: "Rakam EN", icon: "9→n", run: text => {
      const map = { "0":"z","1":"o","2":"t","3":"t","4":"f","5":"f","6":"s","7":"s","8":"e","9":"n" };
      return text.replace(/[0-9]/g, d => map[d]);
  } },
  { label: "İşaret TR", icon: ".→n", run: text => {
      const map = { ".":"n", ",":"v", "-":"t", "!":"u", "?":"s", ":":"i", ";":"n", "'":"k", '"':"t", "(":"p", ")":"p", "/":"e" };
      return [...text].map(c => map[c] ?? c).join("");
  } },
  { label: "İşaret EN", icon: ".→d", run: text => {
      const map = { ".":"d", ",":"c", "-":"d", "!":"e", "?":"q", ":":"c", ";":"s", "'":"a", '"':"q", "(":"p", ")":"p", "/":"s" };
      return [...text].map(c => map[c] ?? c).join("");
  } },
  { label: "Okunuş", icon: "C→si", run: text => {
      const map = { a:"ey", b:"bi", c:"si", d:"di", e:"i", f:"ef", g:"ci", h:"eyc", i:"ay", j:"cey", k:"key", l:"el", m:"em",
        n:"en", o:"ou", p:"pi", q:"kyu", r:"ar", s:"es", t:"ti", u:"yu", v:"vi", w:"v", x:"eks", y:"vay", z:"zi" };
      return text.replace(/[a-z]/gi, c => c === c.toUpperCase() ? map[c.toLowerCase()].toUpperCase() : map[c]);
  } },
  // The Memory Book (Lorayne & Lucas) fonetik rakam sistemi: 0 s, 1 t, 2 n, 3 m, 4 r, 5 l, 6 j, 7 k, 8 f, 9 p
  { label: "Fonetik", icon: "3→m", run: text => {
      const map = { "0":"s","1":"t","2":"n","3":"m","4":"r","5":"l","6":"j","7":"k","8":"f","9":"p" };
      return text.replace(/[0-9]/g, d => map[d]);
  } },
  // Türkçe metni yaklaşık IPA yazımına çevir: şeker → [ʃeker]
  { label: "IPA", icon: "ʃ", run: text => {
      const m = { a:"a", b:"b", c:"dʒ", ç:"tʃ", d:"d", e:"e", f:"f", g:"ɡ", ğ:"ː", h:"h", ı:"ɯ", i:"i", j:"ʒ", k:"k", l:"l", m:"m",
        n:"n", o:"o", ö:"ø", p:"p", r:"ɾ", s:"s", ş:"ʃ", t:"t", u:"u", ü:"y", v:"v", y:"j", z:"z", â:"aː", î:"iː", û:"uː" };
      return text.replace(/\p{L}+/gu, w => "[" + [...w.toLocaleLowerCase("tr")].map(c => m[c] ?? c).join("") + "]");
  } },
  // Kelimeleri ses anahtarına indir (aynı okunanlar aynı olur): philosophy → filosofi
  { label: "Ses", icon: "≋", run: text => text.replace(/\p{L}+/gu, w => sesAnahtari(w) || w) },
  // Major sistemi, kelimeden sayıya: demir → 134 (Fonetik düğmesinin tersi)
  { label: "Major", icon: "m→3", run: text => {
      let n = 0;
      const out = text.replace(/\p{L}+/gu, w => { const s = majorSayi(w); if (!s) return w; n++; return s; });
      if (!n) fail("Metinde sayıya çevrilecek ünsüz yok.");
      return out;
  } },
  // Hece: Türkçe heceleme ve aruz taraması — açık hece "." (ünlüyle biter), kapalı ya da uzun ünlülü hece "–"
  { label: "Hece", icon: ".–", run: text => {
      const V = /[aeıioöuüâêîôû]/i, out = [];
      for (const line of text.split("\n")) {
        const hs = [], pat = [];
        for (const w of line.match(/\p{L}+/gu) || []) {
          const vs = [...w].map((c, i) => V.test(c) ? i : -1).filter(i => i >= 0);
          if (!vs.length) { hs.push(w); continue; }
          const cuts = [0];
          for (let k = 0; k + 1 < vs.length; k++) {
            const gap = vs[k + 1] - vs[k] - 1;           // iki ünlü arasındaki ünsüz sayısı
            cuts.push(gap <= 1 ? vs[k] + 1 : vs[k + 1] - 1);
          }
          cuts.push(w.length);
          for (let k = 0; k + 1 < cuts.length; k++) {
            const h = w.slice(cuts[k], cuts[k + 1]); hs.push(h);
            pat.push(V.test(h.at(-1)) && !/[âîû]/i.test(h) ? "." : "–");
          }
        }
        out.push(hs.join("·") + (pat.length ? "   " + pat.join(" ") : ""));
      }
      if (!out.some(l => /[.–]$/.test(l))) fail("Metinde hece yok.");
      return out.join("\n");
  } },
  // Cinas: her kelimeyi aynı ya da yakın okunan başka bir kelimeyle değiştir (fil → feel, feel → fil, kuvet → kuvvet)
  { label: "Cinas", icon: "≈≈", run: text => {
      let n = 0;
      const out = text.replace(/\p{L}+/gu, w => {
        const f = fold(w);
        for (const h of INDEX.get(f) || []) if (h.d.id === "dillerarasi") {    // Türkçe → İngilizce eşi ya da tersi
          const t = fold(h.r[0]) === f ? (h.r[3] || []).find(x => /^[a-z]/i.test(x) && fold(x) !== f) : h.r[0];
          if (t) { n++; return t; }
        }
        const sk = sesAnahtari(w), es = (SES.get(sk) || []).filter(k => k !== f && /^\p{L}+$/u.test(k));
        if (es.length) { n++; const k = es[Math.floor(Math.random() * es.length)]; return INDEX.get(k)[0].r[0].length === k.length ? INDEX.get(k)[0].r[0] : k; }
        return w;
      });
      if (!n) fail("Bu kelimelerin aynı okunan bir eşi bulunamadı.");
      return out;
  } },
  { label: "Sıra", icon: "E→#5", run: text =>
      text.replace(/[a-z]/gi, c => "#" + (c.toLowerCase().charCodeAt(0) - 96)) },
  // Klavyeye basan maymun: metnin sonuna 0–10 rastgele tuş ekler
  { label: "Maymun", icon: "🐒", tag: () => "Maymun +" + monkeyN, run: text => {
      const keys = "`1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./ ";
      const shifted = "~!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:\"ZXCVBNM<>? ";
      monkeyN = Math.floor(Math.random() * 11);
      let out = "";
      for (let i = 0; i < monkeyN; i++) {
        const k = Math.floor(Math.random() * keys.length);
        out += Math.random() < 0.15 ? shifted[k] : keys[k];
      }
      return text + out;
  } },
  // Sesli harfleri sil: ünsüz iskeleti (Arapça kök gibi) → çağrışım panelinde Esmâ köklerine bağlanır
  { label: "Kök", icon: "rhmn", run: text => text.replace(/[aeıioöuüâêîôûAEIİOÖUÜÂÊÎÔÛ]/g, "") },
  // Her kelimeyi element sembolleriyle yaz (CaNiNe). Yazılamayan kelime olduğu gibi kalır.
  { label: "Element", icon: "Fe", run: text => {
      let ok = 0;
      const out = text.replace(/[a-zA-Z]+/g, w => { const r = elementSpell(w); if (r) ok++; return r || w; });
      if (!ok) fail("Hiçbir kelime element sembolleriyle yazılamıyor (ör. 'Q' ve 'J' hiçbir sembolde yok).");
      return out;
  } },
  // Arapça kelimeleri ebced değerine çevir
  { label: "Ebced", icon: "ابج", run: text => {
      if (!/[ء-يٱ-ۓ]/.test(text)) fail("Metinde Arap harfi yok. Önce 'Arap harfi' mutasyonunu uygulayabilirsiniz.");
      return text.replace(/[ء-يٱ-ۓً-ٰٟ]+/g, w => {
        let t = 0;
        for (const c of w) t += EBCED[c] || 0;
        return String(t);
      });
  } },
  // Latin/Türkçe harfleri Arap harflerine (Osmanlıca usulü, basit)
  { label: "Arap harfi", icon: "a→ا", run: text =>
      [...text].map(c => LAT_AR[c.toLocaleLowerCase("tr")] ?? c).join("") },
  { label: "Leet", icon: "l33t", run: text => text.replace(/[aeiostgbAEIOSTGB]/g, c => LEET[c.toLowerCase()]) },
  { label: "Ters yüz", icon: "ɐ", run: text => [...text].reverse().map(c => FLIP[c] ?? FLIP[c.toLowerCase()] ?? c).join("") },
  // Her kelimenin harflerini rastgele karıştır (anagram)
  { label: "Karıştır", icon: "⤨", run: text => text.replace(/[\p{L}\p{N}]+/gu, w => {
      const a = [...w];
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a.join("");
  }) },
  // Sûre:âyet künyesini (2:255) âyetin Arapçasıyla / mealiyle değiştir
  { label: "Âyet", icon: "2:255", run: text => kunyeDegistir(text, (s, a) => KURAN.ar[s - 1][a - 1]) },
  { label: "Meal", icon: "2:255→", run: text => kunyeDegistir(text, (s, a) => KURAN.meal[s - 1][a - 1] + " (" + ref(s, a) + ")") },
  // Her kelimeyi sözlüklerden rastgele bir çağrışımının anlamıyla değiştir
  { label: "Çağrıştır", icon: "≈", run: text => {
      let n = 0;
      const out = text.replace(/[\p{L}\p{N}]+/gu, w => {
        // en yakın 3 çağrışımdan biri (puanı yüksek olan daha olası)
        const gz = store.cagGizli || [];
        const hits = enYakin(cagrisimlar(w).map(g => ({ ...g, hits: g.hits.filter(h => !gz.includes(h.d.id)) })), 3);
        if (!hits.length) return w;
        n++;
        let t = Math.random() * hits.reduce((a, x) => a + x.h.s, 0);
        for (const x of hits) { if ((t -= x.h.s) <= 0) return x.h.r[1]; }
        return hits[0].h.r[1];
      });
      if (!n) fail("Hiçbir kelimenin sözlüklerde çağrışımı yok.");
      return out;
  } },
];

// Ebced değerleri (Farsça/Osmanlıca ek harfler karşılık geldikleri harfin değeriyle; hemzeli elifler 1; ة 5; ى 10)
const EBCED = { "ا":1,"أ":1,"إ":1,"آ":1,"ٱ":1,"ء":1,"ب":2,"پ":2,"ج":3,"چ":3,"د":4,"ه":5,"ة":5,"و":6,"ؤ":6,"ز":7,"ژ":7,
  "ح":8,"ط":9,"ي":10,"ى":10,"ئ":10,"ك":20,"ک":20,"گ":20,"ل":30,"م":40,"ن":50,"س":60,"ع":70,"ف":80,"ص":90,"ق":100,
  "ر":200,"ش":300,"ت":400,"ث":500,"خ":600,"ذ":700,"ض":800,"ظ":900,"غ":1000 };
const LAT_AR = { a:"ا", e:"ا", ı:"ي", i:"ي", o:"و", ö:"و", u:"و", ü:"و", b:"ب", c:"ج", ç:"چ", d:"د", f:"ف", g:"گ", ğ:"غ",
  h:"ه", j:"ژ", k:"ك", l:"ل", m:"م", n:"ن", p:"پ", q:"ق", r:"ر", s:"س", ş:"ش", t:"ت", v:"و", w:"و", x:"كس", y:"ي", z:"ز",
  â:"ا", î:"ي", û:"و" };
const LEET = { a:"4", e:"3", i:"1", o:"0", s:"5", t:"7", g:"9", b:"8" };
const FLIP = { a:"ɐ", b:"q", c:"ɔ", d:"p", e:"ǝ", f:"ɟ", g:"ƃ", h:"ɥ", i:"ᴉ", j:"ɾ", k:"ʞ", l:"l", m:"ɯ", n:"u", o:"o", p:"d",
  q:"b", r:"ɹ", s:"s", t:"ʇ", u:"n", v:"ʌ", w:"ʍ", x:"x", y:"ʎ", z:"z", "1":"Ɩ", "2":"ᄅ", "3":"Ɛ", "4":"ㄣ", "5":"ϛ", "6":"9",
  "7":"ㄥ", "8":"8", "9":"6", "0":"0", ".":"˙", ",":"'", "'":",", "?":"¿", "!":"¡", "(":")", ")":"(", "[":"]", "]":"[",
  "{":"}", "}":"{", "<":">", ">":"<", "_":"‾", "&":"⅋" };

// Kelimeyi element sembollerine böl (dinamik programlama); olmuyorsa null
function elementSpell(w) {
  const set = new Set(ELEMENT_SEMBOL.map(x => x.toLowerCase())), lw = w.toLowerCase(), memo = {};
  const go = i => {
    if (i === lw.length) return [];
    if (i in memo) return memo[i];
    for (const n of [2, 1]) {
      const p = lw.slice(i, i + n);
      if (p.length === n && set.has(p)) { const rest = go(i + n); if (rest) return memo[i] = [p, ...rest]; }
    }
    return memo[i] = null;
  };
  const r = go(0);
  return r && r.map(p => p[0].toUpperCase() + p.slice(1)).join("");
}
let monkeyN = 0;

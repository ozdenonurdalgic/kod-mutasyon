// ---- Kur'an: künye (2:255) → âyet; Arapça kelime → geçtiği âyetler; Türkçe kelime → mealinde geçtiği âyetler ----
const SURE_AD = SOZLUK.find(d => d.id === "sure").kayitlar.map(r => r[0]);
const KOK_D = { id: "okunus", ad: "Okunuş" }, AYET_D = { id: "ayet", ad: "Âyet" }, KAR_D = { id: "kuranar", ad: "Kur'an'da" }, KML_D = { id: "kuranmeal", ad: "Mealde" };
const ref = (s, a) => `${SURE_AD[s - 1]} ${s}:${a}`;

// "2:255" ya da "2/255" künyesi → [s, a] ya da hata
function kunye(s, a) {
  if (s < 1 || s > 114) fail(`${s}. sûre yok; Kur'an'da 114 sûre var.`);
  const n = KURAN.ar[s - 1].length;
  if (a < 1 || a > n) fail(`${SURE_AD[s - 1]} sûresinde ${a}. âyet yok; ${n} âyet var.`);
  return [s, a];
}
const KUNYE_RE = /\b(\d{1,3})\s*[:\/]\s*(\d{1,3})\b/g;

function kunyeDegistir(text, f) {
  if (!new RegExp(KUNYE_RE.source).test(text)) fail("Metinde 2:255 gibi bir sûre:âyet künyesi yok.");
  return text.replace(KUNYE_RE, (m, s, a) => { const [S, A] = kunye(+s, +a); return f(S, A); });
}

// Aramalar için sadeleştirilmiş metinler (ilk kullanımda hazırlanır)
let AR_F, MEAL_F, OKN_F;
const oknF = () => OKN_F ||= KURAN.okunus.map(su => su.map(t => " " + fold(t).replace(/[^a-z0-9]+/g, " ") + " "));
const arF = () => AR_F ||= KURAN.ar.map(su => su.map(t => fold(t).replace(/ـ/g, "")));
const mealF = () => MEAL_F ||= KURAN.meal.map(su => su.map(t => " " + fold(t).replace(/[^\p{L}\p{N}]+/gu, " ") + " "));
function ara(lines, test, max = 8) {
  const out = []; let total = 0;
  lines.forEach((su, si) => su.forEach((t, ai) => { if (test(t)) { total++; if (out.length < max) out.push([si + 1, ai + 1]); } }));
  return { out, total };
}
const kisalt = (t, n = 90) => t.length > n ? t.slice(0, n) + "…" : t;

CAG_EK.push((text, words, put) => {
  for (const m of text.matchAll(KUNYE_RE)) {
    const s = +m[1], a = +m[2];
    if (s < 1 || s > 114 || a < 1 || a > KURAN.ar[s - 1].length) continue;
    put({ tok: s + ":" + a, kind: "künye", cover: 1, start: true, raw: null,
      hits: [{ d: AYET_D, i: s * 1000 + a, r: [ref(s, a), KURAN.meal[s - 1][a - 1], KURAN.ar[s - 1][a - 1]] }] });
  }
  for (const w0 of words) {
    const w = fold(w0);
    if (/[ء-ي]/.test(w) && w.length >= 2) {                // Arapça kelime → Kur'an'da geçtiği âyetler
      const { out, total } = ara(arF(), t => t.includes(w));
      if (total) put({ tok: w, kind: "Kur'an", cover: 1, start: true, raw: null, total,
        hits: out.map(([s, a]) => ({ d: KAR_D, i: s * 1000 + a, r: [ref(s, a), kisalt(KURAN.meal[s - 1][a - 1]), KURAN.ar[s - 1][a - 1]] })) });
    } else if (/^\p{L}{4,}$/u.test(w)) {                               // Türkçe kelime → mealde geçtiği âyetler
      const { out, total } = ara(mealF(), t => t.includes(" " + w));
      if (total) put({ tok: w, kind: "meal", cover: 1, start: true, raw: null, total,
        hits: out.map(([s, a]) => ({ d: KML_D, i: s * 1000 + a, r: [ref(s, a), kisalt(KURAN.meal[s - 1][a - 1]), ""] })) });
      if (/^[a-z]+$/.test(w)) {                                        // Latin okunuş: "bismillah", "elhamdu"
        const o = ara(oknF(), t => t.includes(" " + w) || t.replace(/ /g, "").includes(w));
        if (o.total) put({ tok: w, kind: "okunuş", cover: 1, start: true, raw: null, total: o.total,
          hits: o.out.map(([s, a]) => ({ d: KOK_D, i: s * 1000 + a, r: [ref(s, a), kisalt(KURAN.okunus[s - 1][a - 1]), kisalt(KURAN.meal[s - 1][a - 1], 70)] })) });
      }
    }
  }
});

// Ebced: Arapça kelimenin sayı değeri → aynı değerli Esmâ ve diğer sayı çağrışımları
const EBC_D = { id: "ebced", ad: "Ebced" };
CAG_EK.push((text, words, put) => {
  for (const w0 of words) {
    if (!/[ء-ي]/.test(w0)) continue;
    let v = 0; for (const c of w0.normalize("NFC")) v += EBCED[c] || 0;
    if (!v) continue;
    const hits = [{ d: EBC_D, i: v, r: [String(v), "ebced değeri: " + w0, "Ebced düğmesi de aynı sonucu verir"] },
      ...(INDEX.get(String(v)) || []).filter(h => ["esmaebced", "esma", "sure", "sayi", "surebilgi"].includes(h.d.id))];
    put({ tok: w0 + " = " + v, kind: "ebced", cover: 1, start: true, raw: null, hits });
  }
});

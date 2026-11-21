// ---- Şifreleme işlemleri (sağ çubuk). run(text, P): P = { shift, key, rails } ----
const bytes = t => [...new TextEncoder().encode(t)];
const isL = c => /[a-z]/i.test(c);
const base = c => c <= "Z" ? 65 : 97;
const shiftL = (c, n) => isL(c) ? String.fromCharCode((c.charCodeAt(0) - base(c) + n % 26 + 26) % 26 + base(c)) : c;
const MORSE = { a:".-", b:"-...", c:"-.-.", d:"-..", e:".", f:"..-.", g:"--.", h:"....", i:"..", j:".---", k:"-.-", l:".-..",
  m:"--", n:"-.", o:"---", p:".--.", q:"--.-", r:".-.", s:"...", t:"-", u:"..-", v:"...-", w:".--", x:"-..-", y:"-.--", z:"--..",
  "0":"-----", "1":".----", "2":"..---", "3":"...--", "4":"....-", "5":".....", "6":"-....", "7":"--...", "8":"---..", "9":"----.",
  ".":".-.-.-", ",":"--..--", "?":"..--..", "!":"-.-.--", "-":"-....-", "/":"-..-.", ":":"---...", "'":".----.", '"':".-..-.", "(":"-.--.", ")":"-.--.-" };
const POLY = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
// Harf başına kod üreten işlemler için: harfler boşlukla ayrılır, kelime arası " / "
const perChar = (text, f) => text.trim().split(/\s+/).map(w => [...w].map(f).join(" ")).join(" / ");

// ---- Çözme yardımcıları: çözülemezse nedeniyle birlikte hata fırlatır ----
const fail = msg => { throw new Error(msg); };
const fromBytes = arr => {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(arr)); }
  catch { fail("Çıkan baytlar geçerli bir metin (UTF-8) oluşturmuyor."); }
};
const hexBytes = (t, name) => {
  const s = t.replace(/\s+/g, "");
  if (!s) fail("Çözülecek bir şey yok.");
  const bad = s.match(/[^0-9a-f]/i);
  if (bad) fail(`${name} çözülemez: içinde onaltılık (0–9, a–f) dışında karakter var: "${bad[0]}".`);
  if (s.length % 2) fail(`${name} çözülemez: hane sayısı (${s.length}) çift değil; her bayt 2 hanedir.`);
  return s.match(/../g).map(h => parseInt(h, 16));
};
const MORSE_REV = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k.toUpperCase()]));
// Harf başına kodları çöz: kelimeler " / " ile, kodlar boşlukla ayrılır
const perToken = (t, f) => {
  if (!t.trim()) fail("Çözülecek bir şey yok.");
  return t.trim().split(/\s*\/\s*/).map(w => w.split(/\s+/).filter(Boolean).map(f).join("")).join(" ");
};
const keyShifts = P => {
  const k = [...P.key.toLowerCase()].filter(isL).map(c => c.charCodeAt(0) - 97);
  return k.length ? k : fail("Anahtar alanında hiç harf yok.");
};
const railPattern = (len, n) => { const p = []; let r = 0, d = 1;
  for (let i = 0; i < len; i++) { p.push(r); if (r + d < 0 || r + d >= n) d = -d; r += d; } return p; };

const CIPHERS = [
  { label: "Mors", icon: "·−", run: t => perChar(t, c => MORSE[c.toLowerCase()] ?? c) , dec: t => {
      const bad = t.match(/[^.\-\s\/]/);
      if (bad) fail(`Mors çözülemez: içinde nokta, tire, boşluk ve / dışında karakter var: "${bad[0]}".`);
      return perToken(t, c => MORSE_REV[c] ?? fail(`Mors çözülemez: "${c}" geçerli bir Mors kodu değil.`));
  } },
  { label: "Binary", icon: "01", run: t => bytes(t).map(b => b.toString(2).padStart(8, "0")).join(" ") , dec: t => {
      const s = t.replace(/\s+/g, "");
      if (!s) fail("Çözülecek bir şey yok.");
      const bad = s.match(/[^01]/);
      if (bad) fail(`Binary çözülemez: içinde 0 ve 1 dışında karakter var: "${bad[0]}".`);
      if (s.length % 8) fail(`Binary çözülemez: bit sayısı (${s.length}) 8'in katı değil; her karakter 8 bittir.`);
      return fromBytes(s.match(/.{8}/g).map(b => parseInt(b, 2)));
  } },
  { label: "Hex", icon: "0x", run: t => bytes(t).map(b => b.toString(16).padStart(2, "0")).join(" ") , dec: t => fromBytes(hexBytes(t, "Hex")) },
  { label: "ASCII", icon: "65", run: t => [...t].map(c => c.codePointAt(0)).join(" ") , dec: t => {
      if (!t.trim()) fail("Çözülecek bir şey yok.");
      return t.trim().split(/\s+/).map(n => {
        if (!/^\d+$/.test(n)) fail(`ASCII çözülemez: "${n}" bir sayı değil; kodlar boşlukla ayrılmış sayılar olmalı.`);
        if (+n > 0x10FFFF) fail(`ASCII çözülemez: ${n} çok büyük, böyle bir karakter yok.`);
        return String.fromCodePoint(+n);
      }).join("");
  } },
  { label: "Base64", icon: "b64", run: t => btoa(bytes(t).map(b => String.fromCharCode(b)).join("")) , dec: t => {
      const s = t.replace(/\s+/g, "");
      if (!s) fail("Çözülecek bir şey yok.");
      const bad = s.match(/[^A-Za-z0-9+\/=]/);
      if (bad) fail(`Base64 çözülemez: Base64'te olmayan karakter var: "${bad[0]}".`);
      let bin;
      try { bin = atob(s); } catch { fail("Base64 çözülemez: uzunluk ya da sondaki = dolgusu hatalı."); }
      return fromBytes([...bin].map(c => c.charCodeAt(0)));
  } },
  { label: "URL", icon: "%", run: t => encodeURIComponent(t) , dec: t => {
      try { return decodeURIComponent(t); }
      catch { fail("URL çözülemez: % işaretinden sonra geçerli iki onaltılık hane gelmeyen bir yer var."); }
  } },
  { label: "Sezar", icon: "A→D", tag: P => "Sezar " + (P.shift >= 0 ? "+" : "") + P.shift,
    run: (t, P) => [...t].map(c => shiftL(c, P.shift)).join(""),
    dec: (t, P) => [...t].map(c => shiftL(c, -P.shift)).join("") },
  { label: "ROT13", icon: "13", run: t => [...t].map(c => shiftL(c, 13)).join("") , dec: t => [...t].map(c => shiftL(c, 13)).join("") },
  { label: "Atbash", icon: "A↔Z", run: t => [...t].map(c => isL(c) ? String.fromCharCode(25 - (c.charCodeAt(0) - base(c)) + base(c)) : c).join("") , dec: t => CIPHERS.find(c => c.label === "Atbash").run(t) },
  { label: "Ters", icon: "⇄", run: t => [...t].reverse().join("") , dec: t => [...t].reverse().join("") },
  { label: "Vigenère", icon: "Vk", tag: P => "Vigenère " + P.key,
    run: (t, P) => { const k = keyShifts(P); let j = 0;
      return [...t].map(c => isL(c) ? shiftL(c, k[j++ % k.length]) : c).join(""); },
    dec: (t, P) => { const k = keyShifts(P); let j = 0;
      return [...t].map(c => isL(c) ? shiftL(c, -k[j++ % k.length]) : c).join(""); } },
  { label: "XOR", icon: "⊕", tag: P => "XOR " + P.key,
    run: (t, P) => { const k = bytes(P.key); if (!k.length) fail("Anahtar alanı boş.");
      return bytes(t).map((b, i) => (b ^ k[i % k.length]).toString(16).padStart(2, "0")).join(" "); },
    dec: (t, P) => { const k = bytes(P.key); if (!k.length) fail("Anahtar alanı boş.");
      return fromBytes(hexBytes(t, "XOR").map((b, i) => b ^ k[i % k.length])); } },
  { label: "Ray", icon: "⋀⋁", tag: P => "Ray " + P.rails,
    run: (t, P) => { const c = [...t], p = railPattern(c.length, P.rails);
      return Array.from({ length: P.rails }, (_, r) => c.filter((_, i) => p[i] === r).join("")).join(""); },
    dec: (t, P) => { const c = [...t], p = railPattern(c.length, P.rails), rows = []; let k = 0;
      for (let r = 0; r < P.rails; r++) { const n = p.filter(x => x === r).length; rows.push(c.slice(k, k + n)); k += n; }
      return p.map(r => rows[r].shift()).join(""); } },
  { label: "Polybius", icon: "5×5",
    run: t => perChar(t, c => { if (!isL(c)) return c;
      const i = POLY.indexOf(c.toUpperCase() === "J" ? "I" : c.toUpperCase());
      return "" + (Math.floor(i / 5) + 1) + (i % 5 + 1); }),
    dec: t => perToken(t, x => {
      if (/^[1-5][1-5]$/.test(x)) return POLY[(x[0] - 1) * 5 + (x[1] - 1)];
      if (x.length === 1 && !/[a-z0-9]/i.test(x)) return x;
      fail(`Polybius çözülemez: "${x}" karede yok; her harf 1–5 arası iki haneden oluşmalı (ör. 23).`); }) },
  { label: "Bacon", icon: "AB",
    run: t => perChar(t, c => isL(c)
      ? (c.toLowerCase().charCodeAt(0) - 97).toString(2).padStart(5, "0").replace(/0/g, "A").replace(/1/g, "B") : c),
    dec: t => perToken(t, x => {
      if (/^[AB]{5}$/i.test(x)) { const i = parseInt(x.toUpperCase().replace(/A/g, "0").replace(/B/g, "1"), 2);
        return i < 26 ? String.fromCharCode(65 + i) : fail(`Bacon çözülemez: "${x}" (${i}) alfabede yok; en fazla BBAAB (Z) olabilir.`); }
      if (x.length === 1 && !/[a-z0-9]/i.test(x)) return x;
      fail(`Bacon çözülemez: "${x}" 5 harflik bir A/B dizisi değil.`); }) },
  { label: "NATO", icon: "A→Alfa", run: t => perChar(t, c => NATO_ENC[c.toUpperCase()] ?? c),
    dec: t => perToken(t, w => NATO_DEC[w.toLowerCase()] ?? (w.length === 1 && !/[a-z0-9]/i.test(w) ? w
      : fail(`NATO çözülemez: "${w}" NATO alfabesinde yok.`))) },
  { label: "TR fonetik", icon: "A→Adana", run: t => perChar(t, c => TRFON[c.toLocaleUpperCase("tr")] ?? c),
    dec: t => perToken(t, w => TRFON_DEC[w.toLocaleLowerCase("tr")] ?? (w.length === 1 && !/[\p{L}\p{N}]/u.test(w) ? w
      : fail(`Türk fonetik çözülemez: "${w}" listede yok.`))) },
  { label: "Roma", icon: "12→XII", run: t => {
      if (!/\d/.test(t)) fail("Metinde sayı yok.");
      return t.replace(/\d+/g, n => +n >= 1 && +n <= 3999 ? toRoman(+n) : fail(`${n} Roma rakamıyla yazılamaz (1–3999 arası olmalı).`));
    },
    dec: t => {
      if (!/\b[MDCLXVI]+\b/.test(t)) fail("Metinde büyük harfle yazılmış Roma rakamı yok (I, V, X, L, C, D, M).");
      return t.replace(/\b[MDCLXVI]+\b/g, r => { const n = fromRoman(r);
        return n ? String(n) : fail(`"${r}" geçerli bir Roma rakamı değil.`); });
    } },
  { label: "Yunan", icon: "a→α", run: t => [...t.toLowerCase()].map(c => GR_ENC[c] ?? c).join(""),
    dec: t => [...t.toLowerCase()].map(c => GR_DEC[c] ?? c).join("") },
  { label: "Klavye", icon: "q→w", tag: P => "Klavye " + (P.shift >= 0 ? "+" : "") + P.shift,
    run: (t, P) => [...t].map(c => kbShift(c, P.shift)).join(""),
    dec: (t, P) => [...t].map(c => kbShift(c, -P.shift)).join("") },
  { label: "Q→F", icon: "Q→F", run: t => [...t].map(c => layout(c, Q2F)).join(""),
    dec: t => [...t].map(c => layout(c, F2Q)).join("") },
];

// NATO: harfler + rakamlar
const NATO_ENC = Object.fromEntries([...NATO.map((w, i) => [String.fromCharCode(65 + i), w]),
  ..."Zero One Two Three Four Five Six Seven Eight Nine".split(" ").map((w, i) => [String(i), w])]);
const NATO_DEC = Object.fromEntries(Object.entries(NATO_ENC).map(([k, w]) => [w.toLowerCase(), k]));
const TRFON_DEC = Object.fromEntries(Object.entries(TRFON).map(([k, w]) => [w.toLocaleLowerCase("tr"), k]));

const ROMA = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
function toRoman(n) { let s = ""; for (const [v, r] of ROMA) while (n >= v) { s += r; n -= v; } return s; }
// Yalnız kurallı yazımı kabul et (IIII, VX gibi yazımlar geçersiz)
function fromRoman(r) {
  const V = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 }; let n = 0;
  for (let i = 0; i < r.length; i++) { const a = V[r[i]], b = V[r[i + 1]] || 0; n += a < b ? -a : a; }
  return n >= 1 && n <= 3999 && toRoman(n) === r ? n : 0;
}

// Yunan klavyesi düzeni (q için koppa ϙ)
const GR_ENC = { a:"α", b:"β", c:"ψ", d:"δ", e:"ε", f:"φ", g:"γ", h:"η", i:"ι", j:"ξ", k:"κ", l:"λ", m:"μ", n:"ν", o:"ο",
  p:"π", q:"ϙ", r:"ρ", s:"σ", t:"τ", u:"θ", v:"ω", w:"ς", x:"χ", y:"υ", z:"ζ" };
const GR_DEC = Object.fromEntries(Object.entries(GR_ENC).map(([k, v]) => [v, k]));

// QWERTY satırlarında sağa/sola kaydır (satır içinde döner)
const KB_ROWS = ["1234567890", "qwertyuiop", "asdfghjkl", "zxcvbnm"];
function kbShift(c, n) {
  const lc = c.toLowerCase();
  for (const row of KB_ROWS) {
    const i = row.indexOf(lc);
    if (i >= 0) { const o = row[((i + n) % row.length + row.length) % row.length]; return c === lc ? o : o.toUpperCase(); }
  }
  return c;
}

// Türkçe Q ↔ Türkçe F klavye (aynı tuş, öbür düzendeki harf)
const QTR = "qwertyuıopğü" + "asdfghjklşi," + "zxcvbnmöç.";
const FTR = "fgğıodrnhpqw" + "uieaütkmlyşx" + "jövcçzsb.,";
const Q2F = Object.fromEntries([...QTR].map((c, i) => [c, FTR[i]]));
const F2Q = Object.fromEntries([...FTR].map((c, i) => [c, QTR[i]]));
function layout(c, map) {
  const lc = c.toLocaleLowerCase("tr"), o = map[lc];
  if (o === undefined) return c;
  return c === lc ? o : o.toLocaleUpperCase("tr");
}

const params = () => ({
  shift: parseInt(document.getElementById("p-shift").value, 10) || 0,
  key: document.getElementById("p-key").value,
  rails: Math.max(2, parseInt(document.getElementById("p-rails").value, 10) || 3),
});

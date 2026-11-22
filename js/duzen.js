// ---- Araç çubuklarının düzeni: alakalı düğmeler renkli gruplarda, 3 sütun (en son yüklenir) ----
// Düğmeler kendi dosyalarında oluşturulur; burada yalnız yerleri değişir. Grup başlığına tık: daralt / aç.
const DUZEN = {
  tools: [
    ["Temel",        "#7d7465", ["Metin", "Çoğalt", "Rastgele", "Evrim", "Zincir", "Tarif kaydet"]],
    ["Sayı",         "#4a7bb7", ["Rakam TR", "Rakam EN", "İşaret TR", "İşaret EN", "Major", "Fonetik", "Sıra"]],
    ["Ses",          "#8a63b8", ["Okunuş", "IPA", "Ses", "Hece", "Cinas"]],
    ["Arapça · Kur'an", "#3d8a5c", ["Arap harfi", "Ebced", "Kök", "Âyet", "Meal"]],
    ["Harf oyunu",   "#c7782f", ["Leet", "Ters yüz", "Karıştır", "Element", "Maymun"]],
    ["Çağrışım",     "#c0507a", ["Çağrıştır", "Harita", "Köprü", "İlham", "Seslendir", "Saray", "Kart", "Tabloda ara"]],
    ["Tarifler",     "#8a7a5a", "recipes"],
  ],
  ciphers: [
    ["Sayısal kod",  "#2f9487", ["Binary", "Hex", "ASCII", "Base64", "URL", "Mors"]],
    ["Klasik şifre", "#b5523b", ["Sezar", "ROT13", "Atbash", "Ters", "Vigenère", "XOR", "Ray", "Polybius", "Bacon"]],
    ["Alfabe",       "#b8962e", ["NATO", "TR fonetik", "Yunan", "Roma", "Klavye", "Q→F"]],
  ],
};

(function duzenle() {
  const KAPALI = "kod-mutasyon.kapali";
  let kapali = [];
  try { kapali = JSON.parse(localStorage.getItem(KAPALI) || "[]"); } catch {}

  for (const [kap, gruplar] of Object.entries(DUZEN)) {
    const c = document.getElementById(kap);
    const recipes = document.getElementById("recipes");
    const dugmeler = new Map();
    for (const b of c.querySelectorAll(":scope > button")) dugmeler.set(b.querySelector(".lbl").textContent, b);
    // eski ayraç ve başlıkları kaldır
    for (const n of c.querySelectorAll(":scope > hr, :scope > .grp")) n.remove();

    const kur = (ad, renk, icerik, iz = document.createElement("div")) => {
      const g = document.createElement("div"); g.className = "grup"; g.style.setProperty("--gc", renk);
      const h = document.createElement("div"); h.className = "grp"; h.textContent = ad; h.title = "Tıkla: grubu daralt / aç";
      iz.className = "izgara";
      icerik(iz);
      g.append(h, iz); c.appendChild(g);
      const set = k => { h.classList.toggle("kapali", k); iz.hidden = k; };
      set(kapali.includes(ad));
      h.addEventListener("mousedown", e => e.preventDefault());
      h.onclick = () => {
        const k = !h.classList.contains("kapali");
        set(k);
        kapali = k ? [...new Set([...kapali, ad])] : kapali.filter(x => x !== ad);
        try { localStorage.setItem(KAPALI, JSON.stringify(kapali)); } catch {}
      };
    };

    for (const [ad, renk, liste] of gruplar) {
      if (liste === "recipes") { recipes.removeAttribute("style"); kur(ad, renk, () => {}, recipes); continue; }
      kur(ad, renk, iz => { for (const l of liste) { const b = dugmeler.get(l); if (b) { iz.appendChild(b); dugmeler.delete(l); } } });
    }
    // listede olmayan (yeni eklenmiş) düğmeler kaybolmasın
    if (dugmeler.size) kur("Diğer", "#77736a", iz => { for (const b of dugmeler.values()) iz.appendChild(b); });
  }
  // uzun semboller (A→Adana, 12→XII…) küçük yazılsın, kesilmesin
  for (const i of document.querySelectorAll(".tools .ico")) if ([...i.textContent].length > 4) i.classList.add("uzun");
})();

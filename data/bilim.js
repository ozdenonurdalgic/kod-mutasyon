// Bilim ve genel sözlükler.
// Kayıt biçimi: [anahtar, anlam, not, [diğer anahtarlar]]
window.SOZLUK = window.SOZLUK || [];
(() => {
const EL = "H Hidrojen|He Helyum|Li Lityum|Be Berilyum|B Bor|C Karbon|N Azot|O Oksijen|F Flor|Ne Neon|Na Sodyum|Mg Magnezyum|Al Alüminyum|Si Silisyum|P Fosfor|S Kükürt|Cl Klor|Ar Argon|K Potasyum|Ca Kalsiyum|Sc Skandiyum|Ti Titanyum|V Vanadyum|Cr Krom|Mn Mangan|Fe Demir|Co Kobalt|Ni Nikel|Cu Bakır|Zn Çinko|Ga Galyum|Ge Germanyum|As Arsenik|Se Selenyum|Br Brom|Kr Kripton|Rb Rubidyum|Sr Stronsiyum|Y İtriyum|Zr Zirkonyum|Nb Niyobyum|Mo Molibden|Tc Teknesyum|Ru Rutenyum|Rh Rodyum|Pd Paladyum|Ag Gümüş|Cd Kadmiyum|In İndiyum|Sn Kalay|Sb Antimon|Te Tellür|I İyot|Xe Ksenon|Cs Sezyum|Ba Baryum|La Lantan|Ce Seryum|Pr Praseodim|Nd Neodim|Pm Prometyum|Sm Samaryum|Eu Evropiyum|Gd Gadolinyum|Tb Terbiyum|Dy Disprozyum|Ho Holmiyum|Er Erbiyum|Tm Tulyum|Yb İterbiyum|Lu Lutesyum|Hf Hafniyum|Ta Tantal|W Tungsten|Re Renyum|Os Osmiyum|Ir İridyum|Pt Platin|Au Altın|Hg Cıva|Tl Talyum|Pb Kurşun|Bi Bizmut|Po Polonyum|At Astatin|Rn Radon|Fr Fransiyum|Ra Radyum|Ac Aktinyum|Th Toryum|Pa Protaktinyum|U Uranyum|Np Neptünyum|Pu Plütonyum|Am Amerikyum|Cm Küriyum|Bk Berkelyum|Cf Kaliforniyum|Es Aynştaynyum|Fm Fermiyum|Md Mendelevyum|No Nobelyum|Lr Lavrensiyum|Rf Rutherfordiyum|Db Dubniyum|Sg Seaborgiyum|Bh Bohriyum|Hs Hassiyum|Mt Meitneriyum|Ds Darmstadtiyum|Rg Röntgenyum|Cn Kopernikyum|Nh Nihonyum|Fl Flerovyum|Mc Moskovyum|Lv Livermoryum|Ts Tennesin|Og Oganesson"
  .split("|").map(x => x.split(" "));
window.ELEMENT_SEMBOL = EL.map(e => e[0]);
SOZLUK.push({ id: "element", ad: "Elementler", numarali: true,
  kayitlar: EL.map(([s, ad], i) => [s, ad, "atom no " + (i + 1), [ad, String(i + 1)]]) });

const GR = [["Α α","alfa","α: alfa parçacığı, açı, anlamlılık düzeyi"],["Β β","beta","β: beta parçacığı"],
 ["Γ γ","gama","γ: gama ışını, Lorentz çarpanı"],["Δ δ","delta","Δ: fark, değişim"],["Ε ε","epsilon","ε: çok küçük sayı, geçirgenlik"],
 ["Ζ ζ","zeta","ζ: Riemann zeta fonksiyonu"],["Η η","eta","η: verim, viskozite"],["Θ θ","teta","θ: açı"],["Ι ι","iota",""],
 ["Κ κ","kappa","κ: eğrilik"],["Λ λ","lambda","λ: dalga boyu, özdeğer"],["Μ μ","mü","μ: mikro, sürtünme katsayısı, ortalama"],
 ["Ν ν","nü","ν: frekans"],["Ξ ξ","ksi",""],["Ο ο","omikron",""],["Π π","pi","π: 3,14159…; Π: çarpım"],
 ["Ρ ρ","ro","ρ: yoğunluk, korelasyon"],["Σ σ","sigma","Σ: toplam; σ: standart sapma, gerilme"],["Τ τ","tau","τ: tork, zaman sabiti"],
 ["Υ υ","üpsilon",""],["Φ φ","fi","φ: altın oran, açı; Φ: akı"],["Χ χ","ki","χ²: ki-kare"],["Ψ ψ","psi","ψ: dalga fonksiyonu"],
 ["Ω ω","omega","Ω: ohm; ω: açısal hız"]];
SOZLUK.push({ id: "yunan", ad: "Yunan harfleri",
  kayitlar: GR.map(([h, ad, not]) => [h, ad, not, [...h.split(" "), ad]]) });

const SI = [["m","metre","uzunluk (temel)"],["kg","kilogram","kütle (temel)"],["s","saniye","zaman (temel)"],
 ["A","amper","elektrik akımı (temel)"],["K","kelvin","sıcaklık (temel)"],["mol","mol","madde miktarı (temel)"],
 ["cd","kandela","ışık şiddeti (temel)"],["Hz","hertz","frekans"],["N","newton","kuvvet"],["Pa","paskal","basınç"],
 ["J","joule","enerji"],["W","watt","güç"],["C","coulomb","elektrik yükü"],["V","volt","gerilim"],["F","farad","sığa"],
 ["Ω","ohm","direnç"],["S","siemens","iletkenlik"],["Wb","weber","manyetik akı"],["T","tesla","manyetik alan"],
 ["H","henry","indüktans"],["°C","santigrat derece","sıcaklık"],["lm","lümen","ışık akısı"],["lx","lüks","aydınlanma"],
 ["Bq","becquerel","radyoaktivite"],["Gy","gray","soğurulan doz"],["Sv","sievert","eşdeğer doz"],["kat","katal","katalitik etki"],
 ["rad","radyan","düzlem açı"],["sr","steradyan","katı açı"],["L","litre","hacim"],["h","saat","zaman"],["min","dakika","zaman"],
 ["eV","elektronvolt","enerji"],["Da","dalton","atom kütlesi"],["ha","hektar","alan"],["t","ton","kütle"],["bar","bar","basınç"],
 ["atm","atmosfer","basınç"],["au","astronomik birim","uzunluk"],["ly","ışık yılı","uzunluk"],["pc","parsek","uzunluk"],
 ["dB","desibel","oran (logaritmik)"]];
SOZLUK.push({ id: "birim", ad: "Birimler", kayitlar: SI.map(([k, a, n]) => [k, a, n, [a]]) });

const ON = [["Q","kuetta","10³⁰"],["R","ronna","10²⁷"],["Y","yotta","10²⁴"],["Z","zetta","10²¹"],["E","eksa","10¹⁸"],
 ["P","peta","10¹⁵"],["T","tera","10¹²"],["G","giga","10⁹"],["M","mega","10⁶"],["k","kilo","10³"],["h","hekto","10²"],
 ["da","deka","10¹"],["d","desi","10⁻¹"],["c","santi","10⁻²"],["m","mili","10⁻³"],["µ","mikro","10⁻⁶"],["n","nano","10⁻⁹"],
 ["p","piko","10⁻¹²"],["f","femto","10⁻¹⁵"],["a","atto","10⁻¹⁸"],["z","zepto","10⁻²¹"],["y","yokto","10⁻²⁴"],
 ["r","ronto","10⁻²⁷"],["q","kuekto","10⁻³⁰"]];
SOZLUK.push({ id: "onek", ad: "SI ön ekleri", kayitlar: ON.map(([k, a, n]) => [k, a, n, [a]]) });

const SAB = [["c","ışık hızı","299 792 458 m/s"],["h","Planck sabiti","6,626 070 15 × 10⁻³⁴ J·s"],["ħ","indirgenmiş Planck sabiti","h / 2π"],
 ["G","kütleçekim sabiti","6,674 × 10⁻¹¹ m³/(kg·s²)"],["e","temel yük","1,602 176 634 × 10⁻¹⁹ C"],
 ["kB","Boltzmann sabiti","1,380 649 × 10⁻²³ J/K"],["NA","Avogadro sayısı","6,022 140 76 × 10²³ /mol"],
 ["R","ideal gaz sabiti","8,314 J/(mol·K)"],["g","yerçekimi ivmesi","9,806 65 m/s²"],["ε₀","boşluğun elektrik geçirgenliği","8,854 × 10⁻¹² F/m"],
 ["μ₀","boşluğun manyetik geçirgenliği","1,256 64 × 10⁻⁶ N/A²"],["me","elektron kütlesi","9,109 × 10⁻³¹ kg"],
 ["mp","proton kütlesi","1,672 6 × 10⁻²⁷ kg"],["α","ince yapı sabiti","≈ 1/137"],["π","pi","3,141 59…"],
 ["e","Euler sayısı","2,718 28…"],["φ","altın oran","1,618 03…"],["i","sanal birim","i² = −1"],["γ","Euler–Mascheroni sabiti","0,577 21…"]];
SOZLUK.push({ id: "sabit", ad: "Sabitler", kayitlar: SAB.map(([k, a, n]) => [k, a, n, []]) });

const SEM = [["∑","toplam","",["sum"]],["∏","çarpım","",[]],["∫","integral","",[]],["∂","kısmi türev","",[]],["∇","nabla (gradyan)","",[]],
 ["√","karekök","",["sqrt"]],["∞","sonsuz","",["inf"]],["≈","yaklaşık eşit","",["~"]],["≠","eşit değil","",["!=","<>"]],["≡","özdeş / denk","",["==="]],
 ["≤","küçük eşit","",["<="]],["≥","büyük eşit","",[">="]],["±","artı-eksi","",["+-"]],["×","çarpı","",[]],["÷","bölü","",[]],
 ["∈","elemanıdır","",[]],["∉","elemanı değildir","",[]],["⊂","alt kümesidir","",[]],["⊆","alt kümesi ya da eşit","",[]],
 ["∪","birleşim","",[]],["∩","kesişim","",[]],["∅","boş küme","",[]],["∀","her (evrensel niceleyici)","",[]],
 ["∃","vardır (varlık niceleyicisi)","",[]],["¬","değil","",[]],["∧","ve","",["&&"]],["∨","veya","",["||"]],["⊕","özel veya (XOR)","",[]],
 ["→","ise","",["->"]],["⇒","gerektirir","",["=>"]],["⇔","ancak ve ancak","",["<=>"]],["∴","o hâlde","",[]],["∵","çünkü","",[]],
 ["∠","açı","",[]],["⊥","dik","",[]],["∥","paralel","",[]],["°","derece","",[]],["‰","binde","",[]],["∝","orantılı","",[]],
 ["ℕ","doğal sayılar","",[]],["ℤ","tam sayılar","",[]],["ℚ","rasyonel sayılar","",[]],["ℝ","reel sayılar","",[]],["ℂ","karmaşık sayılar","",[]],
 ["!","faktöriyel","matematik",[]],["%","yüzde","",[]],["#","sayı / numara","",[]],["&","ve (ampersand)","",[]],["@","et işareti","",[]]];
SOZLUK.push({ id: "sembol", ad: "Semboller", kayitlar: SEM });

const AMI = "A Ala Alanin|R Arg Arjinin|N Asn Asparajin|D Asp Aspartik asit|C Cys Sistein|E Glu Glutamik asit|Q Gln Glutamin|G Gly Glisin|H His Histidin|I Ile İzolösin|L Leu Lösin|K Lys Lizin|M Met Metiyonin|F Phe Fenilalanin|P Pro Prolin|S Ser Serin|T Thr Treonin|W Trp Triptofan|Y Tyr Tirozin|V Val Valin"
  .split("|").map(x => { const [k, k3, ...ad] = x.split(" "); return [k, k3, ad.join(" ")]; });
SOZLUK.push({ id: "amino", ad: "Amino asitler",
  kayitlar: AMI.map(([k, k3, ad]) => [k3, ad, "tek harf: " + k, [k, ad]]) });

// Standart genetik kod: 1., 2., 3. baz sırası T C A G
const B = "TCAG", AA = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
const amAd = Object.fromEntries(AMI.map(([k, k3, ad]) => [k, ad]));
const KOD = [];
for (let i = 0; i < 64; i++) {
  const kod = B[i >> 4] + B[(i >> 2) & 3] + B[i & 3], a = AA[i];
  KOD.push([kod, a === "*" ? "Dur kodonu" : amAd[a], a === "*" ? "stop" : "amino asit: " + a + (kod === "ATG" ? " · başlangıç kodonu" : ""), [kod.replace(/T/g, "U")]]);
}
SOZLUK.push({ id: "kodon", ad: "Kodonlar", kayitlar: KOD });

SOZLUK.push({ id: "roma", ad: "Roma rakamları",
  kayitlar: [["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1000]].map(([k, v]) => [k, String(v), "Roma rakamı", [String(v)]]) });

window.NATO = "Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu".split(" ");
SOZLUK.push({ id: "nato", ad: "NATO alfabesi",
  kayitlar: NATO.map((w, i) => [String.fromCharCode(65 + i), w, "NATO fonetik", [w]]) });

window.TRFON = { A:"Adana", B:"Bolu", C:"Ceyhan", Ç:"Çanakkale", D:"Denizli", E:"Edirne", F:"Fatsa", G:"Giresun", Ğ:"Yumuşak G",
  H:"Hatay", I:"Isparta", İ:"İzmir", J:"Jandarma", K:"Kars", L:"Lüleburgaz", M:"Muş", N:"Niğde", O:"Ordu", Ö:"Ödemiş",
  P:"Pazar", R:"Rize", S:"Sinop", Ş:"Şırnak", T:"Tokat", U:"Uşak", Ü:"Ünye", V:"Van", Y:"Yozgat", Z:"Zonguldak" };
SOZLUK.push({ id: "trfon", ad: "Türk fonetik",
  kayitlar: Object.entries(TRFON).map(([h, w]) => [h, w, "Türk fonetik alfabesi", [w]]) });

const PL = "Adana|Adıyaman|Afyonkarahisar|Ağrı|Amasya|Ankara|Antalya|Artvin|Aydın|Balıkesir|Bilecik|Bingöl|Bitlis|Bolu|Burdur|Bursa|Çanakkale|Çankırı|Çorum|Denizli|Diyarbakır|Edirne|Elazığ|Erzincan|Erzurum|Eskişehir|Gaziantep|Giresun|Gümüşhane|Hakkâri|Hatay|Isparta|Mersin|İstanbul|İzmir|Kars|Kastamonu|Kayseri|Kırklareli|Kırşehir|Kocaeli|Konya|Kütahya|Malatya|Manisa|Kahramanmaraş|Mardin|Muğla|Muş|Nevşehir|Niğde|Ordu|Rize|Sakarya|Samsun|Siirt|Sinop|Sivas|Tekirdağ|Tokat|Trabzon|Tunceli|Şanlıurfa|Uşak|Van|Yozgat|Zonguldak|Aksaray|Bayburt|Karaman|Kırıkkale|Batman|Şırnak|Bartın|Ardahan|Iğdır|Yalova|Karabük|Kilis|Osmaniye|Düzce".split("|");
SOZLUK.push({ id: "plaka", ad: "Plakalar",
  kayitlar: PL.map((il, i) => [String(i + 1).padStart(2, "0"), il, "plaka kodu", [il, String(i + 1)]]) });
})();

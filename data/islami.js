// İslâmî sözlükler: Esmâ-i Hüsnâ (kök harfleri), sûreler, Arap alfabesi + ebced,
// hurûf-ı mukattaa, peygamberler, Hicrî aylar.
// Kayıt biçimi: [anahtar, anlam, not, [diğer anahtarlar]]
window.SOZLUK = window.SOZLUK || [];
(() => {
const ESMA = [
 ["Er-Rahmân","r-h-m"],["Er-Rahîm","r-h-m"],["El-Melik","m-l-k"],["El-Kuddûs","k-d-s"],["Es-Selâm","s-l-m"],
 ["El-Mü'min","'-m-n"],["El-Müheymin","h-y-m-n"],["El-Azîz","'-z-z"],["El-Cebbâr","c-b-r"],["El-Mütekebbir","k-b-r"],
 ["El-Hâlık","h-l-k"],["El-Bâri","b-r-'"],["El-Musavvir","s-v-r"],["El-Gaffâr","g-f-r"],["El-Kahhâr","k-h-r"],
 ["El-Vehhâb","v-h-b"],["Er-Rezzâk","r-z-k"],["El-Fettâh","f-t-h"],["El-Alîm","'-l-m"],["El-Kâbıd","k-b-d"],
 ["El-Bâsıt","b-s-t"],["El-Hâfıd","h-f-d"],["Er-Râfi","r-f-'"],["El-Muizz","'-z-z"],["El-Müzill","z-l-l"],
 ["Es-Semî","s-m-'"],["El-Basîr","b-s-r"],["El-Hakem","h-k-m"],["El-Adl","'-d-l"],["El-Latîf","l-t-f"],
 ["El-Habîr","h-b-r"],["El-Halîm","h-l-m"],["El-Azîm","'-z-m"],["El-Gafûr","g-f-r"],["Eş-Şekûr","ş-k-r"],
 ["El-Aliyy","'-l-v"],["El-Kebîr","k-b-r"],["El-Hafîz","h-f-z"],["El-Mukît","k-v-t"],["El-Hasîb","h-s-b"],
 ["El-Celîl","c-l-l"],["El-Kerîm","k-r-m"],["Er-Rakîb","r-k-b"],["El-Mucîb","c-v-b"],["El-Vâsi","v-s-'"],
 ["El-Hakîm","h-k-m"],["El-Vedûd","v-d-d"],["El-Mecîd","m-c-d"],["El-Bâis","b-'-s"],["Eş-Şehîd","ş-h-d"],
 ["El-Hakk","h-k-k"],["El-Vekîl","v-k-l"],["El-Kaviyy","k-v-y"],["El-Metîn","m-t-n"],["El-Veliyy","v-l-y"],
 ["El-Hamîd","h-m-d"],["El-Muhsî","h-s-y"],["El-Mübdi","b-d-'"],["El-Muîd","'-v-d"],["El-Muhyî","h-y-y"],
 ["El-Mümît","m-v-t"],["El-Hayy","h-y-y"],["El-Kayyûm","k-v-m"],["El-Vâcid","v-c-d"],["El-Mâcid","m-c-d"],
 ["El-Vâhid","v-h-d"],["El-Ehad","'-h-d"],["Es-Samed","s-m-d"],["El-Kâdir","k-d-r"],["El-Muktedir","k-d-r"],
 ["El-Mukaddim","k-d-m"],["El-Muahhir","'-h-r"],["El-Evvel","'-v-l"],["El-Âhir","'-h-r"],["Ez-Zâhir","z-h-r"],
 ["El-Bâtın","b-t-n"],["El-Vâlî","v-l-y"],["El-Müteâlî","'-l-v"],["El-Berr","b-r-r"],["Et-Tevvâb","t-v-b"],
 ["El-Müntekım","n-k-m"],["El-Afüvv","'-f-v"],["Er-Raûf","r-'-f"],["Mâlikü'l-Mülk","m-l-k"],["Zü'l-Celâli ve'l-İkrâm","c-l-l · k-r-m"],
 ["El-Muksit","k-s-t"],["El-Câmi","c-m-'"],["El-Ganiyy","g-n-y"],["El-Mugnî","g-n-y"],["El-Mâni","m-n-'"],
 ["Ed-Dârr","d-r-r"],["En-Nâfi","n-f-'"],["En-Nûr","n-v-r"],["El-Hâdî","h-d-y"],["El-Bedî","b-d-'"],
 ["El-Bâkî","b-k-y"],["El-Vâris","v-r-s"],["Er-Reşîd","r-ş-d"],["Es-Sabûr","s-b-r"],
];
const SURE = ["Fâtiha","Bakara","Âl-i İmrân","Nisâ","Mâide","En'âm","A'râf","Enfâl","Tevbe","Yûnus","Hûd","Yûsuf",
 "Ra'd","İbrâhîm","Hicr","Nahl","İsrâ","Kehf","Meryem","Tâ-Hâ","Enbiyâ","Hac","Mü'minûn","Nûr","Furkân","Şuarâ",
 "Neml","Kasas","Ankebût","Rûm","Lokmân","Secde","Ahzâb","Sebe'","Fâtır","Yâsîn","Sâffât","Sâd","Zümer","Mü'min",
 "Fussilet","Şûrâ","Zuhruf","Duhân","Câsiye","Ahkâf","Muhammed","Fetih","Hucurât","Kâf","Zâriyât","Tûr","Necm",
 "Kamer","Rahmân","Vâkıa","Hadîd","Mücâdele","Haşr","Mümtehine","Saf","Cuma","Münâfikûn","Tegâbün","Talâk",
 "Tahrîm","Mülk","Kalem","Hâkka","Meâric","Nûh","Cin","Müzzemmil","Müddessir","Kıyâme","İnsân","Mürselât","Nebe'",
 "Nâziât","Abese","Tekvîr","İnfitâr","Mutaffifîn","İnşikâk","Bürûc","Târık","A'lâ","Gâşiye","Fecr","Beled","Şems",
 "Leyl","Duhâ","İnşirâh","Tîn","Alak","Kadr","Beyyine","Zilzâl","Âdiyât","Kâria","Tekâsür","Asr","Hümeze","Fîl",
 "Kureyş","Mâûn","Kevser","Kâfirûn","Nasr","Tebbet","İhlâs","Felak","Nâs"];
SOZLUK.push({ id: "esma", ad: "99 İsim", numarali: true,
  kayitlar: ESMA.map(([ad, kok], i) => [kok, ad, "Esmâ " + (i + 1),
    [kok.replace(/[-' ·]/g, ""), ad.replace(/^(E[lrsşdtnz]|Zü'l|Mâlikü'l)-/i, ""), String(i + 1)]]) });

SOZLUK.push({ id: "sure", ad: "Sûreler", numarali: true,
  kayitlar: SURE.map((ad, i) => [ad, (i + 1) + ". sûre", "", [String(i + 1)]]) });

// Arap harfleri: [harf, adı, okunuş, ebced]
const HARF = [["ا","Elif","a",1],["ب","Be","b",2],["ت","Te","t",400],["ث","Se","s",500],["ج","Cîm","c",3],
 ["ح","Hâ","h",8],["خ","Hı","h",600],["د","Dâl","d",4],["ذ","Zel","z",700],["ر","Râ","r",200],["ز","Ze","z",7],
 ["س","Sîn","s",60],["ش","Şîn","ş",300],["ص","Sâd","s",90],["ض","Dâd","d",800],["ط","Tı","t",9],["ظ","Zı","z",900],
 ["ع","Ayn","'",70],["غ","Gayn","g",1000],["ف","Fe","f",80],["ق","Kâf","k",100],["ك","Kef","k",20],["ل","Lâm","l",30],
 ["م","Mîm","m",40],["ن","Nûn","n",50],["و","Vâv","v",6],["ه","He","h",5],["ي","Ye","y",10]];
SOZLUK.push({ id: "harf", ad: "Arap harfleri",
  kayitlar: HARF.map(([h, ad, ok, eb]) => [h, ad + " (" + ok + ")", "ebced " + eb, [ad, String(eb)]]) });

// Hurûf-ı mukattaa: [Latin anahtar, Arapça, okunuş, sûreler]
const MUK = [["alm","الم","Elif Lâm Mîm","Bakara, Âl-i İmrân, Ankebût, Rûm, Lokmân, Secde"],
 ["alms","المص","Elif Lâm Mîm Sâd","A'râf"],["alr","الر","Elif Lâm Râ","Yûnus, Hûd, Yûsuf, İbrâhîm, Hicr"],
 ["almr","المر","Elif Lâm Mîm Râ","Ra'd"],["khyas","كهيعص","Kâf Hâ Yâ Ayn Sâd","Meryem"],["th","طه","Tâ Hâ","Tâ-Hâ"],
 ["tsm","طسم","Tâ Sîn Mîm","Şuarâ, Kasas"],["ts","طس","Tâ Sîn","Neml"],["ys","يس","Yâ Sîn","Yâsîn"],["s","ص","Sâd","Sâd"],
 ["hm","حم","Hâ Mîm","Mü'min, Fussilet, Şûrâ, Zuhruf, Duhân, Câsiye, Ahkâf"],["ask","عسق","Ayn Sîn Kâf","Şûrâ"],
 ["k","ق","Kâf","Kâf"],["n","ن","Nûn","Kalem"]];
SOZLUK.push({ id: "mukattaa", ad: "Mukattaa",
  kayitlar: MUK.map(([k, ar, ok, sr]) => [ar, ok, sr, [k]]) });

const PEY = [["Âdem","dm"],["İdrîs","drs"],["Nûh","nh"],["Hûd","hd"],["Sâlih","slh"],["İbrâhîm","brhm"],["Lût","lt"],
 ["İsmâil","sml"],["İshak","shk"],["Yakub","ykb"],["Yûsuf","ysf"],["Eyyûb","yb"],["Şuayb","şyb"],["Mûsâ","ms"],
 ["Hârûn","hrn"],["Zülkifl","zlkfl"],["Dâvûd","dvd"],["Süleymân","slymn"],["İlyâs","lys"],["Elyesa","lys'"],
 ["Yûnus","yns"],["Zekeriyyâ","zkry"],["Yahyâ","yhy"],["Îsâ","'s"],["Muhammed","mhmd"]];
SOZLUK.push({ id: "peygamber", ad: "Peygamberler",
  kayitlar: PEY.map(([ad, ks], i) => [ad, "Kur'an'da adı geçen peygamber", "ünsüzler: " + ks, [ks]]) });

const AY = ["Muharrem","Safer","Rebîülevvel","Rebîülâhir","Cemâziyelevvel","Cemâziyelâhir","Receb","Şâban","Ramazan",
 "Şevval","Zilkade","Zilhicce"];
SOZLUK.push({ id: "hicri", ad: "Hicrî aylar",
  kayitlar: AY.map((ad, i) => [ad, (i + 1) + ". Hicrî ay", "", [String(i + 1)]]) });
})();

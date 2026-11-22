# Kod Mutasyon — Çağrışım Motoru Planı

Amaç: Metni mutasyona uğratmak ve her ara sonuçta "bu neyi çağrıştırıyor?" sorusuna sözlüklerden cevap almak.

## 1. Çağrışım paneli (motorun kalbi)
- Seçili kutudaki metnin (ya da seçili parçasının) 1, 2 ve 3 karakterlik her penceresi tüm sözlüklerde aranır.
- Sonuçlar sağda/altta gruplu listelenir: `FE → Demir (element 26)`, `TR → Türkiye (ülke)`, `RHM → r-h-m: Er-Rahmân, Er-Rahîm`.
- Rakamlar da aranır: `26 → Fe`, `34 → İzmir/Ankara plakası` gibi.
- Sonuca tıklayınca seçili kutuya eklenir ya da yeni kutu açılır.

## 2. Alt menüye eklenecek sözlükler (99 İsim ve Sûreler'in yanına)
**Güvenilir, standart listeler (hemen yapılabilir):**
| Sözlük | İçerik | Çağrışım örneği |
|---|---|---|
| Periyodik tablo | 118 element: sembol, TR/EN ad, atom no | `Fe` → Demir, `26` |
| Arap alfabesi + Ebced | 28 harf, okunuş, ebced değeri | `ر` → 200 |
| Hurûf-ı mukattaa | 29 sûrenin başındaki harfler (Elif-Lâm-Mîm …) | `ALM` → Bakara, Âl-i İmrân … |
| Peygamberler | Kur'an'da adı geçen 25 peygamber | `NH` → Nûh |
| Yunan alfabesi | 24 harf, Latin karşılığı, bilimdeki anlamı | `π`, `Δ` = fark |
| NATO + Türk fonetik | Alfa/Bravo…, Adana/Bolu… | `A` → Alfa / Adana |
| Roma rakamları | I, V, X, L, C, D, M | `XL` → 40 |
| Ülke kodları ISO 3166 | 2 ve 3 harfli | `TR`, `TUR` |
| Para birimleri ISO 4217 | 3 harfli | `TRY`, `USD` |
| Dil kodları ISO 639-1 | 2 harfli | `ar` → Arapça |
| Plaka kodları | 01–81 | `06` → Ankara |
| SI birimleri ve ön ekleri | m, kg, s, A, K, mol, cd; k, M, G, µ … | `Hz`, `kPa` |
| Fizik/matematik sabitleri | c, h, G, e, π, φ … | `c` → ışık hızı |
| Bilim/mantık sembolleri | ∑ ∫ ∞ ≈ ≠ ∈ ∀ ∃ → ⇔ | `∀` → her |
| Amino asitler + kodonlar | 1/3 harfli kodlar, 64 DNA kodonu | `ATG` → Metiyonin |
| Hicrî aylar | 12 ay | `RMZ` → Ramazan |

**Araştırma gerektiren büyük listeler (alt ajanlarla):**
| Sözlük | Kapsam |
|---|---|
| Kısaltmalar | 676 iki harfli kombinasyonun hepsi + bilinen üç harfliler (TR ve EN) |
| Havalimanı kodları (IATA) | En bilinen ~300 kod (`IST`, `ESB`, `JFK`) |
| Yaygın kimyasal formüller | H2O, NaCl, CO2 … |

Kısaltma araştırması: 3 alt ajan alfabeyi bölüşür (A–H, I–P, R–Z). Her biri yalnız yaygın bilinen anlamları, kaynağıyla (Vikipedi kısaltma listeleri, TDK Kısaltmalar Dizini) JSON olarak üretir. Ardından bir doğrulama turu uydurma/şüpheli kayıtları ayıklar. Üç harfli 17.576 kombinasyonun hepsi değil, yalnız bilinenler alınır.

## 3. Yeni mutasyonlar
- **Ünsüz iskeleti (kök):** sesli harfleri siler → `rahman` → `rhmn`; çağrışım paneliyle Esmâ köklerine bağlanır.
- **Element hecele:** kelimeyi element sembolleriyle yazar → `CaNiNe`; olmuyorsa uyarı.
- **Ebced:** Arapça metin → toplam değer; sayı → harfler.
- **Latin → Arap harfi**, **Latin ↔ Yunan**.
- **NATO / Türk fonetik**, **Roma rakamı** (iki yönlü).
- **Leet** (`e→3`, `a→4`), **Klavye kaydır** (her tuş sağdakine), **Q ↔ F klavye**.
- **Ters yüz** (`ɥǝllo`), **Karıştır** (anagram).

## 4. Motor özellikleri
- **Tarif (makro):** bir mutasyon zincirini kaydet, tek tıkla başka kutuya uygula.
- **Rastgele mutasyon / evrim:** N rastgele mutasyon uygula, her birini ayrı kutu olarak dallandır.
- **Kutu çoğalt + mutasyon ağacı:** kutular arasında ebeveyn → çocuk çizgileri.
- **Sözlük arama:** alt menülerde arama kutusu; öğeye tıklayınca seçili kutuya eklenir.

## Teknik
- Sözlükler `data/*.js` dosyalarına ayrılır (sayfa `file://` ile çalışmaya devam eder).
- Her sözlük aynı biçimde: `{ id, ad, kayıtlar: [{ anahtar, anlam, not }] }` → hem alt menüde hem çağrışım panelinde kullanılır.

## Önerilen sıra
1. Veri altyapısı + çağrışım paneli + "hemen yapılabilir" sözlükler
2. Yeni mutasyonlar
3. Alt ajanlarla kısaltma / IATA araştırması
4. Motor özellikleri (tarif, evrim, ağaç)

## Yapıldı (2026-11-19)
- [x] Maymun düğmesi
- [x] Kod dosyalara bölündü: `js/` (mutasyonlar, sifreler, app, cagrisim, sozluk, motor, proje), `data/` (islami, bilim, arastirma)
- [x] 24 sözlük (~3.800 anahtar): islami (99 isim, sûreler, Arap harfleri+ebced, mukattaa, peygamberler, Hicrî aylar), bilim (elementler, Yunan, birimler, SI ön ekleri, sabitler, semboller, amino asitler, kodonlar, Roma, NATO, Türk fonetik, plakalar), araştırma (kısaltmalar 1139, ülke 249, para 178, dil 183, havalimanı 359, formül 157 — kaynak JSON'lar `research/`)
- [x] Çağrışım paneli (sağ panel sekmesi): kelime, 2–4 harflik parça, ünsüz iskeleti (kök), işaret eşleşmeleri; seçili kısım varsa yalnız o
- [x] Alt menü: 99 İsim, Sûreler, Sözlükler (aramalı, çipli); hücreye tık = kutuya ekle
- [x] Yeni sol mutasyonlar: Kök, Element, Ebced, Arap harfi, Leet, Ters yüz, Karıştır
- [x] Yeni sağ işlemler (çift yönlü): NATO, TR fonetik, Roma, Yunan, Klavye, Q→F
- [x] Motor: Çoğalt, Rastgele, Evrim (4 çocuk, 1–3 rastgele işlem), soy çizgileri, Tarifler (kaydet / ▶ uygula / ⌥+tık sil)

## 2. tur (2026-11-19)
- [x] Kısaltmalar elden geçirildi (`*.v.json`), 4+ harfliler eklendi → 1937 kayıt
- [x] Kur'an kökleri: 833 kök (≥5 geçen; sayılar corpus.quran.com'dan) → çağrışımda ünsüz iskeletiyle eşleşir
- [x] Çağrışım süzgeci (sözlük çipleri, projeyle kaydedilir), Shift+tık = anlamı ekle
- [x] Çağrıştır mutasyonu (≈)
- [x] `research/derle.py` → `data/arastirma.js`

## 3. tur — kökler ve kullanım (2026-11-19)
- [x] Kur'an'daki 1642 kökün hepsi (nadirler corpus'la doğrulandı)
- [x] Kısayollar (N, ⌘Z/⇧⌘Z, ⌘D, Delete, ⌘C, Tab, G/Ç, Esc, ?), komut paleti ⌘K, düğme açıklamaları, kutuda kopyala, proje yeniden adlandır/sil, yardım (?)

## 4. tur — yakınlık sırası, yeni sözlükler, Kur'an (2026-11-19)
- [x] Yakınlık puanı (js/cagrisim.js `skor`): eşleşme türü, uzunluk, kapsama, kelime başı, ana anahtar, büyük/küçük birebir, anlam birebir, sözlük ağırlığı, kök sıklığı → panelde "En yakın" listesi + puan rozeti
- [x] Çağrıştır: en yakın 3'ten puan ağırlıklı seçim; ⌥+tık çağrışımı yeni dalda açar
- [x] Yeni sözlükler: tarihler 573, HTTP 62, alan kodları 123, ülke tel. kodları 249, takımyıldızlar 88, gök cisimleri 112, dosya uzantıları 286, programlama 104, sûre bilgileri 114, Esmâ ebced 99, Kur'an'daki isimler 153 → 36 sözlük, ~7.500 kayıt
- [x] Kur'an (data/kuran.js ← research/kuran-derle.py, yerel Tanzil + Diyanet): künye 2:255 çağrışımı, Arapça kelime → geçtiği âyetler, Türkçe kelime → mealde geçtiği âyetler; Âyet ve Meal mutasyonları

## 5. tur — gece (2026-11-19)
- [x] Kur'an'da Latin okunuşla arama (bismillah → 1:1), bir harf farklı yazım eşleşmesi (Ankra → Ankara), Zincir ⛓ düğmesi
- [x] Kök örnek kelimeleri elden geçirildi (kokler.v.json, 414 düzeltme; TDK ile tam karşılaştırılmadı)
- [x] Kültür: makam 61, usul 28, burç 36, ay adları 46, gün adları 28, yönler 40, renkler 67 (hex), notalar/perdeler 38
- [x] İslami ilimler: kısaltmalar 42, hadis kitapları 54, âlimler 137, terimler 192, mezhep/tarikat 48 → 49 sözlük, ~8.300 kayıt
- [x] Uzun çağrışım sonuçları 4 satıra kısaltılır, tamamı ipucunda

## 6. tur (2026-11-20)
- [x] Sözlükler menüsü gruplu: Kur'an, İslami, Bilim, Gök, Kodlar, Bilişim, Kültür, Tarih (yeni sözlük "Diğer"e düşer; `GRUPLAR` js/sozluk.js)
- [x] Sözlük araması en yakın önce sıralı (anahtar birebir > baş > içinde > anlam > not), 400 üstü için uyarı
- [x] Çağrışım süzgeç çipleri de grup sırasında
- [x] Kök örnekleri TDK (GTS dökümü) ile kontrol: 89 yazım düzeltildi, 946 kelime gösterimden çıktı ama aramada takma ad olarak duruyor (yedek: research/kokler.v.tdk-oncesi.json, liste: research/kokler-tdk-cikarilan.txt)
- [x] Makam/usul/nota: 15 makam TDV'ye göre düzeltildi (Sûz-i dil, Dilkeşhâverân, Şevkutarab …); 35 makam, 25 usul kaynakla doğrulandı

## 7. tur (2026-11-20)
- [x] Arapça kelime → ebced değeri → aynı değerli Esmâ/sûre/sayı (رحمن = 298 = Es-Sabûr)
- [x] Ünlü sayılar 441 (Kur'an atıfları quran.com ile doğrulandı), emojiler 507 → 51 sözlük, ~9.200 kayıt; yeni grup "Sayı & işaret"
- [x] Ondalık sayılar ve +90 / #FF0000 gibi önekli kodlar bütün olarak aranır; benzer yazım yalnız harfli kelimelerde

## 8. tur — çağrışım düzeni ve kanvas (2026-11-20) — ayrıntı: CAGRISIM-PLANI.md
- [x] Kanallar: ses, kafiye, görsel benzerlik, anlam (ters yön), Major; bağlam/ilgi puanı, "En yakın"da sözlük başına en çok 3
- [x] Mutasyonlar: IPA, Ses, Major
- [x] Kanvas: seçenekler çubuğu, çoklu seçim (Shift/kement/⌘A), toplu işlem + toplu geri al, Matris (M), hizala/dağıt, renk, yakınlaştırma, boşlukla kaydırma, daraltılabilir gruplar
- [x] Sözlükler: tarot, optimizasyon, endüstri müh., matematik (kısaltma, kavram, simetri, teorem), astroloji (varsa)
- [x] Sözlükler: fonetik (IPA 169, Türkçe IPA 32, yazım alfabeleri 244, telaffuz 98), Major sistemi TR/EN 220 + teknik 62 + akrostiş 43, rüya 341 (Nablusî metninden), kahve falı 160, astroloji 84 + kurallar 22 + simya 58, evrensel dil (Bliss 83, Esperanto 135, Solresol 74, işaretler 42), yol (trafik 210 KGM kodlu, sancak 36, harita 63, yön bulma 63), biyoloji 451, para (sembol 68, kripto 42, tarihî 61), psikoloji (aile dizimi vb.) 393 → 91 sözlük, ~13.800 kayıt
- [x] Çok kelimeli anahtarlar (aile dizimi, The Fool) ve tireli kodlar (TT-1) bütün olarak aranır
- [x] Sınandı: kement seçimi, yakınlaştırmada (2×) çoklu sürükleme, IPA/Ses/Major düğmeleri

## 9. tur — çağrışım araçları, hafıza, kanvas (2026-11-20) — fikirler: research/fikir-ux.md (beyin fırtınası ajanı, 22 öneri)
- [x] js/akil.js: ✺ Harita (radyal zihin haritası, bağlantıda kanal etiketi, renk = sözlük grubu), ⇄ Köprü (iki kutunun ortak çağrışımı), 💡 İlham, 🔊 Seslendir (tr/ar/en), 🏛 Hafıza sarayı (24 loci + imge + Major)
- [x] Sağ panelde Kutular sekmesi (ara, git, Shift çoklu, çift tık adlandır; ad projeye kaydedilir)
- [x] js/kart.js: 🃏 hafıza kartı + Tekrar çekmecesi (Leitner 5 kutu: hemen/1/3/7/16 gün; boşluk, 1, 2)
- [x] Çağrışım paneli: hazır süzgeçler, ☆ yıldız (+20), iz (⤓ kutuya yaz), puan açıklaması, "daha fazla" açılır, seçili kısmı değiştir, kaydırma korunur, sonuç önbelleği
- [x] Ters Major: sayı → sözlüklerdeki kelimeler (32 → îman, Mâûn…); çok kelimeli tam eşleşme +14
- [x] Kanvas: ✋ el aracı (H), Baş harfler (matris akrostişi), Harflere aç, mini harita
- [x] Düzeltmeler: N kısayolu yakınlaştırmada doğru yer, Shift+tık textarea'dan da çıkarır, depo dolunca uyarı
- [x] Sözlükler: sesteş 302, diller arası 165, yalancı eş 122, yansıma 127, Arapça ses 93 (TDK GTS dökümüyle) · deyim 572, atasözü 339 (561'i TDK dökümünde var), Arapça kalıp söz 133 (hadis sıhhat notlu), vecize 121, İngilizce deyim 184 · etimoloji 2127 (Ar 1205, Fa 303, Batı 367, öz Türkçe 252; köken dili 1985'inde TDK ile uyumlu, 110'unda TDK dili notta; Arapça kök → Kur'an kökü bağlantısı) · sembolizm 691 (çiçek dili, hayvan, renk, sayı, motif, hat, geometri; web'de doğrulanmadı) · tarih-coğrafya 677 (padişah, halife, sahâbe, savaş, Türk devletleri, 81 il, coğrafya; 127 işaretli) → 119 sözlük, ~19.400 kayıt
- [x] Cinas mutasyonu (fil → feel, kuvet → kuvvet); F odak modu
- [x] 2. dalga: tarih-coğrafya TDV doğrulaması (110 doğrulandı, 31 düzeltme, 17 işaretli; padişah/halife 128 yıl tutuyor) · sembolizm TDV doğrulaması (102 kayıt güncellendi, 38 işaretli; Kur'an künyeleri yerel mealle tamam) · bilişim 809 (port, unix, git, regex, kısayol, ASCII, chmod, kavram) · edebiyat 555 (edebî sanat, aruz, nazım, terim, şair; çoğu "doğrulanmadı")
- [x] Hece mutasyonu (heceleme + aruz açık/kapalı), etimoloji köken dili ve deyimler TDK dökümüyle karşılaştırıldı, arka plana Besmele
- [x] Kur'an konu 338, kıssa 112, mesel 53, dua 70 (bütün künyeler yerel Diyanet meali ve Arapça metinle kontrol; 218'i elle okundu) → 136 sözlük, ~21.400 kayıt, sayfa ~0,4 sn
- [x] Temalar: Oto, Gün, Sepya, Gece, Kehribar (saf beyaz/siyah yok, sıcak tonlar, karanlıkta yumuşak vurgu); yardım penceresi kaydırılabilir
- [x] Tireli/kesmeli çok kelimeli anahtarlar (Ashâb-ı Kehf, Kur'an) bütün olarak eşleşir

## 10. tur — Tablo (CSV) çekmecesi (2026-11-20)
- [x] Altta "Tablo": `data/tablolar.js` (üretici `python3 research/csv-derle.py [csv ...]`, varsayılan ~/emlak/real_estate_app/process_data/sales_data.csv, 318k satır) çekmece açılınca yüklenir. Düz metin (büyük/küçük duyarsız) ya da `/regex/`, sütun süzgeci, 200'er satır, hücreye tık → seçili kutuya ekle. CSV değişince betiği yeniden çalıştır.
- [x] Çok terimli arama: boşlukla ayrılan terimlerin hepsi aynı satırda (sıra fark etmez), "tırnak içi" tek terim; I/İ/ı/i aynı sayılır. Sol araç ▦ Tabloda ara: seçili kutunun metni (ya da içinde seçili kısım) çekmecede aranır (`tabloAra(q)`)
- [x] Sınandı (headless): chen 3818, /^Newton,20(1[5-9])/ 6973, Buyer∋CHEN 2699; grep/csv ile aynı.

## 11. tur — Kamera: el hareketiyle kontrol (2026-11-21) — tasarım: claude.ai dokümanı "Mac El Hareketiyle Kontrol"
- [x] js/kamera.js + altta "✋ Kamera" düğmesi: getUserMedia + MediaPipe HandLandmarker 0.10.14 (jsdelivr + Google model; ağ gerekir, file:// sayfadan çalıştığı sınandı). Önizleme sağ üstte (aynalı, iskelet, bölge çizgileri, mod yazısı).
- [x] Bölge bazlı gezinme (aynalı kamera x'i): <0,22 sol araçlar · <0,68 tuval · <0,82 şifreler · sağ panel; histerezis 0,03; bölgeye girince ele en yakın düğmeye atlar, sonra dikey 0,045'lik hareket = bir düğme. Etkin olmayan (disabled) düğmeler atlanır; select = sıradaki seçenek.
- [x] Çimdik (başparmak–işaret / el boyu: <0,33 kapan, >0,5 aç) = tık; tuvalde mutlak eşleme, basılı çimdik = sürükleme (kement, kutu taşıma), iki hızlı çimdik = çift tık (kutu ekler). One Euro filtresi; el 0,5 sn görünmezse mod kapanır.
- [x] Sınandı (headless, sahte el noktalarıyla `kameraBesle`): bölgeye atlama, adımlama, + Metin tık, çift çimdik → kutu, sınırda titreme mod değiştirmiyor, el kaybı. Gerçek kamerayla kullanıcı denemedi.
- Bekleyen (kullanıcı 2026-11-21: "kamerayla kontrole ilerde devam edeceğiz"): gerçek kamerayla deneme, ardından ince ayar. Sonra (dokümandaki sıradaki adımlar, istenirse): eşikleri ince ayar, Photoshop gibi başka programlar için yerel macOS uygulaması, iPhone ikinci kamera.

- 12. tur (2026-11-21): Google araması, seçili kutunun metni (ya da içindeki seçili kısım) sağdaki tek pencerede ("km-google"), js/kolaylik.js `googleAra`. ⌥F düz · ⌥D anlam (tek kelime + "anlamı", öbek + "nedir") · ⌥S hepsi tırnakla · ⌥⇧S AROUND(10). Terim: çok satırlıysa satır, değilse kelime. (Önce Ctrl+G/H idi, kullanıcı ⌥'ye taşıttı; fn tarayıcıya ulaşmıyor.)

- 13. tur (2026-11-22): Araç çubukları küçüldü: semboller 11px, etiketler 8px, her iki yanda 3 sütun (panel 136px). js/duzen.js (en son yüklenir) düğmeleri renkli gruplara taşır. Sol: Temel · Sayı · Ses · Arapça·Kur'an · Harf oyunu · Çağrışım · Tarifler. Sağ: Sayısal kod · Klasik şifre · Alfabe. Gruba renk `--gc` ile verilir (sol kenar şeridi, başlık, hafif zemin). Grup başlığına tıklayınca daralır (eski kod kanvas.js'ten buraya taşındı). Yeni bir düğme `DUZEN` listesine eklenmezse "Diğer" grubuna düşer.

## Sonra yapılabilir
- **Kayıtları diske taşı** (kullanıcı 2026-11-22: "bir ara dediğin şekilde yapacağız"). Şu an her şey localStorage'da (js/proje.js `STORE`, kartlar `store.kartlar`, tema, kanvas `KAPALI`): tarayıcı verisi silinince gider, ~5 MB kota, yedek yok, file:// altında tüm yerel sayfalarla aynı depo. Plan: File System Access API (`showDirectoryPicker`), ilk açılışta bir kez klasör seçilir (ör. ~/kod-mutasyon/kayit/), tutamak IndexedDB'de saklanır. Her `save()` → `projeler.json` (yazma seyreltilerek), ayrıca günlük yedek `projeler-YYYY-MM-DD.json` (son N gün). localStorage önbellek olarak kalır, açılışta hangisi yeniyse o yüklenir. Arayüzde klasörün bağlı olduğunu gösteren küçük bir işaret. İzin yeniden istenirse "her ziyarette izin ver". Elenenler: yerel Python sunucusu (her açılışta başlatmak gerekir), yalnız `navigator.storage.persist()` (elle silmeye karşı korumaz). Kayıt klasörü .gitignore'a girmeli mi, kullanıcıya sorulacak.
- 5'ten az geçen 809 kök (ham sayılar: research/kok-sayilari-tum.json)
- Kaynağı bulunamayan 26 makamın (çoğu temel makam) kontrolü

### Kütüphane doğrulaması (2026-11-20)
- edebiyat.json: aruzda 14 kayıt doğrulandı, imâle ve azl kayıtları eklendi; 88 şair TDVİA ile doğrulandı. Ayrıntılar research/edebiyat-notlar.md'de.
- Sırada: sanat (31), nazım (58), terim (105), 19 şair, 16 aruz kaydı; kilim motifleri ve tarihcog işaretlileri.

## Git
- Depo: github.com/ozdenonurdalgic/kod-mutasyon (özel), dal main. `data/tablolar.js` .gitignore'da (46 MB, emlak verisi; `python3 research/csv-derle.py` üretir).

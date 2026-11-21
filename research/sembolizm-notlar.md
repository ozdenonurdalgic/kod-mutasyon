# sembolizm.json — notlar

691 kayıt, 7 kategori (t): cicekdili 103, hayvansembol 159, renksembol 68, sayisembol 128, motif 123, hatyazi 54, geometri 56.
Biçim: {"k","a","n","al","t"}. Kaynak metinler ve üretici betik oturum scratchpad'indeydi (build.py, kategori başına `k | a | n | al1; al2` satırları).

## Beyin fırtınası (özet)
- Tek kelime birçok gelenekte farklı anlam taşır; aynı kelime için ayrı satırlar açıldı ve anahtara gelenek parantezle eklendi: "kurt (Kur'an)", "7 (Türk)", "beyaz (Çin)".
- Sık görülen paralel: Türk yön-renk (kara=K, ak=B, kızıl=G, gök=D, sarı=merkez) ile Çin wuxing (siyah=K, beyaz=B, kırmızı=G, yeşil-mavi=D, sarı=merkez) neredeyse birebir örtüşüyor.
- Kur'an'daki hayvanlar ve sayılar sûre:âyet künyesiyle yazıldı; adını hayvandan alan sûreler: Bakara, En'âm, Nahl, Neml, Ankebût, Fîl, Âdiyât.
- Motifte üç alt grup var: Anadolu kilimi, Türk-İslam süsleme ve tezhip, ebru terimleri.

## Mevcut sözlüklerle çakışma
Tarot, rüya, kahve falı, astroloji, simya, Blissymbolics, emoji ve kultur.json "renk" (CSS renk adları) tekrarlanmadı. kultur.json yalnız hex/CSS adı verir, renksembol ise anlam verir. 12 hayvanlı takvim yalnız hayvan sembolü olarak anıldı.

## Kaynaklar
- TDV İslam Ansiklopedisi (islamansiklopedisi.org.tr): madde adları "n" alanında "TDVİA '...' md." diye anıldı.
- Kur'an künyeleri: sûre adı ve sûre:âyet.
- Viktorya çiçek dili: Kate Greenaway, *Language of Flowers* (1884).
- Osmanlı "selam": Lady Mary Wortley Montagu, Türkiye mektupları (16 Mart 1718 tarihli mektup).
- Türk mitolojisi ve yön-renk: Bahaeddin Ögel, *Türk Mitolojisi*; Kâşgarlı, *Dîvânu Lugâti't-Türk*; Reşîdüddîn, *Câmiu't-tevârîh*.
- Girih ve yarı-kristal: Lu & Steinhardt, Science 315 (2007). Platon katıları: *Timaios*. Pacioli, *De Divina Proportione* (1509).
- Kilim motifleri için Anadolu motif literatürü kullanıldı (Kültür Bakanlığı yayınları, Erbek). Yazar ve eser adı kesin değil, bu yüzden "doğrulanmadı" diye işaretlendi.

## Doğrulama durumu
- Bu turda web doğrulaması yapılmadı. Bilgiler model bilgisinden geldi. Künyesinden ya da ayrıntısından emin olunmayan 46 kayıtta "n" alanında "doğrulanmadı" yazıyor.
- TDVİA madde adları tahmine dayanıyor. Özellikle "Nergis", "Sünbül", "Bülbül", "Hümâ", "Müsennâ", "Mühr-i Süleyman" ve "Kartal" maddelerinin var olup olmadığı kontrol edilmeli.
- Hadis künyeleri (kitap ve bab) genel yer gösterir. Bab numaraları neşre göre değişebilir.
- Tartışmalı konular "n" alanında belirtildi: Reşad Halife'nin 19 iddiası, Elhamra'da 17 duvar kâğıdı grubunun hepsinin bulunduğu iddiası, Müezza rivayeti.

## Yapılacak
- Doğrulanmamış satırları TDVİA ve Greenaway metniyle tek tek karşılaştırmak (WebFetch).

## Düzeltmeler
Doğrulama turu (2026-11-20). Yedek: `sembolizm.dogrulama-oncesi.json`. 102 kaydın "n" alanı (6 kayıtta "a" da) değişti. "doğrulanmadı" içeren kayıt sayısı 46'dan 38'e indi: 13 kayıtta işaret kalktı, 5 kayıt yeni işaret aldı.
Kaynaklar: TDVİA (islamansiklopedisi.org.tr, WebFetch ile madde metni okundu; sitenin istek sınırı (429) dolunca son birkaç madde yalnız arama sonucundan kontrol edildi), Kur'an künyeleri `~/Kuran/meal/ceviriler/tr.diyanet.txt` ile, hadisler hadis sitelerindeki numaralarla.

### Var olmayan ya da yanlış adlı TDVİA maddeleri
- "Sünbül", "Nergis": çiçek maddesi yok (yalnız Sünbül Sinan, Sünbüliyye, Nergisî). Atıf kaldırıldı, işaret kaldı.
- "Kartal": madde yok. Çift başlı kartal için "Arma" md. (Anadolu Selçuklu arması). İşaret kalktı. "kartal (motif)" kaydına da eklendi.
- "Mağribî": madde yok. Bilgi "Kûfî" md.'de ("el-hattü'l-mağribî").
- "Levha": madde yok. Atıf "Hat" md.'ye çevrildi.
- "İcâzetnâme": madde yalnız "İcâzet"e yönlendiriyor. İmza izni bilgisi "Hattat" md.'de.
- "Çintemani": ayrı madde yok. "Kaftan" md. çintemani desenli kumaşı anıyor. Anlam istanbultarihi.ist "Motifler" yazısından alındı: güç, kuvvet, saltanat. Kayıttaki "nazardan korunma" anlamı kaynakta yok, kaldırıldı.
- "Kisve": madde bulunamadı. İşaretli bırakıldı.
- "Dört Kapı": TDVİA maddesi bulunamadı. Kavram Makâlât'a atfediliyor ("Sources of the Dört Kapı Concept", DOAJ). İşaret kalktı.
- "Âşûrâ": madde metnine ulaşılamadı. "Muharrem" md. 10 Muharrem/Kerbelâ bilgisini doğruluyor. Nûh rivayeti doğrulanamadı, kayıt işaret aldı.
- "Âyet" (6236): yerine Hitit İlahiyat Dergisi makalesi konuldu (Kûfeliler 6236).
- "Şerif" (yeşil sarık): "Ali Evlâdı" md.'ye göre yeşil sarık kuralı Hârûnürreşîd devrinde konmuş. "Memlükler dönemi uygulaması" ifadesi düzeltildi.
- Yazım düzeltmeleri: "Ebrû" → "Ebru", "Kat'ı" → "Katı'", "Murakka" → "Murakka'", "Rik'a" → "Rik'a (Osmanlı)", "Kıt'a" → "Kıt'a (hat)", "Hamdullah Efendi" → "Hamdullah Efendi, Şeyh", "Erbaîn" → "Erbaîn (tasavvuf)". Nesta'lik için atıf "Ta'lik" yerine "Nesta'lik" oldu.

### İçerik düzeltmeleri
- şikeste: "kırık ta'lik; İran divan yazısı" → nesta'likin 17. yy Safevî döneminde ortaya çıkan hızlı, kuralları kırılmış şekli (TDVİA "Nesta'lik").
- nesta'lik: Mîr Ali Tebrîzî'ye yapılan mucit atfı TDVİA'da tartışmalı. "Kurallara bağladı" diye düzeltildi.
- minyatür: "nakış" → "tasvir; sanatçısı nakkaş/musavvir".
- tarak (kilim): "temizlik, evlilik" → "koruma; doğum ve evlilik" (Erbek).
- elibelinde: kaynak olarak verilen "Erbek, Anadolu Motifleri (Kültür Bakanlığı)" yanlıştı. Doğrusu Erbek, *Kilim Catalogue No. 1* (May Selçuk A.Ş.). Erbek'e dayanan kilim kayıtlarına bu kaynak eklendi: koçboynuzu, bereket, göz, muska, hayat ağacı, yıldız, su yolu, bukağı, akrep, kurt ağzı, kurt izi, ejder, kuş, pıtrak, küpe, sandık, haç, çengel. Aracı kaynak Wikipedia "Kilim motifs" tablosu.
- örümcek (Sevr): "Müsned I, 348" → "Müsned, nr. 3251 (İbn Abbas)". Cilt-sayfa künyesi doğrulanamadı, numara doğrulandı.
- kertenkele: Buhârî, Ehâdîsü'l-enbiyâ 8, nr. 3359 (Ümmü Şerîk) doğrulandı.
- elif ölçüsü: TDVİA "İbn Mukle", nispetin daire esasına dayandığını söylüyor. Elif ayrıntısı işaret aldı.
- gubârî: "güvercin postası" ayrıntısı TDVİA'da yok, işaret aldı.
- hâtem: TDVİA "Mühr-i Süleyman" md.'de "hâtem-i Süleyman" altı köşeli yıldızdır. Kayıttaki "sekizgen" bilgisi işaretli kaldı.
- Darb-ı İmam: Lu & Steinhardt (Science 315, 1106-1110) doğrulandı. Yarı-kristal yorumuna Science 318'de yapılan itiraz nota eklendi.

### Doğrulanan, değişmeyen
- Kur'an'daki hayvan kayıtlarının bütün sûre:âyet künyeleri Diyanet mealinde kontrol edildi, hepsi doğru. Not: yerel dosyada bazı birleşik âyetler (ör. 16:68-69, 27:20-21, 74:50-51) aynı metinle tekrarlanıyor. Renk ve sayı kayıtlarındaki Kur'an künyeleri de doğru çıktı.
- TDVİA metniyle doğrulanan maddeler: Lâle, Gül, Bülbül, Hümâ, Burak, Geyikli Baba, Ali, Ebû Hüreyre, Kızılelma, Abbâsîler, Hat, Aklâm-ı Sitte, Sülüs, Celî, Muhakkak, Reyhânî, Tevkī', Rikā', Ta'lik, Dîvânî, Kûfî, Siyâkat, Gubârî, Tuğra, Hilye, İstif, Müsennâ, Meşk, Kalem, Âhar, Yâkūt, Kitâbe, Hâfız Osman, Rûmî, Hatâyî, Şemse, Tezhip, Ebru, Minyatür, Katı', Mukarnas, Mühr-i Süleyman, Ebü'l-Vefâ.
- Arama sonucundan doğrulananlar (sayfa metni okunamadı): İsnâaşeriyye, Erbaîn, Ebced, Bayrak, Kasvâ.

### Hâlâ doğrulanmamış
- Kilim: kervan, kurbağa, turna katarı, kocabaş, deve boynu, kuş gözü. Kültür ve Turizm Bakanlığı'nın bu motifleri anlatan bir yayınına ulaşılamadı. DergiPark PDF'leri bu ortamda okunamadı.
- Greenaway kayıtları: Gutenberg bakımdaydı, metin okunamadı.
- Diğer işaretliler: Kasvâ (Mescid ayrıntısı), koç (anlam), güvercin (Sevr), kumru, tavus, Müezza, Türk mitolojisi kayıtları (kuğu, kaz, ayı, 17 kat), beyaz (Emevî), siyah örtü, Kübreviyye renkleri, 12 (Bektaşi), istiridye-sedef, zülfikârî, vav levhası.

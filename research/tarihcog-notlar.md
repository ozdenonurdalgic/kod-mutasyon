# tarihcog.json — notlar

## Beyin fırtınası: yazınca zihne ne gelir?
- **Padişah adı** → sıra no, lakap (Fatih, Yavuz, Kanuni), saltanat yılları, en meşhur olay (1453, Çaldıran, Mohaç), eser (Selimiye, Sultanahmet), mahlas (Muhibbî, İlhâmî).
- **Halife** → hanedan (Râşid, Emevî, Abbâsî, Endülüs, Fâtımî, Memlûk), başkent (Şam, Bağdat, Kurtuba, Kahire), yaptığı şey (Bağdat'ı kurmak, Beytü'l-hikme).
- **Sahâbî** → lakap (Seyfullah, Fârûk, Zinnûreyn, Emînü'l-ümme), akrabalık, katıldığı savaş, şehit olduğu yer, bir hadis/ayetle ilgisi.
- **Savaş/antlaşma** → yıl (ad ↔ yıl iki yönlü çağrışım), taraflar, komutan, sonucu, meşhur söz.
- **Türk devleti** → kurucu, kuruluş-yıkılış, başkent, kalıcı miras (Orhun Yazıtları, Kutadgu Bilig, Tac Mahal).
- **İl** → plaka, yemek (baklava, kebap), ünlü kişi/türbe, doğal yer, lakap (Dadaşlar, Peygamberler şehri), eski ad (Ayıntab, Amid).
- **Coğrafi yer** → yükseklik/uzunluk, eski/yabancı ad (Halys, Ararat, Oxus), ilişkili olay veya ayet (Cûdî – Hûd 44, Hira – Alak 1-5).

## Biçim
`{"k","a","n","al","t"}`. `al` içinde sıra numarası yok ("I.", "II." gibi ifadeler derleme sırasında süzüldü). Savaşlarda `al` = yıl(lar).
Motordaki mevcut sözlükler tekrar edilmedi: plaka eşleşmesi yalnız `n` içinde; İbn Abbas `ilim.json`da âlim olarak bulunduğu için sahâbe listesine alınmadı.

## Kaynak ve doğrulama durumu (dürüst not)
- Veriler model bilgisiyle derlendi. `n` alanındaki "bkz. TDVİA '…'" bir **başvuru işaretidir**: o maddenin okunduğu anlamına gelmez.
- Web ile kontrol edilenler: Osman Gazi'nin ölümü 724/1324 (TDVİA "Osman I", vakfiyelere dayanarak), Kādisiye 15/636 (TDVİA "Kādisiye Savaşı").
- Emin olunamayan yıl ve ölçüler `n` içinde "doğrulanmadı" diye işaretlendi. Bunlar daha sonra TDVİA'dan tek tek kontrol edilmeli.
- Dağ yükseklikleri ve nehir uzunlukları kaynağa göre değişebilir.

## Kategori sayıları
padisah 54 (36 Osmanlı ve 18 Selçuklu), halife 40, sahabe 101, savas 108, turkdevlet 58, il 81, cografya 235. Toplam 677.


## Düzeltmeler

Doğrulama turu (Kasım 2026): "doğrulanmadı" işaretli kayıtlar ile padişah/halife saltanat yılları TDV İslâm Ansiklopedisi (madde sayfaları ve site içi arama) ile, coğrafi ölçüler Britannica, UNESCO, MTA, ÇŞB, Kültür ve Turizm Bakanlığı, Küre Ansiklopedisi ve Vikipedi ile kontrol edildi. Yedek: `tarihcog.dogrulama-oncesi.json`. Doğrulanamayan 17 kayıt işaretli bırakıldı.

Eski → yeni (`n` alanındaki ilgili parça):

- **Sa'd b. Ebû Vakkās**: ö. 674/675 (doğrulanmadı) → ö. 55/675 (54 ve 58 rivayetleri de var; TDVİA ile doğrulandı)
- **Ukayl b. Ebû Tâlib**: ö. 670'ler (doğrulanmadı) → ö. 60/680 (TDVİA ile doğrulandı, madde "Akīl b. Ebû Tâlib")
- **Sevde bint Zem'a**: ö. 674 (doğrulanmadı) → ö. 23/644, Medine (54/674 rivayeti TDVİA'da isabetli görülmez; TDVİA ile doğrulandı)
- **Bilâl-i Habeşî**: ö. 640'lar (doğrulanmadı) → ö. 20/641, muhtemelen Şam (TDVİA ile doğrulandı)
- **Enes b. Mâlik**: ö. 709/711 (doğrulanmadı) → ö. 93/711-12 (TDVİA ile doğrulandı)
- **Übey b. Kâ'b**: ö. 640'lar (doğrulanmadı) → ö. 33/654 [?] (rivayetler 19/640 ile 36/657 arasında; TDVİA ile doğrulandı)
- **Amr b. Âs**: ö. 663 (doğrulanmadı) → ö. 43/664 (TDVİA ile doğrulandı)
- **Ebû Eyyûb el-Ensârî**: ö. 672 (doğrulanmadı) → ö. 49/669 (başka tarihler de rivayet edilir; TDVİA ile doğrulandı)
- **Ümmü Süleym**: ö. 650'ler (doğrulanmadı) → ö. Hz. Osman döneminde (644–656), kesin tarih bilinmiyor (TDVİA ile doğrulandı)
- **Hassân b. Sâbit**: ö. 674 (doğrulanmadı) → ö. 60/680 [?] (40/660, 50/670, 54/674 rivayetleri de var; TDVİA ile doğrulandı)
- **Kâ'b b. Züheyr**: ö. 662 (doğrulanmadı) → ö. 24/645 [?] (26/647 ihtimali de anılır; TDVİA ile doğrulandı)
- **Hind bint Utbe**: ö. 635 (doğrulanmadı) → ö. 18/639'dan sonra (14/635 rivayeti de var; TDVİA ile doğrulandı)
- **Ümmü Eymen**: ö. 634 civarı (doğrulanmadı) → ö. 24/645 [?] (11/632 ve 23/644 rivayetleri de var; TDVİA ile doğrulandı)
- **Ümmü Hânî**: ö. 660'lar (doğrulanmadı) → ö. 50/670'ten sonra (TDVİA ile doğrulandı)
- **Abdullah b. Hüzâfe**: ö. 653 civarı (doğrulanmadı) → ö. 35/655-56, Mısır (TDVİA ile doğrulandı)
- **Karluk Yabguluğu**: 8.–9. yy (doğrulanmadı) → 766'da Kara-ordu merkezli devlet; 840'ta Karahanlılara dönüştü (TDVİA ile doğrulandı)
- **Hazar Kağanlığı**: 630'lar–965/969 (doğrulanmadı) → 630 (bağımsızlık) – 11. yy (965'te hakan Harezm'e sığındı, 968 Rus seferleri; TDVİA ile doğrulandı)
- **Suriye Selçukluları**: 1078–1117 (doğrulanmadı) → 1079–1117 (TDVİA "Selçuklular" ile doğrulandı)
- **Mengücekliler**: 1071/1080–1228 (doğrulanmadı) → Malazgirt (1071) sonrası – 625/1228 Erzincan kolu; Divriği kolunun sonu belirsiz, son kitâbe 650/1252 (TDVİA ile doğrulandı)
- **Selçuk Bey**: ö. 10. yy sonu (yıl doğrulanmadı) → ö. 397/1007 civarı (TDVİA "Selçuklular" ile doğrulandı)
- **Berkyaruk**: 1092/1094–1104 (doğrulanmadı) → 1092–1104 (485/1092 Rey'de sultan ilan edildi, ö. 498/1104; TDVİA "Selçuklular" ile doğrulandı)
- **II. Gıyaseddin Mesud**: 1284–1308 (aralıklı; doğrulanmadı) → 1284–1296, 1302–1308 (1282–1284 III. Keyhusrev ile müşterek; TDVİA "Selçuklular" ile doğrulandı)
- **Tendürek Dağı**: 3584 m (doğrulanmadı) → 3533 m (MTA verisi, basın; Vikipedi 3514 m)
- **Beyşehir Gölü**: 650 km² civarı (doğrulanmadı) → 656 km² (Türkçe kaynaklar ile doğrulandı)
- **Mississippi Nehri**: Missouri ile birlikte 6000 km üstü (doğrulanmadı) → Missouri–Red Rock ile birlikte 5971 km (Britannica)
- **Akhun Devleti**: 420–562 (doğrulanmadı) → kuruluş yılı kesin değil (350'lerden sonra) – 557'de Göktürk-Sâsânî ortak saldırısıyla yıkıldı (TDVİA "Türk" ile doğrulandı)
- **Çaka Beyliği**: 1081–1097 (doğrulanmadı) → 1081 sonrası – 488/1095 [?] (Anna Komnena 1097 verir; TDVİA 1095'i doğru sayar)
- **Zengîler**: 1127–1251 (doğrulanmadı) → 1127–1233 (TDVİA ile doğrulandı)
- **Akkoyunlu Devleti**: 1340'lar–1508 (doğrulanmadı) → 1340–1514 (TDVİA ile doğrulandı)
- **Hokand Hanlığı**: 1709/1710–1876 (doğrulanmadı) → 1710–1876 (TDVİA ile doğrulandı)
- **Karamanoğulları**: 1256–1487 (doğrulanmadı) → 1256–1474 (TDVİA "Karamanoğulları"; "Anadolu Beylikleri" maddesinde 1483 civarı)

# edebiyat.json — notlar

555 kayıt, 5 kategori (t): sanat 108, aruz 101, nazim 79, terim 117, sair 150.
Biçim: {"k","a","n","al","t"}. Kaynak metinler ve üretici betik oturum scratchpad'indeydi (build.py, kategori başına `k | a | n | al1; al2` satırları).

## Kaynak ve doğrulama
- TDV İslâm Ansiklopedisi maddeleri WebFetch ile okundu: Cinas, Tevriye, Leff ü Neşr, Hüsn-i Ta'lîl, Tecâhül-i Ârif, Telmih, İrsâl-i Mesel, İstiare, Teşbih, Mübalağa, Tarih Düşürme, Seci, Îhâm, İktibas, Kinaye, İstihdâm, Aruz. "n" alanında "TDV ..." yazan dizeler bu maddelerden birebir alındı.
- TDV'de "Tenâsüb", "Tıbâk", "Tevcih", "Rücû" maddelerinde tanım ya da örnek yoktu (yalnız göndermeler var).
- TDV dışından alınan ve kaynak yazılmayan dizeler çok bilinen metinlerden: İstiklâl Marşı, Gençliğe Hitabe, Fuzûlî'nin Su Kasidesi ve "Beni candan usandırdı" gazeli, Bâkî'nin Kanûnî Mersiyesi, Nedîm, Şeyh Gâlib, Nâbî, Yahya Kemal (Sessiz Gemi), Tanpınar, Nâzım Hikmet, Orhan Veli, Cahit Sıtkı, Âşık Veysel, Mevlid. Bunlar çevrim içi tek tek karşılaştırılmadı.
- "yaygın aktarım" notu olan dizelerde (Yûnus "Sordum sarı çiçeğe", Pir Sultan "Gelin canlar bir olalım", Mesîhî "Dinle bülbül") nüsha farkı olabilir.
- Örneği bulunamayan ya da doğrulanamayan kayıtların "n" alanında "doğrulanmadı" yazıyor (sanat 31, aruz 30, nazim 58, terim 105, sair 107). Terim ve nazım şekillerinde bu genellikle örnek dize konmadığı anlamına gelir. Tanım ve kafiye şemaları genel edebiyat bilgisine dayanır.
- sair: asıl ad, yüzyıl ve eser bilgileri genel bilgiye dayanır, TDV maddeleri tek tek açılmadı. Belirsiz asıl adlarda "rivayet" yazıyor (Pir Sultan: Haydar, Kaygusuz: Alâeddin Gaybî, Dadaloğlu: Veli). Melîhî'nin yüzyılı doğrulanmadı.
- aruz: zihaf adlarının (habn, kabz, kef, hazf, kasr, harb, harm, tayy, teş'îs) tanımları TDV "Aruz" maddesinde yoktu, bu yüzden "doğrulanmadı" diye işaretlendi. Kalıp örnek dizelerinin ölçüleri elle taranarak (takti) kontrol edildi.

## Motor için ipuçları
- Ses oyunu çekirdeği: cinas türleri (tam, mürekkeb, mefrûk, nâkıs, maklûb, musahhaf), seci, tarsî, aliterasyon, tunç ve cinaslı kafiye, kesik mani.
- Hafıza çekirdeği: aruz kalıpları (fâilâtün... gibi hecelerin ritmi), redif/kafiye, ebced ile tarih düşürme (harften sayıya).

## Doğrulama — TDVİA (Chrome üzerinden, 2026-11-20)
- Aruz: zihaf/illet kayıtları "Zihaf ve İllet"; med, vasl, uzun ünlü "İmâle (aruz)"; Fars bahirleri (karîb, cedîd, müşâkil) ve rubâînin 24 vezni "Arûz"; hezec kalıpları "Hezec" maddesiyle doğrulandı. Yeni kayıtlar: imâle, azl.
- Düzeltmeler: hazf ve kasr zihaf değil illet; teş'îs sonucu müşa''as (eski diğer ad meş'ûs kaldırıldı); Âşık Ömer 17-18. yy; Ruhsatî ve Recâizâde Ekrem 19-20. yy.
- Şairler: 88 kayıt TDVİA maddesiyle (vefat ve eser adları) doğrulandı; maddeler kayıt notunda adıyla anılıyor.
- Kalanlar: Sezai Karakoç, Sait Faik, Cemal Süreya, Yaşar Kemal, Aziz Nesin, Sabahattin Ali, Mahzunî, Neşet Ertaş (TDVİA'da madde yok), Bûsîrî, İmruülkays, Sâbit, Kaşgarlı Mahmud, Yûsuf Has Hâcib, Edib Ahmed, Dehhânî, Mercimek Ahmed, Hâkānî (bakılmadı).

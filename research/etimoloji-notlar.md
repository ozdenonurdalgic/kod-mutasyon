# Etimoloji sözlüğü — notlar

## Beyin fırtınası (kısa)
- Amaç: Türkçe kelimeden köken diline ve köke giden bir köprü. Arapça kökenlilerde kök, `kokler.v.json` ile aynı harf çevirisiyle yazıldı, tire eklendi (`rhm` → `r-h-m`). Böylece motor `al` içindeki "kök r-h-m" değerinin tirelerini atıp `kokler.v.json` `k` alanıyla doğrudan eşleyebilir.
- Harf çevirisi `kokler.v.json` ile aynı: ع/ء → `'`, ح/خ/ه → h, ث/س/ص → s, ذ/ز/ظ → z, د/ض → d, ط/ت → t, ق/ك → k, ج → c, ش → ş, غ → g, و → v, ي → y.
- Çağrışım yolları: (1) aynı kökü paylaşan kelimeler (kitap–kâtip–mektup–mektep, ilim–âlim–âlem–muallim); (2) anlamı kaymış kelimeler (temiz < tamyīz, şarkı < šarqī, hala < ḫāla, ihanet < ihāna, rüzgâr < rōzgār "zaman"); (3) karma oluşumlar (kütüphane = Ar. kutub + Fa. ḫāna, şamdan, nalbant, karargâh); (4) Batı alıntılarının içindeki Yunanca/Latince köken (telefon = tēle + phōnē); (5) Arapça aracılığıyla gelen Yunanca kelimeler (kanun < kanōn, namus < nomos, iklim < klima, defter < diphthera).
- Öz Türkçe bölümde Eski Türkçe biçim ve, biliniyorsa, eylem kökü verildi (bilge/bilgi < bil-, gelin < kel-, kardeş < karın+daş, yeşil < yaş).

## Biçim
`{"k","a","n","al","t"}`. Arapça kayıtlarda `al` = [Latin harf çevirisi, "kök x-y-z", Arapça yazım]. Farsçada [Latin harf çevirisi, Farsça yazım]. Batı kökenlilerde [kaynak kelime, dil]. Öz Türkçede [Eski Türkçe biçim, "kök ..."].

## Doğrulama durumu
- sozluk.gov.tr (TDK GTS API) bağlantıda zaman aşımına uğradı, nisanyansozluk.com 403 döndürdü. Bu yüzden bütün kayıtlar Claude'un bilgisine dayanıyor ve her kaydın `n` alanında "kaynakla karşılaştırılmadı" yazıyor.
- Arapça kökler `kokler.v.json` ile otomatik karşılaştırıldı: eşleşen kayıtların `n` alanına Kur'an kökü, anlamı ve geçiş sayısı eklendi. Eşleşmeyenlerde "kök kokler.v.json'da yok" yazıyor. Bu çoğu zaman kökün o dosyada bulunmadığı anlamına geliyor (ör. ṭ-l-b, ḥ-r-k, d-w-l); hata anlamına gelmiyor.
- Belirsiz etimolojiler bilerek dışarıda bırakıldı (ör. zengin, telaş, merak, neşe, vade, faiz, felaket, emniyet).
- Dört harfli kökler (tercüme, mütercim t-r-c-m; mühendis h-n-d-s) dört parça olarak yazıldı.
- Üretici betik geçici dizindeydi; veri `etimoloji.json` içinde. Sonradan TDK'ye erişilirse ilk iş olarak köken dili alanı (`lisan`) toplu olarak karşılaştırılmalı.

# deyim.json — notlar

## Beyin fırtınası (bir kelime yazılınca zihne gelen kalıp sözler)
- Vücut: göz → göz atmak, göz yummak, gözden düşmek; kulak → kulak asmamak, kulağına küpe olmak; el, ayak, baş, dil, ağız, burun, yüz, diş, yürek, gönül, can, kan.
- Hayvan: at → atı alan Üsküdar'ı geçti; kedi → kedi ciğere bakar gibi; deve → devede kulak; kurt, kuş, eşek, pire, yılan, tilki.
- Renk: kara → kara gün, ak akçe kara gün içindir; ak, sarı, mavi, yeşil.
- Sayı: kırk yılda bir, iki arada bir derede, dört gözle beklemek, yedi kat yabancı, bin dereden su getirmek.
- Yemek: ekmek, tuz, bal, yağ, süt, yoğurt, kabak, armut, üzüm, kahve.
- Doğa: su, ateş, taş, dağ, toprak, rüzgâr, yağmur, güneş, gök.
- Dinî kalıp: Allah → inşallah, maşallah, hasbunallah; sabır → innallâhe mea's-sâbirîn.

## Kaynak ve doğrulama
- sozluk.gov.tr bu ortamdan erişilemedi (curl sandbox'ta bağlantı kurmadı, WebFetch ECONNREFUSED verdi). Bu yüzden deyim ve atasözleri bilgiye dayanarak üretildi, tek tek çevrim içi doğrulanmadı. Bu durum her kaydın "n" alanında yazıyor.
- Yalnız çok bilinen kalıplar alındı. TDK'da bulunmayabilecek yeni kullanımların (yeşil ışık yakmak, beyaz yalan, toz pembe görmek, timsah gözyaşı...) "n" alanında "doğrulanmadı" yazıyor.
- arapcasoz: her kayıtta Arapça yazım ve kaynak var. Hadis olarak bilinen sözlerde sıhhat durumu belirtildi (sahih / hasen / zayıf / mevzu / hadis değil, söz). Ayet kaynaklı olanlarda sûre:ayet künyesi var.
- vecize: "nispet edilir" ile "eserinde geçer" ayrı tutuldu. Kaynağı belirsiz olanlarda "doğrulanmadı" yazıyor (ör. "Gel, gel, ne olursan ol" Mevlânâ'nın eserlerinde yoktur; "Yaratılanı severiz" Yunus Dîvânı'nda yoktur).

## Yeniden üretme
Ham veriler scratchpad'deki `|` ile ayrılmış metin dosyalarından build.py ile derlendi (geçici). Biçim: k|a|al1,al2|n.

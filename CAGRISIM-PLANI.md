# Çağrışım Düzeni — Beyin Fırtınası ve Plan (2026-11-20)

Amaç: Bir harf dizisi, sayı, sembol ya da kelime gördüğünde zihnin "bu bana neyi hatırlatıyor?" sorusuna
**birden çok kanaldan** cevap veren, cevapları **yakınlığa göre sıralayan** ve kullanıcıyı **zincirleme**
çağrışıma iten bir düzen.

## 1. Çağrışım kanalları (her biri ayrı bir "eşleşme türü")
Zihin çağrışımı tek yoldan kurmaz. Motor her kanalı ayrı arar, sonra puanla birleştirir.

| Kanal | Ne yakalar | Örnek | Durum |
|---|---|---|---|
| **Yazım (birebir)** | Anahtarın kendisi | `TBMM` → Meclis | var |
| **Parça** | Kelime içindeki 2–4 harflik dizi | `kitap` → KİT | var |
| **Ünsüz iskeleti** | Sesli harfsiz kök | `rahman` → r-h-m | var |
| **Benzer yazım** | Bir harf farkı | `Ankra` → Ankara | var |
| **Ses benzerliği (fonetik)** | Farklı yazılıp aynı okunan | `kuvvet / quvet`, `şık / chic`, `fil / feel` | **yeni** |
| **Kafiye** | Aynı sesle biten | `gül → bülbül, kül, gönül` | **yeni** |
| **Ses taklidi (Türkçe okunuşla İngilizce)** | `SIEYAR` ↔ `CAR` | Okunuş mutasyonunun tersi | **yeni** |
| **Sayı ↔ ses (Major sistemi)** | Rakam → ünsüz → kelime | `32 → m-n → "mana, mine"` | **yeni** |
| **Sayı ↔ anlam** | Ünlü sayılar, plaka, ebced | `19`, `1453`, `298` | var |
| **Sembol ↔ anlam** | ♄ ☌ ⚠ 🌙 | `♄` → Satürn/Zühal | genişleyecek |
| **Âyet / meal / okunuş** | Kur'an kanalı | `bismillah` → 1:1 | var |
| **Ters yön (anlamdan anahtara)** | "demir" yazınca `Fe` | Sözlük aramasında var | panelde **yeni** |
| **Görsel benzerlik** | Birbirine benzeyen harfler | `0/O`, `1/l/I`, `rn/m`, `5/S` | **yeni** |

## 2. Fonetik — en önemli kanal
- **IPA (Uluslararası Fonetik Alfabe)**: her sembol, Türkçe karşılık sesi ve örnek kelime → sözlük + "IPA" mutasyonu (metni yaklaşık IPA yazımına çevirir).
- **Ses anahtarı**: her kelime için "nasıl okunur" anahtarı (Türkçe + İngilizce kurallar: `ph→f`, `w→v`, `sh→ş`, `ch→ç`, `th→t`, `qu→kv`, `x→ks`, çift harf teklenir…). Aynı anahtarı paylaşanlar "ses" eşleşmesidir.
- **Kafiye anahtarı**: son sesli harften sona kadar olan kısım (`bülbül` → `ül`). Kısa kafiyeler çok sonuç verir, düşük puan alır.
- **Mnemonik**: Major sistemi (0=s/z, 1=t/d, 2=n, 3=m, 4=r, 5=l, 6=ş/c/ç, 7=k/g, 8=f/v, 9=p/b) — Türkçe ve İngilizce kanca kelimeler 00–99. Sayı yazınca kanca kelime, kelime yazınca sayısı çağrışır. Ayrıca hafıza teknikleri sözlüğü (hafıza sarayı, PAO, akrostiş …).
- **Fonetik alfabeler**: NATO (var), Türk fonetik (var), eski Alman/İtalyan/Rus yazım alfabeleri, Arap harflerinin Latin okunuşları.

## 3. Yeni sözlükler (alt ajanlarla araştırılacak)
| Grup | Sözlükler |
|---|---|
| **Ses** | IPA sembolleri; fonetik alfabeler (ülke ülke); Major sistemi kanca kelimeleri; hafıza teknikleri |
| **Semboller ve yorum** | Tarot (78 kart, düz/ters anlam); rüya tabiri sembolleri (geleneksel İslami kaynaklar: İbn Sîrîn'e nispet edilen, Nablusî); kahve falı sembolleri; astroloji (gezegen ♄, burç ♈, açı ☌, ev 1–12, okuma kuralları); simya sembolleri; "evrensel dil" (Blissymbolics çekirdek sembolleri, Esperanto ekleri, Solresol) |
| **Yön ve yol** | Türkiye trafik işaretleri (kodlarıyla: T-1 …); harita/kroki sembolleri; denizcilik sancak alfabesi (ICS); pusula ve yön bulma terimleri |
| **Matematik** | Kavramlar ve gösterimler (∀, ∃, iff, s.t., QED, gcd/obeb …); simetri grupları (17 duvar kâğıdı, 7 friz, nokta grupları); geometri ve sayı kuramı terimleri |
| **Mühendislik** | Optimizasyon kısaltmaları (LP, MILP, KKT, SGD, ADMM …); endüstri mühendisliği (OEE, SMED, MRP, EOQ, JIT, TPM …) |
| **Bilim** | Biyoloji ve tıp kısaltmaları (DNA, ATP, PCR, BMI …) |
| **Para** | Para sembolleri (₺ $ € £ ¥ …), kripto paralar, tarihî paralar (akçe, kuruş, dinar, dirhem …) |

> Not: Fal/tabir/astroloji sözlükleri "geleneksel yorum" etiketiyle, kültürel çağrışım kaynağı olarak eklenir; doğruluk iddiası taşımaz.

## 4. Sıralama (yakınlık) — mevcut puanın genişlemesi
- Her kanalın taban puanı (birebir > ses > ünsüz > kafiye > parça).
- **Bağlam**: kutudaki diğer kelimeler aynı sözlüğe düşüyorsa o sözlük öne çıkar (metinde `Fe Cu Zn` varsa "Elementler" ağırlık kazanır).
- **Kullanıcı tercihi**: tıklanan çağrışımların sözlüğü projeye "ilgi" olarak yazılır, sonraki aramalarda hafif öne alınır.
- **Çeşitlilik**: "En yakın" listesinde aynı sözlükten en çok 3 sonuç; böylece farklı kanallar görünür.

## 5. Kanvas ve araç kutuları (Photoshop mantığı)
- **Matris**: N×M metin kutusu ızgarası (ör. 3×3) — satır/sütun başlıkları; bir satıra ya da sütuna toplu işlem.
- **Çoklu seçim**: Shift + tık ve sürükle-seç (kement); seçilen bütün kutulara aynı işlem tek geçmiş adımıyla.
- **Hizala / dağıt** araç kutusu (sol, orta, sağ; eşit aralık).
- **Yakınlaştır / kaydır** (⌘+ / ⌘−, boşlukla sürükle).
- **Kutu rengi** (renk paleti, swatches) — çağrışım türüne göre otomatik renk de olabilir.
- **Araç kutusu modları**: Taşı (V), Metin (T), El (H), Seç (M).
- **Paneller**: daraltılabilir gruplar; "Kutular" paneli (katmanlar gibi listede bütün kutular).
- **Seçenekler çubuğu**: seçili aracın ayarları üstte (Photoshop'taki options bar).

## 6. Uygulama sırası
1. Ajanlar: 9 araştırma ajanı paralel (sözlükler).
2. Ben: ses anahtarı + kafiye + görsel benzerlik + Major sistemi + ters yön + bağlam/çeşitlilik puanı.
3. Ben: kanvas — çoklu seçim, toplu işlem, Matris, hizala, yakınlaştırma, renk.
4. Derleme, sınama, PLAN.md güncellemesi.

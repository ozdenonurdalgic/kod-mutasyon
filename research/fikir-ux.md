# Kod Mutasyon — Çağrışım Yaptıran Düzen: UX Beyin Fırtınası (2026-11-19)

Okunan: index.html, js/app.js, motor.js, cagrisim.js, kanvas.js, kolaylik.js, sozluk.js, proje.js, CAGRISIM-PLANI.md, PLAN.md.
Zorluk: S = birkaç saat, M = bir gün, L = birkaç gün.

## 1. Özellik önerileri (önceliğe göre)

### 1. Çağrışım haritası (radyal dallar) — M
- **Ne yapar:** "✺ Harita" düğmesi seçili kutunun `enYakin(cagrisimlar(text), 8)` sonuçlarını kutunun çevresine, açıyla yayılmış 8 çocuk kutu olarak dizer. Her çocuk kutuya bir kayıt düşer: anahtar + anlam. Bir çocukta tekrar basınca ikinci halka açılır.
- **Neden:** Panel listesi tek boyutlu. Zihin çağrışımı ağ olarak kurar. Kanvas üzerinde görünen ağ, hafızada mekânsal bir iz bırakır.
- **Nereye:** motor.js içinde `toolButton("✺","Harita",…)`. `childOf` fonksiyonuna konum parametresi eklenir (`childOf(p, label, icon, pos)`), yeni yardımcı `radyalKonum(p, k, n, r)`. Çizgileri mevcut `drawLinks` zaten çizer. Kanal bilgisi için 2. maddeye bakın.

### 2. Bağlantılara kanal etiketi — S
- **Ne yapar:** Çocuk kutuya `b.link = {kind, d: d.id, tok}` yazılır (örneğin "ses · Fonetik"). `drawLinks` çizginin ortasına küçük bir `<text>` koyar. Çizginin rengi kanala göre değişir (ses = mavi, ebced = altın, ünsüz = yeşil…).
- **Neden:** "Neden bu iki şey bağlı?" sorusunun cevabı çizginin üstünde durur. Mnemonik, bağın türünü hatırlamaktan güç alır.
- **Nereye:** motor.js `drawLinks`, `childOf`. cagrisim.js `hitEl` (⌥ + tık dalı). Kalıcı olması için proje.js `snapshot` ve app.js `buildBox` içinde `link` alanı.

### 3. Köprü: iki kutunun ortak çağrışımı — M
- **Ne yapar:** Tam 2 kutu seçiliyken (`targets().length === 2`) panelin en üstünde "Köprü" bölümü açılır. İçinde ortak kayıtlar (`d.id|i` kesişimi), aynı ebced/Major sayısı, aynı ses/kafiye anahtarı, aynı Kur'an kökü bulunur. Şu an çoklu seçimde metinler yalnızca birleştiriliyor (cagrisim.js:219).
- **Neden:** Uzak iki kavramı bağlayan ara halkayı bulmak, yaratıcı çağrışımın ve "bağlantı" mnemoniğinin özü (ör. "gül" ile "Fe" arasında ortak noktalar).
- **Nereye:** cagrisim.js içinde yeni `kopru(a, b)` fonksiyonu (iki `cagrisimlar` sonucunun kesişimi ve `sesAnahtari`, `kafiyeAnahtari`, `majorSayi` karşılaştırması). `updateCagrisim` içinde `cok && ts.length === 2` dalı.

### 4. Sayı → kelime üretici (ters Major) — M
- **Ne yapar:** Kutuda sayı varsa (1453) INDEX anahtarları arasından `majorSayi(k) === "1453"` olanlar bulunur. Ayrıca bölünmüş hâlleri de bulunur: 14|53, 1|453. Sonuçlar "Major kancası" grubunda gösterilir. Şu an yalnızca kelime → sayı yönü ve 2–4 haneli doğrudan eşleşme var (cagrisim.js:160-165).
- **Neden:** Major sisteminin asıl kullanımı sayıyı ezberlenebilir bir kelimeye/sahneye çevirmek. Mühendis kullanıcı için sabitler, tarihler ve âyet numaraları buna uygun.
- **Nereye:** cagrisim.js, `SES`/`KAFIYE` döngüsünün yanında `MAJORK` haritası (anahtar → kelimeler). `cagrisimlar` içinde sayı kelimeleri için yeni dal. Bölmeler için küçük bir DP (en çok 3 parça).

### 5. Panelde klavyeyle gezinme — S
- **Ne yapar:** Çağrışım sekmesinde ↑/↓ ile sonuçlar arasında gezilir. Enter anahtarı ekler, ⇧Enter anlamı ekler, ⌥Enter yeni dal açar, → tuşu o sonucun kendi çağrışımına iner.
- **Neden:** Fare/odak dengesini bozmadan hızlı çağrışım akışı sağlar. Düşünce akışı kesilmez.
- **Nereye:** cagrisim.js `hitEl` (her `.hit` elemanına `data-idx` ve davranış fonksiyonu). kolaylik.js keydown dinleyicisine `activeTab === "cag"` dalı.

### 6. Seçili kısmı çağrışımla değiştir — S
- **Ne yapar:** Kutuda bir kısım seçiliyken sonuca tıklanırsa o kısım çağrışımla değiştirilir. Şu an çağrışım metnin sonuna ekleniyor.
- **Neden:** "Bu hece bana X'i hatırlatıyor" diyerek kelimeyi parça parça mnemonik cümleye dönüştürmeyi sağlar (ör. "kitap" → "KİT + ap").
- **Nereye:** motor.js `insertText(t, range)`. cagrisim.js `hitEl`, `hasSel` durumunda `[selectionStart, selectionEnd]` değerini geçer.

### 7. Sesli okuma (speechSynthesis) — S
- **Ne yapar:** Her sonuçta ve kutuda 🔊 düğmesi olur. Dil, metne göre seçilir: Arapça harf varsa `ar-SA`, `sesAnahtari` İngilizce kuralına düşüyorsa `en-US`, yoksa `tr-TR`. "Ses" kanalı sonuçlarında iki kelime art arda okunur (philosophy / filozofi).
- **Neden:** Fonetik çağrışımı kulakla doğrulatır. İşitsel iz, ezberi güçlendirir.
- **Nereye:** Yeni küçük yardımcı `oku(text)` (kolaylik.js). cagrisim.js `hitEl` içine düğme. app.js `buildBox` içinde `.copy` yanına `.say` düğmesi. file:// altında çalışır, ağ istemez.

### 8. Kanal renkleri ve kanal süzgeci — S
- **Ne yapar:** `em` puan rozetinin yanına renkli kanal noktası konur. Çip çubuğuna kanal çipleri eklenir (ses, kafiye, ünsüz, ebced, meal…). Gizlenen kanallar `store.cagKanalGizli` içinde tutulur.
- **Neden:** Kullanıcı o an "sesçe mi, anlamca mı?" düşünüyorsa gürültü azalır. Renk, kanalın kendisini de hatırlatır.
- **Nereye:** cagrisim.js `updateCagrisim` (bar oluşturma ve `gs` süzme), index.html CSS `.hit[data-kind]`.

### 9. Süzgeç ön ayarları — S
- **Ne yapar:** Çip çubuğunun başında "Fonetik / İslami / Mühendis / Semboller / Hepsi" düğmeleri olur. Her biri `GRUPLAR` üzerinden `store.cagGizli` ve kanal süzgecini tek tıkla ayarlar.
- **Neden:** 91 sözlüğü tek tek açıp kapatmak zahmetli. Bağlam değişince tek tıkla mod değiştirilir.
- **Nereye:** cagrisim.js `updateCagrisim`, sozluk.js `GRUPLAR` (yeni `ONAYAR` sabiti).

### 10. Çağrışım zinciri / iz (breadcrumb) — M
- **Ne yapar:** Panelden yapılan her ekleme ya da dal açma `b.iz` içine eklenir. Panel başlığının altında "gül → bülbül → kafes → …" izi gösterilir. İzdeki bir halkaya tıklanınca o adımın kutusuna/geçmişine dönülür. "İzi kutuya yaz" seçeneği zinciri tek metin yapar.
- **Neden:** Çağrışım zinciri, hikâye (link) mnemoniğinin ham maddesi. Kaybolursa yeniden kurulamaz.
- **Nereye:** cagrisim.js `hitEl` ve `ctitle` çevresi. motor.js `Zincir` düğmesi de aynı izi yazar. Kalıcılık için proje.js `snapshot`.

### 11. "İlham" düğmesi — S
- **Ne yapar:** Seçili kutu için `cagrisimlar` sonucunun ilk 8'i dışındaki, puanı orta düzeyde olan ama farklı sözlükten gelen bir sonuç kart olarak sunulur. Kutu yoksa `store.ilgi` ağırlıklı rastgele bir kayıt gelir.
- **Neden:** "En yakın" listesi hep aynı şeyleri gösterir. Biraz uzak çağrışım yaratıcılığı tetikler.
- **Nereye:** motor.js `toolButton("✦","İlham",…)` ve `enYakin` fonksiyonuna `atla` parametresi.

### 12. Puan açıklaması — S
- **Ne yapar:** `skor` toplam yerine parçaları da döndürür (kanal 40, uzunluk 18, kapsama 20, ana anahtar 10…). Rozetin ipucunda "neden yakın" yazar.
- **Neden:** Kullanıcı eşleşmenin mantığını görür ("ses benzerliği + kelime başı"). Çağrışım kuralını öğrenir ve aynı kuralı kendisi uygulamaya başlar.
- **Nereye:** cagrisim.js `skor` (isteğe bağlı `parcalar` dizisi), `hitEl` içindeki `e.title`.

### 13. Mnemonik kart + aralıklı tekrar (Leitner) — L
- **Ne yapar:** Kutuda "Kart yap" seçeneği olur: ön yüz kutunun metni, arka yüz bağlı çağrışımlar ve kanal etiketleri. "Tekrar" çekmecesi (dock) vadesi gelen kartları gösterir. Bildim/Bilemedim ile kart Leitner'in 5 kutusu arasında yer değiştirir. Veriler `store.kartlar` içinde tutulur: `{boxId, kutu, vade}`.
- **Neden:** Çağrışımı kurmak işin yarısı. Kalıcı olması için tekrar gerekir.
- **Nereye:** sozluk.js `makeDrawer("Tekrar", …)`, yeni bir js/kart.js dosyası, proje.js `store`.

### 14. Hafıza sarayı modu — L
- **Ne yapar:** Kanvasa "oda" bölgeleri (loci) çizilir. Hazır şablonlar olur: ev odaları, 1–10 Türk fonetik yer adları, 114 sûre. Odaya bırakılan kutuya `b.locus` atanır. "Gezin" modunda odalar sırayla odaklanır, kutu sesli okunur (7. madde).
- **Neden:** Loci yöntemi en güçlü mnemonik araç. Kanvas zaten mekânsal olduğu için uygulamaya doğal olarak oturur.
- **Nereye:** kanvas.js (yeni `#odalar` katmanı, `layer` içinde `linksEl` gibi), app.js `drag` bırakma anında oda tespiti, proje.js `snapshot` içine `odalar`.

### 15. Kutular paneli (katmanlar) — M
- **Ne yapar:** Sağ panelde üçüncü sekme olur: "Kutular". Ebeveyn ağacı girintili listelenir. Her satırda renk, ad ve ilk 30 karakter bulunur. Tıklayınca kutu seçilir ve görünür alana kaydırılır. Çift tıklayınca kutunun adı değiştirilir (şu an ad değiştirilemiyor ve kaydedilmiyor, bkz. sorun 3).
- **Neden:** Kutu sayısı arttığında harita kaybolur. Adlandırılmış kutu, kendi başına bir hatırlama ipucu olur.
- **Nereye:** index.html `.tabs` (yeni `data-tab="kutu"`), cagrisim.js sekme döngüsü, yeni `renderKutular` fonksiyonu (`hooks.render`).

### 16. Matristen akrostiş okuma — S
- **Ne yapar:** Matris seçiliyken optbar'da "Baş harfler: satır / sütun / köşegen" düğmeleri olur. Hücrelerin baş harfleri birleştirilir, yeni kutuya yazılır ve otomatik çağrışımla aranır. Tersi de olur: kelimeyi harflerine bölüp her harfi bir hücreye yazan "Akrostiş aç" düğmesi.
- **Neden:** Akrostiş klasik bir mnemoniktir. Matris altyapısı (`b.grid.r/c`) hazır.
- **Nereye:** kanvas.js içinde `matrisSec` yanına `matrisOku(axis)` ve `akrostisAc()`.

### 17. Önizleme (hover ghost) — S
- **Ne yapar:** Bir sonucun üzerine gelince kutuda eklemenin sonucu soluk gösterilir (CSS ile ya da `ta.placeholder`/üst katman ile). Ayrılınca geri alınır. Geçmişe kayıt yapılmaz.
- **Neden:** Kullanıcı denemeden "bu yakışıyor mu?" sorusunu görerek cevaplar. Kararsızlık azalır.
- **Nereye:** cagrisim.js `hitEl` (`mouseenter`/`mouseleave`), app.js `.box` içine `.ghost` öğesi.

### 18. Yıldızlı çağrışımlar — S
- **Ne yapar:** Sonuçta ☆ işareti olur. Yıldızlanan kayıt aynı token için hep en üstte çıkar ve "Yıldızlı" listesinde toplanır (`store.yildiz`: `tok → [d.id|i]`).
- **Neden:** Kişisel çağrışım, sözlükten gelen genel çağrışımdan daha iyi hatırlanır.
- **Nereye:** cagrisim.js `skor` (+20 kişisel puan), `hitEl`.

### 19. Araç modları: V taşı, H el, T metin — S
- **Ne yapar:** Kanvas için mod düğmeleri ve kısayolları eklenir. H modunda boşluk tuşu olmadan kaydırma yapılır. T modunda tek tıkla kutu açılır. V modu mevcut davranıştır.
- **Neden:** Harita büyüdükçe kaydırma ve ekleme sıklaşır. Tek elle akış sağlar.
- **Nereye:** kanvas.js (yeni `arac` değişkeni ve optbar düğmeleri), app.js kanvas `mousedown` (`panReady || arac === "H"`).

### 20. Mini harita — M
- **Ne yapar:** Kanvasın sağ alt köşesinde küçük bir SVG olur. Kutular renkli dikdörtgenler, görünür alan bir çerçeve olarak çizilir. Tıklayınca o bölgeye gidilir.
- **Neden:** Hafıza sarayı ve çağrışım haritası genişlediğinde "nerede neyi bıraktım" duygusunu korur.
- **Nereye:** kanvas.js (`hooks.render`, `hooks.drag`, `canvas` scroll olayı).

### 21. Odak modu — S
- **Ne yapar:** F tuşu sol/sağ çubukları gizler. Seçili kutu büyür, çağrışım paneli kutunun yanında yüzen bir kart olarak açılır.
- **Neden:** Az uyaran ortamında tek kelimeye yoğunlaşmak derin çağrışımı kolaylaştırır.
- **Nereye:** index.html CSS `.app.odak`, kolaylik.js keydown.

### 22. "Daha fazla" sonuçları açma — S
- **Ne yapar:** "… N tane daha" satırı tıklanınca o grubun tamamını açar.
- **Nereye:** cagrisim.js:280-281.

## 2. Kodda görülen sorunlar

1. **Kayıt sessizce başarısız olabiliyor**: proje.js:15 `try { localStorage.setItem… } catch {}`. Bütün projeler ve geçmişin tamamı tek anahtarda tutuluyor. 5 MB sınırı aşılınca kayıt durur ve kullanıcıya hiçbir uyarı gösterilmez. Hata olduğunda `toast` ile uyarı verilmeli, ⤓ yedeği önerilmeli.
2. **Her render'da tam kayıt ve tam çağrışım hesabı**: app.js:245 `render()` her çağrıda `save()` yapıyor (bütün store `JSON.stringify` ediliyor). cagrisim.js:284 her render'da `updateCagrisim` panelin tamamını yeniden kuruyor. Benzer yazım döngüsü (cagrisim.js:142) bilinmeyen her kelime için bütün INDEX anahtarlarını tarıyor. Renk, hizalama ve geçmiş tıklamalarında boşa iş yapılıyor ve panelin kaydırma konumu sıfırlanıyor. Çözüm: metin aynıysa `cagrisimlar` sonucu önbellekten gelsin.
3. **Kutu adı kaydedilmiyor ve değiştirilemiyor**: app.js:89 `name: "Metin " + id` sabit atanıyor, proje.js:8 `snapshot` adı yazmıyor. Kutu adı bir mnemonik ipucu olarak kullanılamıyor.
4. **Seçili kısımla çalışırken ekleme sona gidiyor**: motor.js:13-14 `insertText` metni hep sona ekliyor. cagrisim.js:217-219 seçili kısmı arıyor, ama sonuca tıklanınca seçim kayboluyor ve panel bütün metne dönüyor.
5. **Yakınlaştırmada N kısayolu kutuyu yanlış yere açıyor**: kolaylik.js:156 `canvas.scrollLeft/scrollTop` değerini `zoom`'a bölmeden kullanıyor. Sol araç çubuğundaki "+" düğmesi ise doğru olan `viewOrigin()` fonksiyonunu kullanıyor (app.js:307). Bu yüzden 2× yakınlaştırmada kutu görünür alanın dışında açılıyor.
6. **Tek tuşla kaza riski**: kolaylik.js:191 Backspace, odak kutudan çıkınca (Esc ile çıkıldıktan sonra) seçili bütün kutuları siliyor. kanvas.js:137 `M` tek basışta 9 kutu açıyor. Geri alınabiliyor ama kafa karıştırıcı. Backspace silmemeli, yalnız Delete silmeli; M için ⇧M kullanılabilir.
7. **Genel geçmiş işaretçisi tutarsız**: app.js:237-241 `jumpBox` ve kolaylik.js:161 çoklu geri alma yalnız `b.ptr` değerini değiştiriyor, `gptr` güncellenmiyor. Kanvasa tıklayınca genel geçmişte "aktif" satır gerçek durumu göstermiyor.
8. **Zincir kurulamazsa geçmiş kirleniyor**: motor.js:69-70 başarısız halka için önce çocuk kutu kuruluyor, sonra "Silindi" kaydı ekleniyor. Her denemede geçmişe iki gereksiz satır düşüyor. Çocuk, uygulanabilirlik denendikten sonra kurulmalı.
9. **Çoklu seçimden Shift ile çıkarma yalnız kenardan çalışıyor**: app.js:105 `e.target === el` koşulu var. Kutunun büyük bölümünü kaplayan textarea'ya Shift + tıklandığında kutu seçimden çıkmıyor.
10. **"… N tane daha" tıklanamıyor**: cagrisim.js:280-281. Ayrıca çok kelimeli metinde gruplar 80 ile sınırlı (cagrisim.js:182) ve bu sınır kullanıcıya hiç söylenmiyor.

## 3. İlk uygulanacak 6 (en çok değer, en az risk)

0. **Ön koşul (S):** `cagrisimlar` için metin anahtarlı önbellek ve panelin kaydırma konumunun korunması (sorun 2). Harita ve köprü bu fonksiyonu sık çağıracak.
1. **Çağrışım haritası + bağlantı etiketi** (madde 1+2): mevcut `childOf` ve `drawLinks` fonksiyonları üzerine kurulur. En görünür kazanç budur.
2. **Köprü** (madde 3): yalnızca okuma yapar, veriye dokunmaz. Risk düşük, çağrışım değeri yüksek.
3. **Sesli okuma** (madde 7): bağımsız, birkaç satır. Fonetik kanalı kulakla doğrular.
4. **Ters Major (sayı → kelime)** (madde 4): yalnız cagrisim.js içinde yapılır. Mnemoniğin çekirdeğidir.
5. **Panelde klavyeyle gezinme + seçili kısmı değiştirme** (madde 5+6, sorun 4): akışı hızlandırır ve var olan bir sorunu kapatır.
6. **Kanal renkleri, kanal süzgeci ve ön ayarlar** (madde 8+9): yalnızca görünüm ve süzgeç değişikliğidir. Veri yapısı değişmez.

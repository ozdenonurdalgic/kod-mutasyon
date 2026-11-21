#!/usr/bin/env python3
"""CSV dosyalarını Kod Mutasyon'un okuyabileceği JS dosyasına çevirir (file:// sayfası CSV'yi doğrudan okuyamaz).

Kullanım: python3 research/csv-derle.py [csv ...]
Argüman verilmezse KAYNAKLAR listesi kullanılır. Çıktı: data/tablolar.js (çekmece açılınca yüklenir).
CSV değişince yeniden çalıştır.
"""
import json, os, sys, time

KAYNAKLAR = [os.path.expanduser("~/emlak/real_estate_app/process_data/sales_data.csv")]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "tablolar.js")

yollar = sys.argv[1:] or KAYNAKLAR
parcalar = ["window.TABLOLAR = [];"]
for yol in yollar:
    yol = os.path.abspath(os.path.expanduser(yol))
    with open(yol, encoding="utf-8-sig", newline="") as f:
        metin = f.read()
    ad = os.path.basename(yol)
    tarih = time.strftime("%Y-%m-%d %H:%M", time.localtime(os.path.getmtime(yol)))
    parcalar.append("TABLOLAR.push({ ad: %s, yol: %s, tarih: %s, metin: %s });" % (
        json.dumps(ad), json.dumps(yol), json.dumps(tarih), json.dumps(metin, ensure_ascii=False)))
    print(f"{ad}: {metin.count(chr(10))} satır, {len(metin) / 1e6:.1f} MB")
with open(OUT, "w", encoding="utf-8") as f:
    f.write("\n".join(parcalar) + "\n")
print("→", os.path.normpath(OUT))

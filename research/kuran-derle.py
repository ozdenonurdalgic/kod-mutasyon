# Yerel Kur'an metinleri → data/kuran.js  (çalıştır: python3 research/kuran-derle.py)
# Arapça: ~/islami ogrenme/ezber-uygulamasi/arac/arapca.txt (Tanzil)
# Meal: Diyanet, okunuş: Tanzil transliteration — ~/Kuran/meal/ceviriler
import json, os
H = os.path.expanduser('~')
def oku(p):
    d = {}
    for line in open(p, encoding='utf-8'):
        if line.startswith('#') or '|' not in line: continue
        s, a, t = line.rstrip('\n').split('|', 2)
        d[(int(s), int(a))] = t
    return d
ar = oku(H + '/islami ogrenme/ezber-uygulamasi/arac/arapca.txt')
meal = oku(H + '/Kuran/meal/ceviriler/tr.diyanet.txt')
okn = oku(H + '/Kuran/meal/ceviriler/tr.transliteration.txt')
assert len(ar) == 6236 and len(meal) == 6236 and len(okn) == 6236, (len(ar), len(meal), len(okn))
sures = sorted({s for s, _ in ar})
K = {k: [[d[(s, a)] for a in range(1, 1 + max(x for (y, x) in d if y == s))] for s in sures] for k, d in
     [('ar', ar), ('meal', meal), ('okunus', okn)]}
out = '// Kaynak: Tanzil Kur\'an metni ve okunuşu (tanzil.net), Diyanet İşleri Başkanlığı meali. Yerel dosyalardan derlendi.\n'
out += 'window.KURAN = ' + json.dumps(K, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'kuran.js'), 'w', encoding='utf-8').write(out)
print('sûre', len(sures), 'âyet', sum(len(x) for x in K['ar']), 'bayt', len(out.encode()))

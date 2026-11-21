# research/*.json → data/arastirma.js  (çalıştır: python3 research/derle.py)
# Doğrulanmış sürüm (*.v.json) varsa onu kullanır.
import json, os, re
D = os.path.dirname(os.path.abspath(__file__))

def oku(ad):
    v = os.path.join(D, ad.replace('.json', '.v.json'))
    p = v if os.path.exists(v) else os.path.join(D, ad)
    return json.load(open(p)) if os.path.exists(p) else []

def tekil(rows):
    seen, out = set(), []
    for r in rows:
        if (r[0], r[1]) in seen: continue
        seen.add((r[0], r[1])); out.append(r)
    return out

kis = oku('kisaltma-A-H.json') + oku('kisaltma-I-Q.json') + oku('kisaltma-R-Z.json') + oku('kisaltma-uzun.json')
kok = oku('kokler.json') + oku('kokler-nadir-1.json') + oku('kokler-nadir-2.json')
# TDK kontrolünde çıkarılan örnekler gösterilmez ama arama için takma ad olarak kalır (mübin → b-y-n)
_eski = {(e['k'], e['ar']): e.get('ornek', '') for e in (json.load(open(os.path.join(D, 'kokler.v.tdk-oncesi.json')))
         if os.path.exists(os.path.join(D, 'kokler.v.tdk-oncesi.json')) else [])}
for e in kok: e['_eski'] = [w.strip() for w in _eski.get((e['k'], e['ar']), '').split(',') if w.strip()]
sozluk = [
    ("kok", "Kur'an kökleri", [[e['k'], e.get('a') or '(anlamı bulunamadı)',
        " · ".join(x for x in [e.get('ar', ''), (str(e['n']) + " kez") if e.get('n') else "", e.get('ornek', '')] if x),
        list(dict.fromkeys([e.get('ar', '').replace(' ', ''), e['k'].replace("'", "")] + [w.strip() for w in e.get('ornek', '').split(',') if w.strip()] + e.get('_eski', [])))] for e in kok]),
    ("kisaltma", "Kısaltmalar", tekil([[e['k'], e['a'], e.get('n', ''), []] for e in kis])),
    ("ulke", "Ülke kodları", [[e['k'], e['a'], e['k3'] + ' · ' + e['n'], [e['k3'], e['a']]] for e in oku('ulke.json')]),
    ("para", "Para birimleri", [[e['k'], e['a'], e.get('n', ''), [e['a']]] for e in oku('para.json')]),
    ("dil", "Dil kodları", [[e['k'], e['a'], e.get('n', ''), [e['a']]] for e in oku('dil.json')]),
    ("iata", "Havalimanları", [[e['k'], e['a'], e.get('n', ''), []] for e in oku('iata.json')]),
    ("formul", "Formüller", [[e['k'], e['a'], e.get('n', ''), [e['n']] if e.get('n') else []] for e in oku('formul.json')]),
]
EBCED = {"ا":1,"أ":1,"إ":1,"آ":1,"ٱ":1,"ء":1,"ب":2,"ج":3,"د":4,"ه":5,"ة":5,"و":6,"ؤ":6,"ز":7,"ح":8,"ط":9,"ي":10,"ى":10,"ئ":10,
  "ك":20,"ل":30,"م":40,"ن":50,"س":60,"ع":70,"ف":80,"ص":90,"ق":100,"ر":200,"ش":300,"ت":400,"ث":500,"خ":600,"ذ":700,"ض":800,"ظ":900,"غ":1000}
ebced = lambda w: sum(EBCED.get(c, 0) for c in w)
sozluk += [
    ("surebilgi", "Sûre bilgileri", [[e['ad'], "%d âyet · %s · iniş sırası %s" % (e['ayet'], e.get('yer', ''), e.get('nuzul', '?')),
        "%d. sûre · %s · %s" % (e['no'], e.get('ar', ''), e.get('anlam', '')), [e.get('ar', ''), str(e['ayet'])]] for e in oku('sure-bilgi.json')]),
    ("esmaebced", "Esmâ ebced", [[e['ar'], e['ad'], "ebced %d · %s" % (ebced(e['yalin']), e.get('anlam', '')),
        [e['yalin'], str(ebced(e['yalin']))]] for e in oku('esma-ar.json')]),
    ("kuranisim", "Kur'an'daki isimler", [[e['k'], e['a'], " · ".join(x for x in [e.get('ar', ''), (str(e['n']) + " kez") if e.get('n') else "", e.get('not', '')] if x),
        [x for x in [e.get('ar'), e.get('ks')] if x]] for e in oku('kuran-isim.json')]),
    ("tarih", "Tarihler", [[e['k'].replace('-', 'MÖ ') if e['k'].startswith('-') else e['k'], e['a'], e.get('n', ''),
        [e['k'].lstrip('-')] if e['k'].startswith('-') else []] for e in oku('tarihler.json')]),
    ("http", "HTTP kodları", [[e['k'], e['a'], e.get('n', ''), []] for e in oku('http.json')]),
    ("alankodu", "Alan kodları", [[e['k'], e['a'], e.get('n', ''), [e['a']]] for e in oku('alankodu.json')]),
    ("telkodu", "Ülke tel. kodları", [[e['k'], e['a'], e.get('n', ''), [e['k'].lstrip('+')]] for e in oku('telkodu.json')]),
    ("takimyildiz", "Takımyıldızlar", [[e['k'], e['a'], e.get('n', ''), []] for e in oku('takimyildiz.json')]),
    ("gokcisim", "Gök cisimleri", [[e['k'], e['a'], e.get('n', ''), []] for e in oku('gokcisim.json')]),
    ("uzanti", "Dosya uzantıları", [[e['k'], e['a'], e.get('n', ''), ["." + e['k']]] for e in oku('uzanti.json')]),
    ("proglang", "Programlama", [[e['k'], e['a'], e.get('n', ''), []] for e in oku('proglang.json')]),
]
sozluk += [
    ("sayi", "Ünlü sayılar", [[e['k'], e['a'], e.get('n', ''), e.get('al', [])] for e in oku('sayilar.json')]),
    ("emoji", "Emojiler", [[e['k'], e['a'], e.get('n', ''), e.get('al', [])] for e in oku('emoji.json')]),
]
# Kategorili dosyalar: her kategori ayrı sözlük
KAT = {"makam": "Makamlar", "usul": "Usuller", "burc": "Burçlar", "ay": "Ay adları", "gun": "Gün adları", "yon": "Yönler",
       "renk": "Renkler", "nota": "Notalar", "kisaltma": "İslami kısaltmalar", "hadis": "Hadis kitapları", "alim": "Âlimler",
       "terim": "İslami terimler", "mezhep": "Mezhep ve tarikatlar",
       "ipa": "IPA sembolleri", "ipatr": "Türkçe harflerin IPA'sı", "harfadi": "Yazım alfabeleri", "telaffuz": "İngilizce telaffuz",
       "majortr": "Major sistemi (TR)", "majoren": "Major sistemi (EN)", "teknik": "Hafıza teknikleri", "akrostis": "Akrostiş ve kısaltma ezberleri",
       "tarot": "Tarot", "tarotek": "Tarot açılımları", "ruya": "Rüya tabirleri", "ruyaek": "Rüya geleneği", "kahve": "Kahve falı", "kahveek": "Kahve falı kuralları",
       "astro": "Astroloji sembolleri", "astrokural": "Harita okuma kuralları", "simya": "Simya sembolleri",
       "bliss": "Blissymbolics", "esperanto": "Esperanto", "solresol": "Solresol", "isotip": "Evrensel işaretler",
       "trafik": "Trafik işaretleri", "sancak": "Denizcilik sancakları", "harita": "Harita sembolleri", "yonbul": "Yön bulma",
       "matkisa": "Matematik kısaltma ve işaretleri", "matkavram": "Matematik kavramları", "simetri": "Simetri", "matsabit": "Teoremler",
       "opt": "Optimizasyon", "ie": "Endüstri mühendisliği", "bio": "Biyoloji ve tıp", "biotaksonomi": "Taksonomi",
       "psiyaklasim": "Terapi yaklaşımları", "psikavram": "Psikoloji kavramları", "kisilik": "Kişilik tipleri", "psikisalt": "Psikoloji kısaltmaları",
       "parasembol": "Para sembolleri", "kripto": "Kripto paralar", "tarihipara": "Tarihî paralar",
       "sesteş": "Sesteş kelimeler", "dillerarasi": "Diller arası ses benzerliği", "yalanci": "Yalancı eşler", "yansima": "Yansıma kelimeler", "arapses": "Arapça ses farkları",
       "deyim": "Deyimler", "atasozu": "Atasözleri", "arapcasoz": "Arapça kalıp sözler", "vecize": "Vecizeler", "ingdeyim": "İngilizce deyimler",
       "etimar": "Arapça kökenli kelimeler", "etimfa": "Farsça kökenli kelimeler", "etimbati": "Batı kökenli kelimeler", "etimtr": "Öz Türkçe kökler",
       "cicekdili": "Çiçek dili", "hayvansembol": "Hayvan sembolizmi", "renksembol": "Renk sembolizmi", "sayisembol": "Sayı sembolizmi",
       "motif": "Motifler", "hatyazi": "Hat sanatı", "geometri": "Geometrik desenler",
       "padisah": "Padişah ve sultanlar", "halife": "Halifeler", "sahabe": "Sahâbîler", "savas": "Savaş ve antlaşmalar",
       "turkdevlet": "Türk devletleri", "il": "İller", "cografya": "Coğrafya",
       "kissa": "Kur'an kıssaları", "konu": "Kur'an konuları", "mesel": "Kur'an meselleri", "dua": "Kur'an duaları",
       "port": "Port numaraları", "unix": "Unix komutları", "git": "Git", "regex": "Düzenli ifadeler", "kisayol": "Klavye kısayolları",
       "ascii": "ASCII kontrol karakterleri", "chmod": "Dosya izinleri", "bilkavram": "Bilişim kavramları",
       "edb-sanat": "Edebî sanatlar", "edb-aruz": "Aruz", "edb-nazim": "Nazım şekilleri", "edb-terim": "Edebiyat terimleri", "edb-sair": "Şairler ve mahlaslar"}
YENI = ["fonetik.json", "mnemonik.json", "tarot.json", "ruya.json", "kahve.json", "astro.json", "evrensel.json", "yol.json",
        "matematik.json", "muhendislik.json", "bio.json", "para2.json", "psikoloji.json",
        "sesdenk.json", "deyim.json", "etimoloji.json", "sembolizm.json", "tarihcog.json", "kurankonu.json", "bilisim.json"]
for dosya, onek in [("kultur.json", ""), ("ilim.json", "ilim-"), ("edebiyat.json", "edb-")] + [(d, "") for d in YENI]:
    rows = oku(dosya)
    for t in dict.fromkeys(e.get('t', '') for e in rows):
        sozluk.append((onek + t, KAT.get(onek + t, KAT.get(t, t)), [[e['k'], e['a'], e.get('n', ''), ([e['k'][1:]] if e['k'].startswith('#') else []) + ([re.sub(r' \(.*\)$', '', e['k'])] if re.search(r' \(.*\)$', e['k']) else []) + list(e.get('al', [])) + [re.sub(r'^kök ', '', x).replace('-', '') for x in e.get('al', []) if re.fullmatch(r"(kök )?[^-\s]{1,2}(-[^-\s]{1,2}){1,3}", x)]] for e in rows if e.get('t', '') == t]))
out = ['// research/*.json dosyalarından derlendi — elle düzenlemeyin, research/derle.py çalıştırın.',
       'window.SOZLUK = window.SOZLUK || [];']
for i, ad, rows in sozluk:
    if not rows: continue
    out.append('SOZLUK.push({ id: %s, ad: %s, kayitlar: [' % (json.dumps(i), json.dumps(ad, ensure_ascii=False)))
    out += [' ' + json.dumps(r, ensure_ascii=False) + ',' for r in rows]
    out.append(']});')
    print(i, len(rows))
open(os.path.join(D, '..', 'data', 'arastirma.js'), 'w').write('\n'.join(out) + '\n')

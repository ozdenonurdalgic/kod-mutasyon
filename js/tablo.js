// ---- Alt menü: Tablo — CSV dosyalarında hızlı arama (data/tablolar.js, research/csv-derle.py üretir) ----
{
  const ADIM = 200;
  const kat = s => s.toLowerCase().replace(/i\u0307/g, "i").replace(/ı/g, "i");   // I/İ/ı/i aynı sayılır (INDIA = india = ındıa)                       // bir seferde gösterilen satır
  function alanlar(satir) {               // tek CSV satırını sütunlara böl (tırnaklı alanlar dahil)
    const out = []; let cur = "", q = false;
    for (let i = 0; i < satir.length; i++) {
      const c = satir[i];
      if (q) { if (c === '"') { if (satir[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === ",") { out.push(cur); cur = ""; }
      else if (c !== "\r") cur += c;
    }
    out.push(cur); return out;
  }
  function yukle(cb) {
    if (window.TABLOLAR) return cb();
    const s = document.createElement("script");
    s.src = "data/tablolar.js"; s.charset = "utf-8"; s.onload = () => cb();
    s.onerror = () => cb(new Error("data/tablolar.js yok"));
    document.head.appendChild(s);
  }

  let bekleyen = null;
  let tabloAra = q => { bekleyen = q; };      // çekmece kurulunca gerçek aramayla değişir

  makeDrawer("Tablo", el => {
    el.innerHTML = '<p class="tb-bilgi">Yükleniyor…</p>';
    const t0 = performance.now();
    yukle(err => {
      if (err || !TABLOLAR.length) {
        el.innerHTML = '<p class="tb-bilgi">Tablo bulunamadı. Terminalde: <code>python3 research/csv-derle.py</code></p>'; return;
      }
      const tablolar = TABLOLAR.map(t => {
        const satirlar = t.metin.split("\n"); if (satirlar.at(-1) === "") satirlar.pop();
        const baslik = alanlar(satirlar.shift()).map(s => s.trim());
        return { ...t, satirlar, kucuk: null, cozulmus: null, baslik };
      });
      let T = tablolar[0], sonuc = [], gosterilen = 0;

      el.innerHTML = "";
      const head = document.createElement("div"); head.className = "head";
      const sec = document.createElement("select");
      if (tablolar.length > 1) { tablolar.forEach((t, i) => sec.add(new Option(t.ad, i))); head.appendChild(sec); }
      const ara = document.createElement("input");
      ara.placeholder = "terimler… ya da /regex/i"; ara.title = "Terimler boşlukla: hepsi aynı satırda geçen satırlar (sıra fark etmez), ör. newton chen 2015\n\"tırnak içi\" tek terim sayılır. Büyük/küçük harf duyarsız.\n/.../bayrak: düzenli ifade, ör. /^Newton,20(1[5-9])/ ya da /CHEN|WANG/";
      const sutun = document.createElement("select"); sutun.title = "Hangi sütunda aransın";
      const bilgi = document.createElement("span"); bilgi.className = "tb-bilgi";
      head.append(ara, sutun, bilgi);
      const kap = document.createElement("div"); kap.className = "tb-kap";
      const fazla = document.createElement("button"); fazla.className = "chip"; fazla.hidden = true;
      fazla.addEventListener("mousedown", e => e.preventDefault());
      el.append(head, kap, fazla);

      function sutunlar() {
        sutun.innerHTML = ""; sutun.add(new Option("Tüm sütunlar", -1));
        T.baslik.forEach((b, i) => sutun.add(new Option(b, i)));
      }
      function desen() {
        const v = ara.value, m = v.match(/^\/(.+)\/([gimsuy]*)$/);
        if (m) { try { return { re: new RegExp(m[1], m[2].replace("g", "")) }; } catch (e) { return { hata: e.message }; } }
        // birden çok terim: hepsi aynı satırda geçmeli (sıra fark etmez); "tırnak içi" tek terim
        const terim = [...kat(v).matchAll(/"([^"]+)"|(\S+)/g)].map(x => x[1] ?? x[2]);
        return { terim };
      }
      function calistir() {
        const d = desen(), si = +sutun.value, t1 = performance.now();
        if (d.hata) { bilgi.textContent = "Geçersiz regex: " + d.hata; return; }
        const n = T.satirlar.length; sonuc = [];
        const uy = s => d.terim.every(t => s.includes(t));
        if (!ara.value.trim()) { for (let i = 0; i < n; i++) sonuc.push(i); }
        else if (si < 0) {
          if (d.re) { for (let i = 0; i < n; i++) if (d.re.test(T.satirlar[i])) sonuc.push(i); }
          else { T.kucuk ||= T.satirlar.map(kat); for (let i = 0; i < n; i++) if (uy(T.kucuk[i])) sonuc.push(i); }
        } else {
          T.cozulmus ||= T.satirlar.map(alanlar);
          for (let i = 0; i < n; i++) {
            const v = T.cozulmus[i][si] ?? "";
            if (d.re ? d.re.test(v) : uy(kat(v))) sonuc.push(i);
          }
        }
        bilgi.textContent = sonuc.length.toLocaleString("tr-TR") + " / " + n.toLocaleString("tr-TR") + " satır · " +
          Math.round(performance.now() - t1) + " ms · " + T.ad + " (" + T.tarih + ")";
        bilgi.title = T.yol + "\nCSV değişirse: python3 research/csv-derle.py";
        gosterilen = 0; kap.innerHTML = "";
        const tab = document.createElement("table"); tab.className = "tb";
        const tr = tab.createTHead().insertRow();
        T.baslik.forEach(b => { const th = document.createElement("th"); th.textContent = b; tr.appendChild(th); });
        tab.createTBody(); kap.appendChild(tab); daha();
      }
      function daha() {
        const body = kap.querySelector("tbody"), son = Math.min(sonuc.length, gosterilen + ADIM);
        for (; gosterilen < son; gosterilen++) {
          const i = sonuc[gosterilen], f = T.cozulmus ? T.cozulmus[i] : alanlar(T.satirlar[i]), r = body.insertRow();
          for (let k = 0; k < T.baslik.length; k++) r.insertCell().textContent = f[k] ?? "";
        }
        fazla.hidden = gosterilen >= sonuc.length;
        fazla.textContent = "Daha fazla (" + (sonuc.length - gosterilen).toLocaleString("tr-TR") + " kaldı)";
      }
      fazla.onclick = daha;
      kap.addEventListener("mousedown", e => {      // hücreye tık: değeri seçili kutuya ekle
        const td = e.target.closest("td"); if (!td) return;
        e.preventDefault(); if (td.textContent) insertText(td.textContent);
      });
      kap.title = "Tıkla: hücre değerini seçili kutuya ekle";
      let zam; ara.addEventListener("input", () => { clearTimeout(zam); zam = setTimeout(calistir, 250); });
      ara.addEventListener("keydown", e => { if (e.key === "Enter") { clearTimeout(zam); calistir(); } e.stopPropagation(); });
      sutun.onchange = calistir;
      sec.onchange = () => { T = tablolar[+sec.value]; sutunlar(); calistir(); };
      tabloAra = q => { ara.value = q; calistir(); setTimeout(() => ara.focus()); };
      sutunlar(); if (bekleyen != null) { ara.value = bekleyen; bekleyen = null; } calistir();
      console.log("[tablo] yüklendi", Math.round(performance.now() - t0), "ms");
      setTimeout(() => ara.focus());
    });
  });

  const dBtn = drawers.at(-1).btn;
  // ▦ sol araç: seçili kutunun metnini (ya da içinde seçili kısmı) tabloda ara
  toolButton("▦", "Tabloda ara", () => {
    const b = boxes.get(selected);
    if (!b) return toast("Tabloda ara", "Önce bir kutu seçin.");
    const ta = b.ta, parca = ta.selectionStart !== ta.selectionEnd ? ta.value.slice(ta.selectionStart, ta.selectionEnd) : ta.value;
    const q = parca.replace(/\s+/g, " ").trim();
    if (!q) return toast("Tabloda ara", "Kutu boş.");
    if (!dBtn.classList.contains("on")) dBtn.click();
    tabloAra(q);
  });
}

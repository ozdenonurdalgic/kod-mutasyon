// ---- Kamera: el hareketiyle kontrol (proje dokümanı "Mac El Hareketiyle Kontrol") ----
// Bölge bazlı gezinme: el kameranın solunda → sol araç kutusu, ortada → tuval, sağda → şifreler, en sağda → sağ panel.
// Araç bölgelerinde yukarı/aşağı el = düğmeden düğmeye adım adım; çimdik (başparmak + işaret ucu) = tıklama.
// Tuvalde mutlak eşleme: işaret parmağı ucu → ekran noktası; çimdik basılı = sürükleme, iki hızlı çimdik = çift tık.
// El takibi: MediaPipe HandLandmarker (CDN, ağ gerekir). Sınama için: kameraBesle(noktalar | null, ms).
{
  const MP = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
  const MODEL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";
  const BOLGE = [                                   // bit = bölgenin sağ sınırı (aynalı kamera x'i, 0 sol … 1 sağ)
    { ad: "tools", etiket: "Sol araçlar", bit: 0.22 },
    { ad: "tuval", etiket: "Tuval", bit: 0.68 },
    { ad: "ciphers", etiket: "Şifreler", bit: 0.82 },
    { ad: "side", etiket: "Sağ panel", bit: 1 },
  ];
  const PAY = 0.03;                                  // histerezis: sınırı bu kadar geçmeden bölge değişmez
  const ADIM = 0.045;                                // bir düğme ilerlemek için dikey el hareketi (kamera boyunun oranı)
  const CIMDIK_KAPA = 0.33, CIMDIK_AC = 0.5;         // başparmak–işaret uzaklığı / el boyu
  const KAYIP = 500;                                 // bu kadar ms el görünmezse mod kapanır

  // One Euro Filter (Casiez vd. 2012): yavaşta çok, hızlıda az yumuşatır
  class BirAvro {
    constructor(minKesim = 1.2, beta = 12, dKesim = 1) { Object.assign(this, { minKesim, beta, dKesim, x: null, dx: 0, t: 0 }); }
    static alfa(kesim, dt) { const tau = 1 / (2 * Math.PI * kesim); return 1 / (1 + tau / dt); }
    f(x, t) {
      if (this.x === null) { this.x = x; this.t = t; return x; }
      const dt = Math.max((t - this.t) / 1000, 1e-3); this.t = t;
      const ad = BirAvro.alfa(this.dKesim, dt);
      this.dx = ad * ((x - this.x) / dt) + (1 - ad) * this.dx;
      const a = BirAvro.alfa(this.minKesim + this.beta * Math.abs(this.dx), dt);
      return (this.x = a * x + (1 - a) * this.x);
    }
    sifirla() { this.x = null; this.dx = 0; }
  }

  // ---- görünüm: dock düğmesi, kamera önizlemesi + mod yazısı, imleç halkası ----
  const dugme = document.createElement("button");
  dugme.textContent = "✋ Kamera"; dugme.title = "El hareketiyle kontrol (kamera)";
  dugme.addEventListener("mousedown", e => e.preventDefault());
  dock.appendChild(dugme);
  const kutu = document.createElement("div"); kutu.className = "kam-kutu"; kutu.hidden = true;
  kutu.innerHTML = '<canvas width="192" height="144"></canvas><div class="kam-mod">Hazırlanıyor…</div>';
  document.body.appendChild(kutu);
  const cizim = kutu.querySelector("canvas"), cc = cizim.getContext("2d"), modYazi = kutu.querySelector(".kam-mod");
  const imlec = document.createElement("div"); imlec.className = "kam-imlec"; imlec.hidden = true;
  document.body.appendChild(imlec);

  // ---- durum ----
  let acik = false, video = null, akis = null, takipci = null, sonVideoZaman = -1;
  let bolge = -1, sonGorulme = 0, secili = null, birikim = 0, oncekiY = null;
  let cimdik = false, basXY = null, basEl = null, suruklendi = false, sonBirakma = null;
  const fx = new BirAvro(), fy = new BirAvro();

  const ad = el => (el.title || el.textContent || "").trim().split("\n")[0].replace(/\s+/g, " ").slice(0, 40);
  function ogeler(bolgeAd) {
    const kok = bolgeAd === "side" ? document.querySelector(".side") : document.getElementById(bolgeAd);
    const aday = [...kok.querySelectorAll("button, select, li, .chip")].filter(e =>
      !e.disabled && e.offsetParent !== null && !e.closest("[hidden]") && !e.classList.contains("empty"));
    return aday.filter(e => !aday.some(o => o !== e && e.contains(o)));   // iç içeyse en içteki
  }
  function sec(el) {
    if (secili === el) return;
    secili?.classList.remove("kam-sec");
    secili = el;
    if (el) { el.classList.add("kam-sec"); el.scrollIntoView({ block: "nearest" }); }
  }
  function imlecKoy(x, y, basili) {
    imlec.hidden = false; imlec.style.left = x + "px"; imlec.style.top = y + "px";
    imlec.classList.toggle("bas", !!basili);
  }
  function fare(tur, el, x, y) {
    el.dispatchEvent(new MouseEvent(tur, { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y,
      button: 0, buttons: tur === "mouseup" || tur === "click" ? 0 : 1, detail: tur === "dblclick" ? 2 : 1 }));
  }
  function tikla(el) {
    if (el.tagName === "SELECT") {                    // açılır liste: sıradaki seçenek
      el.selectedIndex = (el.selectedIndex + 1) % el.options.length;
      el.dispatchEvent(new Event("change", { bubbles: true })); return;
    }
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    fare("mousedown", el, x, y); fare("mouseup", el, x, y); fare("click", el, x, y);
  }
  function bolgeBul(x) {
    let i = BOLGE.findIndex(b => x < b.bit); if (i < 0) i = BOLGE.length - 1;
    if (bolge < 0 || i === bolge) return i;
    const sinir = i > bolge ? BOLGE[i - 1].bit : BOLGE[i].bit;
    return Math.abs(x - sinir) > PAY ? i : bolge;
  }
  function yaz() {
    const b = BOLGE[bolge];
    modYazi.textContent = !b ? "El bekleniyor…" : b.ad === "tuval" ? "Tuval" + (cimdik ? " · basılı" : "")
      : b.etiket + (secili ? " · " + ad(secili) : " · (boş)");
  }
  function birak() {                                  // tuvalde basılı çimdiği bırak
    if (!basEl) return;
    const [x, y] = basXY;
    fare("mouseup", document, x, y);
    if (!suruklendi) {
      fare("click", basEl, x, y);
      const t = performance.now();
      if (sonBirakma && t - sonBirakma.t < 450 && Math.hypot(x - sonBirakma.x, y - sonBirakma.y) < 20) { fare("dblclick", basEl, x, y); sonBirakma = null; }
      else sonBirakma = { t, x, y };
    }
    basEl = null;
  }
  function modKapat() {
    if (cimdik) birak();
    cimdik = false; bolge = -1; oncekiY = null; birikim = 0; sec(null); imlec.hidden = true; fx.sifirla(); fy.sifirla(); yaz();
  }

  // Tek kare: n = 21 el noktası (MediaPipe görüntü koordinatı, aynasız) ya da null
  function besle(n, t) {
    if (!n) { if (bolge >= 0 && t - sonGorulme > KAYIP) modKapat(); return; }
    sonGorulme = t;
    const ham = n[8], x = fx.f(1 - ham.x, t), y = fy.f(ham.y, t);   // işaret parmağı ucu, aynalı
    const boy = Math.hypot(n[0].x - n[9].x, n[0].y - n[9].y) || 1;
    const d = Math.hypot(n[4].x - n[8].x, n[4].y - n[8].y) / boy;
    const yeniCimdik = cimdik ? d < CIMDIK_AC : d < CIMDIK_KAPA;

    const yeni = cimdik ? bolge : bolgeBul(x);       // basılıyken bölge değişmez
    const b = BOLGE[yeni];
    if (yeni !== bolge) {
      bolge = yeni; birikim = 0; oncekiY = y;
      if (b.ad === "tuval") sec(null);
      else {                                           // bölgeye girince ele en yakın düğmeye atla
        const l = ogeler(b.ad), kok = (b.ad === "side" ? document.querySelector(".side") : document.getElementById(b.ad)).getBoundingClientRect();
        const hedef = kok.top + Math.min(Math.max((y - 0.12) / 0.76, 0), 1) * kok.height;
        let en = null, enD = Infinity;
        for (const e of l) { const r = e.getBoundingClientRect(), dd = Math.abs(r.top + r.height / 2 - hedef); if (dd < enD) { en = e; enD = dd; } }
        sec(en);
      }
    }

    if (b.ad === "tuval") {
      const st = document.querySelector(".stage").getBoundingClientRect();
      const ux = (x - BOLGE[0].bit) / (BOLGE[1].bit - BOLGE[0].bit), uy = (y - 0.12) / 0.76;
      const px = st.left + Math.min(Math.max(ux, 0), 1) * (st.width - 1), py = st.top + Math.min(Math.max(uy, 0), 1) * (st.height - 1);
      imlecKoy(px, py, yeniCimdik);
      if (yeniCimdik && !cimdik) {
        imlec.hidden = true; const el = document.elementFromPoint(px, py); imlec.hidden = false;
        if (el) { basEl = el; basXY = [px, py]; suruklendi = false; fare("mousedown", el, px, py); }
      } else if (yeniCimdik && basEl) {
        if (Math.hypot(px - basXY[0], py - basXY[1]) > 8) suruklendi = true;
        if (suruklendi) { basXY = [px, py]; fare("mousemove", document, px, py); }
      } else if (!yeniCimdik && cimdik) birak();
      cimdik = yeniCimdik;
    } else {
      if (!yeniCimdik && !cimdik) {                    // çimdik sırasında el kayar: adım sayma
        let l = ogeler(b.ad);
        if (secili && !l.includes(secili)) sec(null);
        birikim += y - oncekiY;
        while (Math.abs(birikim) >= ADIM && l.length) {
          const yon = Math.sign(birikim); birikim -= yon * ADIM;
          const i = secili ? l.indexOf(secili) : (yon > 0 ? -1 : l.length);
          sec(l[Math.min(Math.max(i + yon, 0), l.length - 1)]);
        }
        if (!secili && l.length) sec(l[0]);
      }
      if (yeniCimdik && !cimdik && secili) tikla(secili);
      if (!yeniCimdik && cimdik) birikim = 0;
      oncekiY = y; cimdik = yeniCimdik;
      if (secili) { const r = secili.getBoundingClientRect(); imlecKoy(r.left + r.width / 2, r.top + r.height / 2, cimdik); }
      else imlec.hidden = true;
    }
    yaz();
  }
  window.kameraBesle = besle;

  // ---- önizleme çizimi ----
  const KEMIK = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]];
  function ciz(n) {
    const W = cizim.width, H = cizim.height;
    cc.save(); cc.translate(W, 0); cc.scale(-1, 1);
    cc.drawImage(video, 0, 0, W, H);
    cc.restore();
    cc.strokeStyle = "rgba(255,255,255,.35)"; cc.lineWidth = 1;   // bölge sınırları
    for (const b of BOLGE.slice(0, -1)) { cc.beginPath(); cc.moveTo(b.bit * W, 0); cc.lineTo(b.bit * W, H); cc.stroke(); }
    if (bolge >= 0) { const a = bolge ? BOLGE[bolge - 1].bit : 0; cc.fillStyle = "rgba(143,181,162,.18)"; cc.fillRect(a * W, 0, (BOLGE[bolge].bit - a) * W, H); }
    if (!n) return;
    const P = i => [(1 - n[i].x) * W, n[i].y * H];
    cc.strokeStyle = "#8fb5a2"; cc.lineWidth = 2;
    for (const [a, b] of KEMIK) { cc.beginPath(); cc.moveTo(...P(a)); cc.lineTo(...P(b)); cc.stroke(); }
    cc.fillStyle = cimdik ? "#d29a52" : "#fff";
    for (const i of [4, 8]) { cc.beginPath(); cc.arc(...P(i), 4, 0, 7); cc.fill(); }
  }
  function dongu() {
    if (!acik) return;
    if (takipci && video.readyState >= 2 && video.currentTime !== sonVideoZaman) {
      sonVideoZaman = video.currentTime;
      const t = performance.now(), s = takipci.detectForVideo(video, t);
      const n = s.landmarks?.[0] || null;
      besle(n, t); ciz(n);
    }
    requestAnimationFrame(dongu);
  }

  async function ac() {
    acik = true; dugme.classList.add("on"); kutu.hidden = false; modYazi.textContent = "Kamera açılıyor…";
    try {
      akis = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: "user" }, audio: false });
      if (!acik) return kapat();
      video = document.createElement("video"); video.muted = true; video.playsInline = true; video.srcObject = akis;
      await video.play();
      if (!takipci) {
        modYazi.textContent = "El takibi yükleniyor…";
        const { FilesetResolver, HandLandmarker } = await import(MP + "/vision_bundle.mjs");
        const dosyalar = await FilesetResolver.forVisionTasks(MP + "/wasm");
        const ayar = d => ({ baseOptions: { modelAssetPath: MODEL, delegate: d }, runningMode: "VIDEO", numHands: 1 });
        takipci = await HandLandmarker.createFromOptions(dosyalar, ayar("GPU")).catch(() => HandLandmarker.createFromOptions(dosyalar, ayar("CPU")));
      }
      if (!acik) return;
      yaz(); dongu();
    } catch (e) {
      const izin = e && (e.name === "NotAllowedError" || e.name === "SecurityError");
      toast("Kamera açılamadı", izin ? "Tarayıcıya kamera izni verin (adres çubuğundaki kamera simgesi)." :
        e && e.name === "NotFoundError" ? "Kamera bulunamadı." : "El takibi yüklenemedi (ağ bağlantısı gerekir). " + (e?.message || e));
      kapat();
    }
  }
  function kapat() {
    acik = false; dugme.classList.remove("on"); kutu.hidden = true;
    modKapat();
    akis?.getTracks().forEach(t => t.stop()); akis = null; video = null; sonVideoZaman = -1;
  }
  dugme.onclick = () => (acik ? kapat() : ac());
}

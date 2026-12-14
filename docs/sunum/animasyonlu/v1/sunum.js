/* Yeşil Saat · Etkileşimli Tam Sahne Sunum Motoru (GSAP + Canvas + SVG Simülatörler) */
(() => {
  "use strict";

  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const fmt = (n, d = 0) => n.toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const sa = (h) => String(((h % 24) + 24) % 24).padStart(2, "0") + ":00";

  // ==================== GERÇEK EPİAŞ 2024–2026 VERİSİ (web/public/data.json) ====================
  const EPIAS = [
    { h: 0, co2: 404.5, yesil: 0.449, fiyat: 2609.83 },
    { h: 1, co2: 416.3, yesil: 0.436, fiyat: 2409.51 },
    { h: 2, co2: 425.4, yesil: 0.426, fiyat: 2203.11 },
    { h: 3, co2: 429.9, yesil: 0.422, fiyat: 2139.52 },
    { h: 4, co2: 432.1, yesil: 0.420, fiyat: 2146.67 },
    { h: 5, co2: 434.6, yesil: 0.417, fiyat: 2209.79 },
    { h: 6, co2: 432.1, yesil: 0.420, fiyat: 2260.09 },
    { h: 7, co2: 411.5, yesil: 0.450, fiyat: 2017.72 },
    { h: 8, co2: 374.5, yesil: 0.501, fiyat: 2415.20 },
    { h: 9, co2: 349.9, yesil: 0.539, fiyat: 2243.07 },
    { h: 10, co2: 334.7, yesil: 0.563, fiyat: 1930.65 },
    { h: 11, co2: 325.9, yesil: 0.578, fiyat: 1879.77 },
    { h: 12, co2: 323.2, yesil: 0.584, fiyat: 1357.12 },
    { h: 13, co2: 324.2, yesil: 0.581, fiyat: 1661.61 },
    { h: 14, co2: 328.9, yesil: 0.571, fiyat: 1970.40 },
    { h: 15, co2: 338.9, yesil: 0.552, fiyat: 1996.76 },
    { h: 16, co2: 350.8, yesil: 0.526, fiyat: 2334.66 },
    { h: 17, co2: 362.2, yesil: 0.502, fiyat: 2717.65 },
    { h: 18, co2: 371.5, yesil: 0.483, fiyat: 2873.02 },
    { h: 19, co2: 375.5, yesil: 0.475, fiyat: 3086.66 },
    { h: 20, co2: 376.6, yesil: 0.473, fiyat: 3118.45 },
    { h: 21, co2: 381.5, yesil: 0.468, fiyat: 3042.92 },
    { h: 22, co2: 386.3, yesil: 0.465, fiyat: 2658.93 },
    { h: 23, co2: 393.7, yesil: 0.459, fiyat: 2427.97 },
  ];

  // Gerçek Kaggle 2018–2023 (yalnız lisanslı santraller, eksik güneş: 3,84 TWh vs Ember 18,40 TWh)
  const KAGGLE_CO2 = [
    446.4, 460.7, 469.5, 473.2, 473.7, 475.9, 477.2, 473.4,
    451.3, 436.1, 432.7, 429.2, 436.6, 434.2, 428.1, 427.5,
    424.3, 419.3, 417.4, 416.8, 417.9, 422.4, 426.9, 435.3,
  ];
  const YESIL_SAATLER = new Set([11, 12, 13, 14]);
  const KAGGLE_YESIL = new Set([17, 18, 19, 20]);

  const CIHAZLAR = [
    { id: "camasir", ad: "Çamaşır makinesi", kw: 0.9, sure: 2 },
    { id: "bulasik", ad: "Bulaşık makinesi", kw: 1.0, sure: 2 },
    { id: "utu", ad: "Ütü", kw: 1.8, sure: 1 },
    { id: "arac", ad: "Elektrikli araç şarjı", kw: 3.7, sure: 4 },
    { id: "temel", ad: "1 kWh referans yük", kw: 1.0, sure: 1 },
  ];

  // EPDK 4 Nisan 2026 mesken 3 zamanlı tarife (TL/kWh, vergiler hariç)
  const tlKwh = (h) => (h >= 6 && h < 17 ? 4.3755 : h >= 17 && h < 22 ? 6.1725 : 2.9386);

  const co2Vals = EPIAS.map((x) => x.co2);
  const co2Min = Math.min(...co2Vals), co2Max = Math.max(...co2Vals);
  const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  function co2Renk(c, mn = co2Min, mx = co2Max) {
    const t = cl((c - mn) / (mx - mn || 1));
    const [a, b, u] = t < 0.5 ? ["#00E58F", "#F59E0B", t * 2] : ["#F59E0B", "#EF5347", (t - 0.5) * 2];
    const A = hexRgb(a), B = hexRgb(b);
    return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * u)).join(",")})`;
  }

  // ==================== SAHNE ÖLÇEKLEME (1920x1080) ====================
  const sahne = $("#sahne");
  function olcekle() {
    if (innerWidth <= 900) {
      sahne.style.transform = "";
      return;
    }
    const k = Math.min(innerWidth / 1920, innerHeight / 1080);
    sahne.style.transform = `translate(-50%, -50%) scale(${k.toFixed(5)})`;
  }
  addEventListener("resize", olcekle);
  olcekle();

  // ==================== ALT 24 SAATLİK ŞERİT ====================
  const gunCubuk = $("#gun-cubuk");
  if (gunCubuk) {
    gunCubuk.innerHTML = EPIAS.map((x) => `<i style="background:${co2Renk(x.co2)}"></i>`).join("");
  }

  // ==================== ÖZEL MANYETİK İMLEÇ ====================
  const imlec = $("#imlec");
  if (imlec && !azHareket && matchMedia("(pointer: fine)").matches) {
    let mx = -100, my = -100, ix = -100, iy = -100;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const imlecDongu = () => {
      ix += (mx - ix) * 0.22; iy += (my - iy) * 0.22;
      imlec.style.transform = `translate3d(${ix.toFixed(1)}px,${iy.toFixed(1)}px,0)`;
      requestAnimationFrame(imlecDongu);
    };
    requestAnimationFrame(imlecDongu);
    document.addEventListener("pointerover", (e) => {
      const hedef = e.target?.closest?.("button, input, [data-imlec], .k-dilim, .s5-cubuk");
      imlec.classList.remove("buyu", "yazi");
      imlec.textContent = "";
      if (!hedef) return;
      const t = hedef.dataset?.imlec;
      if (t) { imlec.classList.add("yazi"); imlec.textContent = t; }
      else imlec.classList.add("buyu");
    });
  } else {
    imlec?.remove();
  }

  // ==================== METİN MASKE & SCRAMBLE YARDIMCILARI ====================
  $$("[data-bol]").forEach((el) => {
    if (el.dataset.bolundu) return;
    el.dataset.bolundu = "1";
    const sar = (node) => {
      Array.from(node.childNodes).forEach((c) => {
        if (c.nodeType === 3) {
          const parcalar = c.nodeValue.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parcalar.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const dis = document.createElement("span"); dis.className = "m-satir";
            const ic = document.createElement("span"); ic.textContent = p;
            dis.appendChild(ic); frag.appendChild(dis);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1 && c.tagName !== "BR") {
          if (c.hasAttribute("data-say")) return;
          sar(c);
        }
      });
    };
    sar(el);
  });

  function karistirCoz(el) {
    if (azHareket) return;
    const son = el.dataset.karisMetin || el.textContent;
    el.dataset.karisMetin = son;
    const alfabe = "0123456789#%/·<>ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nokta = el.querySelector(".nokta");
    const metin = nokta ? son.trim() : son;
    const bas = performance.now(), sure = 620;
    const adim = (now) => {
      const p = cl((now - bas) / sure);
      const acik = Math.floor(p * metin.length);
      let cikti = "";
      for (let i = 0; i < metin.length; i++) {
        const ch = metin[i];
        if (i < acik || ch === " " || ch === "·" || ch === "/") cikti += ch;
        else cikti += alfabe[(Math.random() * alfabe.length) | 0];
      }
      if (nokta) {
        el.innerHTML = '<i class="nokta"></i>' + cikti;
      } else {
        el.textContent = cikti;
      }
      if (p < 1) requestAnimationFrame(adim);
      else if (nokta) el.innerHTML = '<i class="nokta"></i>' + metin;
      else el.textContent = metin;
    };
    requestAnimationFrame(adim);
  }

  function sayacOynat(el) {
    const hedef = parseFloat(el.dataset.say || "0");
    const ond = +(el.dataset.ondalik || 0);
    if (azHareket) { el.textContent = fmt(hedef, ond); return; }
    const obj = { v: 0 };
    if (window.gsap) {
      gsap.to(obj, { v: hedef, duration: 1.25, ease: "power3.out", onUpdate: () => { el.textContent = fmt(obj.v, ond); } });
    } else {
      el.textContent = fmt(hedef, ond);
    }
  }

  // ==================== SLAYT GEÇİŞİ & GENEL BAKIŞ ====================
  const slides = $$(".s");
  const N = slides.length;
  let aktif = 0;
  const girisHook = {}, cikisHook = {};

  // Genel Bakış Izgarasını doldur
  const izgaraListe = $("#izgara-liste");
  if (izgaraListe) {
    izgaraListe.innerHTML = slides.map((s, idx) =>
      `<button type="button" class="mini-kart" data-git="${idx}"><small>${s.dataset.bolum}</small><b>${s.dataset.baslik}</b></button>`
    ).join("");
    $$("[data-git]", izgaraListe).forEach((b) => {
      b.onclick = () => {
        $("#izgara-panel").classList.remove("acik");
        git(+b.dataset.git);
      };
    });
  }

  function girisAnimasyonu(s) {
    if (azHareket || !window.gsap) return;
    const kelimeler = $$(".m-satir > span", s);
    if (kelimeler.length) {
      gsap.fromTo(kelimeler,
        { yPercent: 112, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.78, ease: "expo.out", stagger: 0.035, clearProps: "transform,opacity" }
      );
    }
    const bloklar = $$("[data-anim]", s);
    if (bloklar.length) {
      gsap.fromTo(bloklar,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, ease: "expo.out", stagger: 0.08, delay: 0.12, clearProps: "transform,opacity" }
      );
    }
    $$("[data-karis]", s).forEach(karistirCoz);
    $$("[data-say]", s).forEach(sayacOynat);
  }

  function git(hedefIdx, zorla = false) {
    const yeni = cl(hedefIdx, 0, N - 1);
    if (yeni === aktif && !zorla) return;
    const eski = slides[aktif];
    eski.classList.remove("aktif");
    cikisHook[eski.id]?.();

    aktif = yeni;
    const s = slides[aktif];
    void s.offsetWidth;
    s.classList.add("aktif");
    sahne.dataset.ton = s.dataset.ton || "dark";

    const etiket = String(aktif + 1).padStart(2, "0") + " / " + String(N).padStart(2, "0");
    $("#ust-sayac").textContent = etiket;
    $("#ust-bolum").textContent = s.dataset.bolum || "";
    $("#h-izgara").textContent = "⊞ " + etiket;
    if (gunCubuk) gunCubuk.style.transform = `scaleX(${((aktif + 1) / N).toFixed(4)})`;

    const not = $("aside.not", s);
    $("#notlar").innerHTML = `<b>${etiket} · ${s.dataset.baslik}</b>${not ? not.innerHTML : ""}`;
    $$(".mini-kart").forEach((k, i) => k.classList.toggle("secili", i === aktif));

    try { history.replaceState(null, "", "#" + (aktif + 1)); } catch (_) {}

    girisAnimasyonu(s);
    girisHook[s.id]?.();
  }

  // Kontroller
  $("#h-geri").onclick = () => git(aktif - 1);
  $("#h-ileri").onclick = () => git(aktif + 1);
  $("#h-izgara").onclick = () => $("#izgara-panel").classList.toggle("acik");
  $("#izgara-kapat").onclick = () => $("#izgara-panel").classList.remove("acik");
  $("#h-not").onclick = () => { $("#notlar").classList.toggle("acik"); $("#h-not").classList.toggle("aktif"); };
  const tamEkran = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };
  $("#h-tam").onclick = tamEkran;

  // 3 Dakika (180 sn) Hackathon Sayacı
  const zamanBtn = $("#sayac-zaman");
  let kalan = 180, zTimer = null;
  function zamanCiz() {
    const m = String(Math.floor(kalan / 60)).padStart(2, "0");
    const s = String(kalan % 60).padStart(2, "0");
    zamanBtn.textContent = (zTimer ? "⏸ " : "⏱ ") + m + ":" + s;
    zamanBtn.classList.toggle("uyar", kalan <= 30 && kalan > 10);
    zamanBtn.classList.toggle("bitiyor", kalan <= 10);
  }
  function zamanToggle() {
    if (zTimer) { clearInterval(zTimer); zTimer = null; }
    else {
      zTimer = setInterval(() => {
        if (kalan > 0) kalan--;
        zamanCiz();
        if (kalan === 0) { clearInterval(zTimer); zTimer = null; }
      }, 1000);
    }
    zamanCiz();
  }
  zamanBtn.onclick = zamanToggle;
  zamanBtn.ondblclick = () => { clearInterval(zTimer); zTimer = null; kalan = 180; zamanCiz(); };

  addEventListener("keydown", (e) => {
    if (e.target?.closest("input, textarea, video")) return;
    if (e.key === "Escape") { $("#izgara-panel").classList.remove("acik"); return; }
    if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); git(aktif + 1); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); git(aktif - 1); }
    else if (e.key === "Home") git(0);
    else if (e.key === "End") git(N - 1);
    else if (e.key === "g" || e.key === "G") $("#izgara-panel").classList.toggle("acik");
    else if (e.key === "n" || e.key === "N") { $("#notlar").classList.toggle("acik"); $("#h-not").classList.toggle("aktif"); }
    else if (e.key === "f" || e.key === "F") tamEkran();
    else if (e.key === "t" || e.key === "T") zamanToggle();
  });

  sahne.addEventListener("click", (e) => {
    if (e.target.closest("button, input, a, svg, canvas, video, .kart")) return;
    const r = sahne.getBoundingClientRect();
    git(e.clientX < r.left + r.width * 0.22 ? aktif - 1 : aktif + 1);
  });

  let dokunX = null;
  addEventListener("touchstart", (e) => { if (e.touches.length === 1) dokunX = e.touches[0].clientX; }, { passive: true });
  addEventListener("touchend", (e) => {
    if (dokunX === null || e.target.closest("input, button, video")) return;
    const dx = e.changedTouches[0].clientX - dokunX;
    if (Math.abs(dx) > 55) git(aktif + (dx < 0 ? 1 : -1));
    dokunX = null;
  }, { passive: true });

  // ==================== SLAYT 1 & 16: MANYETİK HALKA TUVALİ + 24H KADRAN ====================
  function halkaTuvalKur(tuval, koyuMod = true) {
    const ctx = tuval?.getContext("2d");
    if (!ctx) return { baslat: () => {}, durdur: () => {} };
    let raf = 0, aci = 0, mx = -9999, my = -9999, hmx = -9999, hmy = -9999, guc = 0, hguc = 0;

    const ciz = () => {
      const W = 1920, H = 1080;
      if (tuval.width !== W) { tuval.width = W; tuval.height = H; }
      ctx.clearRect(0, 0, W, H);
      const cx0 = koyuMod ? W * 0.72 : W * 0.5, cy0 = koyuMod ? H * 0.52 : H * 0.5;
      const ic = 210, dis = 680, sigma2 = 340 * 340;
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 24; i++) {
        const k = i / 23, r = ic + (dis - ic) * k;
        const aBase = 0.05 + 0.16 * Math.sin(k * Math.PI);
        ctx.strokeStyle = koyuMod
          ? (i >= 11 && i <= 14 ? `rgba(0,229,143,${(aBase * 1.65).toFixed(3)})` : `rgba(238,243,240,${aBase.toFixed(3)})`)
          : `rgba(5,22,13,${(aBase * 1.1).toFixed(3)})`;
        ctx.beginPath();
        let basladi = false;
        for (let j = 0; j <= 130; j++) {
          const a = (j / 130) * Math.PI * 2 + aci * (1 - k * 0.45);
          if (Math.abs(Math.sin(a * 2)) < 0.035) {
            if (basladi) { ctx.stroke(); basladi = false; }
            continue;
          }
          let px = cx0 + Math.cos(a) * r, py = cy0 + Math.sin(a) * r;
          if (guc > 0.01) {
            const dx = mx - px, dy = my - py;
            const e = Math.exp(-(dx * dx + dy * dy) / (2 * sigma2)) * 0.17 * guc;
            px += dx * e; py += dy * e;
          }
          if (!basladi) { ctx.beginPath(); ctx.moveTo(px, py); basladi = true; }
          else ctx.lineTo(px, py);
        }
        if (basladi) ctx.stroke();
      }
    };
    const dongu = () => {
      mx += (hmx - mx) * 0.12; my += (hmy - my) * 0.12; guc += (hguc - guc) * 0.08;
      aci -= 0.0014;
      ciz();
      raf = requestAnimationFrame(dongu);
    };
    const onMove = (e) => {
      const r = sahne.getBoundingClientRect();
      hmx = ((e.clientX - r.left) / r.width) * 1920;
      hmy = ((e.clientY - r.top) / r.height) * 1080;
      hguc = 1;
      if (mx < -9000) { mx = hmx; my = hmy; }
    };
    return {
      baslat() {
        if (azHareket) { ciz(); return; }
        addEventListener("pointermove", onMove, { passive: true });
        if (!raf) raf = requestAnimationFrame(dongu);
      },
      durdur() {
        removeEventListener("pointermove", onMove);
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      },
    };
  }

  const halka1 = halkaTuvalKur($("#s1-halka"), true);
  const halka16 = halkaTuvalKur($("#s16-halka"), false);
  girisHook.s1 = () => halka1.baslat();
  cikisHook.s1 = () => halka1.durdur();
  girisHook.s16 = () => halka16.baslat();
  cikisHook.s16 = () => halka16.durdur();
  cikisHook["s-video"] = () => $("#tanitim-video")?.pause();

  // Slayt 1 24H Kadran SVG
  (() => {
    const svg = $("#s1-kadran");
    if (!svg) return;
    const M = 270, R1 = 226, R0 = 152, GAP = 2;
    const rad = (d) => (d * Math.PI) / 180;
    const pt = (r, a) => [M + r * Math.cos(a), M + r * Math.sin(a)];
    const dilim = (h) => {
      const a0 = rad(h * 15 - 90 + GAP / 2), a1 = rad((h + 1) * 15 - 90 - GAP / 2);
      const [x0, y0] = pt(R1, a0), [x1, y1] = pt(R1, a1), [x2, y2] = pt(R0, a1), [x3, y3] = pt(R0, a0);
      return `M${x0.toFixed(1)},${y0.toFixed(1)} A${R1},${R1} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} A${R0},${R0} 0 0 0 ${x3.toFixed(1)},${y3.toFixed(1)}Z`;
    };
    const etiket = [0, 3, 6, 9, 12, 15, 18, 21].map((h) => {
      const [x, y] = pt(R1 + 24, rad(h * 15 - 90 + 7.5));
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#8FA39A" font-family="JetBrains Mono Variable,monospace" font-size="14" font-weight="700">${String(h).padStart(2, "0")}</text>`;
    }).join("");

    svg.innerHTML = `
      <circle cx="${M}" cy="${M}" r="${R1 + 12}" fill="none" stroke="rgba(238,243,240,0.09)" stroke-dasharray="3 7"/>
      <circle cx="${M}" cy="${M}" r="${R0 - 8}" fill="none" stroke="rgba(238,243,240,0.12)"/>
      <g id="s1-tarayici" class="k-tarayici" style="transform:rotate(${12 * 15 + 7.5}deg)">
        <line x1="${M}" y1="${M - R0 + 12}" x2="${M}" y2="${M - R1 - 14}" stroke="#00E58F" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="${M}" cy="${M - R1 - 14}" r="4.5" fill="#00E58F"/>
      </g>
      ${EPIAS.map((x) => `<path class="k-dilim" data-h="${x.h}" data-imlec="${sa(x.h)}" d="${dilim(x.h)}" fill="${co2Renk(x.co2)}"/>`).join("")}
      ${etiket}
      <g id="s1-orta" text-anchor="middle">
        <text x="${M}" y="${M - 42}" fill="#00E58F" font-family="JetBrains Mono Variable,monospace" font-size="13" font-weight="700" letter-spacing="2">EN YEŞİL PENCERE</text>
        <text x="${M}" y="${M + 8}" fill="#EEF3F0" font-family="JetBrains Mono Variable,monospace" font-size="44" font-weight="800">11:00–14:00</text>
        <text x="${M}" y="${M + 40}" fill="#00E58F" font-family="JetBrains Mono Variable,monospace" font-size="18" font-weight="700">323 g CO₂/kWh</text>
        <text x="${M}" y="${M + 68}" fill="#8FA39A" font-family="JetBrains Mono Variable,monospace" font-size="12">SAAT TARAMAK İÇİN GEZDİR</text>
      </g>`;

    const orta = $("#s1-orta", svg), tarayici = $("#s1-tarayici", svg), varsayilan = orta.innerHTML;
    $$(".k-dilim", svg).forEach((d) => {
      const h = +d.dataset.h, v = EPIAS[h];
      d.addEventListener("mouseenter", () => {
        tarayici.style.transform = `rotate(${h * 15 + 7.5}deg)`;
        $$(".k-dilim", svg).forEach((el) => el.classList.toggle("secili", +el.dataset.h === h));
        orta.innerHTML = `
          <text x="${M}" y="${M - 42}" fill="${YESIL_SAATLER.has(h) ? "#00E58F" : "#F59E0B"}" font-family="JetBrains Mono Variable,monospace" font-size="13" font-weight="700">${YESIL_SAATLER.has(h) ? "● YEŞİL SAAT" : "SAAT DİLİMİ"}</text>
          <text x="${M}" y="${M + 8}" fill="#EEF3F0" font-family="JetBrains Mono Variable,monospace" font-size="48" font-weight="800">${sa(h)}</text>
          <text x="${M}" y="${M + 40}" fill="${co2Renk(v.co2)}" font-family="JetBrains Mono Variable,monospace" font-size="18" font-weight="700">${fmt(v.co2, 1)} g CO₂/kWh</text>
          <text x="${M}" y="${M + 68}" fill="#8FA39A" font-family="JetBrains Mono Variable,monospace" font-size="13">%${fmt(v.yesil * 100, 1)} YEŞİL · ${fmt(v.fiyat, 0)} TL/MWh</text>`;
      });
      d.addEventListener("mouseleave", () => {
        tarayici.style.transform = `rotate(${12 * 15 + 7.5}deg)`;
        $$(".k-dilim", svg).forEach((el) => el.classList.remove("secili"));
        orta.innerHTML = varsayilan;
      });
    });
  })();

  // ==================== SLAYT 2: 50 HZ OSİLOSKOP TUVALİ ====================
  (() => {
    const tuval = $("#s2-osc"), ctx = tuval?.getContext("2d");
    if (!ctx) return;
    let raf = 0, faz = 0;
    const ciz = () => {
      const W = 1920, H = 1080;
      if (tuval.width !== W) { tuval.width = W; tuval.height = H; }
      ctx.clearRect(0, 0, W, H);
      for (let kat = 0; kat < 3; kat++) {
        ctx.beginPath();
        ctx.lineWidth = kat === 0 ? 3.5 : 1.5;
        ctx.strokeStyle = kat === 0 ? "rgba(6,20,13,0.45)" : `rgba(6,20,13,${0.22 - kat * 0.06})`;
        for (let x = 0; x <= W; x += 12) {
          const y = H * 0.25 + Math.sin(x * 0.008 + faz + kat * 1.1) * (46 + kat * 18) + Math.cos(x * 0.02 - faz * 1.5) * 18;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      faz += 0.045;
      raf = requestAnimationFrame(ciz);
    };
    girisHook.s2 = () => { if (azHareket) { ciz(); cancelAnimationFrame(raf); raf = 0; } else if (!raf) raf = requestAnimationFrame(ciz); };
    cikisHook.s2 = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };
  })();

  // ==================== SLAYT 3: ÇAPRAZ BANTLAR & YANAN MANİFESTO ====================
  (() => {
    const ogeler = ["11:00–14:00 EN YEŞİL PENCERE", "05:00'TE 435 G CO₂", "12:00'DE 323 G CO₂", "20:00'DE 2,3× PAHALI", "EPİAŞ 24.840 SAAT"];
    const dize = [...Array(4)].map(() => ogeler.map((o) => `<span>${o}</span> ☀`).join(" ")).join(" ");
    if ($("#s3-bant1")) $("#s3-bant1").innerHTML = dize + " " + dize;
    if ($("#s3-bant2")) $("#s3-bant2").innerHTML = dize + " " + dize;

    const metin = "Aynı priz, aynı makine, aynı bir kilovatsaat. Ama 05:00'te o kilovatsaat *435* *gram* CO₂ taşıyor, 12:00'de *323* *gram.* Aradaki tek fark saat. Saati de *sen* *seçiyorsun.*";
    const kap = $("#s3-manifesto");
    if (!kap) return;
    kap.innerHTML = metin.split(/\s+/).map((w) => {
      const vurgu = w.startsWith("*") && w.endsWith("*");
      const temiz = w.replace(/\*/g, "");
      return `<span class="mk${vurgu ? " v" : ""}">${temiz}</span>`;
    }).join(" ");

    let timer = null;
    girisHook.s3 = () => {
      const kelimeler = $$(".mk", kap);
      kelimeler.forEach((k) => k.classList.remove("yan"));
      if (azHareket) { kelimeler.forEach((k) => k.classList.add("yan")); return; }
      clearInterval(timer);
      let idx = 0;
      timer = setInterval(() => {
        if (idx < kelimeler.length) { kelimeler[idx].classList.add("yan"); idx++; }
        else clearInterval(timer);
      }, 42);
    };
    cikisHook.s3 = () => clearInterval(timer);
  })();

  // ==================== SLAYT 4: KAGGLE → EPİAŞ MORPH GRAFİĞİ ====================
  (() => {
    const svg = $("#s4-morph");
    if (!svg) return;
    const xPos = (h) => 58 + h * 31;
    const yPos = (v) => 380 - ((v - 250) / 260) * 320;
    let html = [300, 350, 400, 450, 500].map((v) =>
      `<line x1="54" x2="800" y1="${yPos(v)}" y2="${yPos(v)}" stroke="rgba(238,243,240,0.09)" stroke-dasharray="4 4"/>
       <text x="48" y="${yPos(v) + 4}" text-anchor="end" fill="#8FA39A" font-family="JetBrains Mono Variable,monospace" font-size="11">${v}</text>`
    ).join("");
    html += `<rect id="s4-bant" x="${xPos(11) - 4}" y="34" width="${4 * 31 + 4}" height="348" rx="6" fill="rgba(0,229,143,0.1)" stroke="#00E58F" stroke-dasharray="5 4"/>`;
    for (let h = 0; h < 24; h++) {
      html += `<rect class="morph-bar" id="s4-bar-${h}" x="${xPos(h)}" y="${yPos(EPIAS[h].co2)}" width="22" height="${380 - yPos(EPIAS[h].co2)}" rx="4" fill="#00E58F"/>`;
      if (h % 3 === 0 || h === 20) {
        html += `<text x="${xPos(h) + 11}" y="405" text-anchor="middle" fill="#8FA39A" font-family="JetBrains Mono Variable,monospace" font-size="11">${String(h).padStart(2, "0")}</text>`;
      }
    }
    svg.innerHTML = html;

    function goster(kaggleMi) {
      const dizi = kaggleMi ? KAGGLE_CO2 : EPIAS.map((x) => x.co2);
      const yesiller = kaggleMi ? KAGGLE_YESIL : YESIL_SAATLER;
      const mn = Math.min(...dizi), mx = Math.max(...dizi);
      for (let h = 0; h < 24; h++) {
        const b = $(`#s4-bar-${h}`);
        const y = yPos(dizi[h]);
        b.setAttribute("y", y.toFixed(1));
        b.setAttribute("height", Math.max(8, 380 - y).toFixed(1));
        b.setAttribute("fill", yesiller.has(h) ? (kaggleMi ? "#EF5347" : "#00E58F") : co2Renk(dizi[h], mn, mx));
        b.setAttribute("fill-opacity", yesiller.has(h) ? "0.95" : "0.52");
      }
      const bant = $("#s4-bant");
      if (kaggleMi) {
        bant.setAttribute("x", xPos(17) - 4);
        bant.setAttribute("stroke", "#EF5347");
        bant.setAttribute("fill", "rgba(239,83,71,0.12)");
        $("#s4-durum").textContent = "YANILTICI GÖRÜNÜM: KAGGLE 2018–23 (LİSANSSIZ GÜNEŞ YOK → 17–20 YEŞİL!)";
        $("#s4-durum").style.color = "var(--kizil)";
      } else {
        bant.setAttribute("x", xPos(11) - 4);
        bant.setAttribute("stroke", "#00E58F");
        bant.setAttribute("fill", "rgba(0,229,143,0.12)");
        $("#s4-durum").textContent = "GERÇEK TABLO: EPİAŞ 2024–26 (LİSANSSIZ GÜNEŞ DAHİL → 11–14 EN YEŞİL)";
        $("#s4-durum").style.color = "var(--yesil)";
      }
      $("#s4-kaggle").classList.toggle("aktif", kaggleMi);
      $("#s4-epias").classList.toggle("aktif", !kaggleMi);
    }
    $("#s4-kaggle").onclick = () => goster(true);
    $("#s4-epias").onclick = () => goster(false);
    girisHook.s4 = () => {
      goster(true);
      if (!azHareket) setTimeout(() => { if (aktif === 3) goster(false); }, 1100);
    };
  })();

  // ==================== SLAYT 5: 24 SAATLİK ÇİFT EKSENLİ GRAFİK ====================
  (() => {
    const svg = $("#s5-svg");
    if (!svg) return;
    const xP = (h) => 90 + h * 62;
    const yC = (c) => 470 - (c / 480) * 410;
    const yF = (f) => 470 - (f / 3500) * 410;

    let out = [0, 160, 320, 480].map((v) =>
      `<line x1="78" x2="1570" y1="${yC(v)}" y2="${yC(v)}" stroke="rgba(238,243,240,0.09)" stroke-dasharray="5 5"/>
       <text x="66" y="${yC(v) + 5}" text-anchor="end" fill="#8FA39A" font-family="JetBrains Mono Variable,monospace" font-size="14">${v} g</text>
       <text x="1584" y="${yC(v) + 5}" fill="#8FA8FF" font-family="JetBrains Mono Variable,monospace" font-size="14">${Math.round((v / 480) * 3500)} TL</text>`
    ).join("");
    out += `<rect x="${xP(11) - 8}" y="52" width="${4 * 62 - 6}" height="422" rx="10" fill="rgba(0,229,143,0.08)" stroke="#00E58F" stroke-opacity="0.5" stroke-dasharray="6 5"/>`;

    EPIAS.forEach((d) => {
      const y = yC(d.co2), h = 470 - y;
      out += `<g class="s5-cubuk" data-h="${d.h}">
        <rect x="${xP(d.h)}" y="50" width="56" height="440" fill="transparent"/>
        <rect x="${xP(d.h) + 6}" y="${y.toFixed(1)}" width="40" height="${h.toFixed(1)}" rx="6" fill="${YESIL_SAATLER.has(d.h) ? "#00E58F" : co2Renk(d.co2)}" fill-opacity="${YESIL_SAATLER.has(d.h) ? "0.95" : "0.68"}"/>
        <text x="${xP(d.h) + 26}" y="502" text-anchor="middle" fill="${YESIL_SAATLER.has(d.h) ? "#00E58F" : d.h === 20 ? "#EF5347" : "#8FA39A"}" font-family="JetBrains Mono Variable,monospace" font-size="14" font-weight="${YESIL_SAATLER.has(d.h) || d.h === 20 ? "700" : "500"}">${String(d.h).padStart(2, "0")}</text>
      </g>`;
    });

    const pts = EPIAS.map((d) => `${(xP(d.h) + 26).toFixed(1)},${yF(d.fiyat).toFixed(1)}`).join(" ");
    out += `<polyline class="s5-cizgi" fill="none" stroke="#8FA8FF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/>`;
    out += `<circle class="nabiz-halka" cx="${xP(12) + 26}" cy="${yF(1357.12)}" r="10" fill="none" stroke="#00E58F" stroke-width="2.5"/>`;
    out += `<circle cx="${xP(12) + 26}" cy="${yF(1357.12)}" r="6" fill="#00E58F"/>`;
    out += `<circle class="nabiz-halka" cx="${xP(20) + 26}" cy="${yF(3118.45)}" r="10" fill="none" stroke="#EF5347" stroke-width="2.5"/>`;
    out += `<circle cx="${xP(20) + 26}" cy="${yF(3118.45)}" r="6" fill="#EF5347"/>`;
    svg.innerHTML = out;

    const hud = $("#s5-hud");
    $$(".s5-cubuk", svg).forEach((g) => {
      g.addEventListener("mouseenter", () => {
        const d = EPIAS[+g.dataset.h];
        hud.textContent = `SAAT ${sa(d.h)} → ${fmt(d.co2, 1)} g CO₂/kWh · %${fmt(d.yesil * 100, 1)} YENİLENEBİLİR · PTF ${fmt(d.fiyat, 0)} TL/MWh`;
        hud.style.color = YESIL_SAATLER.has(d.h) ? "var(--yesil)" : d.h === 20 ? "var(--kizil)" : "var(--yazi)";
      });
    });
  })();

  // ==================== SLAYT 7: TARİFE / PTF GEÇİŞİ ====================
  (() => {
    const co2Btn = $("#s7-mod-co2"), tlBtn = $("#s7-mod-tl");
    if (!co2Btn || !tlBtn) return;
    const ayarla = (tlMi) => {
      co2Btn.classList.toggle("aktif", !tlMi);
      tlBtn.classList.toggle("aktif", tlMi);
      if (tlMi) {
        $("#s7-bar-gece").style.setProperty("--w", "47.6%");
        $("#s7-bar-gunduz").style.setProperty("--w", "70.9%");
        $("#s7-bar-puant").style.setProperty("--w", "100%");
        $("#s7-val-gece").textContent = "2,94 TL";
        $("#s7-val-gunduz").textContent = "4,38 TL";
        $("#s7-val-puant").textContent = "6,17 TL";
      } else {
        $("#s7-bar-gece").style.setProperty("--w", "100%");
        $("#s7-bar-gunduz").style.setProperty("--w", "85.1%");
        $("#s7-bar-puant").style.setProperty("--w", "89.9%");
        $("#s7-val-gece").textContent = "416 g";
        $("#s7-val-gunduz").textContent = "354 g";
        $("#s7-val-puant").textContent = "374 g";
      }
    };
    co2Btn.onclick = () => ayarla(false);
    tlBtn.onclick = () => ayarla(true);
  })();

  // ==================== SLAYT 8: CANLI PROTOTİP 3 SEKME ====================
  (() => {
    const kap = $("#s8-icerik");
    if (!kap) return;
    const gorunumler = {
      yesil: `
        <div class="izgara-2" style="gap:34px;align-items:center;">
          <div>
            <div class="mono" style="font-size:15px;color:var(--yesil);font-weight:700;">SEKME 01 · YEŞİL SAATLER &amp; TAHMİN</div>
            <h3 style="font-size:42px;margin:10px 0 16px;">24 Saatlik Karbon Kadranı</h3>
            <p class="muted" style="font-size:22px;line-height:1.45;">
              Kullanıcı yarının saatlik CO₂ yoğunluğu tahmini (<b>10:00–13:00 yeşil pencere</b>) ile 24.840 saatlik EPİAŞ ortalaması arasında anlık geçiş yapar; seçtiği işi en temiz veya en ucuz saate kıyaslar.
            </p>
            <div style="display:flex;gap:14px;margin-top:22px;">
              <span class="sentetik-etiket" style="color:var(--yesil);">323 g/kWh @ 12:00</span>
              <span class="sentetik-etiket">1.357 TL/MWh @ 12:00</span>
            </div>
          </div>
          <div class="kart" style="background:#101815;display:flex;justify-content:space-between;align-items:center;gap:20px;">
            <div>
              <div class="mono muted" style="font-size:13px;">YARIN TAHMİNİ (2026-11-01)</div>
              <div class="mono" style="font-size:48px;font-weight:800;color:var(--yesil);margin:8px 0;">10:00–13:00</div>
              <div class="mono" style="font-size:18px;">En temiz saat: <b>11:00 (308 g)</b></div>
            </div>
            <div style="width:140px;height:140px;border-radius:50%;border:14px solid #00E58F;border-top-color:#EF5347;border-right-color:#F59E0B;display:grid;place-items:center;">
              <span class="mono" style="font-size:24px;font-weight:800;color:#00E58F;">%58</span>
            </div>
          </div>
        </div>`,
      evim: `
        <div class="izgara-2" style="gap:34px;align-items:center;">
          <div>
            <div class="mono" style="font-size:15px;color:var(--kehribar);font-weight:700;">SEKME 02 · EVİM YÜK PROFİLİ &amp; TARİFE</div>
            <h3 style="font-size:42px;margin:10px 0 16px;">Alışkanlıktan Tüketim &amp; 3 Zamanlı Fatura</h3>
            <p class="muted" style="font-size:22px;line-height:1.45;">
              Kişisel veri ya da adres almadan, kullanıcının girdiği esnek cihazlarla günlük kWh eğrisi çizilir. Üç zamanlı tarife kartı gerçek fatura farkını (<b>1,80 TL/kWh</b>) tek zamanlı tarifedeki 0 TL farkıyla birlikte gösterir.
            </p>
          </div>
          <div class="kart" style="background:#101815;">
            <div class="mono muted" style="font-size:13px;margin-bottom:14px;">ÖRNEK AİLE PROFİLİ (SENTETİK)</div>
            <div style="display:grid;gap:12px;">
              <div style="display:flex;justify-content:space-between;font-size:18px;"><span>Çamaşır (0,9 kW × 2 sa)</span><span class="mono" style="color:var(--yesil);">19:00 → 12:00</span></div>
              <div style="display:flex;justify-content:space-between;font-size:18px;"><span>Bulaşık (1,0 kW × 2 sa)</span><span class="mono" style="color:var(--yesil);">20:00 → 11:00</span></div>
              <div style="border-top:1px solid var(--cizgi);padding-top:12px;display:flex;justify-content:space-between;font-size:22px;font-weight:800;">
                <span>AYLIK FARK</span><span class="mono" style="color:var(--yesil);">−6,0 kg CO₂ · −205 TL</span>
              </div>
            </div>
          </div>
        </div>`,
      plan: `
        <div class="izgara-2" style="gap:34px;align-items:center;">
          <div>
            <div class="mono" style="font-size:15px;color:var(--menekse);font-weight:700;">SEKME 03 · YZ PLANLAYICI &amp; PUAN</div>
            <h3 style="font-size:42px;margin:10px 0 16px;">Doğal Dilden Optimize Plan</h3>
            <p class="muted" style="font-size:22px;line-height:1.45;">
              Kullanıcı gününü cümleyle yazar, müsait olmadığı saatleri kapatır. 8 basamaklı YZ zinciri metni JSON'a çevirir; <b>planla.ts</b> işleri en yeşil açık pencereye koyar. Puan ve rozetler tarayıcıda tutulur.
            </p>
          </div>
          <div class="kart" style="background:#101815;">
            <div class="mono menekse" style="font-size:14px;margin-bottom:10px;">OK // NEMOTRON-3.5 → KURAL TABANLI PLAN</div>
            <div style="background:#070A09;border-radius:12px;padding:16px;font-family:var(--font-mono);font-size:16px;line-height:1.6;">
              <div><span style="color:#EF5347;">08:00–17:00</span> MÜSAİT DEĞİL (OKUL)</div>
              <div><span style="color:#00E58F;">17:00</span> Çamaşır (en yeşil uygun pencere)</div>
              <div><span style="color:#00E58F;">[YAPTIM]</span> → Puan = kaçınılan g ÷ 10 · localStorage</div>
            </div>
          </div>
        </div>`,
    };

    const sec = (k) => {
      kap.innerHTML = gorunumler[k];
      $$("[data-sekme]").forEach((b) => {
        const a = b.dataset.sekme === k;
        b.classList.toggle("aktif", a);
        b.classList.toggle("btn-birincil", a);
        b.classList.toggle("btn-ikincil", !a);
      });
    };
    $$("[data-sekme]").forEach((b) => (b.onclick = () => sec(b.dataset.sekme)));
    sec("yesil");
  })();

  // ==================== SLAYT 9: İNTERAKTİF CİHAZ KAYDIRMA ====================
  (() => {
    const liste = $("#s9-cihazlar"), slider = $("#s9-slider");
    if (!liste || !slider) return;
    let secili = CIHAZLAR[0];

    liste.innerHTML = CIHAZLAR.map((c, idx) => `
      <button type="button" class="cihaz-chip${idx === 0 ? " secili" : ""}" data-id="${c.id}">
        <div>
          <div style="font-size:23px;font-weight:700;">${c.ad}</div>
          <small class="mono" style="font-size:14px;opacity:.8;">${fmt(c.kw, 1)} kW × ${c.sure} saat = ${fmt(c.kw * c.sure, 1)} kWh</small>
        </div>
        <span class="mono" style="font-size:18px;font-weight:800;">SEÇ →</span>
      </button>`).join("");

    const hesapla = () => {
      const bas = +slider.value;
      // En düşük CO2'li başlangıcı bul
      let enSaat = 12, enCo2 = Infinity;
      for (let s = 0; s < 24; s++) {
        let sum = 0;
        for (let k = 0; k < secili.sure; k++) sum += secili.kw * EPIAS[(s + k) % 24].co2;
        if (sum < enCo2) { enCo2 = sum; enSaat = s; }
      }
      let eskiCo2 = 0, eskiTl = 0, yeniTl = 0, eskiPtf = 0, yeniPtf = 0;
      for (let k = 0; k < secili.sure; k++) {
        const e = (bas + k) % 24, y = (enSaat + k) % 24;
        eskiCo2 += secili.kw * EPIAS[e].co2;
        eskiTl += secili.kw * tlKwh(e);
        yeniTl += secili.kw * tlKwh(y);
        eskiPtf += (secili.kw * EPIAS[e].fiyat) / 1000;
        yeniPtf += (secili.kw * EPIAS[y].fiyat) / 1000;
      }
      const farkG = eskiCo2 - enCo2, farkTl = eskiTl - yeniTl, farkPtf = eskiPtf - yeniPtf;
      const puan = Math.max(1, Math.round(Math.max(0, farkG) / 10));

      $("#s9-saat-yazi").textContent = `${sa(bas)} → ${sa(enSaat)}`;
      $("#s9-svg-eski").textContent = sa(bas);
      $("#s9-svg-yeni").textContent = sa(enSaat);
      $("#s9-svg-kwh").textContent = `${fmt(secili.kw * secili.sure, 1)} kWh`;
      $("#s9-co2").textContent = (farkG >= 0 ? "−" : "+") + fmt(Math.abs(farkG), 0) + " g";
      $("#s9-tl").textContent = (farkTl >= 0 ? "+" : "−") + fmt(Math.abs(farkTl), 2) + " TL";
      $("#s9-ptf").textContent = (farkPtf >= 0 ? "+" : "−") + fmt(Math.abs(farkPtf), 2) + " TL";
      $("#s9-puan").textContent = "+" + puan + " pt";
    };

    $$(".cihaz-chip", liste).forEach((b) => {
      b.onclick = () => {
        secili = CIHAZLAR.find((x) => x.id === b.dataset.id);
        $$(".cihaz-chip", liste).forEach((el) => el.classList.toggle("secili", el === b));
        hesapla();
      };
    });
    slider.oninput = hesapla;
    hesapla();
  })();

  // ==================== SLAYT 10: 8 BASAMAKLI YZ DEVRE KESİCİ ====================
  (() => {
    const dugumler = $$("#s10-zincir .yz-dugum");
    const durum = $("#s10-durum");
    if (!dugumler.length) return;
    let asama = 0;

    function ciz(n) {
      asama = n;
      dugumler.forEach((d, i) => {
        d.classList.remove("aktif-dugum", "hata-dugum");
        if (i < n) d.classList.add("hata-dugum");
        else if (i === n) d.classList.add("aktif-dugum");
      });
      if (n === 0) {
        durum.textContent = "AKTİF MODEL: NIM NEMOTRON 3.5 (7/7 TEST)";
        durum.style.color = "var(--yesil)";
      } else if (n === 1) {
        durum.textContent = "DEVRE KESİCİ → GEMİNİ 3.1 FLASH-LİTE DEVREDE";
        durum.style.color = "var(--kehribar)";
      } else if (n === 2) {
        durum.textContent = "SALDIRI / SAYI UYDURMA RED → ŞEMA MUHAFIZI YAKALADI";
        durum.style.color = "var(--menekse)";
      } else {
        durum.textContent = "TÜM API ÇEVRİMDIŞI → KURAL TABANLI YEDEK %100 ÇALIŞTI";
        durum.style.color = "var(--yesil)";
      }
    }
    $("#s10-ariza").onclick = () => ciz((asama + 1) % 4);
    $("#s10-sifirla").onclick = () => ciz(0);
  })();

  // ==================== SLAYT 12: 40 EV + 81 İL TÜRKİYE SİMÜLASYONU ====================
  (() => {
    const svgYok = $("#s12-ev-yok"), svgVar = $("#s12-ev-var"), tuval = $("#s12-harita");
    if (!svgYok || !svgVar || !tuval) return;
    const HANE_SAYISI = 26977795;

    // Deterministik 40 ev profili (web/src/simulasyon.ts mantığıyla birebir)
    let seed = 14122026;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const evler = Array.from({ length: 40 }, (_, i) => {
      const isler = [
        { kw: 0.9, sure: 2, eski: [18, 19, 20, 21, 10, 22][i % 6], yeni: 11 + (i % 3) },
        ...(rnd() < 0.75 ? [{ kw: 1.0, sure: 2, eski: [20, 21, 14, 22][i % 4], yeni: 12 + (i % 2) }] : []),
        ...(rnd() < 0.5 ? [{ kw: 1.8, sure: 1, eski: 20, yeni: 20 }] : []),
      ];
      return isler;
    });

    const evCiz = (svg) => {
      svg.innerHTML = evler.map((_, i) => {
        const x = 18 + (i % 8) * 47 + ((Math.floor(i / 8) % 2) * 10);
        const y = 14 + Math.floor(i / 8) * 45;
        return `<g transform="translate(${x} ${y})">
          <path d="M0 13 L14 2 L28 13 Z" fill="#1B2822"/>
          <rect x="3" y="13" width="22" height="17" rx="2" fill="#131D19" stroke="rgba(238,243,240,0.12)"/>
          <rect class="ev-pencere" x="9" y="17" width="10" height="8" rx="1"/>
        </g>`;
      }).join("");
    };
    evCiz(svgYok); evCiz(svgVar);

    const pencYok = $$(".ev-pencere", svgYok), pencVar = $$(".ev-pencere", svgVar);

    // Yıllık fark hesabı
    let yilYokG = 0, yilVarG = 0, yilYokTl = 0, yilVarTl = 0;
    evler.forEach((isler) => isler.forEach((c) => {
      for (let k = 0; k < c.sure; k++) {
        const eh = (c.eski + k) % 24, yh = (c.yeni + k) % 24;
        yilYokG += c.kw * EPIAS[eh].co2 * 260;
        yilVarG += c.kw * EPIAS[yh].co2 * 260;
        yilYokTl += c.kw * tlKwh(eh) * 260;
        yilVarTl += c.kw * tlKwh(yh) * 260;
      }
    }));
    const evKg = (yilYokG - yilVarG) / 1000 / 40, evTl = (yilYokTl - yilVarTl) / 40;
    const kasabaKg = (yilYokG - yilVarG) / 1000;

    // 81 il koordinatları (web/src/harita.ts ile aynı)
    const ILLER = [
      ["İstanbul",41.01,28.98,5],["Ankara",39.93,32.86,4],["İzmir",38.42,27.14,4],["Bursa",40.19,29.06,3],
      ["Antalya",36.89,30.71,3],["Adana",37.0,35.32,3],["Konya",37.87,32.48,3],["Gaziantep",37.07,37.38,3],
      ["Şanlıurfa",37.16,38.79,2],["Diyarbakır",37.91,40.24,2],["Kayseri",38.73,35.49,2],["Samsun",41.29,36.33,2],
      ["Trabzon",41.0,39.72,2],["Erzurum",39.9,41.27,1],["Van",38.5,43.38,2],["Malatya",38.35,38.31,1],
      ["Eskişehir",39.78,30.52,2],["Denizli",37.78,29.09,2],["Mersin",36.81,34.64,2],["Sivas",39.75,37.02,1],
      ["Hatay",36.2,36.16,2],["Kocaeli",40.77,29.92,2],["Tekirdağ",40.98,27.51,1],["Edirne",41.68,26.56,1],
      ["Çanakkale",40.15,26.41,1],["Balıkesir",39.65,27.88,1],["Muğla",37.22,28.36,1],["Afyon",38.76,30.54,1],
      ["Zonguldak",41.45,31.79,1],["Kastamonu",41.38,33.78,1],["Sinop",42.03,35.15,1],["Ordu",40.98,37.88,1],
      ["Rize",41.02,40.52,1],["Kars",40.6,43.1,1],["Ağrı",39.72,43.05,1],["Batman",37.88,41.13,1],
      ["Mardin",37.31,40.74,1],["Elazığ",38.67,39.22,1],["Erzincan",39.75,39.49,1],["Tokat",40.31,36.55,1],
      ["Çorum",40.55,34.95,1],["Kırıkkale",39.85,33.51,1],["Aksaray",38.37,34.03,1],["Isparta",37.76,30.55,1],
      ["Kahramanmaraş",37.58,36.94,1],["Adıyaman",37.76,38.28,1],["Bitlis",38.4,42.11,1],["Hakkari",37.57,43.74,1],
      ["Şırnak",37.52,42.46,1],["Siirt",37.93,41.94,1],["Muş",38.74,41.49,1],["Bolu",40.73,31.61,1],
      ["Düzce",40.84,31.16,1],["Sakarya",40.69,30.43,1],["Yozgat",39.82,34.8,1],["Nevşehir",38.62,34.71,1],
      ["Niğde",37.97,34.68,1],["Karaman",37.18,33.22,1],["Burdur",37.72,30.29,1],["Uşak",38.68,29.4,1],
      ["Kütahya",39.42,29.98,1],["Manisa",38.61,27.43,1],["Aydın",37.85,27.84,1],["Bilecik",40.14,29.98,1],
      ["Karabük",41.2,32.62,1],["Bartın",41.64,32.34,1],["Amasya",40.65,35.83,1],["Giresun",40.91,38.39,1],
      ["Gümüşhane",40.46,39.48,1],["Artvin",41.18,41.82,1],["Ardahan",41.11,42.7,1],["Iğdır",39.92,44.04,1],
      ["Bingöl",38.88,40.5,1],["Tunceli",39.11,39.55,1],["Kilis",36.72,37.12,1],["Osmaniye",37.07,36.25,1],
      ["Kırşehir",39.15,34.16,1],["Çankırı",40.6,33.62,1],["Kırklareli",41.73,27.22,1],["Yalova",40.65,29.27,1],
      ["Bayburt",40.26,40.22,1],
    ];
    const ETIKET = new Set(["İstanbul", "Ankara", "İzmir", "Antalya", "Diyarbakır", "Trabzon", "Van"]);
    const ctx = tuval.getContext("2d");
    const W = 620, H = 295;
    tuval.width = W; tuval.height = H;
    const ko = Math.cos((39 * Math.PI) / 180), bg = (45 - 25.6) * ko, ey = 42.3 - 35.8;
    const sc = Math.min((W - 32) / bg, (H - 36) / ey);
    const ox = (W - bg * sc) / 2, oy = (H - ey * sc) / 2;
    const proj = (e, b) => [ox + (b - 25.6) * ko * sc, oy + (42.3 - e) * sc];
    let hSeed = 1412;
    const hRnd = () => ((hSeed = (hSeed * 16807) % 2147483647) - 1) / 2147483646;
    const noktalar = [], sehirler = [];
    ILLER.forEach(([ad, e, b, ag]) => {
      const [x, y] = proj(e, b);
      sehirler.push({ ad, x, y });
      const adet = 6 + ag * 3, yay = sc * (0.28 + ag * 0.06);
      for (let i = 0; i < adet; i++) {
        const a = hRnd() * Math.PI * 2, d = Math.pow(hRnd(), 0.72) * yay;
        noktalar.push({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d * 0.8, faz: hRnd() * 6.28, esik: hRnd() });
      }
    });

    let saat = 0, oynuyor = 0, raf = 0;
    const oranInput = $("#s12-oran"), saatBar = $("#s12-saat-bar"), oynatBtn = $("#s12-oynat");

    const haritaCiz = (t) => {
      ctx.clearRect(0, 0, W, H);
      const p = +oranInput.value / 100, yesil = YESIL_SAATLER.has(saat), ank = sehirler[1];
      const nabiz = (t * 0.0022) % 1;
      if (ank && (yesil || p > 0.15)) {
        ctx.strokeStyle = yesil ? `rgba(0,229,143,${(1 - nabiz) * 0.4})` : `rgba(245,158,11,${(1 - nabiz) * 0.2})`;
        ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ank.x, ank.y, nabiz * W * 0.55, 0, Math.PI * 2); ctx.stroke();
      }
      noktalar.forEach((n) => {
        const b = n.esik <= p, par = 0.55 + 0.45 * Math.sin(t * 0.003 + n.faz);
        ctx.fillStyle = b && yesil ? `rgba(0,229,143,${0.48 + par * 0.52})`
          : b ? `rgba(0,229,143,${0.25 + par * 0.35})`
          : saat >= 17 && saat <= 22 ? `rgba(239,83,71,${0.25 + par * 0.42})`
          : `rgba(143,163,154,${0.2 + par * 0.25})`;
        const boy = b && yesil ? 3.0 : 2.1;
        ctx.fillRect(n.x - boy / 2, n.y - boy / 2, boy, boy);
      });
      ctx.font = '600 11px "JetBrains Mono Variable",monospace';
      ctx.fillStyle = "rgba(238,243,240,0.65)";
      sehirler.forEach((s) => { if (ETIKET.has(s.ad)) ctx.fillText(s.ad, s.x + 5, s.y - 4); });
    };

    const gosterSaat = (h) => {
      saat = h;
      $("#s12-saat").textContent = sa(h);
      saatBar.value = String(h);
      const r = co2Renk(EPIAS[h].co2);
      const hesapGun = (yeni) => evler.reduce((sum, isler) => sum + isler.reduce((s, c) => {
        let g = 0;
        for (let k = 0; k < c.sure; k++) {
          const xh = ((yeni ? c.yeni : c.eski) + k) % 24;
          if (xh <= h) g += c.kw * EPIAS[xh].co2;
        }
        return s + g;
      }, 0), 0) / 1000;
      evler.forEach((isler, i) => {
        const yk = isler.some((c) => Array.from({ length: c.sure }, (_, k) => (c.eski + k) % 24).includes(h));
        const vr = isler.some((c) => Array.from({ length: c.sure }, (_, k) => (c.yeni + k) % 24).includes(h));
        pencYok[i].style.fill = yk ? r : "";
        pencVar[i].style.fill = vr ? r : "";
      });
      $("#s12-kg-yok").textContent = fmt(hesapGun(false), 1) + " kg CO₂";
      $("#s12-kg-var").textContent = fmt(hesapGun(true), 1) + " kg CO₂";
    };

    const oranGuncelle = () => {
      const p = +oranInput.value / 100, hane = HANE_SAYISI * p;
      $("#s12-oran-yazi").textContent = `%${oranInput.value} Katılım (${fmt(hane / 1e6, 1)} M hane)`;
      $("#s12-bir-ev").textContent = `−${fmt(evKg, 1)} kg · ${fmt(evTl, 0)} TL`;
      $("#s12-kasaba").textContent = `−${fmt(kasabaKg, 0)} kg CO₂`;
      $("#s12-tr").textContent = `−${fmt((evKg * hane) / 1000, 0)} ton CO₂`;
    };
    oranInput.oninput = oranGuncelle;
    oranGuncelle();

    const durdur = () => { clearInterval(oynuyor); oynuyor = 0; oynatBtn.textContent = "▶ Günü Oynat"; };
    const basla = () => {
      if (oynuyor) return;
      if (saat >= 23) saat = -1;
      oynatBtn.textContent = "⏸ Durdur";
      oynuyor = setInterval(() => {
        gosterSaat((saat + 1) % 24);
        if (saat === 23) durdur();
      }, 420);
    };
    oynatBtn.onclick = () => (oynuyor ? durdur() : basla());
    saatBar.oninput = () => { durdur(); gosterSaat(+saatBar.value); };

    const haritaDongu = (t) => { haritaCiz(t); raf = requestAnimationFrame(haritaDongu); };
    girisHook.s12 = () => {
      gosterSaat(11);
      if (azHareket) { haritaCiz(0); return; }
      if (!raf) raf = requestAnimationFrame(haritaDongu);
      basla();
    };
    cikisHook.s12 = () => {
      durdur();
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    };
  })();

  // ==================== SLAYT 13: YEŞİL TEŞVİK PRİMİ ====================
  (() => {
    const sl = $("#s13-slider");
    if (!sl) return;
    const guncelle = () => {
      const usr = +sl.value, gov = 5.0 - usr;
      $("#s13-oran-lbl").textContent = `Primi ayarla: ${fmt(usr, 2)} TL / kWh`;
      $("#s13-kamu").textContent = `+${fmt(gov, 2)} TL`;
      $("#s13-vatandas").textContent = `+${fmt(usr, 2)} TL`;
      $("#s13-yillik").textContent = `Günde 1 kWh → Yılda +${fmt(Math.round(usr * 365))} TL fatura / ulaşım kredisi.`;
    };
    sl.oninput = guncelle;
    guncelle();
  })();

  // ==================== SLAYT 16 KISAYOLLAR ====================
  if ($("#s16-demo-git")) $("#s16-demo-git").onclick = () => git(7);
  if ($("#s16-bas")) $("#s16-bas").onclick = () => git(0);

  // Başlat
  const basIdx = parseInt(location.hash.slice(1), 10);
  git(basIdx >= 1 && basIdx <= N ? basIdx - 1 : 0, true);
})();

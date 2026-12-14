import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { fmt, reduce } from "./ortak";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

let aktifTemizleyiciler: (() => void)[] = [];
let globalKuruldu = false;

/** Açılış perdesi: 0.9 sn telemetri çizimi ardından dairesel iris geçişi */
export function girisPerdesiKur() {
  const g = document.getElementById("giris");
  if (!g) return;
  if (reduce() || scrollY > 40) {
    g.remove();
    return;
  }
  const bitir = () => {
    if (!g.parentNode) return;
    g.classList.add("git");
    setTimeout(() => g.remove(), 900);
  };
  g.addEventListener("click", bitir, { once: true });
  setTimeout(bitir, 880);
}

/** Özel imleç ve manyetik düğme etkileşimi (pointer:fine cihazlarda) */
export function imlecKur() {
  if (globalKuruldu) return;
  globalKuruldu = true;

  const imlec = document.getElementById("imlec");
  if (!imlec || reduce() || !matchMedia("(pointer: fine)").matches) {
    imlec?.remove();
    return;
  }

  let mx = -120, my = -120, ix = -120, iy = -120;
  addEventListener("pointermove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  }, { passive: true });

  const adim = () => {
    ix += (mx - ix) * 0.22;
    iy += (my - iy) * 0.22;
    imlec.style.transform = `translate3d(${ix.toFixed(1)}px, ${iy.toFixed(1)}px, 0)`;
    requestAnimationFrame(adim);
  };
  requestAnimationFrame(adim);

  document.addEventListener("pointerover", (e) => {
    const hedef = (e.target as HTMLElement)?.closest?.("[data-imlec], button, a, input[type='range'], select") as HTMLElement | null;
    imlec.classList.remove("buyu", "yazi");
    imlec.textContent = "";
    if (!hedef) return;
    const etiket = hedef.dataset?.imlec;
    if (etiket) {
      imlec.classList.add("yazi");
      imlec.textContent = etiket;
    } else {
      imlec.classList.add("buyu");
    }
  });

  // Manyetik düğmeler (delegasyon ile dinamik DOM'da da çalışır)
  document.addEventListener("pointermove", (e) => {
    const el = (e.target as HTMLElement)?.closest?.(".miknatis") as HTMLElement | null;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1);
    const dy = ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1);
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  }, { passive: true });

  document.addEventListener("pointerout", (e) => {
    const el = (e.target as HTMLElement)?.closest?.(".miknatis") as HTMLElement | null;
    if (el) el.style.transform = "";
  });
}

/** Anticore op-art 24 saatlik manyetik halka arka planı */
function halkaKur(tuval: HTMLCanvasElement): () => void {
  const cx = tuval.getContext("2d");
  if (!cx) return () => {};

  const hareketsiz = reduce();
  const HALKA = 24, NOKTA = 130;
  let W = 0, H = 0, dpr = 1, mx = -9999, my = -9999, hmx = -9999, hmy = -9999, guc = 0, hguc = 0;
  let gorunur = true, raf = 0, aci = 0;

  const olc = () => {
    const r = tuval.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = r.width; H = r.height;
    tuval.width = Math.round(W * dpr);
    tuval.height = Math.round(H * dpr);
  };

  const ciz = () => {
    if (!W || !H) return;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    const dar = W < 900;
    const cx0 = dar ? W * 0.5 : W * 0.72;
    const cy0 = dar ? H * 0.68 : H * 0.52;
    const ic = Math.min(W, H) * (dar ? 0.2 : 0.24);
    const dis = Math.min(W, H) * (dar ? 0.48 : 0.58);
    const sigma2 = Math.pow(dis * 0.28, 2);

    cx.lineWidth = 1;
    for (let i = 0; i < HALKA; i++) {
      const k = i / (HALKA - 1);
      const r = ic + (dis - ic) * k;
      const alpha = (0.04 + 0.14 * Math.sin(k * Math.PI)).toFixed(3);
      cx.strokeStyle = i >= 10 && i <= 14 ? `rgba(0, 229, 143, ${(Number(alpha) * 1.45).toFixed(3)})` : `rgba(238, 243, 240, ${alpha})`;
      cx.beginPath();
      let basladi = false;
      for (let j = 0; j <= NOKTA; j++) {
        const a = (j / NOKTA) * Math.PI * 2 + aci * (1 - k * 0.45);
        // 24 saat dilimi gibi ince kesik aralıklar
        const kesik = Math.abs(Math.sin(a * 2)) < 0.04;
        if (kesik) {
          if (basladi) { cx.stroke(); basladi = false; }
          continue;
        }
        let px = cx0 + Math.cos(a) * r;
        let py = cy0 + Math.sin(a) * r;
        if (guc > 0.01) {
          const dx = mx - px, dy = my - py;
          const e = Math.exp(-(dx * dx + dy * dy) / (2 * sigma2)) * 0.16 * guc;
          px += dx * e; py += dy * e;
        }
        if (!basladi) { cx.beginPath(); cx.moveTo(px, py); basladi = true; }
        else cx.lineTo(px, py);
      }
      if (basladi) cx.stroke();
    }
  };

  const dongu = () => {
    raf = 0;
    mx += (hmx - mx) * 0.12;
    my += (hmy - my) * 0.12;
    guc += (hguc - guc) * 0.08;
    aci -= 0.0012;
    ciz();
    if (gorunur && !hareketsiz) raf = requestAnimationFrame(dongu);
  };

  const onMove = (e: PointerEvent) => {
    const r = tuval.getBoundingClientRect();
    hmx = e.clientX - r.left; hmy = e.clientY - r.top; hguc = 1;
    if (mx < -9000) { mx = hmx; my = hmy; }
  };
  const onLeave = () => { hguc = 0; };
  const onResize = () => { olc(); ciz(); };

  olc();
  const bolum = tuval.parentElement!;
  bolum.addEventListener("pointermove", onMove, { passive: true });
  bolum.addEventListener("pointerleave", onLeave);
  addEventListener("resize", onResize);

  const io = new IntersectionObserver((k) => {
    gorunur = k[0].isIntersecting;
    if (gorunur && !raf && !hareketsiz) raf = requestAnimationFrame(dongu);
  });
  io.observe(bolum);

  if (hareketsiz) ciz();
  else raf = requestAnimationFrame(dongu);

  return () => {
    if (raf) cancelAnimationFrame(raf);
    io.disconnect();
    bolum.removeEventListener("pointermove", onMove);
    bolum.removeEventListener("pointerleave", onLeave);
    removeEventListener("resize", onResize);
  };
}

/** Metni kelime maskelerine böler (Türkçe karakter noktalarını korur). */
function kelimelereBol(el: HTMLElement) {
  const metin = el.textContent?.trim() ?? "";
  if (!metin || el.dataset.bolundu) return;
  el.dataset.bolundu = "1";
  el.setAttribute("aria-label", metin);
  el.textContent = "";
  metin.split(/\s+/).forEach((k, i, arr) => {
    const dis = document.createElement("span");
    dis.className = "k-maske";
    dis.setAttribute("aria-hidden", "true");
    const ic = document.createElement("span");
    ic.textContent = k;
    dis.appendChild(ic);
    el.appendChild(dis);
    if (i < arr.length - 1) el.appendChild(document.createTextNode(" "));
  });
}

export function temizleEfektler() {
  ScrollTrigger.getAll().forEach((st) => st.kill());
  gsap.globalTimeline.getChildren(true, true, false).forEach((t) => t.kill());
  while (aktifTemizleyiciler.length) aktifTemizleyiciler.pop()!();
  const rayNav = document.getElementById("rayNav");
  if (rayNav) { rayNav.innerHTML = ""; rayNav.hidden = true; }
}

export function sayfaEfektleriKur(kok: HTMLElement) {
  temizleEfektler();

  const hareketsiz = reduce();
  const halka = kok.querySelector<HTMLCanvasElement>("#halka-tuval");
  if (halka) aktifTemizleyiciler.push(halkaKur(halka));

  // Üst çubuk ve sağ ray tema + aktif bölüm takibi
  const ust = document.getElementById("ust")!;
  const rayNav = document.getElementById("rayNav")!;
  const bolumler = Array.from(kok.querySelectorAll<HTMLElement>(":scope > section[id]"));
  if (bolumler.length > 1) {
    rayNav.hidden = false;
    rayNav.innerHTML = bolumler
      .map((b) => `<a href="#${b.id}"><span>${b.dataset.ad || b.id}</span><i></i></a>`)
      .join("");
    const navLinks = Array.from(rayNav.querySelectorAll<HTMLAnchorElement>("a"));
    navLinks.forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const hedef = document.getElementById(a.getAttribute("href")!.slice(1));
        if (hedef) {
          const y = hedef.getBoundingClientRect().top + scrollY - 60;
          scrollTo({ top: Math.max(0, y), behavior: hareketsiz ? "instant" : "smooth" });
        }
      });
    });

    const guncelleTema = () => {
      const yu = 72, yo = innerHeight * 0.45;
      for (const b of bolumler) {
        const r = b.getBoundingClientRect();
        const tema = b.dataset.tema || "koyu";
        if (r.top <= yu && r.bottom > yu) ust.dataset.tema = tema;
        if (r.top <= yo && r.bottom > yo) {
          rayNav.dataset.tema = tema;
          navLinks.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === `#${b.id}`)));
        }
      }
    };
    let uRaf = 0;
    const onScroll = () => {
      if (!uRaf) uRaf = requestAnimationFrame(() => { uRaf = 0; guncelleTema(); });
    };
    addEventListener("scroll", onScroll, { passive: true });
    guncelleTema();
    aktifTemizleyiciler.push(() => {
      if (uRaf) cancelAnimationFrame(uRaf);
      removeEventListener("scroll", onScroll);
    });
  } else {
    ust.dataset.tema = bolumler[0]?.dataset.tema || "koyu";
  }

  if (hareketsiz) {
    kok.querySelectorAll(".yanan .k").forEach((k) => k.classList.add("yan"));
    return;
  }

  // 1) Hero kinetik giriş + kadran dilimlerinin radyal açılışı + ScrambleText
  kok.querySelectorAll<HTMLElement>("[data-bol]").forEach(kelimelereBol);
  const heroKelimeler = kok.querySelectorAll(".hero h1 .k-maske > span");
  if (heroKelimeler.length) {
    gsap.from(heroKelimeler, { yPercent: 115, rotate: 3, duration: 0.95, ease: "expo.out", stagger: 0.055, delay: 0.08 });
  }
  const heroAlt = kok.querySelectorAll(".hero .kpi-kutu, .hero .kaydir-konsol, .hero .eylemler > *");
  if (heroAlt.length) {
    gsap.from(heroAlt, { y: 20, opacity: 0, duration: 0.8, ease: "expo.out", stagger: 0.06, delay: 0.25, clearProps: "transform,opacity" });
  }
  const dilimler = kok.querySelectorAll(".dilim");
  if (dilimler.length) {
    gsap.from(dilimler, { opacity: 0, scale: 0.68, svgOrigin: "270 270", duration: 0.85, ease: "expo.out", stagger: 0.03 });
    gsap.from(".kadran .orta > *", { opacity: 0, y: 10, duration: 0.7, delay: 0.45, ease: "expo.out", stagger: 0.07 });
  }

  // ScrambleText SF Mono telemetri çözümü
  kok.querySelectorAll<HTMLElement>("[data-karis]").forEach((el) => {
    const hedef = el.textContent ?? "";
    gsap.fromTo(
      el,
      { scrambleText: { text: hedef, chars: "0123456789#%/·<>", speed: 0.65 } },
      {
        scrambleText: { text: hedef, chars: "0123456789#%/·<>", revealDelay: 0.08, speed: 0.6 },
        duration: 0.9,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
  });

  // Hayalet izler: hızlı kaydırırken başlıklarda ince katman izi
  const hayaletler: { el: HTMLElement; k: number }[] = [];
  kok.querySelectorAll<HTMLElement>(".esnek").forEach((h) => {
    const kopya = document.createElement("span");
    kopya.className = "hyl";
    kopya.setAttribute("aria-hidden", "true");
    kopya.textContent = h.textContent;
    h.appendChild(kopya);
    hayaletler.push({ el: kopya, k: 1 });
  });
  let sonY = scrollY, hiz = 0, hayRaf = 0;
  if (hayaletler.length) {
    const izle = () => {
      const dy = scrollY - sonY;
      sonY = scrollY;
      hiz += (dy - hiz) * 0.14;
      const v = Math.max(-40, Math.min(40, hiz));
      const op = Math.min(0.65, Math.abs(v) / 28);
      for (const h of hayaletler) {
        h.el.style.transform = `translate3d(0, ${(-v * 1.4).toFixed(1)}px, 0)`;
        h.el.style.opacity = op.toFixed(3);
      }
      hayRaf = requestAnimationFrame(izle);
    };
    hayRaf = requestAnimationFrame(izle);
    aktifTemizleyiciler.push(() => cancelAnimationFrame(hayRaf));
  }

  // 2) Dalga perde geçişi (scroll-scrubbed scaleY)
  kok.querySelectorAll<HTMLElement>(".dalga-ust").forEach((b) => {
    const d = document.createElement("div");
    d.className = "dalga";
    d.setAttribute("aria-hidden", "true");
    if (b.dataset.dalgaRenk) d.style.setProperty("--dalga-renk", b.dataset.dalgaRenk);
    b.prepend(d);
    gsap.fromTo(d, { scaleY: 1 }, { scaleY: 0, ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "top 10%", scrub: true } });
  });

  // 3) Hız duyarlı çapraz şeritler (bantlar)
  const bantRays = Array.from(kok.querySelectorAll<HTMLElement>(".bant-ray")).map((el, idx) => ({
    el,
    x: 0,
    yon: idx % 2 === 0 ? 1 : -1,
  }));
  if (bantRays.length) {
    let bantHiz = 0, bantAktif = false;
    ScrollTrigger.create({
      trigger: ".bantlar",
      start: "top bottom",
      end: "bottom top",
      onToggle: (s) => (bantAktif = s.isActive),
      onUpdate: (s) => (bantHiz = gsap.utils.clamp(-10, 10, s.getVelocity() / 280)),
    });
    const tickBant = (_t: number, dt: number) => {
      if (!bantAktif) return;
      bantHiz *= 0.93;
      for (const b of bantRays) {
        const w = b.el.scrollWidth / 2 || 600;
        b.x -= b.yon * (0.7 + Math.abs(bantHiz)) * dt * 0.055 * (bantHiz < 0 ? -1 : 1);
        b.x = gsap.utils.wrap(-w, 0, b.x);
        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, 0, 0)`;
      }
    };
    gsap.ticker.add(tickBant);
    aktifTemizleyiciler.push(() => gsap.ticker.remove(tickBant));
  }

  // 4) Kelime kelime yanan bildiri (ScrollTrigger scrub)
  const yanan = kok.querySelector<HTMLElement>(".yanan");
  if (yanan) {
    const kelimeler = Array.from(yanan.querySelectorAll<HTMLElement>(".k"));
    ScrollTrigger.create({
      trigger: ".hikaye",
      start: "top 65%",
      end: "bottom 55%",
      scrub: true,
      onUpdate: (s) => {
        const n = Math.round(s.progress * (kelimeler.length + 1));
        kelimeler.forEach((k, i) => k.classList.toggle("yan", i < n));
      },
    });
  }

  // 5) Yatay sabitlenen ray (masaüstünde pin + scrub; telefonda dikey kartlar)
  const akilSahne = kok.querySelector<HTMLElement>(".akil-sahne");
  const akilRay = kok.querySelector<HTMLElement>(".akil-ray");
  if (akilSahne && akilRay) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      const mesafe = () => Math.max(0, akilRay.scrollWidth - akilSahne.clientWidth);
      const cubuklar = Array.from(kok.querySelectorAll<HTMLElement>(".akil-ilerleme i b"));
      gsap.to(akilRay, {
        x: () => -mesafe(),
        ease: "none",
        scrollTrigger: {
          trigger: akilSahne,
          start: "top top",
          end: () => "+=" + Math.max(900, mesafe()),
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            const q = s.progress * 3;
            cubuklar.forEach((b, i) => {
              const v = Math.max(0, Math.min(1, q - i));
              b.style.transform = `scaleX(${v.toFixed(3)})`;
            });
          },
        },
      });
    });
    aktifTemizleyiciler.push(() => mm.revert());
  }

  // 6) Kart açılışları (clip-path) ve sayarak gelen rakamlar
  const kartlar = kok.querySelectorAll(".grafik-kart, .s-kart, .terminal-kart");
  if (kartlar.length) {
    gsap.from(kartlar, {
      clipPath: "inset(10% 4% 4% 4% round 18px)",
      y: 26,
      opacity: 0,
      duration: 0.85,
      ease: "expo.out",
      stagger: 0.08,
      clearProps: "clipPath,transform,opacity",
      scrollTrigger: { trigger: kartlar[0], start: "top 86%", once: true },
    });
  }

  kok.querySelectorAll<HTMLElement>("[data-say]").forEach((el) => {
    const son = parseFloat(el.dataset.say || "0");
    const ond = (el.dataset.say?.split(".")[1] || "").length;
    const on = el.dataset.on || "";
    const ek = el.dataset.son || "";
    const o = { v: 0 };
    gsap.to(o, {
      v: son,
      duration: 1.35,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => {
        el.textContent = on + fmt(o.v, ond) + ek;
      },
    });
  });

  // Köşe kilit çerçevesi (bölüm başına oturunca hafif çerçeve darbesi)
  const tikEl = document.getElementById("tik");
  if (tikEl) {
    let tRaf: number | undefined;
    const onEnd = () => {
      clearTimeout(tRaf);
      tRaf = window.setTimeout(() => {
        if (bolumler.some((b) => Math.abs(b.getBoundingClientRect().top - 60) < 28)) {
          gsap.fromTo(tikEl, { opacity: 0.55, scale: 1.015 }, { opacity: 0, scale: 1, duration: 0.5, ease: "power2.out", overwrite: true });
        }
      }, 90);
    };
    addEventListener("scroll", onEnd, { passive: true });
    aktifTemizleyiciler.push(() => {
      clearTimeout(tRaf);
      removeEventListener("scroll", onEnd);
    });
  }

  if (document.fonts && document.fonts.status !== "loaded") {
    document.fonts.addEventListener("loadingdone", () => ScrollTrigger.refresh(), { once: true });
  }
}

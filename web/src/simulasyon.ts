import type { Veri, Cihaz } from "./veri";
import { fmt, sa, co2Renk, reduce } from "./ortak";
import { tlKwh, TARIFE_TARIHI } from "./tarife";

/* Kasaba simülasyonu: 40 evlik örnek kasaba, aynı gün iki kez.
   Solda herkes alışkanlığıyla çalıştırır; sağda zamanlayıcısı olan makineler (çamaşır, bulaşık) Yeşil Saat'in önerdiği saate kayar.
   Ütü kaymaz: başında insan gerekir. CO₂: data.json saatlik ortalama yoğunluk. TL: üç zamanlı mesken tarifesi (tarife.ts).
   Alışkanlıklar ve haftalık kullanım sayıları VARSAYIMDIR (sentetik); sitede öyle yazar. */

export const HANE_SAYISI = 26_977_795; // TÜİK, İstatistiklerle Aile 2025 (ADNKS), basında aktarılan rakam
const EV = 40, SUTUN = 8;
const HAFTALIK: Record<string, number> = { camasir: 4, bulasik: 6, utu: 2 }; // varsayım
const KAYAR = new Set(["camasir", "bulasik"]);

interface Calisma { id: string; kw: number; sure: number; eski: number; yeni: number }
interface Ev { calismalar: Calisma[] }

function rastgele(tohum: number) { // mulberry32: her açılışta aynı kasaba
  return () => { tohum |= 0; tohum = (tohum + 0x6d2b79f5) | 0; let t = Math.imul(tohum ^ (tohum >>> 15), 1 | tohum);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const sec = (r: () => number, dagilim: [number, number[]][]) => {
  let x = r();
  for (const [p, saatler] of dagilim) { if ((x -= p) <= 0) return saatler[Math.floor(r() * saatler.length)]; }
  const son = dagilim[dagilim.length - 1][1]; return son[Math.floor(r() * son.length)];
};

function kasabaKur(co2: number[], cihazlar: Cihaz[]): Ev[] {
  const r = rastgele(14122026), c = (id: string) => cihazlar.find((x) => x.id === id)!;
  // Yeşil pencereler: süresi d olan iş için başlangıç saatleri, ortalama CO₂'ye göre sıralı; en iyiye %1,5 yakın olanlar.
  const pencere = (d: number) => {
    const aday = Array.from({ length: 25 - d }, (_, s) => ({ s, ort: co2.slice(s, s + d).reduce((a, b) => a + b, 0) / d })).sort((a, b) => a.ort - b.ort);
    return aday.filter((a) => a.ort <= aday[0].ort * 1.015).map((a) => a.s);
  };
  return Array.from({ length: EV }, (_, i) => {
    const liste: Calisma[] = [];
    const ekle = (id: string, eski: number) => {
      const ch = c(id); if (!ch) return;
      const p = pencere(ch.sure_saat), yeni = KAYAR.has(id) ? p[i % p.length] : eski;
      liste.push({ id, kw: ch.kw, sure: ch.sure_saat, eski, yeni });
    };
    ekle("camasir", sec(r, [[0.55, [18, 19, 20, 21]], [0.2, [9, 10, 11]], [0.25, [22]]]));
    if (r() < 0.75) ekle("bulasik", sec(r, [[0.7, [20, 21]], [0.2, [22]], [0.1, [14]]]));
    if (r() < 0.5) ekle("utu", sec(r, [[1, [19, 20, 21]]]));
    return { calismalar: liste };
  });
}

const saatler = (c: Calisma, yeni: boolean) => Array.from({ length: c.sure }, (_, k) => ((yeni ? c.yeni : c.eski) + k) % 24);
/** Bir çalışmanın günlük CO₂ (g) ve TL'si. */
const hesap = (c: Calisma, yeni: boolean, co2: number[]) =>
  saatler(c, yeni).reduce((a, h) => ({ g: a.g + c.kw * co2[h], tl: a.tl + c.kw * tlKwh(h) }), { g: 0, tl: 0 });

export function simHtml(): string {
  const kasaba = (yon: string, baslik: string) => `
    <figure class="kasaba ${yon}">
      <figcaption><span class="k-ad">${baslik}</span><span class="k-sayac mono" data-sayac="${yon}">0 kg CO₂</span></figcaption>
      <svg viewBox="0 0 400 268" role="img" aria-label="${baslik}: 40 evlik kasaba" data-kasaba="${yon}"></svg>
    </figure>`;
  return `
    <section class="ekran sim"><div class="ic">
      <h2>Bir kasaba, aynı gün, iki kez.</h2>
      <p class="buyuk">40 evlik örnek bir kasaba. Solda herkes alışkanlığına göre çalıştırıyor. Sağda çamaşır ve bulaşık makinesi Yeşil Saat'in önerdiği saate kurulu. <span class="etiket-sentetik">örnek/sentetik alışkanlık</span></p>
      <div class="sim-kontrol">
        <button class="sim-oynat" type="button" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="oynat" d="M6 4l10 6-10 6z"/><g class="dur"><rect x="5" y="4" width="3.5" height="12" rx="1"/><rect x="11.5" y="4" width="3.5" height="12" rx="1"/></g></svg><span>Günü oynat</span></button>
        <output class="sim-saat mono" aria-live="off">00:00</output>
        <input class="sim-cubuk" type="range" min="0" max="23" step="1" value="0" aria-label="Simülasyon saati">
      </div>
      <div class="kasabalar">${kasaba("yok", "Yeşil Saat yok")}${kasaba("var", "Yeşil Saat var")}</div>
      <div class="sim-sonuc"></div>
      <label class="benimseme">Yeşil Saat'i kullanan hane oranı <input type="range" min="1" max="100" step="1" value="10"><output class="mono">%10</output></label>
      <p class="not sim-not"></p>
    </div></section>`;
}

export function simKur(el: HTMLElement, v: Veri, cihazlar: Cihaz[]) {
  const kok = el.querySelector<HTMLElement>(".sim");
  if (!kok || !cihazlar.length) return;
  const co2 = v.ortalama_saatlik.map((s) => s.co2), mn = Math.min(...co2), mx = Math.max(...co2);
  const evler = kasabaKur(co2, cihazlar);

  // Evleri çiz: çatı + gövde + pencere; birkaç ağaç. Pencere, o saatte bir makine çalışıyorsa yanar.
  const evSvg = (i: number) => {
    const x = 18 + (i % SUTUN) * 47 + ((Math.floor(i / SUTUN) % 2) * 12), y = 22 + Math.floor(i / SUTUN) * 48;
    return `<g class="ev" data-i="${i}" transform="translate(${x} ${y})"><path class="cati" d="M0 14 L14 2 L28 14 Z"/><rect class="govde" x="3" y="14" width="22" height="18" rx="1.5"/><rect class="pencere" x="9" y="18" width="10" height="8" rx="1"/></g>`;
  };
  const agac = [[8, 250], [120, 252], [210, 249], [300, 252], [388, 250]].map(([x, y]) => `<circle class="agac" cx="${x}" cy="${y}" r="7"/>`).join("");
  kok.querySelectorAll<SVGSVGElement>("[data-kasaba]").forEach((s) => (s.innerHTML = `<rect class="zemin" x="0" y="0" width="400" height="268" rx="14"/>${evler.map((_, i) => evSvg(i)).join("")}${agac}`));

  // Günlük ve yıllık hesap
  const yil = (c: Calisma) => ((HAFTALIK[c.id] ?? 7) / 7) * 365;
  let gun = { yok: 0, var: 0 }, yilG = { yok: 0, var: 0 }, yilTl = { yok: 0, var: 0 }, kayanKwh = 0;
  for (const e of evler) for (const c of e.calismalar) {
    const a = hesap(c, false, co2), b = hesap(c, true, co2);
    gun.yok += a.g; gun.var += b.g; yilG.yok += a.g * yil(c); yilG.var += b.g * yil(c);
    yilTl.yok += a.tl * yil(c); yilTl.var += b.tl * yil(c);
    if (c.yeni !== c.eski) kayanKwh += c.kw * c.sure * yil(c);
  }
  const evBasiKg = (yilG.yok - yilG.var) / 1000 / EV, evBasiTl = (yilTl.yok - yilTl.var) / EV;
  const kasabaKg = (yilG.yok - yilG.var) / 1000, azalma = (1 - yilG.var / yilG.yok) * 100;

  const sonuc = kok.querySelector<HTMLElement>(".sim-sonuc")!, oran = kok.querySelector<HTMLInputElement>(".benimseme input")!;
  const tlYazi = (tl: number) => fmt(Math.abs(tl), 0), tlEk = evBasiTl >= 0 ? "tasarruf" : "fazla ödeme";
  const ciz = () => {
    const p = +oran.value / 100, hane = HANE_SAYISI * p;
    kok.querySelector(".benimseme output")!.textContent = `%${oran.value}`;
    sonuc.innerHTML = `
      <div class="s-satir"><span class="s-ad">Bir ev, bir yıl</span><span class="s-r mono">${fmt(evBasiKg, 1)}<small> kg CO₂</small></span><span class="s-r mono">${tlYazi(evBasiTl)}<small> TL ${tlEk} · ${TARIFE_TARIHI.split(",")[0]}</small></span></div>
      <div class="s-satir"><span class="s-ad">Kasaba (40 ev), bir yıl</span><span class="s-r mono">${fmt(kasabaKg, 0)}<small> kg CO₂ · %${fmt(azalma, 0)} daha az</small></span><span class="s-r mono">${tlYazi(evBasiTl * EV)}<small> TL ${tlEk} · ${TARIFE_TARIHI.split(",")[0]}</small></span></div>
      <div class="s-satir tr"><span class="s-ad">Türkiye, hanelerin %${oran.value}'i<small>${fmt(hane / 1e6, 1)} milyon hane</small></span><span class="s-r mono">${fmt((evBasiKg * hane) / 1000, 0)}<small> ton CO₂ / yıl</small></span><span class="s-r mono">${tlYazi((evBasiTl * hane) / 1e6)}<small> milyon TL ${tlEk} / yıl · ${TARIFE_TARIHI.split(",")[0]}</small></span></div>`;
  };
  oran.addEventListener("input", ciz); ciz();
  kok.querySelector(".sim-not")!.textContent =
    `Kayan makineler yılda ev başına ${fmt(kayanKwh / EV, 0)} kWh tüketiyor; yalnızca saatleri değişiyor, tüketim aynı. Varsayımlar: çamaşır haftada 4, bulaşık 6, ütü 2 kez; evlerin %75'inde bulaşık makinesi var; ütü kaymaz. CO₂: EPİAŞ ${v.veri_araligi[0].slice(0, 4)}–${v.veri_araligi[1].slice(0, 4)} saatlik ortalama yoğunluk, marjinal etki değil; herkes aynı saate kayarsa fark küçülebilir. TL: üç zamanlı mesken tarifesi (resmî kaynakla doğrulanmadı, ${TARIFE_TARIHI}); tek zamanlı tarifedeki evin faturası değişmez. Hane sayısı: TÜİK, İstatistiklerle Aile 2025 (${fmt(HANE_SAYISI)}, doğrulanmadı).`;

  // Zaman: her saat pencereleri yakar, sayaçlar o saate kadar biriken CO₂'yi gösterir.
  const saatYazi = kok.querySelector<HTMLOutputElement>(".sim-saat")!, cubuk = kok.querySelector<HTMLInputElement>(".sim-cubuk")!;
  const pencereler = { yok: kok.querySelectorAll<SVGRectElement>("[data-kasaba='yok'] .pencere"), var: kok.querySelectorAll<SVGRectElement>("[data-kasaba='var'] .pencere") };
  const gunKg = (yeni: boolean, h: number) => evler.reduce((a, e) => a + e.calismalar.reduce((b, c) =>
    b + saatler(c, yeni).filter((x) => x <= h).reduce((t, x) => t + c.kw * co2[x], 0), 0), 0) / 1000;
  const goster = (h: number) => {
    saatYazi.textContent = sa(h); cubuk.value = String(h);
    kok.style.setProperty("--gok", String(Math.max(0, Math.sin(((h - 6) / 12) * Math.PI)))); // gündüz zemini açılır
    const renk = co2Renk(co2[h], mn, mx);
    (["yok", "var"] as const).forEach((k) => {
      evler.forEach((e, i) => {
        const yanik = e.calismalar.some((c) => saatler(c, k === "var").includes(h));
        pencereler[k][i].classList.toggle("yanik", yanik); pencereler[k][i].style.fill = yanik ? renk : "";
      });
      kok.querySelector(`[data-sayac='${k}']`)!.textContent = `${fmt(gunKg(k === "var", h), 1)} kg CO₂`;
    });
  };
  let saat = 0, zamanlayici = 0;
  const oynat = kok.querySelector<HTMLButtonElement>(".sim-oynat")!;
  const durdur = () => { clearInterval(zamanlayici); zamanlayici = 0; oynat.setAttribute("aria-pressed", "false"); oynat.querySelector("span")!.textContent = "Günü oynat"; };
  const basla = () => {
    oynat.setAttribute("aria-pressed", "true"); oynat.querySelector("span")!.textContent = "Durdur";
    if (saat >= 23) saat = -1;
    zamanlayici = window.setInterval(() => { saat++; goster(saat); if (saat >= 23) durdur(); }, 520);
  };
  oynat.onclick = () => (zamanlayici ? durdur() : basla());
  cubuk.oninput = () => { durdur(); saat = +cubuk.value; goster(saat); };
  goster(0);
  // Görününce bir kez kendiliğinden oynar (hareket azaltılmışsa oynamaz, 23:00 durumu gösterilir).
  if (reduce()) { saat = 23; goster(23); return; }
  const g = new IntersectionObserver((k) => { if (k.some((x) => x.isIntersecting)) { g.disconnect(); if (!zamanlayici) basla(); } }, { threshold: 0.5 });
  g.observe(kok.querySelector(".kasabalar")!);
  const temizle = new MutationObserver(() => { if (!document.contains(kok)) { durdur(); temizle.disconnect(); } });
  temizle.observe(document.getElementById("icerik")!, { childList: true });
}

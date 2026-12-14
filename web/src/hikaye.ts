import type { Veri } from "./veri";
import { fmt, sa, co2Renk, reduce } from "./ortak";
import { DILIMLER, DAGITIM, dilimAdi, TARIFE_TARIHI } from "./tarife";

/* Yeşil saatler sayfasının anlatı bölümleri: kayan bant, kelime kelime yanan metin, tarife ile karbonun çelişkisi.
   Tüm rakamlar data.json'dan hesaplanır; sabit yazılmış rakam yok (tarife hariç, kaynağı tarife.ts). */

const ortalama = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
const gunes = `<svg class="bant-gunes" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="5"/><g stroke-width="2" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315]
  .map((a) => `<line x1="10" y1="1.5" x2="10" y2="3.5" transform="rotate(${a} 10 10)"/>`).join("")}</g></svg>`;

export function hikayeHtml(v: Veri): string {
  const ort = v.ortalama_saatlik, co2 = ort.map((s) => s.co2);
  const temiz = ort.reduce((a, b) => (b.co2 < a.co2 ? b : a)), kirli = ort.reduce((a, b) => (b.co2 > a.co2 ? b : a));
  const ucuz = ort.reduce((a, b) => (b.fiyat < a.fiyat ? b : a)), pahali = ort.reduce((a, b) => (b.fiyat > a.fiyat ? b : a));
  const ys = v.ortalama_yesil_saatler, aralik = `${sa(Math.min(...ys))}–${sa(Math.max(...ys) + 1)}`;
  const aksam = ort[20], aksamFark = Math.round((aksam.co2 / temiz.co2 - 1) * 100);

  const ogeler = [
    `${aralik} en yeşil saatler`,
    `20:00'de %${aksamFark} daha fazla CO₂`,
    `en ucuz toptan saat ${sa(ucuz.saat)}`,
    `${sa(pahali.saat)}'de ${fmt(pahali.fiyat / ucuz.fiyat, 1)}× daha pahalı`,
    `${fmt(v.saat_sayisi)} saat EPİAŞ verisi`,
  ];
  const bant = (yon: string) =>
    `<div class="bant ${yon}" aria-hidden="true"><div class="bant-ray">${[0, 1].map(() => `<span>${ogeler.map((o) => `${o}${gunes}`).join("")}</span>`).join("")}</div></div>`;

  // Kelime kelime yanan metin. *kelime* yeşil vurgulanır.
  const metin = `Aynı priz, aynı makine, aynı bir kilovatsaat. Ama ${sa(kirli.saat)}'te o kilovatsaat *${fmt(kirli.co2)} gram* CO₂ taşıyor, ${sa(temiz.saat)}'de *${fmt(temiz.co2)} gram.* Aradaki tek fark saat. Saati de *sen seçiyorsun.*`;
  let i = 0;
  const kelimeler = metin.split(/(\*[^*]+\*)/).flatMap((parca) => {
    const vurgu = parca.startsWith("*");
    return parca.replace(/\*/g, "").split(/\s+/).filter(Boolean)
      .map((k) => `<span class="k${vurgu ? " v" : ""}" style="--i:${i++}">${k}</span>`);
  }).join(" ");

  // Tarife dilimleri: her dilimin saatlik ortalama CO₂'si (her saat aynı sayıda gün içerdiği için ortalamaların ortalaması doğru).
  const dilimler = DILIMLER.map((d, j) => {
    const saatler = ort.filter((s) => dilimAdi(s.saat) === j);
    return { ...d, tl: d.aktif + DAGITIM, co2: ortalama(saatler.map((s) => s.co2)) };
  }).sort((a, b) => a.tl - b.tl);
  const enKirliDilim = dilimler.reduce((a, b) => (b.co2 > a.co2 ? b : a));
  const mn = Math.min(...co2), mx = Math.max(...co2), olcekMax = Math.max(...dilimler.map((d) => d.co2));
  const satirlar = dilimler.map((d, j) => `
    <div class="dilim-satir${d === enKirliDilim ? " kirli" : ""}">
      <div class="dilim-ad"><span class="ad">${d.ad}</span><span class="mono saat">${d.aralik}</span></div>
      <div class="dilim-tl"><span class="mono r">${fmt(d.tl, 2)}</span><span class="birim">TL/kWh${j === 0 ? " · en ucuz" : ""}</span></div>
      <div class="dilim-co2">
        <div class="cubuk"><i style="--w:${(d.co2 / olcekMax) * 100}%;--r:${co2Renk(d.co2, mn, mx)}"></i></div>
        <span class="mono r">${fmt(d.co2)}</span><span class="birim">g CO₂/kWh${d === enKirliDilim ? " · en kirli" : ""}</span>
      </div>
    </div>`).join("");

  return `
    <section class="ekran hikaye"><div class="bantlar">${bant("geri")}${bant("ileri")}</div><div class="ic">
      <p class="yanan" aria-label="${metin.replace(/\*/g, "")}"><span aria-hidden="true">${kelimeler}</span></p>
    </div></section>

    <section class="ekran tarife-celiski"><div class="ic">
      <h2>Tarife geceyi ödüllendiriyor. Oysa en kirli saatler gecede.</h2>
      <p class="buyuk">Üç zamanlı tarifede en ucuz dilim gece. Şebekenin saatlik verisine göre ise gece, günün en çok karbon salan dilimi.</p>
      <div class="dilimler">${satirlar}</div>
      <p class="not">CO₂: ${v.veri_araligi[0].slice(0, 4)}–${v.veri_araligi[1].slice(0, 4)} saatlik ortalama yoğunluk (EPİAŞ). Tarife: EPDK mesken çok zamanlı, ${TARIFE_TARIHI}; rakamlar EPDK PDF'inden değil, birbirini tutan üç ikincil kaynaktan. Gece tüketimi artınca kömür üretiminin artıp artmayacağı (marjinal etki) ayrı bir soru; bu yüzden kesin hüküm değil, öneri: güneş saatleri için ayrı ve ucuz bir dilim.</p>
    </div></section>`;
}

/** Yanan metin: bölüm görününce kelimeler sırayla aydınlanır. Hareket azaltılmışsa hepsi baştan açık. */
export function hikayeKur(el: HTMLElement) {
  const yanan = el.querySelector<HTMLElement>(".yanan");
  if (!yanan) return;
  if (reduce()) { yanan.classList.add("acik"); return; }
  const g = new IntersectionObserver((kayit) => {
    if (kayit.some((k) => k.isIntersecting)) { yanan.classList.add("acik"); g.disconnect(); }
  }, { threshold: 0.45 });
  g.observe(yanan);
}

/** Üst çubuğun altındaki 24 saatlik şerit: sayfa kaydıkça gün dolar, her saat kendi CO₂ rengindedir. */
export function seritKur(v: Veri) {
  const co2 = v.ortalama_saatlik.map((s) => s.co2), mn = Math.min(...co2), mx = Math.max(...co2);
  const serit = document.createElement("div");
  serit.className = "gun-serit"; serit.setAttribute("aria-hidden", "true");
  serit.innerHTML = co2.map((c) => `<i style="background:${co2Renk(c, mn, mx)}"></i>`).join("");
  document.querySelector(".ust")!.append(serit);
  let bekliyor = false;
  const guncelle = () => {
    bekliyor = false;
    const boy = document.documentElement.scrollHeight - innerHeight;
    serit.style.setProperty("--p", String(boy > 0 ? Math.min(1, scrollY / boy) : 0));
  };
  addEventListener("scroll", () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(guncelle); } }, { passive: true });
  addEventListener("resize", guncelle);
  new MutationObserver(guncelle).observe(document.getElementById("icerik")!, { childList: true });
  guncelle();
}

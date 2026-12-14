import type { Veri } from "./veri";
import { fmt, sa, co2Renk } from "./ortak";
import { DILIMLER, DAGITIM, dilimAdi } from "./tarife";

const ortalama = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
const gunes = `<svg class="bant-gunes" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4.5"/><g stroke-width="2" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315]
  .map((a) => `<line x1="10" y1="1.5" x2="10" y2="3.5" transform="rotate(${a} 10 10)"/>`)
  .join("")}</g></svg>`;

export function hikayeHtml(v: Veri): string {
  const ort = v.ortalama_saatlik, co2 = ort.map((s) => s.co2);
  const temiz = ort.reduce((a, b) => (b.co2 < a.co2 ? b : a)), kirli = ort.reduce((a, b) => (b.co2 > a.co2 ? b : a));
  const ucuz = ort.reduce((a, b) => (b.fiyat < a.fiyat ? b : a)), pahali = ort.reduce((a, b) => (b.fiyat > a.fiyat ? b : a));
  const ys = v.ortalama_yesil_saatler, aralik = `${sa(Math.min(...ys))}–${sa(Math.max(...ys) + 1)}`;
  const aksam = ort[20], aksamFark = Math.round((aksam.co2 / temiz.co2 - 1) * 100);

  const ogeler = [
    `${aralik} EN YEŞİL SAATLER`,
    `20:00'DE +%${aksamFark} CO₂`,
    `EN UCUZ PTF ${sa(ucuz.saat)}`,
    `${sa(pahali.saat)}'DE ${fmt(pahali.fiyat / ucuz.fiyat, 1)}× PAHALI`,
    `${fmt(v.saat_sayisi)} SAAT EPİAŞ VERİSİ`,
  ];
  const bant = (yon: string) =>
    `<div class="bant ${yon}" aria-hidden="true"><div class="bant-ray">${[0, 1].map(() => `<span>${ogeler.map((o) => `${o}${gunes}`).join("")}</span>`).join("")}</div></div>`;

  const metin = `Aynı priz, aynı makine, aynı bir kilovatsaat. Ama ${sa(kirli.saat)}'te o kilovatsaat *${fmt(kirli.co2)} gram* CO₂ taşıyor, ${sa(temiz.saat)}'de *${fmt(temiz.co2)} gram.* Aradaki tek fark saat. Saati de *sen seçiyorsun.*`;
  const kelimeler = metin
    .split(/(\*[^*]+\*)/)
    .flatMap((parca) => {
      const vurgu = parca.startsWith("*");
      return parca
        .replace(/\*/g, "")
        .split(/\s+/)
        .filter(Boolean)
        .map((k) => `<span class="k${vurgu ? " v" : ""}">${k}</span>`);
    })
    .join(" ");

  const dilimler = DILIMLER.map((d, j) => {
    const saatler = ort.filter((s) => dilimAdi(s.saat) === j);
    return { ...d, tl: d.aktif + DAGITIM, co2: ortalama(saatler.map((s) => s.co2)) };
  }).sort((a, b) => a.tl - b.tl);
  const enKirli = dilimler.reduce((a, b) => (b.co2 > a.co2 ? b : a));
  const enTemiz = dilimler.reduce((a, b) => (b.co2 < a.co2 ? b : a));
  const mn = Math.min(...co2), mx = Math.max(...co2), olcekMax = Math.max(...dilimler.map((d) => d.co2));

  const dilimKartSatirlar = dilimler
    .map(
      (d, j) => `
      <div class="dilim-kart-satir">
        <div class="dks-ust">
          <span class="dks-ad">${d.ad.toUpperCase()}</span>
          <span class="dks-saat">${d.aralik} · ${fmt(d.tl, 2)} TL/kWh ${j === 0 ? "· EN UCUZ" : ""}</span>
        </div>
        <div class="dks-bar"><i style="--w:${((d.co2 / olcekMax) * 100).toFixed(1)}%;--r:${co2Renk(d.co2, mn, mx)}"></i></div>
        <div class="dks-alt">
          <span class="${d === enKirli ? "kirli-v" : d === enTemiz ? "temiz-v" : ""}">${fmt(d.co2)} g CO₂/kWh</span>
          <span>${d === enKirli ? "EN KİRLİ DİLİM" : d === enTemiz ? "EN TEMİZ DİLİM" : "ORTA YOĞUNLUK"}</span>
        </div>
      </div>`,
    )
    .join("");

  return `
    <section class="ekran zemin-acik hikaye dalga-ust" id="celiski" data-tema="acik" data-ad="Gerçek" data-dalga-renk="#070A09">
      <div class="doku-nokta" aria-hidden="true"></div>
      <div class="bantlar">${bant("geri")}${bant("ileri")}</div>
      <div class="ic">
        <div class="hud-satir" data-karis>02 // KARBON GERÇEĞİ</div>
        <p class="yanan" aria-label="${metin.replace(/\*/g, "")}"><span aria-hidden="true">${kelimeler}</span></p>
      </div>
    </section>

    <section class="akil-bolum dalga-ust" id="mekanik" data-tema="koyu" data-ad="Çelişki" data-dalga-renk="#F3F5F2">
      <div class="akil-sahne">
        <div class="doku-izgara" aria-hidden="true"></div>
        <div class="akil-ust">
          <div>
            <div class="hud-satir" data-karis>03 // TARİFE &amp; ŞEBEKE MEKANİĞİ</div>
          </div>
          <div class="akil-ilerleme" aria-hidden="true"><i><b></b></i><i><b></b></i><i><b></b></i></div>
        </div>
        <div class="akil-ray">
          <article class="akil-an">
            <div class="akil-metin">
              <span class="an-no">01 / 03 · GÜNEŞ PENCERESİ</span>
              <h2 class="an-bas esnek">Öğlen şebeke <em>yeşile</em> döner.</h2>
              <p class="an-ozet">${aralik} aralığında güneş üretimi zirveye çıkar. Yenilenebilir payı %${fmt(temiz.yesil_oran * 100)}'e ulaşırken CO₂ yoğunluğu ${fmt(temiz.co2)} g/kWh'e iner.</p>
            </div>
            <div class="akil-kart">
              <div class="dks-ust"><span class="dks-ad">EN TEMİZ SAAT (${sa(temiz.saat)})</span><span class="dks-saat mono">EPİAŞ ORTALAMASI</span></div>
              <div class="sayi iyi mono">${fmt(temiz.co2)} g CO₂/kWh</div>
              <div class="dks-bar"><i style="--w:${((temiz.co2 / mx) * 100).toFixed(1)}%;--r:#00E58F"></i></div>
              <div class="dks-alt"><span class="temiz-v">PTF: ${fmt(ucuz.fiyat)} TL/MWh</span><span>%${fmt(temiz.yesil_oran * 100)} YENİLENEBİLİR</span></div>
            </div>
          </article>

          <article class="akil-an">
            <div class="akil-metin">
              <span class="an-no">02 / 03 · TARİFE ÇELİŞKİSİ</span>
              <h2 class="an-bas esnek">Tarife geceyi ödüllendirir. Oysa gece <span class="kizil">en kirli.</span></h2>
              <p class="an-ozet">Mevcut üç zamanlı mesken tarifesi en ucuz fiyatı geceye koyar. Gerçek saatlik veride ise gece, şebekenin en yüksek emisyonlu dilimidir.</p>
            </div>
            <div class="akil-kart">${dilimKartSatirlar}</div>
          </article>

          <article class="akil-an">
            <div class="akil-metin">
              <span class="an-no">03 / 03 · ÇÖZÜM</span>
              <h2 class="an-bas esnek">Depolanamayanı <em>zamanlayarak</em> kullan.</h2>
              <p class="an-ozet">Şebekede arz ve talep her saniye eşitlenmek zorunda. Çamaşır, bulaşık ve araç şarjını öğlen güneş penceresine almak donanım gerektirmeden emisyonu düşürür.</p>
            </div>
            <div class="akil-kart">
              <div class="dks-ust"><span class="dks-ad">ÖNERİLEN POLİTİKA</span><span class="dks-saat mono">SUNUM ÖNERİSİ</span></div>
              <div class="sayi iyi mono">YEŞİL SAAT DİLİMİ</div>
              <p class="buyuk" style="font-size:15px">Güneş saatlerine özel ucuz tarife dilimi tanımlanarak tüketici faturası ile karbon kazancı aynı yöne hizalanabilir.</p>
            </div>
          </article>
        </div>
      </div>
    </section>`;
}

/** Üst çubuğun altındaki 24 saatlik şerit: GPU scaleX */
export function seritKur(v: Veri) {
  const co2 = v.ortalama_saatlik.map((s) => s.co2), mn = Math.min(...co2), mx = Math.max(...co2);
  const eski = document.querySelector(".gun-serit");
  if (eski) eski.remove();
  const serit = document.createElement("div");
  serit.className = "gun-serit";
  serit.setAttribute("aria-hidden", "true");
  serit.innerHTML = co2.map((c) => `<i style="background:${co2Renk(c, mn, mx)}"></i>`).join("");
  document.querySelector(".ust")!.append(serit);
  let bekliyor = false;
  const guncelle = () => {
    bekliyor = false;
    const boy = document.documentElement.scrollHeight - innerHeight;
    serit.style.setProperty("--p", String(boy > 0 ? Math.min(1, scrollY / boy) : 0));
  };
  addEventListener(
    "scroll",
    () => {
      if (!bekliyor) {
        bekliyor = true;
        requestAnimationFrame(guncelle);
      }
    },
    { passive: true },
  );
  addEventListener("resize", guncelle);
  new MutationObserver(guncelle).observe(document.getElementById("icerik")!, { childList: true });
  guncelle();
}

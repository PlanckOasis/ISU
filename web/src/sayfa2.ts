import type { Veri } from "./veri";
import { SAATLER, YESIL, GRI, SICAK, MENEKSE, fmt, grafik, sa } from "./ortak";
import { kadranCiz } from "./kadran";
import { animasyon } from "./hareket";

export function sayfaYesil(el: HTMLElement, v: Veri) {
  const y = v.yarin_tahmini, ys = new Set(y.yesil_saatler), ort = v.ortalama_saatlik;
  const aralik = (a: number[]) => `${sa(Math.min(...a))}–${sa(Math.max(...a) + 1)}`;
  const sirali = [...ort].sort((a, b) => a.co2 - b.co2), temiz = sirali[0], yuklu = sirali[sirali.length - 1];
  const d28 = v.dogrulama, d365 = v.dogrulama_son_365_gun;
  const satir = (ad: string, d: typeof d28) =>
    `<tr><td>${ad}</td><td class="m">${d.test_gun_sayisi}</td><td class="m">${fmt(d.model.mae_g_kwh, 1)}</td><td class="m">${fmt(d.baseline.mae_g_kwh, 1)}</td><td class="m">%${fmt(d.model.yesil_saat_isabeti * 100)}</td><td class="m">%${fmt(d.baseline.yesil_saat_isabeti * 100)}</td></tr>`;
  const isabet4 = d365 ? d365.model.yesil_saat_isabeti * 4 : 0;
  el.innerHTML = `
    <section class="ekran hero"><div class="ic hero-ic">
      <div>
        <h1>Elektriği <b>yeşil saatte</b> kullan.</h1>
        <p class="buyuk">Türkiye'de elektriğin CO₂ yükü saate göre değişir. Yarın (${y.tarih}) en yeşil saatler <strong class="mono">${aralik(y.yesil_saatler)}</strong>.</p>
        <div class="mod" role="group" aria-label="Kadran verisi"><button data-mod="yarin" aria-pressed="true">Yarın tahmini</button><button data-mod="ort" aria-pressed="false">Genel ortalama</button></div>
        <div class="eylemler"><button class="eylem" data-git="plan">Günümü planla</button><button class="eylem ikincil" data-git="evim">Evimi hesapla</button></div>
      </div>
      <div><div class="kadran" id="kadran"></div><p class="ipucu" id="kadran-not"></p></div>
    </div></section>

    <section class="ekran sakin"><div class="ic">
      <h2>Aynı elektrik, her saat aynı değil.</h2>
      <p class="buyuk">Güneş çıkınca şebekede yenilenebilir pay artar. Gece ve sabaha karşı fosil yakıt payı artar.</p>
      <div class="ikili">
        <div class="rakam"><div class="r iyi">%${fmt(temiz.yesil_oran * 100)}</div><div class="a"><strong class="mono">${sa(temiz.saat)}</strong> saatinde elektriğin yenilenebilir payı. 1 kWh yaklaşık ${fmt(temiz.co2)} g CO₂.</div></div>
        <div class="rakam"><div class="r kotu">%${fmt(yuklu.yesil_oran * 100)}</div><div class="a"><strong class="mono">${sa(yuklu.saat)}</strong> saatinde elektriğin yenilenebilir payı. 1 kWh yaklaşık ${fmt(yuklu.co2)} g CO₂.</div></div>
      </div>
      <p class="not">${v.veri_araligi[0].slice(0, 10)} – ${v.veri_araligi[1].slice(0, 10)} saatlik ortalaması. Kaynak: EPİAŞ Şeffaflık Platformu.</p>
    </div></section>

    <section class="ekran sakin"><div class="ic">
      <h2>Çamaşırı, bulaşığı, şarjı yeşil saate al.</h2>
      <p class="buyuk">Yarın için önerilen saatler:</p>
      <div class="sefer">${y.yesil_saatler.map((h) => `<span>${sa(h)}</span>`).join("")}</div>
      ${v.etki_1_kwh ? `<p class="buyuk">Her 1 kWh'yi ${sa(v.etki_1_kwh.eski_saat)} yerine ${sa(v.etki_1_kwh.yeni_saat)}'de kullanırsan <strong class="mono">${fmt(v.etki_1_kwh.co2_g, 1)} g</strong> daha az CO₂ salınır.</p>
      <p class="not">Bu piyasa fiyatı farkı (${fmt(v.etki_1_kwh.ptf_tl, 2)} TL/kWh) senin faturan değil; toptan fiyattır.</p>` : ""}
      <div class="eylemler"><button class="eylem" data-git="plan">Günümü planla</button><button class="eylem ikincil" data-git="evim">Evimi hesapla</button></div>
    </div></section>

    <section class="ekran sakin"><div class="ic">
      <h2>Tahmine ne kadar güvenebilirsin?</h2>
      ${d365 ? `<p class="buyuk">Son 365 günde, önerilen 4 saatin ortalama <strong class="mono">${fmt(isabet4, 1)}</strong> tanesi gerçekten günün en yeşil 4 saati arasındaydı (%${fmt(d365.model.yesil_saat_isabeti * 100)}). Basit kıyas olan "dünkü aynı saat" yöntemi %${fmt(d365.baseline.yesil_saat_isabeti * 100)} tuttu.</p>` : ""}
      <p>Son 28 günde model, ortalama sapmada (MAE) kıyasın gerisinde kaldı: ${fmt(d28.model.mae_g_kwh, 1)} karşı ${fmt(d28.baseline.mae_g_kwh, 1)} g/kWh. Yeşil saati bulmada ise önde: %${fmt(d28.model.yesil_saat_isabeti * 100)} karşı %${fmt(d28.baseline.yesil_saat_isabeti * 100)}. İkisini birlikte söylüyoruz.</p>
      <details><summary>Tablo</summary><table><tr><th>Test</th><th>Gün</th><th>Model MAE</th><th>Kıyas MAE</th><th>Model isabet</th><th>Kıyas isabet</th></tr>
        ${satir("Son 28 gün", d28)}${d365 ? satir("Son 365 gün", d365) : ""}</table>
        <p class="not">MAE: ortalama sapma, g CO₂/kWh, düşük iyidir. İsabet: önerilen 4 saatin gerçekten en yeşil 4 saat arasında olma oranı.</p></details>
    </div></section>

    <section class="ekran sakin"><div class="ic">
      <h2>Veriyi kendin gör.</h2>
      <div class="izgara" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">
        <div><h3>Saat saat CO₂ (g/kWh)</h3><div class="sarmal"><canvas id="g2"></canvas></div><p class="not">Yeşil çubuklar en düşük 4 saat.</p></div>
        <div><h3>Yarın ve son gün</h3><div class="sarmal"><canvas id="g3"></canvas></div><p class="not">Yarın tahmini ve ${v.son_gun.tarih} gerçekleşen.</p></div>
      </div>
      <details><summary>Yenilenebilir pay ve kaynak dağılımı</summary>
        <div class="sarmal"><canvas id="g1"></canvas></div>
        <p class="not">Yenilenebilir: güneş, rüzgâr, hidro, jeotermal, biyokütle.</p>
        <img class="grafik" src="./grafik1_saatlik_kaynak.png" alt="Saatlik kaynak dağılımı" /></details>
    </div></section>`;

  const kad = el.querySelector<HTMLElement>("#kadran")!, kadNot = el.querySelector<HTMLElement>("#kadran-not")!;
  const modCiz = (m: string) => {
    if (m === "yarin") { kadranCiz(kad, { co2: y.co2, yesil: ort.map((s) => s.yesil_oran), yesilSaatler: y.yesil_saatler }); kadNot.textContent = `${y.tarih} tahmini. Yeşil: düşük CO₂, kehribar: yüksek.`; }
    else { kadranCiz(kad, { co2: ort.map((s) => s.co2), yesil: ort.map((s) => s.yesil_oran), yesilSaatler: v.ortalama_yesil_saatler }); kadNot.textContent = "Genel ortalama. Yeşil: düşük CO₂, kehribar: yüksek."; }
  };
  modCiz("yarin");
  el.querySelectorAll<HTMLButtonElement>("[data-mod]").forEach((b) => (b.onclick = () => {
    el.querySelectorAll("[data-mod]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); modCiz(b.dataset.mod!);
  }));
  el.querySelectorAll<HTMLButtonElement>("[data-git]").forEach((b) => (b.onclick = () => document.querySelector<HTMLButtonElement>(`[data-s="${b.dataset.git}"]`)!.click()));
  animasyon(el);

  grafik(el.querySelector("#g1")!, { type: "line",
    data: { labels: SAATLER, datasets: [{ label: "Yenilenebilir pay (%)", data: ort.map((s) => +(s.yesil_oran * 100).toFixed(1)), borderColor: YESIL, backgroundColor: "oklch(52% 0.14 152 / 14%)", fill: true, tension: .3 }] },
    options: { scales: { y: { min: 0, suggestedMax: 100 } }, plugins: { legend: { display: false } } } });
  grafik(el.querySelector("#g2")!, { type: "bar",
    data: { labels: SAATLER, datasets: [{ label: "g CO₂/kWh", data: ort.map((s) => s.co2), backgroundColor: ort.map((s) => (v.ortalama_yesil_saatler.includes(s.saat) ? YESIL : GRI)) }] },
    options: { plugins: { legend: { display: false } }, scales: { x: { ticks: { maxTicksLimit: 8 } } } } });
  grafik(el.querySelector("#g3")!, { type: "line",
    data: { labels: SAATLER, datasets: [
      { label: "Yarın tahmini", data: y.co2, borderColor: MENEKSE, tension: .3, pointRadius: y.co2.map((_, h) => (ys.has(h) ? 4 : 0)), pointBackgroundColor: YESIL },
      { label: "Gerçekleşen", data: v.son_gun.co2, borderColor: SICAK, borderDash: [5, 4], tension: .3, pointRadius: 0 }] },
    options: { scales: { x: { ticks: { maxTicksLimit: 8 } } } } });
}

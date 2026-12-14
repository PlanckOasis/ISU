import type { Veri } from "./veri";
import { SAATLER, YESIL, SICAK, MENEKSE, fmt, grafik, sa, co2Renk } from "./ortak";
import { kadranCiz } from "./kadran";
import { animasyon } from "./hareket";
import { sinirlarHtml } from "./sinirlar";
import { hikayeHtml, hikayeKur } from "./hikaye";
import { simHtml, simKur } from "./simulasyon";
import { durum } from "./durum";

export function sayfaYesil(el: HTMLElement, v: Veri) {
  const y = v.yarin_tahmini, ys = new Set(y.yesil_saatler), ort = v.ortalama_saatlik;
  const aralik = (a: number[]) => `${sa(Math.min(...a))}–${sa(Math.max(...a) + 1)}`;
  const ucuz = [...ort].sort((a, b) => a.fiyat - b.fiyat)[0], pahali = [...ort].sort((a, b) => b.fiyat - a.fiyat)[0];
  const temiz = [...ort].sort((a, b) => a.co2 - b.co2)[0];
  const ortusuyor = v.ortalama_yesil_saatler.includes(ucuz.saat);
  const d28 = v.dogrulama, d365 = v.dogrulama_son_365_gun;
  const satir = (ad: string, d: typeof d28) =>
    `<tr><td>${ad}</td><td class="m">${d.test_gun_sayisi}</td><td class="m">${fmt(d.model.mae_g_kwh, 1)}</td><td class="m">${fmt(d.baseline.mae_g_kwh, 1)}</td><td class="m">%${fmt(d.model.yesil_saat_isabeti * 100)}</td><td class="m">%${fmt(d.baseline.yesil_saat_isabeti * 100)}</td></tr>`;
  el.innerHTML = `
    <section class="ekran hero"><div class="ic"><div class="hero-ic"><div>
      <h1>Yeşil saatler</h1>
      <p class="buyuk">Türkiye üretim karışımına göre hesaplanan yoğunluk. Son veri günü ${v.son_gun.tarih}. <strong>${y.tarih}</strong> için örnek tahminde düşük yoğunluklu saatler ${y.yesil_saatler.map(sa).join(", ")}.</p>
      <div class="bulgu"><strong>Bulgu.</strong> En düşük CO₂e saatleri ${aralik(v.ortalama_yesil_saatler)} (${sa(temiz.saat)}: ${fmt(temiz.co2)} g/kWh). Toptan fiyatın en ucuz olduğu saat ${sa(ucuz.saat)} (${fmt(ucuz.fiyat)} TL/MWh), en pahalısı ${sa(pahali.saat)} (${fmt(pahali.fiyat)} TL/MWh). ${ortusuyor ? "Ucuz saat ile yeşil saat örtüşüyor." : "Ucuz saat ile yeşil saat örtüşmüyor."}</div>
          <h3 style="margin-top:22px">1 kWh'yi kaydırırsan</h3>
          <div class="satir"><label>kWh <input id="kwh" type="number" min="0.1" step="0.1" value="1" style="width:80px"></label>
            <label>Şu an <select id="sec">${ort.map((s) => `<option value="${s.saat}" ${s.saat === 19 ? "selected" : ""}>${sa(s.saat)}</option>`).join("")}</select></label>
            <label>Ölçüt <select id="olcut"><option value="co2">En düşük CO₂e</option><option value="fiyat">En ucuz (PTF)</option></select></label></div>
          <p id="sonuc" class="buyuk"></p>
          <p class="not">TL toptan piyasa fiyatıdır (PTF), faturan değil. ${v.veri_araligi[0].slice(0, 4)}–${v.veri_araligi[1].slice(0, 4)} saatlik ortalamasıyla hesaplanır.</p>
          <div class="mod" role="group" aria-label="Kadran verisi"><button data-mod="yarin" aria-pressed="true">Dönem sonrası tahmin</button><button data-mod="ort" aria-pressed="false">Genel ortalama</button></div>
        </div>
        <div><div class="kadran" id="kadran"></div><p class="ipucu" id="kadran-not"></p></div>
      </div></div></section>
    ${hikayeHtml(v)}
    ${simHtml()}

    <section class="ekran sakin"><div class="ic">
      <h2>Saat saat CO₂e ve fiyat</h2>
      <div class="grafik-izgara">
        <div><div class="sarmal buyuk-grafik"><canvas id="g1"></canvas></div>
          <p class="not">Çubuk rengi CO₂e'ye göre: yeşil temiz, kızıl kirli. Kesikli çizgi: toptan fiyat (TL/MWh). EPİAŞ Şeffaflık Platformu, ${v.veri_araligi[0].slice(0, 10)} – ${v.veri_araligi[1].slice(0, 10)} saatlik ortalaması.</p></div>
        <div class="yan-grafik">
          <div><h3>Dönem sonrası tahmin ve son gün</h3><div class="sarmal kucuk-grafik"><canvas id="g3"></canvas></div></div>
          <div><h3>Yenilenebilir pay (%)</h3><div class="sarmal kucuk-grafik"><canvas id="g2"></canvas></div><p class="not">Güneş, rüzgâr, hidro, jeotermal, biyokütle.</p></div>
        </div>
      </div>
      <details><summary>Kaynak dağılımı (saate göre)</summary><img class="grafik" src="./grafik1_saatlik_kaynak.png" alt="Saatlik kaynak dağılımı" /></details>
    </div></section>

    <section class="ekran sakin"><div class="ic">
      <h2>Tahmin ne kadar doğru?</h2>
      <table><tr><th>Test</th><th>Gün</th><th>Model MAE</th><th>Kıyas MAE</th><th>Model isabet</th><th>Kıyas isabet</th></tr>
        ${satir(`Son ${d28.test_gun_sayisi} gün`, d28)}${d365 ? satir(`Son ${d365.test_gun_sayisi} gün`, d365) : ""}</table>
      <p class="not">MAE: ortalama mutlak hata (g CO₂e/kWh), düşük iyidir. Kıyas: "dünkü aynı saat". İsabet: önerilen 4 saatin gerçekten en yeşil 4 saat arasında olma oranı. Dönem sonrası tahmin yalnızca geçmiş veriden yapılır.</p>
      <h2 style="margin-top:28px">Bu sonuçların sınırları</h2>
      ${sinirlarHtml(v)}
    </div></section>`;

  const kad = el.querySelector<HTMLElement>("#kadran")!, kadNot = el.querySelector<HTMLElement>("#kadran-not")!;
  const modCiz = (m: string) => {
    if (m === "yarin") { kadranCiz(kad, { co2: y.co2, yesil: ort.map((s) => s.yesil_oran), yesilSaatler: y.yesil_saatler }); kadNot.textContent = `${y.tarih} tahmini.`; }
    else { kadranCiz(kad, { co2: ort.map((s) => s.co2), yesil: ort.map((s) => s.yesil_oran), yesilSaatler: v.ortalama_yesil_saatler }); kadNot.textContent = "Genel ortalama."; }
  };
  modCiz("yarin");
  el.querySelectorAll<HTMLButtonElement>("[data-mod]").forEach((b) => (b.onclick = () => {
    el.querySelectorAll("[data-mod]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); modCiz(b.dataset.mod!);
  }));

  const hesapla = () => {
    const kwh = +(el.querySelector<HTMLInputElement>("#kwh")!.value) || 0, sec = +el.querySelector<HTMLSelectElement>("#sec")!.value;
    const olcut = el.querySelector<HTMLSelectElement>("#olcut")!.value;
    const hedef = ort.reduce((a, b) => ((olcut === "fiyat" ? b.fiyat < a.fiyat : b.co2 < a.co2) ? b : a));
    const g = kwh * (ort[sec].co2 - hedef.co2), tl = (kwh * (ort[sec].fiyat - hedef.fiyat)) / 1000;
    const c = g < 0 || tl < 0 ? " Ölçütler çelişiyor: birinde kazanırken ötekinde kaybediyorsun." : "";
    el.querySelector("#sonuc")!.innerHTML = hedef.saat === sec
      ? `${sa(sec)} zaten ${olcut === "fiyat" ? "en ucuz" : "en düşük CO₂e'li"} saat.`
      : `${sa(sec)} yerine ${sa(hedef.saat)}: <strong class="mono">${fmt(Math.abs(g), 1)} g</strong> CO₂e ${g >= 0 ? "daha az" : "DAHA FAZLA"}, toptan fiyatla <strong class="mono">${fmt(Math.abs(tl), 2)} TL</strong> ${tl >= 0 ? "daha ucuz" : "DAHA PAHALI"}.${c}`;
  };
  ["#kwh", "#sec", "#olcut"].forEach((s) => el.querySelector(s)!.addEventListener("input", hesapla));
  hesapla();
  animasyon(el);
  hikayeKur(el);
  simKur(el, v, durum.cihazlar);

  grafik(el.querySelector("#g1")!, { data: { labels: SAATLER, datasets: [
      { type: "bar", label: "CO₂e (g/kWh)", data: ort.map((s) => s.co2), yAxisID: "y", backgroundColor: ort.map((s) => co2Renk(s.co2, Math.min(...ort.map((x) => x.co2)), Math.max(...ort.map((x) => x.co2)))), borderRadius: 4 },
      { type: "line", label: "PTF (TL/MWh)", data: ort.map((s) => s.fiyat), yAxisID: "y1", borderColor: "#5B6662", backgroundColor: "#5B6662", borderDash: [4, 4], pointRadius: 2, tension: .3 }] },
    options: { scales: { y: { beginAtZero: true, title: { display: true, text: "g CO₂e/kWh" } }, y1: { beginAtZero: true, position: "right", grid: { drawOnChartArea: false }, title: { display: true, text: "TL/MWh" } }, x: { ticks: { maxTicksLimit: 12 } } } } });
  grafik(el.querySelector("#g2")!, { type: "line",
    data: { labels: SAATLER, datasets: [{ label: "Yenilenebilir pay (%)", data: ort.map((s) => +(s.yesil_oran * 100).toFixed(1)), borderColor: YESIL, backgroundColor: "oklch(52% 0.14 152 / 14%)", fill: true, tension: .3 }] },
    options: { scales: { y: { min: 0, suggestedMax: 100 }, x: { ticks: { maxTicksLimit: 8 } } }, plugins: { legend: { display: false } } } });
  grafik(el.querySelector("#g3")!, { type: "line",
    data: { labels: SAATLER, datasets: [
      { label: "Dönem sonrası tahmin", data: y.co2, borderColor: MENEKSE, tension: .3, pointRadius: y.co2.map((_, h) => (ys.has(h) ? 4 : 0)), pointBackgroundColor: YESIL },
      { label: "Gerçekleşen " + v.son_gun.tarih, data: v.son_gun.co2, borderColor: SICAK, borderDash: [5, 4], tension: .3, pointRadius: 0 }] },
    options: { scales: { x: { ticks: { maxTicksLimit: 8 } } } } });
}

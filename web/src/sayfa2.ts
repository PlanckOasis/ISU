import type { Veri } from "./veri";
import { SAATLER, YESIL, SICAK, MENEKSE, fmt, grafik, sa, co2Renk } from "./ortak";
import { kadranCiz } from "./kadran";
import { reduce } from "./ortak";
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
    `<tr><td>${ad}</td><td class="m">${fmt(d.model.mae_g_kwh, 1)}</td><td class="m">${fmt(d.baseline.mae_g_kwh, 1)}</td><td class="m">%${fmt(d.model.yesil_saat_isabeti * 100)}</td><td class="m">%${fmt(d.baseline.yesil_saat_isabeti * 100)}</td></tr>`;
  el.innerHTML = `
    <section class="ekran radyo">
      <div id="kadran"></div>
      <div class="istasyon">
        <div class="istasyon-bas">
          <h1>En temiz aralık <strong id="aralik" aria-live="polite"></strong></h1>
          <div class="mod" role="group" aria-label="Grafik verisi"><button data-mod="ort" aria-pressed="true">Genel ortalama</button><button data-mod="yarin" aria-pressed="false">Tahmin</button></div>
        </div>
        <div id="serit-yeri"></div>
        <div class="istasyon-alt">
          <div><p id="aciklama"></p><p id="donem"></p></div>
          <div class="radyo-aksiyon"><button id="eve">Evimi incele</button><button class="eylem" id="etki">Etkiyi hesapla</button></div>
        </div>
      </div>
    </section>
    <section class="ekran etki" id="hesap"><div class="ic">
      <h2>Saati değiştirince ne olur?</h2>
      <div class="iki-sutun"><div>
          <div class="ayarlar">
            <label>Ne zaman kullanıyorsun?<output for="sec"></output>
              <input id="sec" type="range" min="0" max="23" step="1" value="${v.etki_1_kwh?.eski_saat ?? 19}">
            </label>
            <label>Ne kadar elektrik?<input id="kwh" type="number" min="0.1" step="0.1" value="1" aria-label="Tüketim, kWh"><span>kWh</span>
              <input id="miktar" type="range" min="0.1" max="10" step="0.1" value="1" aria-label="Tüketimi kaydır">
            </label>
            <div class="olcutler"><label><input type="radio" name="olcut" value="co2" checked>Daha az CO₂</label><label><input type="radio" name="olcut" value="fiyat">Düşük toptan fiyat</label></div>
          </div>
          <p id="sonuc" aria-live="polite" class="buyuk"></p>
          <p class="not">TL toptan piyasa fiyatıdır (PTF), faturan değil. ${v.veri_araligi[0].slice(0, 4)}–${v.veri_araligi[1].slice(0, 4)} saatlik ortalamasıyla hesaplanır.</p>
      </div><div>
      <h3>Türkiye geneli · ${v.veri_araligi.map(t => t.slice(0,4)).join("–")}</h3>
      <div class="bulgu">En düşük CO₂ saatleri ${aralik(v.ortalama_yesil_saatler)} (${sa(temiz.saat)}: ${fmt(temiz.co2)} g/kWh). En düşük toptan fiyat ${sa(ucuz.saat)} (${fmt(ucuz.fiyat)} TL/MWh) saatinde. En yüksek fiyat ${sa(pahali.saat)} (${fmt(pahali.fiyat)} TL/MWh). ${ortusuyor ? "Ucuz saat ile yeşil saat örtüşüyor." : "Ucuz saat ile yeşil saat örtüşmüyor."}</div>
      </div></div></div></section>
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

    <section class="ekran sakin dogrulama"><div class="ic">
      <h2>Tahmin ne kadar doğru?</h2>
      <table><tr><th>Test</th><th>Model MAE</th><th>Kıyas MAE</th><th>Model isabet</th><th>Kıyas isabet</th></tr>
        ${satir(`Son ${d28.test_gun_sayisi} gün`, d28)}${d365 ? satir(`Son ${d365.test_gun_sayisi} gün`, d365) : ""}</table>
      <p class="not">MAE: ortalama mutlak hata (g CO₂e/kWh), düşük iyidir. Kıyas: "dünkü aynı saat". İsabet: önerilen 4 saatin gerçekten en yeşil 4 saat arasında olma oranı. Dönem sonrası tahmin yalnızca geçmiş veriden yapılır.</p>
      <h2 style="margin-top:28px">Bu sonuçların sınırları</h2>
      ${sinirlarHtml(v)}
    </div></section>`;

  const kad = el.querySelector<HTMLElement>("#kadran")!;
  const tarih = (t: string) => new Date(t.slice(0,10) + "T12:00:00").toLocaleDateString("tr-TR", {day:"numeric", month:"long", year:"numeric"});
  const modCiz = (m: string) => {
    const tahmin = m === "yarin";
    durum.tahmin = tahmin;
    el.querySelectorAll<HTMLButtonElement>("[data-mod]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mod === m)));
    const saatler = tahmin ? y.yesil_saatler : v.ortalama_yesil_saatler;
    el.querySelector("#aralik")!.textContent = aralik(saatler).replace("–"," – ");
    el.querySelector("#donem")!.textContent = tahmin ? `EPİAŞ verileriyle tahmin · ${tarih(y.tarih)}` : `EPİAŞ · ${v.veri_araligi.map(tarih).join(" – ")}`;
    kadranCiz(kad, { co2: tahmin ? y.co2 : ort.map(s => s.co2), yesil: tahmin ? [] : ort.map(s => s.yesil_oran), yesilSaatler: saatler });
  };
  el.querySelector<HTMLButtonElement>("#eve")!.onclick = () => document.querySelector<HTMLButtonElement>("[data-s=evim]")!.click();
  el.querySelector<HTMLButtonElement>("#etki")!.onclick = () => {
    el.querySelector("#hesap")!.scrollIntoView({behavior:reduce()?"instant":"smooth"});
    el.querySelector<HTMLInputElement>("#sec")!.focus({preventScroll:true});
  };
  modCiz(durum.tahmin ? "yarin" : "ort");
  el.querySelectorAll<HTMLButtonElement>("[data-mod]").forEach((b) => (b.onclick = () => {
    modCiz(b.dataset.mod!);
  }));

  const hesapla = () => {
    const kwh = +(el.querySelector<HTMLInputElement>("#kwh")!.value) || 0, sec = +el.querySelector<HTMLInputElement>("#sec")!.value;
    el.querySelector("output[for=sec]")!.textContent=sa(sec);
    el.querySelector("#sec")!.setAttribute("aria-valuetext",sa(sec));
    if (kwh <= 0) { el.querySelector("#sonuc")!.textContent = "Sıfırdan büyük bir tüketim gir."; return; }
    const olcut = el.querySelector<HTMLInputElement>("[name=olcut]:checked")!.value;
    const hedef = ort.reduce((a, b) => ((olcut === "fiyat" ? b.fiyat < a.fiyat : b.co2 < a.co2) ? b : a));
    const donem = v.veri_araligi.map(t => t.slice(0,4)).join("–");
    const g = kwh * (ort[sec].co2 - hedef.co2), tl = (kwh * (ort[sec].fiyat - hedef.fiyat)) / 1000;
    const c = g < 0 || tl < 0 ? " Ölçütler çelişiyor: birinde kazanırken ötekinde kaybediyorsun." : "";
    el.querySelector("#sonuc")!.innerHTML = hedef.saat === sec
      ? `${sa(sec)} zaten ${olcut === "fiyat" ? "en ucuz" : "en düşük CO₂e'li"} saat.`
      : `${sa(sec)} yerine ${sa(hedef.saat)}: <strong class="mono">${fmt(Math.abs(g), 1)} g</strong> CO₂e ${g >= 0 ? "daha az" : "DAHA FAZLA"}, toptan fiyatla <strong class="mono">${fmt(Math.abs(tl), 2)} TL</strong> ${tl >= 0 ? "daha ucuz" : "DAHA PAHALI"}.${c}`;
  };
  const miktar = el.querySelector<HTMLInputElement>("#miktar")!, sayi = el.querySelector<HTMLInputElement>("#kwh")!;
  miktar.oninput=()=>{ sayi.value=miktar.value; hesapla(); };
  sayi.oninput=()=>{ miktar.max=String(Math.max(10,+sayi.value)); miktar.value=sayi.value; hesapla(); };
  el.querySelectorAll("#sec, [name=olcut]").forEach(b=>b.addEventListener("input",hesapla));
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

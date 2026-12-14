import type { Veri } from "./veri";
import { SAATLER, YESIL, SICAK, MENEKSE, fmt, grafik, sa, co2Renk } from "./ortak";
import { kadranCiz } from "./kadran";
import { animasyon } from "./hareket";
import { sinirlarHtml } from "./sinirlar";
import { hikayeHtml, hikayeKur } from "./hikaye";
import { simHtml, simKur } from "./simulasyon";
import { durum } from "./durum";

// Ufuk ve tarla çizgileri sadece süs, veri ölçeği kadranda.
function ufuk() {
  const turbin = (x:number,y:number,b:number,a:number) => `
    <g transform="translate(${x} ${y}) scale(${b})">
      <path d="M-3 108L-1 0H1L3 108Z"/>
      <circle r="4"/>
      ${[a,a+120,a+240].map(r=>`<path transform="rotate(${r})" d="M-1 0L-3 -20Q-2 -41 0 -68Q2 -67 3 -19L1 0Z"/>`).join("")}
    </g>`;
  const surum = Array.from({length:36},(_,i)=>`
    <path d="M-5 ${118+i*4} Q180 ${105+i*5} 430 ${195+i*2} T995 ${210+i*1.8} T1450 ${135+5*i}"/>
    <path d="M-5 ${190+i*4} C350 ${247+i*4} 480 ${105+i*3} 780 ${194+i*2} S1170 ${254+i*4} 1450 ${112+i*5}"/>`).join("");
  return `<svg class="ufuk" aria-hidden="true" viewBox="0 0 1440 260" preserveAspectRatio="none">
    <g fill="#74968a">
      ${turbin(120,48,.84,16)}${turbin(227,91,.54,-27)}${turbin(302,121,.34,21)}
    </g>
    <path fill="#d9dfcf" d="M0 112Q140 97 390 173T840 185T1440 122V260H0Z"/>
    <path fill="#c2d3bf" d="M0 185C350 247 480 105 780 194S1170 254 1450 112V260H0Z"/>
    <g fill="none" stroke="#517f72" stroke-width=".85" opacity=".76">${surum}</g>
  </svg>`;
}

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
    <section class="ekran hero">${ufuk()}<div class="ic hero-ic">
      <div class="ana-metin">
        <h1>En yeşil saatler<span id="aralik" aria-live="polite"></span></h1>
        <p class="buyuk" id="aciklama"></p>
        <div class="eylemler">
          <button class="eylem" id="planla">Günümü planla</button>
          <button id="etki"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6m-6 4h.2m3 0h.2m3 0h.2M9 15h.2m3 0h.2m3 0v3M9 18h.2m3 0h.2"/></svg>Etkiyi hesapla</button>
        </div>
        <p class="kaynak"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/></svg><span id="donem"></span></p>
      </div>
      <div class="saat-alani">
        <div class="mod" role="group" aria-label="Kadran verisi"><button data-mod="ort" aria-pressed="true">Genel ortalama</button><button data-mod="yarin" aria-pressed="false">Tahmin</button></div>
        <div class="kadran" id="kadran"></div>
        <div class="lejant"><span>Düşük CO₂</span><span>Orta</span><span>Yüksek CO₂</span></div>
      </div>
    </div></section>
    <section class="ekran etki" id="hesap"><div class="ic">
      <h2>Saati değiştirince ne olur?</h2>
      <div class="iki-sutun"><div>
          <div class="satir"><label>kWh <input id="kwh" type="number" min="0.1" step="0.1" value="1" style="width:80px"></label>
            <label>Şu an <select id="sec">${ort.map((s) => `<option value="${s.saat}" ${s.saat === 19 ? "selected" : ""}>${sa(s.saat)}</option>`).join("")}</select></label>
            <label>Ölçüt <select id="olcut"><option value="co2">En düşük CO₂</option><option value="fiyat">En ucuz (PTF)</option></select></label></div>
          <p id="sonuc" aria-live="polite" class="buyuk"></p>
          <p class="not">TL toptan piyasa fiyatıdır (PTF), faturan değil. ${v.veri_araligi[0].slice(0, 4)}–${v.veri_araligi[1].slice(0, 4)} saatlik ortalamasıyla hesaplanır.</p>
      </div><div>
      <h3>Türkiye geneli · ${v.veri_araligi.map(t => t.slice(0,4)).join("–")}</h3>
      <div class="bulgu">En düşük CO₂ saatleri ${aralik(v.ortalama_yesil_saatler)} (${sa(temiz.saat)}: ${fmt(temiz.co2)} g/kWh). En düşük toptan fiyat ${sa(ucuz.saat)} (${fmt(ucuz.fiyat)} TL/MWh) saatinde. En yüksek fiyat ${sa(pahali.saat)} (${fmt(pahali.fiyat)} TL/MWh). ${ortusuyor ? "Ucuz saat ile yeşil saat örtüşüyor." : "Ucuz saat ile yeşil saat örtüşmüyor."}</div>
      </div></div></div></section>
    ${hikayeHtml(v)}
    ${simHtml()}

    <section class="ekran sakin"><div class="ic">
      <h2>Saat saat CO₂ ve fiyat</h2>
      <div class="grafik-izgara">
        <div><div class="sarmal buyuk-grafik"><canvas id="g1"></canvas></div>
          <p class="not">Çubuk rengi CO₂'ye göre: yeşil temiz, kızıl kirli. Kesikli çizgi: toptan fiyat (TL/MWh). EPİAŞ Şeffaflık Platformu, ${v.veri_araligi[0].slice(0, 10)} – ${v.veri_araligi[1].slice(0, 10)} saatlik ortalaması.</p></div>
        <div class="yan-grafik">
          <div><h3>Tahmin ve son gün</h3><div class="sarmal kucuk-grafik"><canvas id="g3"></canvas></div></div>
          <div><h3>Yenilenebilir pay (%)</h3><div class="sarmal kucuk-grafik"><canvas id="g2"></canvas></div><p class="not">Güneş, rüzgâr, hidro, jeotermal, biyokütle.</p></div>
        </div>
      </div>
      <details><summary>Kaynak dağılımı (saate göre)</summary><img class="grafik" src="./grafik1_saatlik_kaynak.png" alt="Saatlik kaynak dağılımı" /></details>
    </div></section>

    <section class="ekran sakin dogrulama"><div class="ic">
      <h2>Tahmin ne kadar doğru?</h2>
      <table><tr><th>Test</th><th>Model MAE</th><th>Kıyas MAE</th><th>Model isabet</th><th>Kıyas isabet</th></tr>
        ${satir(`Son ${d28.test_gun_sayisi} gün`, d28)}${d365 ? satir(`Son ${d365.test_gun_sayisi} gün`, d365) : ""}</table>
      <p class="not">MAE: ortalama sapma (g CO₂/kWh), düşük iyidir. Kıyas: "dünkü aynı saat". İsabet: önerilen 4 saatin gerçekten en yeşil 4 saat arasında olma oranı. Tahmin yalnızca geçmiş veriden yapılır.</p>
      <h2>Bu sonuçların sınırları</h2>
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
    el.querySelector("#aciklama")!.textContent = tahmin
      ? `${tarih(y.tarih)} tahminine göre Türkiye’de elektrik üretiminin karbon yoğunluğu bu saatlerde en düşük.`
      : "Türkiye’de elektriğin karbon yoğunluğu bu aralıkta en düşük. Çamaşır makinenin zamanlayıcısını bu saatlere ayarlayabilirsin.";
    el.querySelector("#donem")!.textContent = tahmin ? `EPİAŞ verileriyle tahmin · ${tarih(y.tarih)}` : `EPİAŞ · ${v.veri_araligi.map(tarih).join(" – ")}`;
    kadranCiz(kad, { co2: tahmin ? y.co2 : ort.map(s => s.co2), yesil: tahmin ? [] : ort.map(s => s.yesil_oran), yesilSaatler: saatler });
  };
  el.querySelector<HTMLButtonElement>("#planla")!.onclick = () => document.querySelector<HTMLButtonElement>("[data-s=plan]")!.click();
  el.querySelector<HTMLButtonElement>("#etki")!.onclick = () => {
    el.querySelector("#hesap")!.scrollIntoView();
    el.querySelector<HTMLInputElement>("#kwh")!.focus({preventScroll:true});
  };
  modCiz(durum.tahmin ? "yarin" : "ort");
  el.querySelectorAll<HTMLButtonElement>("[data-mod]").forEach((b) => (b.onclick = () => {
    modCiz(b.dataset.mod!);
  }));

  const hesapla = () => {
    const kwh = +(el.querySelector<HTMLInputElement>("#kwh")!.value) || 0, sec = +el.querySelector<HTMLSelectElement>("#sec")!.value;
    if (kwh <= 0) { el.querySelector("#sonuc")!.textContent = "Sıfırdan büyük bir tüketim gir."; return; }
    const olcut = el.querySelector<HTMLSelectElement>("#olcut")!.value;
    const hedef = ort.reduce((a, b) => ((olcut === "fiyat" ? b.fiyat < a.fiyat : b.co2 < a.co2) ? b : a));
    const donem = v.veri_araligi.map(t => t.slice(0,4)).join("–");
    const g = kwh * (ort[sec].co2 - hedef.co2), tl = (kwh * (ort[sec].fiyat - hedef.fiyat)) / 1000;
    const c = g < 0 || tl < 0 ? " Ölçütler çelişiyor: birinde kazanırken ötekinde kaybediyorsun." : "";
    el.querySelector("#sonuc")!.innerHTML = hedef.saat === sec
      ? `${sa(sec)} zaten ${olcut === "fiyat" ? "en ucuz" : "en düşük CO₂'li"} saat.`
      : `${sa(sec)} yerine ${sa(hedef.saat)}: <strong class="mono">${fmt(Math.abs(g), 1)} g</strong> CO₂ ${g >= 0 ? "daha az" : "DAHA FAZLA"}, toptan fiyatla <strong class="mono">${fmt(Math.abs(tl), 2)} TL</strong> <small class="not">(${donem})</small> ${tl >= 0 ? "daha ucuz" : "DAHA PAHALI"}.${c}`;
  };
  ["#kwh", "#sec", "#olcut"].forEach((s) => el.querySelector(s)!.addEventListener("input", hesapla));
  hesapla();
  animasyon(el);
  hikayeKur(el);
  simKur(el, v, durum.cihazlar);

  grafik(el.querySelector("#g1")!, { data: { labels: SAATLER, datasets: [
      { type: "bar", label: "CO₂ (g/kWh)", data: ort.map((s) => s.co2), yAxisID: "y", backgroundColor: ort.map((s) => co2Renk(s.co2, Math.min(...ort.map((x) => x.co2)), Math.max(...ort.map((x) => x.co2)))), borderRadius: 4 },
      { type: "line", label: "PTF (TL/MWh)", data: ort.map((s) => s.fiyat), yAxisID: "y1", borderColor: "#5B6662", backgroundColor: "#5B6662", borderDash: [4, 4], pointRadius: 2, tension: .3 }] },
    options: { scales: { y: { beginAtZero: true, title: { display: true, text: "g CO₂/kWh" } }, y1: { beginAtZero: true, position: "right", grid: { drawOnChartArea: false }, title: { display: true, text: "TL/MWh" } }, x: { ticks: { maxTicksLimit: 12 } } } } });
  grafik(el.querySelector("#g2")!, { type: "line",
    data: { labels: SAATLER, datasets: [{ label: "Yenilenebilir pay (%)", data: ort.map((s) => +(s.yesil_oran * 100).toFixed(1)), borderColor: YESIL, backgroundColor: "oklch(52% 0.14 152 / 14%)", fill: true, tension: .3 }] },
    options: { scales: { y: { min: 0, suggestedMax: 100 }, x: { ticks: { maxTicksLimit: 8 } } }, plugins: { legend: { display: false } } } });
  grafik(el.querySelector("#g3")!, { type: "line",
    data: { labels: SAATLER, datasets: [
      { label: "Tahmin " + y.tarih, data: y.co2, borderColor: MENEKSE, tension: .3, pointRadius: y.co2.map((_, h) => (ys.has(h) ? 4 : 0)), pointBackgroundColor: YESIL },
      { label: "Gerçekleşen " + v.son_gun.tarih, data: v.son_gun.co2, borderColor: SICAK, borderDash: [5, 4], tension: .3, pointRadius: 0 }] },
    options: { scales: { x: { ticks: { maxTicksLimit: 8 } } } } });
}

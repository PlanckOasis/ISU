import type { Veri } from "./veri";
import { durum, profilYukle, PROFILLER } from "./durum";
import { toplamKwh, ozet } from "./hesap";
import { planla } from "./planla";
import { SAATLER, YESIL, SICAK, fmt, grafik, sa } from "./ortak";

export function sayfaEvim(el: HTMLElement, v: Veri) {
  if (!durum.isler.length) profilYukle("aile");
  const ciz = () => {
    const kwh = toplamKwh(durum.isler), o = ozet(kwh, v);
    const co2 = v.ortalama_saatlik.map((s) => s.co2);
    const oneri = planla(durum.isler.filter((i) => i.cihaz.ertelenebilir), new Array(24).fill(false), co2);
    const kazanc = oneri.reduce((a, p) => a + p.kacinilan, 0);
    const y0 = scrollY;
    el.innerHTML = `
      <section class="ekran"><div class="ic">
        <h1>Evinde elektriği ne zaman kullanıyorsun?</h1>
        <p class="buyuk">Bir günlük alışkanlığını gir. Ne kadarının yeşil saate denk geldiğini gör. <span class="etiket-sentetik">Örnek/sentetik veri</span></p>
        <div class="uyari">Bu sayaç ölçümü değil, tahmindir. Cihaz güçleri tipik değerlerdir. Şebeke verisi Türkiye geneli ortalamasıdır.</div>
        <div class="satir" style="margin-top:16px"><label>Hazır profil
          <select id="profil">${Object.entries(PROFILLER).map(([k, p]) => `<option value="${k}">${p.ad}</option>`).join("")}</select></label>
          <button class="eylem ikincil" id="yukle">Yükle</button><button class="eylem ikincil" id="temiz">Boşalt</button></div>
        <div class="satir"><select id="cihaz">${durum.cihazlar.map((c) => `<option value="${c.id}">${c.ad} (${c.kw} kW)</option>`).join("")}</select>
          <label>Başlangıç <input id="bas" type="number" min="0" max="23" value="19" style="width:70px"></label>
          <label>Süre (saat) <input id="sure" type="number" min="0.5" max="12" step="0.5" value="2" style="width:70px"></label>
          <button class="eylem" id="ekle">Ekle</button></div>
        <table><tr><th>Cihaz</th><th>Başlangıç</th><th>Süre</th><th>kWh</th><th></th></tr>
        ${durum.isler.map((i, n) => `<tr><td>${i.cihaz.ad}</td><td class="m">${sa(i.baslangic)}</td><td class="m">${fmt(i.sure, 1)} sa</td><td class="m">${fmt(i.cihaz.kw * i.sure, 2)}</td><td><button class="eylem ikincil" data-sil="${n}">Sil</button></td></tr>`).join("") || `<tr><td colspan="5" class="not">Henüz iş yok.</td></tr>`}</table>
      </div></section>
      <section class="ekran sakin"><div class="ic">
        <h2>Bu alışkanlığın günde <span class="mono">${fmt(o.kwh, 1)} kWh</span>, <span class="mono">${fmt(o.co2_g)} g</span> CO₂.</h2>
        <p class="buyuk">Kullandığın elektriğin %${fmt(o.yesil_oran * 100)}'i yenilenebilir. Ertelenebilir işleri yeşil saate taşırsan günde <strong class="mono">${fmt(kazanc)} g</strong> daha az CO₂.</p>
        <div class="izgara">
          <div class="kart"><div class="etiket">Haftalık (günlük × 7)</div><div class="sayi">${fmt(o.kwh * 7, 1)} kWh</div><div class="not">${fmt((o.co2_g * 7) / 1000, 2)} kg CO₂</div></div>
          <div class="kart"><div class="etiket">Aylık (günlük × 30)</div><div class="sayi">${fmt(o.kwh * 30, 0)} kWh</div><div class="not">${fmt((o.co2_g * 30) / 1000, 2)} kg CO₂</div></div>
          <div class="kart"><div class="etiket">Taşırsan, ayda</div><div class="sayi">−${fmt((kazanc * 30) / 1000, 2)} kg</div><div class="not">CO₂. Aynı alışkanlık her gün tekrarlanır varsayımıyla.</div></div>
        </div>
        <div class="sarmal"><canvas id="g"></canvas></div>
        <p class="not">Çubuk: evin kWh'si. Çizgi: o saatte şebekede yenilenebilir pay (%).</p>
      </div></section>`;
    grafik(el.querySelector("#g")!, { data: { labels: SAATLER, datasets: [
      { type: "bar", label: "Ev (kWh)", data: kwh, backgroundColor: SICAK, yAxisID: "y" },
      { type: "line", label: "Şebeke yenilenebilir pay (%)", data: v.ortalama_saatlik.map((s) => +(s.yesil_oran * 100).toFixed(1)), borderColor: YESIL, tension: .3, yAxisID: "y1" }] },
      options: { scales: { y: { beginAtZero: true, title: { display: true, text: "kWh" } }, y1: { position: "right", min: 0, max: 100, grid: { drawOnChartArea: false }, title: { display: true, text: "%" } } } } });
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    q("#yukle").onclick = () => { profilYukle(q<HTMLSelectElement>("#profil").value); ciz(); };
    q("#temiz").onclick = () => { durum.isler = []; ciz(); };
    q<HTMLSelectElement>("#cihaz").onchange = (e) => { const c = durum.cihazlar.find((x) => x.id === (e.target as HTMLSelectElement).value)!; q<HTMLInputElement>("#sure").value = String(c.sure_saat); };
    q("#ekle").onclick = () => {
      const c = durum.cihazlar.find((x) => x.id === q<HTMLSelectElement>("#cihaz").value)!;
      const b = Math.min(23, Math.max(0, +q<HTMLInputElement>("#bas").value || 0)), s = Math.min(12, Math.max(0.5, +q<HTMLInputElement>("#sure").value || c.sure_saat));
      durum.isler.push({ cihaz: c, baslangic: b, sure: s }); ciz();
    };
    scrollTo({ top: y0, behavior: "instant" as ScrollBehavior });
    el.querySelectorAll<HTMLButtonElement>("[data-sil]").forEach((b) => (b.onclick = () => { durum.isler.splice(+b.dataset.sil!, 1); ciz(); }));
  };
  ciz();
}

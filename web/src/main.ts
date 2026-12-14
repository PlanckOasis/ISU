import "./stil.css";
import { Chart, BarController, BarElement, LineController, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

Chart.register(BarController, BarElement, LineController, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

// analysis/hesapla.py'nin yazdığı web/public/data.json biçimi
interface Veri {
  kaynak_dosya: string;
  veri_araligi: [string, string];
  ortalama_saatlik: { saat: number; co2: number; yesil_oran: number; fiyat?: number }[];
  ortalama_yesil_saatler: number[];
  son_gun: { tarih: string; co2: number[] };
  yarin_tahmini: { tarih: string; co2: number[]; yesil_saatler: number[] } | null;
  dogrulama: {
    test_gun_sayisi: number;
    model: { mae_g_kwh: number | null; yesil_saat_isabeti: number | null };
    baseline: { mae_g_kwh: number | null; yesil_saat_isabeti: number | null };
  };
}

const app = document.getElementById("app")!;
const saatMetni = (s: number) => `${String(s).padStart(2, "0")}.00`;

async function yukle(): Promise<Veri | null> {
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}data.json`, { cache: "no-store" });
    if (!r.ok) return null;
    return (await r.json()) as Veri;
  } catch {
    return null;
  }
}

function iskelet(icerik: string) {
  app.innerHTML = `<main><h1>Yeşil Saat</h1><p class="alt">Aynı kWh, doğru saatte daha az CO₂. Türkiye şebekesinin saatlik verisinden hesaplanır.</p>${icerik}</main>`;
}

function bosEkran() {
  iskelet(`<div class="kart bos"><h2>Veri henüz yok</h2>
    <p><code>web/public/data.json</code> bulunamadı. Gerçek veriyle üretmek için:</p>
    <pre>python analysis/hesapla.py data/ham/&lt;dosya&gt;.csv</pre>
    <p class="not">Ekranda örnek ya da uydurma veri gösterilmez.</p></div>`);
}

function ciz(v: Veri) {
  const yarin = v.yarin_tahmini;
  const ref = yarin ? yarin.co2 : v.ortalama_saatlik.map((s) => s.co2);
  const refYesil = yarin ? yarin.yesil_saatler : v.ortalama_yesil_saatler;
  const fiyatVar = v.ortalama_saatlik.every((s) => s.fiyat !== undefined);
  const d = v.dogrulama;

  iskelet(`
    <div class="kart"><h2>${yarin ? `Yarın (${yarin.tarih}) için yeşil saatler` : "Ortalama yeşil saatler"}</h2>
      <div class="cipler">${refYesil.map((s) => `<span>${saatMetni(s)}</span>`).join("")}</div>
      <p class="not">${yarin ? "Tahmin: aynı haftanın gününün son 4 haftalık saatlik ortalaması." : "Tüm verinin saatlik ortalaması."}</p>
    </div>
    <div class="kart"><h2>Saate göre CO₂ yoğunluğu (g/kWh)</h2><canvas id="g1"></canvas>
      <p class="not">Çubuklar: tüm veri ortalaması, yeşil = en düşük 4 saat. Çizgi: ${yarin ? "yarın tahmini" : "son gün"}.</p></div>
    <div class="kart"><h2>Cihaz tasarruf hesabı</h2>
      <div class="form">
        <label>Cihaz tüketimi (kWh)<input id="kwh" type="number" min="0" step="0.1" value="1.0" /></label>
        <label>Şimdi çalıştırdığım saat<select id="sec">${v.ortalama_saatlik.map((s) => `<option value="${s.saat}" ${s.saat === 19 ? "selected" : ""}>${saatMetni(s.saat)}</option>`).join("")}</select></label>
      </div>
      <div class="sonuc" id="sonuc"></div>
      <p class="not">Tasarruf = kWh × (seçilen saat − en yeşil saat) CO₂ yoğunluğu${fiyatVar ? ", TL için fiyat sütunu" : ""}. Cihaz kWh değerini kullanıcı girer, hane verisi toplanmaz.</p>
    </div>
    <div class="kart"><h2>Doğrulama (son ${d.test_gun_sayisi} gün)</h2>
      <p>Model: MAE <b>${d.model.mae_g_kwh ?? "?"}</b> g/kWh, yeşil saat isabeti <b>${d.model.yesil_saat_isabeti ?? "?"}</b><br>
         Kıyas (dünkü aynı saat): MAE <b>${d.baseline.mae_g_kwh ?? "?"}</b> g/kWh, isabet <b>${d.baseline.yesil_saat_isabeti ?? "?"}</b></p>
      <p class="not">Kaynak dosya: ${v.kaynak_dosya}, aralık ${v.veri_araligi[0]} → ${v.veri_araligi[1]}. Model kıyastan iyi değilse bu, sonuç olarak olduğu gibi söylenir.</p>
    </div>`);

  const saatler = v.ortalama_saatlik.map((s) => s.saat);
  new Chart(document.getElementById("g1") as HTMLCanvasElement, {
    type: "bar",
    data: {
      labels: saatler.map(saatMetni),
      datasets: [
        { label: "Ortalama", data: v.ortalama_saatlik.map((s) => s.co2),
          backgroundColor: saatler.map((s) => (v.ortalama_yesil_saatler.includes(s) ? "#2e7d32" : "#9e9e9e")) },
        { type: "line", label: yarin ? "Yarın tahmini" : "Son gün", data: yarin ? yarin.co2 : v.son_gun.co2,
          borderColor: "#e65100", backgroundColor: "#e65100", pointRadius: 2 },
      ],
    },
    options: { responsive: true, scales: { y: { title: { display: true, text: "g CO₂/kWh" } } } },
  });

  const hesapla = () => {
    const kwh = Number((document.getElementById("kwh") as HTMLInputElement).value) || 0;
    const sec = Number((document.getElementById("sec") as HTMLSelectElement).value);
    const en = refYesil.reduce((a, b) => (ref[b] < ref[a] ? b : a), refYesil[0]);
    const fark = ref[sec] - ref[en];
    const g = Math.max(0, kwh * fark);
    let tl = "";
    if (fiyatVar) {
      const f = (s: number) => v.ortalama_saatlik[s].fiyat as number;
      tl = `, yaklaşık ${Math.max(0, kwh * (f(sec) - f(en)) / 1000).toFixed(2)} TL`; // fiyat birimi (TL/MWh) veri kaynağında doğrulanacak
    }
    (document.getElementById("sonuc") as HTMLElement).textContent =
      g > 0 ? `${saatMetni(sec)} yerine ${saatMetni(en)}'te çalıştırırsan ~${Math.round(g)} g CO₂ daha az${tl}.` : `${saatMetni(sec)} zaten yeşil saatlerden biri.`;
  };
  document.getElementById("kwh")!.addEventListener("input", hesapla);
  document.getElementById("sec")!.addEventListener("change", hesapla);
  hesapla();
}

yukle().then((v) => (v ? ciz(v) : bosEkran()));

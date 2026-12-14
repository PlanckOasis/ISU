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
  fiyat_ozeti?: {
    yil: number | string;
    saatlik: { saat: number; co2: number; ptf_tl_mwh: number }[];
    en_ucuz_saat: number;
    en_pahali_saat: number;
    en_yesil_saatler: number[];
    ucuz_saat_yesil_mi: boolean;
    gunes_twh: number | null;
    ember_gunes_twh: number | null;
  } | null;
  dogrulama_son_365_gun?: Veri["dogrulama"];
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

// data.json'da son yılın fiyat özeti yoksa tüm aralığın saatlik ortalamasından türetilir
function araliktanOzet(v: Veri): Veri["fiyat_ozeti"] {
  const saatlik = v.ortalama_saatlik.flatMap((s) => (s.fiyat == null ? [] : [{ saat: s.saat, co2: s.co2, ptf_tl_mwh: s.fiyat }]));
  if (saatlik.length !== 24) return null;
  const ucuz = saatlik.reduce((a, b) => (b.ptf_tl_mwh < a.ptf_tl_mwh ? b : a)).saat;
  const pahali = saatlik.reduce((a, b) => (b.ptf_tl_mwh > a.ptf_tl_mwh ? b : a)).saat;
  const [bas, son] = v.veri_araligi.map((t) => t.slice(0, 4));
  return {
    yil: bas === son ? bas : `${bas}–${son}`,
    saatlik, en_ucuz_saat: ucuz, en_pahali_saat: pahali, en_yesil_saatler: v.ortalama_yesil_saatler,
    ucuz_saat_yesil_mi: v.ortalama_yesil_saatler.includes(ucuz), gunes_twh: null, ember_gunes_twh: null,
  };
}

function ciz(v: Veri) {
  const yarin = v.yarin_tahmini;
  const ref = yarin ? yarin.co2 : v.ortalama_saatlik.map((s) => s.co2);
  const refYesil = yarin ? yarin.yesil_saatler : v.ortalama_yesil_saatler;
  const f = v.fiyat_ozeti ?? araliktanOzet(v) ?? null;
  // analysis/epias_indir.py çıktısı lisanslı + lisanssız üretimi toplar
  const lisanssizVar = v.kaynak_dosya.startsWith("epias_");
  const d = v.dogrulama;
  const yil365 = v.dogrulama_son_365_gun;
  const sayi = (x: number, basamak = 0) => x.toLocaleString("tr-TR", { maximumFractionDigits: basamak });
  const bulgu = f
    ? `${f.yil} verisinde ucuz saat: ${saatMetni(f.en_ucuz_saat)}, en düşük CO₂ saatleri: ${f.en_yesil_saatler.map(saatMetni).join(", ")}. ${f.ucuz_saat_yesil_mi ? "Bu veride örtüşüyorlar." : "İkisi aynı değil."}`
    : "";

  iskelet(`
    ${f ? `<p class="bulgu">${bulgu}</p>
    <div class="kart"><h2>${f.yil}: saate göre CO₂ (çubuk) ve toptan fiyat (çizgi)</h2><canvas id="g2"></canvas>
      <p class="not">Sol eksen g CO₂/kWh, sağ eksen PTF (TL/MWh). Yeşil çubuklar en düşük CO₂ saatleri.</p></div>` : ""}
    <div class="kart"><h2>${yarin ? `Yarın (${yarin.tarih}) için yeşil saatler` : "Ortalama yeşil saatler"}</h2>
      <div class="cipler">${refYesil.map((s) => `<span>${saatMetni(s)}</span>`).join("")}</div>
      <p class="not">${yarin ? "Tahmin: genel seviye dünden, saatlik şekil son 7 günün ortalamasından." : "Tüm verinin saatlik ortalaması."}</p>
    </div>
    <div class="kart"><h2>Saate göre CO₂ yoğunluğu (g/kWh)</h2><canvas id="g1"></canvas>
      <p class="not">Çubuklar: tüm veri ortalaması, yeşil = en düşük 4 saat. Çizgi: ${yarin ? "yarın tahmini" : "son gün"}.</p></div>
    <div class="kart"><h2>Cihaz tasarruf hesabı</h2>
      <div class="form">
        <label>Cihaz tüketimi (kWh)<input id="kwh" type="number" min="0" step="0.1" value="1.0" /></label>
        ${f ? `<label>Neye göre kaydırayım?<select id="olcut"><option value="co2">CO₂</option><option value="fiyat">Fiyat</option></select></label>` : ""}
        <label>Şimdi çalıştırdığım saat<select id="sec">${v.ortalama_saatlik.map((s) => `<option value="${s.saat}" ${s.saat === 19 ? "selected" : ""}>${saatMetni(s.saat)}</option>`).join("")}</select></label>
      </div>
      <div class="sonuc" id="sonuc"></div>
      <p class="not">${f ? `Hesap ${f.yil} saatlik ortalamalarıyla yapılır. TL: toptan piyasa fiyatı (PTF); tek zamanlı tarifedeki ev bu farkı kazanmaz.` : "Tasarruf = kWh × (seçilen saat − en yeşil saat) CO₂ yoğunluğu."} Cihaz kWh değerini kullanıcı girer, hane verisi toplanmaz.</p>
    </div>
    <div class="kart bos"><h2>Bu sonuçların sınırları</h2><ul>
      <li>Tahmin modeli "dünkü aynı saat" kıyasından ${(d.model.mae_g_kwh ?? 0) < (d.baseline.mae_g_kwh ?? 0) ? "hata bakımından daha iyi" : "<b>daha iyi değil</b>"}: MAE ${d.model.mae_g_kwh ?? "?"} g/kWh, kıyas ${d.baseline.mae_g_kwh ?? "?"} g/kWh (son ${d.test_gun_sayisi} gün).${yil365 ? ` Son ${yil365.test_gun_sayisi} günde: MAE ${yil365.model.mae_g_kwh} / ${yil365.baseline.mae_g_kwh} g/kWh, yeşil saat isabeti ${yil365.model.yesil_saat_isabeti} / ${yil365.baseline.yesil_saat_isabeti} (model / kıyas).` : ""}</li>
      <li>${lisanssizVar
        ? "Veri lisanssız üretimi (çatı güneşi dahil) içerir. Saatlik değerler birkaç yılın ortalamasıdır; TL tutarları enflasyondan etkilenir."
        : `Veride çatı ve lisanssız güneş yok${f?.gunes_twh != null && f.ember_gunes_twh != null ? `: ${f.yil} güneş üretimi ${sayi(f.gunes_twh, 1)} TWh, Ember'e göre ${sayi(f.ember_gunes_twh, 1)} TWh` : ""}. Öğlen saatleri olduğundan daha az yeşil görünebilir.`}</li>
      <li>PTF toptan piyasa fiyatıdır, ev faturası değildir.</li></ul></div>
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
    const sonuc = document.getElementById("sonuc") as HTMLElement;
    if (!f) {
      const en = refYesil.reduce((a, b) => (ref[b] < ref[a] ? b : a), refYesil[0]);
      const g = kwh * (ref[sec] - ref[en]);
      sonuc.textContent = g > 0 ? `${saatMetni(sec)} yerine ${saatMetni(en)}'te çalıştırırsan ~${Math.round(g)} g CO₂ daha az.` : `${saatMetni(sec)} zaten yeşil saatlerden biri.`;
      return;
    }
    const olcut = (document.getElementById("olcut") as HTMLSelectElement).value;
    const saat = (h: number) => f.saatlik.find((x) => x.saat === h)!;
    const hedef = f.saatlik.reduce((a, b) => (olcut === "fiyat" ? b.ptf_tl_mwh < a.ptf_tl_mwh : b.co2 < a.co2) ? b : a);
    const g = kwh * (saat(sec).co2 - hedef.co2);
    const tl = (kwh * (saat(sec).ptf_tl_mwh - hedef.ptf_tl_mwh)) / 1000;
    const co2Metni = `${sayi(Math.abs(g))} g CO₂ ${g >= 0 ? "daha az" : "DAHA FAZLA"}`;
    const tlMetni = `toptan fiyatla ${sayi(Math.abs(tl), 2)} TL ${tl >= 0 ? "daha ucuz" : "DAHA PAHALI"}`;
    const celiski = g < 0 || tl < 0 ? " Ölçütler çelişiyor: birinde kazanırken ötekinde kaybediyorsun." : "";
    sonuc.textContent = hedef.saat === sec
      ? `${saatMetni(sec)} zaten ${olcut === "fiyat" ? "en ucuz" : "en düşük CO₂"} saat.`
      : `${saatMetni(sec)} yerine ${saatMetni(hedef.saat)}: ${co2Metni}, ${tlMetni}.${celiski}`;
  };
  document.getElementById("kwh")!.addEventListener("input", hesapla);
  document.getElementById("sec")!.addEventListener("change", hesapla);
  document.getElementById("olcut")?.addEventListener("change", hesapla);
  hesapla();

  if (f) {
    new Chart(document.getElementById("g2") as HTMLCanvasElement, {
      type: "bar",
      data: {
        labels: f.saatlik.map((s) => saatMetni(s.saat)),
        datasets: [
          { type: "line", label: "PTF (TL/MWh)", data: f.saatlik.map((s) => s.ptf_tl_mwh), yAxisID: "y1",
            borderColor: "#e65100", backgroundColor: "#e65100", pointRadius: 2 },
          { label: "CO₂ (g/kWh)", data: f.saatlik.map((s) => s.co2), yAxisID: "y",
            backgroundColor: f.saatlik.map((s) => (f.en_yesil_saatler.includes(s.saat) ? "#2e7d32" : "#9e9e9e")) },
        ],
      },
      options: { responsive: true, scales: {
        y: { beginAtZero: true, title: { display: true, text: "g CO₂/kWh" } },
        y1: { beginAtZero: true, position: "right", grid: { drawOnChartArea: false }, title: { display: true, text: "TL/MWh" } },
      } },
    });
  }
}

yukle().then((v) => (v ? ciz(v) : bosEkran()));

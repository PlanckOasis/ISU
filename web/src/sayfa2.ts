import type { Veri } from "./veri";
import { SAATLER, YESIL, SICAK, MENEKSE, fmt, grafik, sa, co2Renk } from "./ortak";
import { kadranCiz } from "./kadran";
import { kaynakListesi, saatPayi } from "./hesap";
import { durum } from "./durum";

export function sayfaYesil(el: HTMLElement, v: Veri, gitFn?: (s: string) => void) {
  const y = v.yarin_tahmini, ys = new Set(y.yesil_saatler), ort = v.ortalama_saatlik;
  const aralik = (a: number[]) => `${sa(Math.min(...a))}–${sa(Math.max(...a) + 1)}`;
  const ucuz = [...ort].sort((a, b) => a.fiyat - b.fiyat)[0];
  const temiz = [...ort].sort((a, b) => a.co2 - b.co2)[0];

  el.innerHTML = `
    <section class="ekran zemin-koyu hero" id="giris-bolumu" data-tema="koyu" data-ad="Telemetri">
      <canvas class="halka-tuval" id="halka-tuval" aria-hidden="true"></canvas>
      <div class="doku-izgara" aria-hidden="true"></div>
      <div class="ic">
        <div class="hero-ic">
          <div>
            <div class="hero-ust-satir">
              <span class="hud-etiket" data-karis><i class="hud-nokta"></i>EPİAŞ · ${fmt(v.saat_sayisi)} SAAT</span>
              <div class="mod" role="group" aria-label="Kadran verisi">
                <button data-mod="yarin" aria-pressed="true">Yarın (${y.tarih.slice(5)})</button>
                <button data-mod="ort" aria-pressed="false">Genel ortalama</button>
              </div>
            </div>

            <h1 data-bol class="esnek">Yeşil saatler.</h1>
            <p class="buyuk">Türkiye şebekesinde en temiz ve en ucuz saatleri canlı EPİAŞ verisiyle izle.</p>

            <div class="hero-kpis">
              <div class="kpi-kutu">
                <div class="kpi-etiket mono">EN YEŞİL PENCERE</div>
                <div class="kpi-deger iyi mono" id="kpi-pencere">${aralik(y.yesil_saatler)}</div>
              </div>
              <div class="kpi-kutu">
                <div class="kpi-etiket mono">EN DÜŞÜK CO₂</div>
                <div class="kpi-deger mono" id="kpi-co2">${fmt(temiz.co2)} g/kWh</div>
              </div>
              <div class="kpi-kutu">
                <div class="kpi-etiket mono">EN UCUZ PTF</div>
                <div class="kpi-deger mono">${sa(ucuz.saat)}</div>
              </div>
            </div>

            <div class="kaydir-konsol">
              <div class="konsol-ust">
                <label>kWh <input id="kwh" type="number" min="0.1" step="0.1" value="1" style="width:76px"></label>
                <label>Şu anki saat <select id="sec">${ort.map((s) => `<option value="${s.saat}" ${s.saat === 19 ? "selected" : ""}>${sa(s.saat)}</option>`).join("")}</select></label>
                <label>Ölçüt <select id="olcut"><option value="co2">En düşük CO₂</option><option value="fiyat">En ucuz (PTF)</option></select></label>
              </div>
              <div class="konsol-sonuc" id="sonuc" aria-live="polite"></div>
            </div>

            <div class="eylemler">
              <button class="eylem" id="hero-plan" data-imlec="PLANLA">Günümü planla</button>
              <button class="eylem ikincil" id="hero-kaynak" data-imlec="BAK">Elektrik nereden geliyor?</button>
            </div>
          </div>

          <div class="kadran-kab">
            <div class="kadran" id="kadran"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="ekran zemin-acik dalga-ust" id="kaynaklar" data-tema="acik" data-ad="Kaynaklar" data-dalga-renk="#0A0F0D" style="min-height:auto;padding-block:clamp(48px,7vh,84px)">
      <div class="doku-nokta" aria-hidden="true"></div>
      <div class="ic">
        <div class="grafik-bas">
          <div>
            <div class="hud-satir" data-karis>04 // ÜRETİM KAYNAKLARI</div>
            <h2 class="esnek">Saat saat elektrik nereden geliyor?</h2>
          </div>
          <span class="sentetik-etiket">EPİAŞ ${v.veri_araligi[0].slice(0, 4)}–${v.veri_araligi[1].slice(0, 4)} · SAATLİK ORTALAMA</span>
        </div>
        <div class="grafik-izgara">
          <div class="grafik-kart">
            <div class="grafik-kart-bas"><h3>Üretimin kaynaklara göre payı (%)</h3><span class="sentetik-etiket">BİR SAATE DOKUN</span></div>
            <div class="sarmal buyuk-grafik"><canvas id="g4"></canvas></div>
          </div>
          <div class="yan-grafik">
            <div class="grafik-kart" id="saat-kaynak" aria-live="polite"></div>
            <div class="grafik-kart">
              <div class="grafik-kart-bas"><h3>Yüksek tüketimli işler için</h3></div>
              <p class="buyuk" style="margin:0">Çamaşır, bulaşık, ütü ve araç şarjını <strong class="mono" style="color:var(--yesil-koyu)">${aralik(v.ortalama_yesil_saatler)}</strong> arasına al. Bu saatlerde güneş üretimi en yüksek, karbon yoğunluğu en düşük.</p>
              <p class="not">En kirli saatler: ${[...ort].sort((a, b) => b.co2 - a.co2).slice(0, 3).map((x) => sa(x.saat)).sort().join(", ")}. Türkiye tek şebeke; il bazında saatlik üretim yayımlanmıyor.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="ekran zemin-acik grafikler dalga-ust" id="analiz" data-tema="acik" data-ad="Grafikler" data-dalga-renk="#0A0F0D">
      <div class="doku-nokta" aria-hidden="true"></div>
      <div class="ic">
        <div class="grafik-bas">
          <div>
            <div class="hud-satir" data-karis>05 // SAATLİK TELEMETRİ</div>
            <h2 class="esnek">Saat saat CO₂ ve fiyat.</h2>
          </div>
          <span class="sentetik-etiket">EPİAŞ ${v.veri_araligi[0].slice(0, 4)}–${v.veri_araligi[1].slice(0, 4)} · PTF TOPTAN</span>
        </div>

        <div class="grafik-izgara">
          <div class="grafik-kart">
            <div class="grafik-kart-bas">
              <h3>CO₂ Yoğunluğu (g/kWh) &amp; PTF (TL/MWh)</h3>
              <span class="sentetik-etiket">24H PROFİL</span>
            </div>
            <div class="sarmal buyuk-grafik"><canvas id="g1"></canvas></div>
          </div>
          <div class="yan-grafik">
            <div class="grafik-kart">
              <div class="grafik-kart-bas"><h3>Yarın Tahmini vs Son Gün</h3><span class="sentetik-etiket">${y.tarih}</span></div>
              <div class="sarmal kucuk-grafik"><canvas id="g3"></canvas></div>
            </div>
          </div>
        </div>

      </div>
    </section>`;

  const kad = el.querySelector<HTMLElement>("#kadran")!;
  const modCiz = (m: string) => {
    const tahmin = m === "yarin";
    durum.tahmin = tahmin;
    el.querySelectorAll<HTMLButtonElement>("[data-mod]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.mod === m)));
    const saatler = tahmin ? y.yesil_saatler : v.ortalama_yesil_saatler;
    const dizi = tahmin ? y.co2 : ort.map((s) => s.co2);
    el.querySelector("#kpi-pencere")!.textContent = aralik(saatler);
    el.querySelector("#kpi-co2")!.textContent = `${fmt(Math.min(...dizi))} g/kWh`;
    kadranCiz(kad, { co2: dizi, yesil: ort.map((s) => s.yesil_oran), yesilSaatler: saatler });
  };
  modCiz("yarin");
  el.querySelectorAll<HTMLButtonElement>("[data-mod]").forEach((b) => (b.onclick = () => modCiz(b.dataset.mod!)));

  const hesapla = () => {
    const kwh = +el.querySelector<HTMLInputElement>("#kwh")!.value || 0;
    if (kwh <= 0) {
      el.querySelector("#sonuc")!.innerHTML = `<span class="uyar">Sıfırdan büyük bir kWh gir</span>`;
      return;
    }
    const sec = +el.querySelector<HTMLSelectElement>("#sec")!.value;
    const olcut = el.querySelector<HTMLSelectElement>("#olcut")!.value;
    const hedef = ort.reduce((a, b) => ((olcut === "fiyat" ? b.fiyat < a.fiyat : b.co2 < a.co2) ? b : a));
    const g = kwh * (ort[sec].co2 - hedef.co2), tl = (kwh * (ort[sec].fiyat - hedef.fiyat)) / 1000;
    el.querySelector("#sonuc")!.innerHTML =
      hedef.saat === sec
        ? `<span class="iyi">${sa(sec)} ZATEN EN OPTİMAL SAAT</span>`
        : `<span>${sa(sec)} → <strong>${sa(hedef.saat)}</strong></span>
           <span class="${g >= 0 ? "iyi" : "uyar"}">${g >= 0 ? "−" : "+"}${fmt(Math.abs(g), 1)} g CO₂</span>
           <span class="${tl >= 0 ? "iyi" : "uyar"}">${tl >= 0 ? "−" : "+"}${fmt(Math.abs(tl), 2)} TL PTF</span>`;
  };
  ["#kwh", "#sec", "#olcut"].forEach((s) => el.querySelector(s)!.addEventListener("input", hesapla));
  hesapla();

  el.querySelector<HTMLButtonElement>("#hero-plan")?.addEventListener("click", () => gitFn?.("plan"));
  el.querySelector<HTMLButtonElement>("#hero-kaynak")?.addEventListener("click", () => {
    document.getElementById("kaynaklar")?.scrollIntoView({ behavior: "smooth" });
  });

  const kaynak = kaynakListesi(v);
  const saatYaz = (h: number) => {
    const p = saatPayi(v, h);
    el.querySelector("#saat-kaynak")!.innerHTML = `<div class="grafik-kart-bas"><h3>${sa(h)} · ${fmt(ort[h].co2)} g CO₂/kWh</h3>${ys.has(h) || v.ortalama_yesil_saatler.includes(h) ? '<span class="sentetik-etiket">YEŞİL SAAT</span>' : ""}</div>
      <table>${kaynak.map((k) => `<tr><td><i class="kaynak-renk" style="background:${k.renk}"></i>${k.ad}</td><td class="m">%${fmt((p[k.id] ?? 0) * 100, 1)}</td></tr>`).join("")}</table>`;
  };
  saatYaz(v.ortalama_yesil_saatler[Math.floor(v.ortalama_yesil_saatler.length / 2)] ?? 12);
  grafik(el.querySelector("#g4")!, {
    type: "bar",
    data: { labels: SAATLER, datasets: kaynak.map((k) => ({ label: k.ad, data: ort.map((_, h) => +((saatPayi(v, h)[k.id] ?? 0) * 100).toFixed(1)), backgroundColor: k.renk, stack: "p" })) },
    options: {
      onClick: (_: unknown, n: { index: number }[]) => n.length && saatYaz(n[0].index),
      scales: { x: { stacked: true, ticks: { maxTicksLimit: 12 } }, y: { stacked: true, min: 0, max: 100, title: { display: true, text: "%" } } },
    },
  });

  grafik(el.querySelector("#g1")!, {
    data: {
      labels: SAATLER,
      datasets: [
        {
          type: "bar",
          label: "CO₂ (g/kWh)",
          data: ort.map((s) => s.co2),
          yAxisID: "y",
          backgroundColor: ort.map((s) => co2Renk(s.co2, Math.min(...ort.map((x) => x.co2)), Math.max(...ort.map((x) => x.co2)))),
          borderRadius: 4,
        },
        {
          type: "line",
          label: "PTF (TL/MWh)",
          data: ort.map((s) => s.fiyat),
          yAxisID: "y1",
          borderColor: "#0A0F0D",
          backgroundColor: "#0A0F0D",
          borderDash: [4, 4],
          pointRadius: 2,
          tension: 0.3,
        },
      ],
    },
    options: {
      scales: {
        y: { beginAtZero: true, title: { display: true, text: "g CO₂/kWh" } },
        y1: { beginAtZero: true, position: "right", grid: { drawOnChartArea: false }, title: { display: true, text: "TL/MWh" } },
        x: { ticks: { maxTicksLimit: 12 } },
      },
    },
  });

  grafik(el.querySelector("#g3")!, {
    type: "line",
    data: {
      labels: SAATLER,
      datasets: [
        {
          label: "Yarın tahmini",
          data: y.co2,
          borderColor: MENEKSE,
          tension: 0.3,
          pointRadius: y.co2.map((_, h) => (ys.has(h) ? 4 : 0)),
          pointBackgroundColor: YESIL,
        },
        {
          label: "Son gün " + v.son_gun.tarih.slice(5),
          data: v.son_gun.co2,
          borderColor: SICAK,
          borderDash: [5, 4],
          tension: 0.3,
          pointRadius: 0,
        },
      ],
    },
    options: { scales: { x: { ticks: { maxTicksLimit: 8 } } } },
  });
}

import type { Veri } from "./veri";
import { durum, profilYukle, PROFILLER } from "./durum";
import { toplamKwh, ozet, kaynakDagilimi, kaynakListesi } from "./hesap";
import { planla } from "./planla";
import { DILIMLER, DAGITIM, gunlukTl } from "./tarife";
import { SAATLER, YESIL, SICAK, fmt, grafik, sa, temizleGrafikler } from "./ortak";

/** BETA: adresten tohumlanan YAPAY sayaç profili. Gerçekte dağıtım şirketinin akıllı sayaç verisi gerekir. */
function yapaySayac(adres: string) {
  let t = 2166136261;
  for (const ch of adres.trim().toLocaleLowerCase("tr")) t = Math.imul(t ^ ch.charCodeAt(0), 16777619);
  const rnd = () => ((t = Math.imul(t ^ (t >>> 15), 2246822507) >>> 0) % 1000) / 1000;
  const saat: Record<string, [number, number]> = { camasir: [17, 22], bulasik: [19, 23], utu: [18, 22], firin: [17, 20], klima: [13, 17], sarj: [21, 24], arac: [18, 21] };
  return durum.cihazlar.filter((c) => c.id !== "arac" || rnd() < 0.4).filter(() => rnd() < 0.8).map((c) => {
    const [a, b] = saat[c.id] ?? [18, 22];
    return { cihaz: c, baslangic: a + Math.floor(rnd() * (b - a)), sure: c.sure_saat };
  });
}

export function sayfaEvim(el: HTMLElement, v: Veri) {
  let betaAdres = "";
  let donem = 1; // 1 gün, 7 hafta, 30 ay
  if (!durum.profil) profilYukle("aile");
  const ciz = () => {
    temizleGrafikler();
    const kwh = toplamKwh(durum.isler), o = ozet(kwh, v);
    const co2 = v.ortalama_saatlik.map((s) => s.co2);
    const oneri = planla(durum.isler.filter((i) => i.cihaz.ertelenebilir), new Array(24).fill(false), co2);
    const kazanc = oneri.reduce((a, p) => a + p.kacinilan, 0);
    const kaydirilmis = toplamKwh([
      ...durum.isler.filter((i) => !i.cihaz.ertelenebilir),
      ...oneri.map((p) => ({ ...p.is, baslangic: p.yeni })),
    ]);
    const tlSimdi = gunlukTl(kwh), tlSonra = gunlukTl(kaydirilmis);
    const kaynak = kaynakListesi(v), dag = kaynakDagilimi(kwh, v), dagSonra = kaynakDagilimi(kaydirilmis, v);
    const yenPay = (d: Record<string, number>) => o.kwh ? kaynak.filter((k) => k.yen).reduce((a, k) => a + (d[k.id] ?? 0), 0) / o.kwh : 0;
    const ertelenebilirKwh = durum.isler.filter((i) => i.cihaz.ertelenebilir).reduce((a, i) => a + i.cihaz.kw * i.sure, 0);
    const donemAd = donem === 1 ? "günde" : donem === 7 ? "haftada" : "ayda";
    const y0 = scrollY;

    el.innerHTML = `
      <section class="ekran zemin-koyu" id="ev-kurulum" data-tema="koyu" data-ad="Ev Profili">
        <div class="doku-izgara" aria-hidden="true"></div>
        <div class="ic">
          <div class="hero-ust-satir">
            <span class="hud-etiket" data-karis><i class="hud-nokta"></i>02 // EVİM YÜK PROFİLİ</span>
            <span class="sentetik-etiket">SENTETİK PROFİL · TAHMİNİ kW</span>
          </div>
          <h1 data-bol class="esnek" style="margin-bottom:24px">Evinde elektriği ne zaman kullanıyorsun?</h1>

          <div class="terminal-kart beta-kart">
            <div class="satir" style="align-items:flex-end">
              <span class="sentetik-etiket">BETA · YAPAY VERİ</span>
              <label style="flex:1;min-width:200px">Evinin konumu (il, ilçe)<input id="beta-adres" type="text" maxlength="60" placeholder="ör. Sancaktepe, İstanbul" value="${betaAdres.replace(/"/g, "&quot;")}" autocomplete="off"></label>
              <button class="eylem" id="beta-al">Sayaç verimi getir</button>
            </div>
            <p class="not" id="beta-not" style="margin:10px 0 0">${betaAdres ? `Demo: “${betaAdres.replace(/</g, "&lt;")}” için yapay bir sayaç profili üretildi ve aşağıdaki listeye yüklendi. Gerçek sürümde bu veri dağıtım şirketinin akıllı sayacından gelecek; konum sunucuya gönderilmez.` : "Gerçek sürümde konumuna göre akıllı sayaç verin otomatik gelecek. Şimdilik yapay veriyle nasıl çalışacağını gösteriyoruz; konum sunucuya gönderilmez."}</p>
          </div>

          <div class="terminal-izgara">
            <div class="terminal-kart">
              <div class="satir">
                <label>Hazır profil
                  <select id="profil">${Object.entries(PROFILLER).map(([k, p]) => `<option value="${k}" ${durum.profil === k ? "selected" : ""}>${p.ad}</option>`).join("")}</select>
                </label>
                <button class="eylem ikincil" id="yukle">Yükle</button>
                <button class="eylem ikincil" id="temiz">Temizle</button>
              </div>

              <div class="satir" style="margin-top:16px">
                <label>Cihaz
                  <select id="cihaz">${durum.cihazlar.map((c) => `<option value="${c.id}">${c.ad} (${c.kw} kW)</option>`).join("")}</select>
                </label>
                <label>Başlangıç <input id="bas" type="number" min="0" max="23" value="19" style="width:74px"></label>
                <label>Süre (sa) <input id="sure" type="number" min="0.5" max="12" step="0.5" value="2" style="width:74px"></label>
                <button class="eylem" id="ekle">Ekle</button>
              </div>

              <table>
                <tr><th>Cihaz</th><th>Saat</th><th>Süre</th><th>kWh</th><th></th></tr>
                ${
                  durum.isler
                    .map(
                      (i, n) =>
                        `<tr><td>${i.cihaz.ad}</td><td class="m">${sa(i.baslangic)}</td><td class="m">${fmt(i.sure, 1)} sa</td><td class="m">${fmt(i.cihaz.kw * i.sure, 2)}</td><td><button data-sil="${n}" aria-label="${i.cihaz.ad} sil">Sil</button></td></tr>`,
                    )
                    .join("") || `<tr><td colspan="5" class="mono" style="color:var(--soluk)">Henüz iş yok.</td></tr>`
                }
              </table>
            </div>

            <div class="terminal-kart">
              <div class="izgara" style="margin-top:0">
                <div class="kart"><div class="etiket">Günlük tüketim</div><div class="sayi">${fmt(o.kwh, 1)} <small style="font-size:.5em">kWh</small></div></div>
                <div class="kart"><div class="etiket">Günlük salım</div><div class="sayi">${fmt(o.co2_g)} <small style="font-size:.5em">g CO₂</small></div></div>
                <div class="kart"><div class="etiket">Yenilenebilir</div><div class="sayi iyi">%${fmt(o.yesil_oran * 100)}</div></div>
                <div class="kart"><div class="etiket">Taşırsan aylık</div><div class="sayi iyi">−${fmt((kazanc * 30) / 1000, 1)} <small style="font-size:.5em">kg CO₂</small></div></div>
              </div>
              <div class="sarmal" style="height:260px;margin-top:10px"><canvas id="g"></canvas></div>
            </div>
          </div>
        </div>
      </section>

      <section class="ekran zemin-acik dalga-ust" id="ev-kaynak" data-tema="acik" data-ad="Kaynak" data-dalga-renk="#070A09" style="min-height:auto;padding-block:clamp(48px,7vh,84px)">
        <div class="doku-nokta" aria-hidden="true"></div>
        <div class="ic">
          <div class="grafik-bas">
            <div>
              <div class="hud-satir" data-karis>02.1 // ELEKTRİĞİN NEREDEN GELDİ</div>
              <h2 class="esnek">Kullandığın elektriğin yenilenebilir payı <span class="mono" style="color:var(--yesil-koyu)">%${fmt(yenPay(dag) * 100)}</span>.</h2>
            </div>
            <div class="mod" role="group" aria-label="Dönem">${[[1, "Günlük"], [7, "Haftalık"], [30, "Aylık"]].map(([d, ad]) => `<button data-donem="${d}" aria-pressed="${donem === d}">${ad}</button>`).join("")}</div>
          </div>

          <div class="terminal-kart">
            <div class="kaynak-cubuk" role="img" aria-label="Kaynaklara göre dağılım">${kaynak.map((k) => { const p = o.kwh ? (dag[k.id] ?? 0) / o.kwh : 0; return p > 0.004 ? `<span style="width:${p * 100}%;background:${k.renk}" title="${k.ad} %${fmt(p * 100, 1)}"></span>` : ""; }).join("")}</div>
            <table>
              <tr><th>Kaynak</th><th>Pay</th><th>${donem === 1 ? "Günlük" : donem === 7 ? "Haftalık" : "Aylık"} kWh</th></tr>
              ${kaynak.map((k) => `<tr><td><i class="kaynak-renk" style="background:${k.renk}"></i>${k.ad}</td><td class="m">%${fmt(o.kwh ? ((dag[k.id] ?? 0) / o.kwh) * 100 : 0, 1)}</td><td class="m">${fmt((dag[k.id] ?? 0) * donem, 1)}</td></tr>`).join("")}
            </table>
            <div class="izgara">
              <div class="kart"><div class="etiket">Tüketim · ${donemAd}</div><div class="sayi">${fmt(o.kwh * donem, 1)} <small style="font-size:.5em">kWh</small></div></div>
              <div class="kart"><div class="etiket">CO₂ · ${donemAd}</div><div class="sayi">${fmt((o.co2_g * donem) / 1000, 1)} <small style="font-size:.5em">kg</small></div></div>
              <div class="kart"><div class="etiket">Kaydırılabilir · ${donemAd}</div><div class="sayi">${fmt(ertelenebilirKwh * donem, 1)} <small style="font-size:.5em">kWh</small></div></div>
              <div class="kart"><div class="etiket">Yeşil saate taşırsan</div><div class="sayi iyi">%${fmt(yenPay(dag) * 100)} → %${fmt(yenPay(dagSonra) * 100)}</div></div>
            </div>
            <p class="not" style="margin-top:14px">Saat saat Türkiye üretim karışımı, EPİAŞ ${v.veri_araligi[0].slice(0, 4)}–${v.veri_araligi[1].slice(0, 4)} ortalaması. EPİAŞ il bazında saatlik üretim yayımlamıyor; Türkiye tek şebeke olduğu için her il aynı karışımı kullanır. Cihaz güçleri tahmini değerdir. Haftalık ve aylık değerler aynı günün 7 ve 30 katıdır. Kaydırılabilir: ertelenebilir cihazların (çamaşır, bulaşık, ütü, şarj) tüketimi.</p>
          </div>
        </div>
      </section>

      <section class="ekran zemin-acik dalga-ust" id="ev-tarife" data-tema="acik" data-ad="Tarife" data-dalga-renk="#070A09" style="min-height:auto;padding-block:clamp(48px,7vh,84px)">
        <div class="doku-nokta" aria-hidden="true"></div>
        <div class="ic">
          <div class="grafik-bas">
            <div>
              <div class="hud-satir" data-karis>02.2 // ÜÇ ZAMANLI TARİFE MALİYETİ</div>
              <h2 class="esnek">Günlük maliyet: <span class="mono">${fmt(tlSimdi, 2)} TL</span> → <span class="mono" style="color:var(--yesil-koyu)">${fmt(tlSonra, 2)} TL</span></h2>
            </div>
            <span class="sentetik-etiket">EPDK 3 ZAMANLI · VERİLER ÇEKİLMİŞ</span>
          </div>

          <div class="terminal-kart">
            <table>
              <tr><th>Dilim</th><th>Saat</th><th>Aktif enerji</th><th>+ Dağıtım</th><th>Toplam TL/kWh</th></tr>
              ${DILIMLER.map(
                (d) =>
                  `<tr><td><strong>${d.ad}</strong></td><td class="m">${d.aralik}</td><td class="m">${fmt(d.aktif, 4)}</td><td class="m">${fmt(DAGITIM, 4)}</td><td class="m"><strong>${fmt(d.aktif + DAGITIM, 4)}</strong></td></tr>`,
              ).join("")}
            </table>
          </div>
        </div>
      </section>`;

    grafik(
      el.querySelector("#g")!,
      {
        data: {
          labels: SAATLER,
          datasets: [
            { type: "bar", label: "Ev (kWh)", data: kwh, backgroundColor: SICAK, yAxisID: "y", borderRadius: 4 },
            {
              type: "line",
              label: "Şebeke yenilenebilir (%)",
              data: v.ortalama_saatlik.map((s) => +(s.yesil_oran * 100).toFixed(1)),
              borderColor: YESIL,
              tension: 0.3,
              yAxisID: "y1",
            },
          ],
        },
        options: {
          scales: {
            y: { beginAtZero: true, title: { display: true, text: "kWh" } },
            y1: { position: "right", min: 0, max: 100, grid: { drawOnChartArea: false }, title: { display: true, text: "%" } },
          },
        },
      },
      true,
    );

    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    q("#yukle").onclick = () => {
      profilYukle(q<HTMLSelectElement>("#profil").value);
      ciz();
    };
    q("#beta-al").onclick = () => {
      const a = q<HTMLInputElement>("#beta-adres").value.trim();
      if (!a) return q<HTMLInputElement>("#beta-adres").focus();
      betaAdres = a;
      durum.isler = yapaySayac(a);
      ciz();
    };
    q("#temiz").onclick = () => {
      durum.isler = [];
      ciz();
    };
    q<HTMLSelectElement>("#cihaz").onchange = (e) => {
      const c = durum.cihazlar.find((x) => x.id === (e.target as HTMLSelectElement).value)!;
      q<HTMLInputElement>("#sure").value = String(c.sure_saat);
    };
    q("#ekle").onclick = () => {
      const c = durum.cihazlar.find((x) => x.id === q<HTMLSelectElement>("#cihaz").value)!;
      const b = Math.floor(Math.min(23, Math.max(0, +q<HTMLInputElement>("#bas").value || 0)));
      const s = Math.min(12, Math.max(0.5, +q<HTMLInputElement>("#sure").value || c.sure_saat));
      durum.isler.push({ cihaz: c, baslangic: b, sure: s });
      ciz();
    };
    el.querySelectorAll<HTMLButtonElement>("[data-donem]").forEach((b) => (b.onclick = () => { donem = +b.dataset.donem!; ciz(); }));
    scrollTo({ top: y0, behavior: "instant" as ScrollBehavior });
    el.querySelectorAll<HTMLButtonElement>("[data-sil]").forEach(
      (b) =>
        (b.onclick = () => {
          durum.isler.splice(+b.dataset.sil!, 1);
          ciz();
        }),
    );
  };
  ciz();
}

import type { Veri } from "./veri";
import { durum, profilYukle, PROFILLER } from "./durum";
import { toplamKwh, ozet } from "./hesap";
import { planla } from "./planla";
import { DILIMLER, DAGITIM, TARIFE_TARIHI, gunlukTl } from "./tarife";
import { temizleGrafikler, SAATLER, YESIL, SICAK, fmt, grafik, sa } from "./ortak";

export function sayfaEvim(el: HTMLElement, v: Veri) {
  if (!durum.profil) profilYukle("aile");
  const ciz = () => {
    temizleGrafikler();
    const kwh = toplamKwh(durum.isler), o = ozet(kwh, v);
    const co2 = v.ortalama_saatlik.map((s) => s.co2);
    const oneri = planla(durum.isler.filter((i) => i.cihaz.ertelenebilir), new Array(24).fill(false), co2);
    const kazanc = oneri.reduce((a, p) => a + p.kacinilan, 0);
    const kaydirilmis = toplamKwh([...durum.isler.filter((i) => !i.cihaz.ertelenebilir), ...oneri.map((p) => ({ ...p.is, baslangic: p.yeni }))]);
    const tlSimdi = gunlukTl(kwh), tlSonra = gunlukTl(kaydirilmis);
    const y0 = scrollY;
    el.innerHTML = `
      <section class="ekran ev"><div class="ic"><div class="iki-sutun"><div>
        <h1>Evimdeki tüketim</h1>
        <p class="buyuk">Cihazlarını ekle veya hazır bir profil seç. <span class="etiket-sentetik">Örnek/sentetik veri</span></p>
        <div class="ev-ozet" aria-live="polite">
          <div><span>Günlük tüketim</span><b>${fmt(o.kwh,2)} kWh</b></div>
          <div><span>Yenilenebilir pay</span><b>%${fmt(100*o.yesil_oran,1)}</b></div>
          <div><span>Günlük CO₂</span><b>${fmt(o.co2_g)} g</b></div>
        </div>
        <div class="uyari">Cihaz güçleri tahmini değerlerdir (kaynak: takım notu, doğrulanmadı). Şebeke verisi Türkiye ortalamasıdır.</div>
        <div class="satir profil" style="margin-top:16px">
          ${Object.entries(PROFILLER).map(([k,p])=>`<button data-profil="${k}">${p.ad.replace("Örnek: ","")}</button>`).join("")}
          <button id="temiz">Boşalt</button>
        </div>
        </div><div>
        <h3>Cihaz ekle</h3>
        <div class="cihaz-sec" role="group" aria-label="Cihaz seç">
          ${durum.cihazlar.map((c,i)=>`<button data-cihaz="${c.id}" aria-pressed="${i===0}">${c.ad}<small>${fmt(c.kw,2)} kW</small></button>`).join("")}
        </div>
        <div class="satir ekleme">
          <label>Başlangıç <output for="bas"></output><input id="bas" type="range" min="0" max="23" value="19"></label>
          <label>Süre <output for="sure"></output><input id="sure" type="range" min="0.5" max="12" step="0.5" value="${durum.cihazlar[0].sure_saat}"></label>
          <button class="eylem" id="ekle">Ekle</button></div>
        <table><tr><th>Cihaz</th><th>Başlangıç</th><th>Süre</th><th>kWh</th><th></th></tr>
        ${durum.isler.map((i, n) => `<tr><td>${i.cihaz.ad}</td><td class="m">${sa(i.baslangic)}</td><td class="m">${fmt(i.sure, 1)} sa</td><td class="m">${fmt(i.cihaz.kw * i.sure, 2)}</td><td><button data-sil="${n}" aria-label="${i.cihaz.ad} sil">Sil</button></td></tr>`).join("") || `<tr><td colspan="5" class="not">Henüz iş yok.</td></tr>`}</table>
      </div></div></div></section>
      <section class="ekran sakin"><div class="ic">
        <h2>Bu alışkanlığın günde <span class="mono">${fmt(o.kwh, 1)} kWh</span>, <span class="mono">${fmt(o.co2_g)} g</span> CO₂.</h2>
        <p class="buyuk">Kullandığın elektriğin %${fmt(o.yesil_oran * 100)}'i yenilenebilir. Ertelenebilir işleri yeşil saate taşırsan günde <strong class="mono">${fmt(kazanc)} g</strong> daha az CO₂.</p>
        <div class="izgara">
          <div class="kart"><div class="etiket">Haftalık (günlük × 7)</div><div class="sayi">${fmt(o.kwh * 7, 1)} kWh</div><div class="not">${fmt((o.co2_g * 7) / 1000, 2)} kg CO₂</div></div>
          <div class="kart"><div class="etiket">Aylık (günlük × 30)</div><div class="sayi">${fmt(o.kwh * 30, 0)} kWh</div><div class="not">${fmt((o.co2_g * 30) / 1000, 2)} kg CO₂</div></div>
          <div class="kart"><div class="etiket">Taşırsan, ayda</div><div class="sayi">−${fmt((kazanc * 30) / 1000, 2)} kg</div><div class="not">CO₂. Aynı alışkanlık her gün tekrarlanır varsayımıyla.</div></div>
        </div>
        <div class="sarmal" style="height:min(40vh,340px)"><canvas id="g"></canvas></div>
        <p class="not">Çubuk: evin kWh'si. Çizgi: o saatte şebekede yenilenebilir pay (%).</p>
      </div></section>
      <section class="ekran"><div class="ic">
        <div><h2>Üç zamanlı tarifede günlük maliyet</h2>
          <p class="buyuk" style="margin-bottom:8px">Şimdi <strong class="mono">${fmt(tlSimdi, 2)} TL</strong> <small class="not">(${TARIFE_TARIHI.split(",")[0]})</small>, yeşil saate kaydırırsan <strong class="mono">${fmt(tlSonra, 2)} TL</strong> <small class="not">(${TARIFE_TARIHI.split(",")[0]})</small>${tlSonra <= tlSimdi ? `, yani günde <strong class="mono">${fmt(tlSimdi - tlSonra, 2)} TL</strong> <small class="not">(${TARIFE_TARIHI.split(",")[0]})</small> daha ucuz` : `, yani günde <strong class="mono">${fmt(tlSonra - tlSimdi, 2)} TL</strong> <small class="not">(${TARIFE_TARIHI.split(",")[0]})</small> daha pahalı (yeşil saat bu tarifede en ucuz dilim değil)`}.</p>
          <table><tr><th>Dilim</th><th>Saat</th><th>Aktif enerji</th><th>+ dağıtım</th><th>Toplam TL/kWh · ${TARIFE_TARIHI.split(",")[0]}</th></tr>
          ${DILIMLER.map((d) => `<tr><td>${d.ad}</td><td class="m">${d.aralik}</td><td class="m">${fmt(d.aktif, 4)}</td><td class="m">${fmt(DAGITIM, 4)}</td><td class="m">${fmt(d.aktif + DAGITIM, 4)}</td></tr>`).join("")}</table>
          <p class="not"><strong>Kaynak:</strong> EPDK mesken çok zamanlı tarife tablosu, ${TARIFE_TARIHI}. Rakamlar doğrudan EPDK PDF'inden okunmadı, resmî kaynakla doğrulanmadı. İkincil kaynaklar <a href="https://gesatlasi.com.tr/veri/elektrik-tarifeleri/mesken" target="_blank" rel="noopener">Çatı GES Atlası</a>, <a href="https://www.karekod.org/blog/elektrik-fiyatlari/" target="_blank" rel="noopener">Karekod</a>, Akıllı Tarife. Dağıtım bedeli dilimden bağımsızdır, kazanç yalnızca aktif enerji farkındandır. Tek zamanlı tarifede saat kaydırmak TL kazandırmaz. TL değerleri tarihlidir, zamanla eskir.</p></div>
      </div></section>`;
    grafik(el.querySelector("#g")!, { data: { labels: SAATLER, datasets: [
      { type: "bar", label: "Ev (kWh)", data: kwh, backgroundColor: SICAK, yAxisID: "y" },
      { type: "line", label: "Şebeke yenilenebilir pay (%)", data: v.ortalama_saatlik.map((s) => +(s.yesil_oran * 100).toFixed(1)), borderColor: YESIL, tension: .3, yAxisID: "y1" }] },
      options: { scales: { y: { beginAtZero: true, title: { display: true, text: "kWh" } }, y1: { position: "right", min: 0, max: 100, grid: { drawOnChartArea: false }, title: { display: true, text: "%" } } } } });
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    el.querySelectorAll<HTMLButtonElement>("[data-profil]").forEach(b=>b.onclick=()=>{profilYukle(b.dataset.profil!);ciz();});
    q("#temiz").onclick = () => { durum.isler = []; ciz(); };
    const bas=q<HTMLInputElement>("#bas"), sure=q<HTMLInputElement>("#sure");
    const goster=()=>{
      const saat=sa(+bas.value), uzunluk=fmt(+sure.value,Number.isInteger(+sure.value)?0:1)+" saat";
      q("output[for=bas]").textContent=saat;
      q("output[for=sure]").textContent=uzunluk;
      bas.setAttribute("aria-valuetext",saat);
      sure.setAttribute("aria-valuetext",uzunluk);
    };
    bas.oninput=sure.oninput=goster;
    goster();
    const dugmeler=el.querySelectorAll<HTMLButtonElement>("[data-cihaz]");
    let cihaz=durum.cihazlar[0];
    dugmeler.forEach((b,i)=>b.onclick=()=>{
      cihaz=durum.cihazlar[i];
      dugmeler.forEach(d=>d.setAttribute("aria-pressed",String(b===d)));
      sure.value=String(cihaz.sure_saat);
      b.scrollIntoView({block:"nearest",inline:"center"});
      goster();
    });
    q("#ekle").onclick = () => {
      const c = cihaz;
      const b = Math.floor(Math.min(23, Math.max(0, +q<HTMLInputElement>("#bas").value || 0))), s = Math.min(12, Math.max(0.5, +q<HTMLInputElement>("#sure").value || c.sure_saat));
      durum.isler.push({ cihaz: c, baslangic: b, sure: s }); ciz();
    };
    scrollTo({ top: y0, behavior: "instant" as ScrollBehavior });
    el.querySelectorAll<HTMLButtonElement>("[data-sil]").forEach((b) => (b.onclick = () => { durum.isler.splice(+b.dataset.sil!, 1); ciz(); }));
  };
  ciz();
}

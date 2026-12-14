import type { Veri } from "./veri";
import { durum, profilYukle, PROFILLER } from "./durum";
import { toplamKwh, ozet } from "./hesap";
import { planla } from "./planla";
import { DILIMLER, DAGITIM, TARIFE_TARIHI, gunlukTl } from "./tarife";
import { kaydirici, saatOnerisi, temizleGrafikler, SAATLER, YESIL, SICAK, fmt, grafik, sa } from "./ortak";

const simgeler: Record<string,[string,string]> = {
  camasir:["Çamaşır","M6 3h20v26H6zM6 9h20M10 6h2m8 0h2M23 19a7 7 0 1 1-14 0 7 7 0 1 1 14 0M10 19q3-3 6 0t6 0"],
  bulasik:["Bulaşık","M5 3h22v26H5zM5 10h22M9 6h4m9 0h1M9 24h14M10 14l3 10m2-10 3 10m2-10 3 10"],
  utu:["Ütü","M3 24q4-11 16-11h7l3 11H3zm6-15h13q4 0 4 4M12 20h1m4 0h1m4 0h1"],
  firin:["Fırın","M4 3h24v26H4zM4 10h24M9 6h1m5 0h1m5 0h1M9 15h14v9H9z"],
  klima:["Klima","M3 6h26v13H3zM7 15h18M9 23l-2 3m9-3v4m7-4 2 3"],
  sarj:["Telefon","M9 2h14v28H9zM14 26h4M18 7l-6 9h7l-5 7"],
  arac:["Araç","M3 22v-8l4-8h18l4 8v8H3zM3 14h26M7 18h3m12 0h3M7 22v4m18-4v4"]
};
function simge(id:string,ad:string){
  const [isim,yol]=simgeler[id]??[ad,"M16 3v26M3 16h26"];
  return `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${yol}"/></svg>${isim}`;
}

export function sayfaEvim(el: HTMLElement, v: Veri) {
  let cihaz=durum.cihazlar[0], ilkSaat=v.etki_1_kwh?.eski_saat??19, sureSaat=cihaz.sure_saat;
  let listeAcik=false;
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
      <section class="ekran ev-afis"><div class="ic">
        <h1>Ne <em>çalışacak?</em></h1>
        <div class="cihaz-sec" role="group" aria-label="Cihaz seç">
          ${durum.cihazlar.map(c=>`<button data-cihaz="${c.id}" aria-label="${c.ad}" aria-pressed="${c===cihaz}">${simge(c.id,c.ad)}</button>`).join("")}
        </div>
        <div class="afis-icerik">
          <div class="ayar">
            <label for="bas">Başlangıç <output for="bas"></output></label>
            <input id="bas" type="range" min="0" max="23" value="${ilkSaat}">
            <label for="sure">Süre <output for="sure"></output></label>
            <input id="sure" type="range" min="0.5" max="12" step="0.5" value="${sureSaat}">
          </div>
          <div id="cihaz-sonuc" aria-live="polite"></div>
        </div>
        <div class="ev-alt"><div><button class="eylem" id="ekle">Listeme ekle</button>
          <button id="ozeti-ac">Listem (${durum.isler.length}) ↓</button></div>
          <small id="guc-not"></small>
        </div>
      </div></section>
      <div class="dip ev-listem">
        <details id="cihazlar" ${listeAcik?"open":""}><summary>Günlük listem · ${fmt(o.kwh,2)} kWh</summary>
        <div class="profil"><span>Örnek/sentetik</span>
          ${Object.entries(PROFILLER).map(([k,p])=>`<button data-profil="${k}">${p.ad.replace("Örnek: ","")}</button>`).join("")}
          <button id="temiz">Boşalt</button>
        </div>
        <table><tr><th>Cihaz</th><th>Başlangıç</th><th>Süre</th><th>kWh</th><th></th></tr>
        ${durum.isler.map((i, n) => `<tr><td>${i.cihaz.ad}</td><td class="m">${sa(i.baslangic)}</td><td class="m">${fmt(i.sure, 1)} sa</td><td class="m">${fmt(i.cihaz.kw * i.sure, 2)}</td><td><button data-sil="${n}" aria-label="${i.cihaz.ad} sil">Sil</button></td></tr>`).join("") || `<tr><td colspan="5" class="not">Henüz iş yok.</td></tr>`}</table>
        <div class="ev-ozet">
          <div><span>Günlük CO₂</span><b>${fmt(o.co2_g)} g</b></div>
          <div><span>Yenilenebilir</span><b>%${fmt(o.yesil_oran*100,1)}</b></div>
          <div><span>Azaltılabilir CO₂</span><b>${fmt(kazanc,1)} g</b></div>
        </div>
        </details>
        <details><summary>Haftalık ve aylık tüketim</summary>
        <div class="izgara">
          <div class="kart"><div class="etiket">Haftalık (günlük × 7)</div><div class="sayi">${fmt(o.kwh * 7, 1)} kWh</div><div class="not">${fmt((o.co2_g * 7) / 1000, 2)} kg CO₂e</div></div>
          <div class="kart"><div class="etiket">Aylık (günlük × 30)</div><div class="sayi">${fmt(o.kwh * 30, 0)} kWh</div><div class="not">${fmt((o.co2_g * 30) / 1000, 2)} kg CO₂e</div></div>
          <div class="kart"><div class="etiket">Taşırsan, ayda</div><div class="sayi">−${fmt((kazanc * 30) / 1000, 2)} kg</div><div class="not">CO₂e. Aynı alışkanlık her gün tekrarlanır varsayımıyla.</div></div>
        </div>
        <div class="sarmal" style="height:min(40vh,340px)"><canvas id="g"></canvas></div>
        <p class="not">Çubuk: evin kWh'si. Çizgi: o saatte şebekede yenilenebilir pay (%).</p>
      </details>
      <details><summary>Üç zamanlı tarife</summary>
        <div class="ev-ozet">
          <div><span>Günlük</span><b>${fmt(tlSimdi,2)} TL</b></div>
          <div><span>Yeşil saatte</span><b>${fmt(tlSonra,2)} TL</b></div>
        </div>
        <p>${TARIFE_TARIHI} · ${tlSimdi===tlSonra?"Fiyat aynı":fmt(Math.abs(tlSimdi-tlSonra),2)+" TL "+(tlSonra>tlSimdi?"daha pahalı":"daha ucuz")}</p>
          <table><tr><th>Dilim</th><th>Saat</th><th>Aktif enerji</th><th>+ dağıtım</th><th>Toplam TL/kWh · ${TARIFE_TARIHI.split(",")[0]}</th></tr>
          ${DILIMLER.map((d) => `<tr><td>${d.ad}</td><td class="m">${d.aralik}</td><td class="m">${fmt(d.aktif, 4)}</td><td class="m">${fmt(DAGITIM, 4)}</td><td class="m">${fmt(d.aktif + DAGITIM, 4)}</td></tr>`).join("")}</table>
          <p class="not"><strong>Kaynak:</strong> EPDK mesken çok zamanlı tarife tablosu, ${TARIFE_TARIHI}. Rakamlar doğrudan EPDK PDF'inden okunmadı, resmî kaynakla doğrulanmadı. İkincil kaynaklar <a href="https://gesatlasi.com.tr/veri/elektrik-tarifeleri/mesken" target="_blank" rel="noopener">Çatı GES Atlası</a>, <a href="https://www.karekod.org/blog/elektrik-fiyatlari/" target="_blank" rel="noopener">Karekod</a>, Akıllı Tarife. Dağıtım bedeli dilimden bağımsızdır, kazanç yalnızca aktif enerji farkındandır. Tek zamanlı tarifede saat kaydırmak TL kazandırmaz. TL değerleri tarihlidir, zamanla eskir.</p></details>
      </div>`;
    grafik(el.querySelector("#g")!, { data: { labels: SAATLER, datasets: [
      { type: "bar", label: "Ev (kWh)", data: kwh, backgroundColor: SICAK, yAxisID: "y" },
      { type: "line", label: "Şebeke yenilenebilir pay (%)", data: v.ortalama_saatlik.map((s) => +(s.yesil_oran * 100).toFixed(1)), borderColor: YESIL, tension: .3, yAxisID: "y1" }] },
      options: { scales: { y: { beginAtZero: true, title: { display: true, text: "kWh" } }, y1: { position: "right", min: 0, max: 100, grid: { drawOnChartArea: false }, title: { display: true, text: "%" } } } } });
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const liste=q<HTMLDetailsElement>("#cihazlar");
    liste.ontoggle=()=>{if(liste.isConnected) listeAcik=liste.open};
    q("#ozeti-ac").onclick=()=>{liste.open=listeAcik=true;liste.scrollIntoView({block:"start"});};
    el.querySelectorAll<HTMLButtonElement>("[data-profil]").forEach(b=>b.onclick=()=>{profilYukle(b.dataset.profil!);ciz();});
    q("#temiz").onclick = () => { durum.isler = []; ciz(); };
    const bas=q<HTMLInputElement>("#bas"), sure=q<HTMLInputElement>("#sure");
    const goster=()=>{
      const saat=sa(+bas.value), uzunluk=fmt(+sure.value,Number.isInteger(+sure.value)?0:1)+" saat";
      q("output[for=bas]").textContent=saat;
      q("output[for=sure]").textContent=uzunluk;
      kaydirici(bas,saat); kaydirici(sure,uzunluk);
      ilkSaat=+bas.value; sureSaat=+sure.value;
      const is={cihaz,baslangic:ilkSaat,sure:sureSaat};
      const p=planla([is],new Array(24).fill(false),co2)[0];
      const fark=cihaz.ertelenebilir ? p.kacinilan : 0;
      q("#cihaz-sonuc").innerHTML=saatOnerisi(cihaz.ertelenebilir?"Önerilen başlangıç":"Seçtiğin saat",cihaz.ertelenebilir?p.yeni:ilkSaat,
        fark>0 ? fmt(fark,1)+" g daha az CO₂" : cihaz.ertelenebilir?"En temiz saati seçtin":fmt(p.eskiCo2,1)+" g CO₂");
      q("#guc-not").textContent=fmt(cihaz.kw*sureSaat,2)+" kWh tahmini · Takım notu, doğrulanmadı.";

    };
    bas.oninput=sure.oninput=goster;
    goster();
    const dugmeler=el.querySelectorAll<HTMLButtonElement>("[data-cihaz]");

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
      q("#ozeti-ac").textContent="✓ Eklendi · Listem ("+durum.isler.length+") ↓";
    };
    scrollTo({ top: y0, behavior: "instant" as ScrollBehavior });
    el.querySelectorAll<HTMLButtonElement>("[data-sil]").forEach((b) => (b.onclick = () => { durum.isler.splice(+b.dataset.sil!, 1); ciz(); }));
  };
  ciz();
}

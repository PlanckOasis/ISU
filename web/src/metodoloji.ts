import type { Veri } from "./veri";
import { fmt } from "./ortak";
import { DILIMLER, DAGITIM, TARIFE_TARIHI } from "./tarife";

export function metodolojiKur(v: Veri) {
  const perde = document.getElementById("metodoloji-perde");
  const cekmece = document.getElementById("metodoloji-cekmecesi");
  if (!perde || !cekmece) return;

  const d28 = v.dogrulama, d365 = v.dogrulama_son_365_gun;
  const satir = (ad: string, d: typeof d28) =>
    `<tr><td>${ad}</td><td class="m">${d.test_gun_sayisi}</td><td class="m">${fmt(d.model.mae_g_kwh, 1)}</td><td class="m">${fmt(d.baseline.mae_g_kwh, 1)}</td><td class="m">%${fmt(d.model.yesil_saat_isabeti * 100)}</td><td class="m">%${fmt(d.baseline.yesil_saat_isabeti * 100)}</td></tr>`;

  const mae = (d: typeof d28) => `MAE ${fmt(d.model.mae_g_kwh, 1)} karşı ${fmt(d.baseline.mae_g_kwh, 1)} g/kWh`;

  cekmece.innerHTML = `
    <div class="cekmece-ust">
      <h2 id="met-baslik">Metodoloji, Doğrulama &amp; Sınırlar</h2>
      <button type="button" class="cekmece-kapat" id="met-kapat">KAPAT [ESC]</button>
    </div>

    <div class="cekmece-bolum">
      <h3>01 // Tahmin Modeli Doğrulaması</h3>
      <table>
        <tr><th>Pencere</th><th>Gün</th><th>Model MAE</th><th>Kıyas MAE</th><th>Model İsabet</th><th>Kıyas İsabet</th></tr>
        ${satir(`Son ${d28.test_gun_sayisi} gün`, d28)}
        ${d365 ? satir(`Son ${d365.test_gun_sayisi} gün`, d365) : ""}
      </table>
      <p class="mono" style="font-size:11px;color:var(--soluk);margin-top:10px">
        MAE: ortalama mutlak sapma (g CO₂/kWh, düşük iyidir). Kıyas: dünkü aynı saat. İsabet: önerilen 4 saatin gerçekleşen en yeşil 4 saat içinde yer alma oranı. Tahmin yalnızca geçmiş veriden üretilir.
      </p>
    </div>

    <div class="cekmece-bolum">
      <h3>02 // Sonuçların Sınırları</h3>
      <ul class="sinir-liste">
        <li><strong>Tahmin doğruluğu:</strong> Son ${d28.test_gun_sayisi} günde ${mae(d28)} (kıyasın gerisinde). ${d365 ? `Son ${d365.test_gun_sayisi} günde ${mae(d365)} (daha iyi). ` : ""}En yeşil 4 saati yakalamada model her iki pencerede de öndedir.</li>
        <li><strong>Ortalama emisyon faktörü:</strong> Saatlik ortalama CO₂ yoğunluğu kullanılır, marjinal üretim değil. Herkes aynı saate kayarsa fark küçülebilir.</li>
        <li><strong>Toptan fiyat (PTF) vs Fatura:</strong> Ana ekrandaki TL değeri toptan PTF ortalamasıdır; hanede kazanç yalnızca çok zamanlı tarifede geçerlidir.</li>
        <li><strong>Tarife verisi:</strong> EPDK mesken çok zamanlı tarife (${TARIFE_TARIHI}, dağıtım ${fmt(DAGITIM, 4)} TL/kWh + aktif: ${DILIMLER.map((d) => `${d.ad} ${fmt(d.aktif, 4)}`).join(", ")}) ikincil kaynaklardan alınmıştır; resmî PDF erişimi kısıtlı olduğu için doğrudan teyit edilmemiştir.</li>
        <li><strong>İl ölçeği &amp; Cihaz güçleri:</strong> Şebeke verisi Türkiye genelidir; cihaz kW değerleri tipik tahmindir, sayaç ölçümü değildir.</li>
        <li><strong>Veri aralığı &amp; Gizlilik:</strong> EPİAŞ Şeffaflık Platformu (lisans belirtilmemiş, ${v.veri_araligi[0].slice(0, 10)} – ${v.veri_araligi[1].slice(0, 10)}, ${fmt(v.saat_sayisi)} saat), IPCC AR5 yaşam döngüsü medyan katsayıları (doğrulanıyor) ve TÜİK İstatistiklerle Aile 2025 (26.977.795 hane, doğrulanmadı). Puan ve rozetler yalnızca cihaz tarayıcısında tutulur; kişisel veri toplanmaz.</li>
      </ul>
    </div>
  `;

  const ac = () => {
    perde.hidden = false;
    cekmece.hidden = false;
    requestAnimationFrame(() => {
      perde.classList.add("acik");
      cekmece.classList.add("acik");
    });
    cekmece.querySelector<HTMLButtonElement>("#met-kapat")?.focus();
  };

  const kapat = () => {
    perde.classList.remove("acik");
    cekmece.classList.remove("acik");
    setTimeout(() => {
      perde.hidden = true;
      cekmece.hidden = true;
    }, 320);
  };

  document.getElementById("met-ac")?.addEventListener("click", ac);
  document.getElementById("met-ac-alt")?.addEventListener("click", ac);
  cekmece.querySelector("#met-kapat")?.addEventListener("click", kapat);
  perde.addEventListener("click", kapat);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !cekmece.hidden) kapat();
  });
}

import type { Veri } from "./veri";
import { fmt } from "./ortak";

/** "Bu sonuçların sınırları": jürinin soracağı şeyleri ekranda dürüstçe söyler (SUNUM_STRATEJISI §2). */
export function sinirlarHtml(v: Veri): string {
  const d28 = v.dogrulama, d365 = v.dogrulama_son_365_gun;
  const mae = (d: typeof d28) => `MAE ${fmt(d.model.mae_g_kwh, 1)} karşı ${fmt(d.baseline.mae_g_kwh, 1)} g/kWh`;
  return `<ul class="sinirlar">
    <li><strong>Tahmin modeli:</strong> Son ${d28.test_gun_sayisi} günde ${mae(d28)}, yani "dünkü aynı saat" kıyasından <strong>daha iyi değil</strong>. ${d365 ? `Son ${d365.test_gun_sayisi} günde ${mae(d365)}, biraz daha iyi.` : ""} Yeşil saati bulmada model iki pencerede de önde.</li>
    <li><strong>Ortalama faktör:</strong> Saatin ortalama CO₂e yoğunluğunu kullanıyoruz, marjinal değil. Bu yüzden "kesin şu kadar CO₂e kaçındın" demiyoruz, "bu saat daha yeşil" diyoruz.</li>
    <li><strong>Fiyat (PTF)</strong> toptan piyasa fiyatıdır, evin faturası değildir. Tek zamanlı tarifedeki ev saat kaydırarak TL kazanmaz.</li>
    <li><strong>Veri Türkiye geneli.</strong> İl veya ilçe düzeyinde saatlik üretim verisi yok. Ev kullanımı sayaç ölçümü değil, senin anlattığın alışkanlıktan tahmindir.</li>
    <li><strong>Kaydırılabilir payı ölçmedik.</strong> Klima, ocak gibi işler kaydırılamaz. Herkes aynı saate kaydırırsa fark azalır; bu bir pilotta izlenmeli.</li>
    <li><strong>Veri dönemi</strong> ${v.veri_araligi[0].slice(0, 10)} – ${v.veri_araligi[1].slice(0, 10)} (yaklaşık 2,8 yıl). Mevsim farkı ayrıca hesaplanmadı.</li>
  </ul>`;
}

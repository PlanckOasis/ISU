export interface Saat { saat: number; co2: number; yesil_oran: number; fiyat: number }
export interface Dogrulama {
  test_gun_sayisi: number; yesil_saat_sayisi: number;
  model: { mae_g_kwh: number; yesil_saat_isabeti: number };
  baseline: { mae_g_kwh: number; yesil_saat_isabeti: number };
}
export interface Veri {
  veri_araligi: [string, string]; saat_sayisi: number; olusturma: string;
  ortalama_saatlik: Saat[]; ortalama_yesil_saatler: number[];
  son_gun: { tarih: string; co2: number[] };
  yarin_tahmini: { tarih: string; co2: number[]; yesil_saatler: number[] };
  dogrulama: Dogrulama; dogrulama_son_365_gun?: Dogrulama;
  etki_1_kwh?: { kwh: number; eski_saat: number; yeni_saat: number; co2_g: number; ptf_tl: number };
}
export interface Cihaz { id: string; ad: string; kw: number; sure_saat: number; ertelenebilir: boolean }

export async function yukle(): Promise<{ veri: Veri; cihazlar: Cihaz[] }> {
  const [v, c] = await Promise.all([fetch("./data.json"), fetch("./cihazlar.json")]);
  if (!v.ok) throw new Error("data.json okunamadı. `python analysis/hesapla.py` çalıştırıldı mı?");
  if (!c.ok) throw new Error("cihazlar.json okunamadı.");
  return { veri: await v.json(), cihazlar: (await c.json()).cihazlar };
}

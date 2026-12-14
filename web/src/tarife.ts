/** Konut çok zamanlı tarife (mesken, alçak gerilim, vergiler hariç). EPDK tarife tablosu, 4 Nisan 2026.
 *  Rakamlar üç ikincil sayfada birbirini tutuyor; EPDK PDF'inin kendisi açılıp doğrulanmadı (docs/SUNUM_STRATEJISI.md §4). */
export const TARIFE_TARIHI = "4 Nisan 2026, vergiler hariç";
export const DAGITIM = 2.4249; // TL/kWh, her dilimde aynı
export const DILIMLER = [
  { ad: "Gündüz", aralik: "06–17", aktif: 1.9506 },
  { ad: "Puant", aralik: "17–22", aktif: 3.7476 },
  { ad: "Gece", aralik: "22–06", aktif: 0.5137 },
] as const;

export const dilimAdi = (h: number) => (h >= 6 && h < 17 ? 0 : h >= 17 && h < 22 ? 1 : 2);
export const tlKwh = (h: number) => DILIMLER[dilimAdi(h)].aktif + DAGITIM;

/** Saatlik kWh dizisinin günlük TL maliyeti (üç zamanlı tarife). */
export const gunlukTl = (kwh: number[]) => kwh.reduce((a, k, h) => a + k * tlKwh(h), 0);

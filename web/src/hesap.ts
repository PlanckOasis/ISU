import type { Cihaz, Veri } from "./veri";

export interface Is { cihaz: Cihaz; baslangic: number; sure: number }

/** Bir işin 24 saatlik kWh dizisi. Gece yarısını aşarsa başa sarar. */
export function saatlikKwh(is: Is): number[] {
  const d = new Array(24).fill(0);
  let kalan = is.sure;
  let h = Math.floor(is.baslangic);
  while (kalan > 1e-9) {
    const pay = Math.min(1, kalan);
    d[h % 24] += is.cihaz.kw * pay;
    kalan -= pay; h++;
  }
  return d;
}

export function toplamKwh(isler: Is[]): number[] {
  const t = new Array(24).fill(0);
  for (const i of isler) saatlikKwh(i).forEach((v, h) => (t[h] += v));
  return t;
}

export function ozet(kwh: number[], veri: Veri) {
  const g = kwh.reduce((a, b) => a + b, 0);
  const co2 = kwh.reduce((a, k, h) => a + k * veri.ortalama_saatlik[h].co2, 0);
  const yesil = g ? kwh.reduce((a, k, h) => a + k * veri.ortalama_saatlik[h].yesil_oran, 0) / g : 0;
  return { kwh: g, co2_g: co2, yesil_oran: yesil };
}

/** İşin belirli bir saatte başlarsa üreteceği CO2 (g), verilen saatlik CO2 eğrisiyle. */
export function isCo2(is: Is, baslangic: number, co2: number[]): number {
  return saatlikKwh({ ...is, baslangic }).reduce((a, k, h) => a + k * co2[h], 0);
}

export const puan = (kacinilanG: number) => Math.max(1, Math.round(kacinilanG / 10));

/** Kaynak grupları (analysis/hesapla.py KAYNAK_GRUP ile aynı anahtarlar). */
export const KAYNAKLAR = [
  { id: "gunes", ad: "Güneş", renk: "#F5B83D", yen: true },
  { id: "ruzgar", ad: "Rüzgâr", renk: "#7DD3FC", yen: true },
  { id: "hidro", ad: "Hidro", renk: "#3B82F6", yen: true },
  { id: "diger_yenilenebilir", ad: "Jeotermal + biyokütle", renk: "#00E58F", yen: true },
  { id: "dogalgaz", ad: "Doğal gaz", renk: "#EF5347", yen: false },
  { id: "komur", ad: "Kömür", renk: "#8A8F8C", yen: false },
  { id: "diger", ad: "Diğer (nükleer, petrol...)", renk: "#B794F4", yen: false },
] as const;
/** Veride kaynak payı yoksa yalnız yenilenebilir / fosil ayrımı gösterilir. */
const IKILI = [
  { id: "yenilenebilir", ad: "Yenilenebilir", renk: "#00E58F", yen: true },
  { id: "fosil", ad: "Fosil ve diğer", renk: "#EF5347", yen: false },
];
export const kaynakListesi = (v: Veri) => (v.ortalama_saatlik[0].pay ? KAYNAKLAR : IKILI);
/** Saat h'de elektriğin hangi gruptan geldiği (0-1). */
export function saatPayi(v: Veri, h: number): Record<string, number> {
  const s = v.ortalama_saatlik[h];
  return s.pay ?? { yenilenebilir: s.yesil_oran, fosil: 1 - s.yesil_oran };
}
/** Evin saatlik kWh'inin kaynaklara göre dağılımı (kWh). */
export function kaynakDagilimi(kwh: number[], v: Veri): Record<string, number> {
  const d: Record<string, number> = {};
  kwh.forEach((k, h) => { for (const [g, p] of Object.entries(saatPayi(v, h))) d[g] = (d[g] ?? 0) + k * p; });
  return d;
}

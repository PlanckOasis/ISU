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

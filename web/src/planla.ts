import { isCo2, type Is } from "./hesap";

export interface PlanSatiri {
  is: Is; eski: number; yeni: number; eskiCo2: number; yeniCo2: number; kacinilan: number; yerlesti: boolean;
}

/** Her işi, müsait olunan (engelsiz) ardışık saatlerden en düşük CO2'li başlangıca koyar. */
export function planla(isler: Is[], engelli: boolean[], co2: number[]): PlanSatiri[] {
  return isler.map((is) => {
    const uzun = Math.ceil(is.sure);
    let en = -1, enCo2 = Infinity;
    for (let b = 0; b < 24; b++) {
      let uygun = true;
      for (let k = 0; k < uzun; k++) if (engelli[(b + k) % 24]) { uygun = false; break; }
      if (!uygun) continue;
      const c = isCo2(is, b, co2);
      if (c < enCo2) { enCo2 = c; en = b; }
    }
    const eskiCo2 = isCo2(is, is.baslangic, co2);
    if (en < 0) return { is, eski: is.baslangic, yeni: is.baslangic, eskiCo2, yeniCo2: eskiCo2, kacinilan: 0, yerlesti: false };
    // Eşit sonuçta mevcut saati yalnızca hâlâ müsaitse koru.
    const eskiUygun = Array.from({ length: uzun }, (_,k) => (is.baslangic+k)%24).every(h => !engelli[h]);
    if (eskiUygun && eskiCo2 <= enCo2) return { is, eski: is.baslangic, yeni: is.baslangic, eskiCo2, yeniCo2: eskiCo2, kacinilan: 0, yerlesti: true };
    return { is, eski: is.baslangic, yeni: en, eskiCo2, yeniCo2: enCo2, kacinilan: eskiCo2 - enCo2, yerlesti: true };
  });
}

import type { Cihaz } from "./veri";
import type { Is } from "./hesap";

export interface ProfilSatiri { id: string; baslangic: number; sure: number }
export const PROFILLER: Record<string, { ad: string; satirlar: ProfilSatiri[] }> = {
  aile: { ad: "Örnek: akşamcı aile", satirlar: [
    { id: "camasir", baslangic: 19, sure: 2 }, { id: "bulasik", baslangic: 21, sure: 2 },
    { id: "utu", baslangic: 20, sure: 1 }, { id: "klima", baslangic: 21, sure: 3 }] },
  ogrenci: { ad: "Örnek: öğrenci evi", satirlar: [
    { id: "camasir", baslangic: 22, sure: 2 }, { id: "sarj", baslangic: 0, sure: 3 },
    { id: "firin", baslangic: 19, sure: 1 }] },
};

export const durum = {
  cihazlar: [] as Cihaz[], isler: [] as Is[], profil: "", tahmin: false,
  gorevler: [] as Is[], engelli: new Array<boolean>(24).fill(false)
};

export function profilYukle(anahtar: string) {
  durum.profil = anahtar;
  durum.isler = PROFILLER[anahtar].satirlar.flatMap((s) => {
    const c = durum.cihazlar.find((x) => x.id === s.id);
    return c ? [{ cihaz: c, baslangic: s.baslangic, sure: s.sure }] : [];
  });
}

"""Veri doğrulaması: "ucuz saat / yeşil saat" çelişkisi lisanssız güneşten mi geliyor?

Kaggle 2018-2023 dosyasında tüketim - toplam üretim farkı 2021'den itibaren gündüz saatlerinde,
lisansı olmayan güneş kadar büyüyor. Bu fark "lisanssız üretim" VARSAYILIP güneşe eklenir
(çıkarımdır, ayrı bir ölçüm sütunu değildir). İkinci kontrol: Ember aylık güneş toplamı ile
eksik kalan güneş, lisanslı güneşin saatlik şekline dağıtılır (tahmin).

Çalıştırma:  python analysis/dogrulama.py
Gerekenler (data/ham/, git'e girmez): kaggle_full_data.csv, ember_monthly_turkiye.csv
"""
import contextlib
import io

import pandas as pd

import hesapla as H
import temizle as T

HAM = H.KOK / "data" / "ham"


def ozet(df, faktor=None):
    faktor = faktor or H.FAKTOR
    kaynak = [k for k in T.KAYNAKLAR if k in df]
    co2 = (sum(df[k] * faktor[k] for k in kaynak) / df[kaynak].sum(axis=1)).groupby(df.index.hour).mean()
    ucuz = int(df["fiyat"].groupby(df.index.hour).mean().idxmin())
    yesil = H.yesil_saatler(co2)
    return f"yeşil {yesil}  CO2 12.00={co2[12]:.0f} 20.00={co2[20]:.0f}  ucuz {ucuz}  örtüşüyor={ucuz in yesil}"


def main():
    with contextlib.redirect_stdout(io.StringIO()):
        lisansli = T.oku(HAM / "kaggle_full_data.csv")
    ham = pd.read_csv(HAM / "kaggle_full_data.csv")
    ham.index = pd.to_datetime(ham["time"], format="%d:%m:%Y:%H:%M")
    fark = ham["consumption_MWh"] - ham["total_generation_MWh"]

    ember = pd.read_csv(HAM / "ember_monthly_turkiye.csv")
    ember = ember[(ember["Electricity source"] == "Solar")]
    ember = ember.set_index(pd.to_datetime(ember["Date"]))["Generation (TWh)"]

    farkli = lisansli.copy()
    farkli["gunes"] += fark.clip(lower=0).reindex(farkli.index).fillna(0)

    sekilli = lisansli.copy()
    for ay, g in lisansli.groupby(lisansli.index.to_period("M")):
        eksik = max(ember[ay.to_timestamp()] * 1e6 - g["gunes"].sum(), 0)
        sekilli.loc[g.index, "gunes"] = g["gunes"] + eksik * g["gunes"] / g["gunes"].sum()

    mevsim = (("yıl", range(1, 13)), ("yaz", (6, 7, 8)), ("kış", (12, 1, 2)))
    for yil in range(2018, 2024):
        gap = fark[fark.index.year == yil].sum() / 1e6
        eksik = ember[str(yil)].sum() - lisansli.loc[str(yil), "gunes"].sum() / 1e6
        print(f"\n{yil}: tüketim-üretim farkı {gap:.2f} TWh, eksik güneş (Ember - veri) {eksik:.2f} TWh")
        for ad, aylar in mevsim:
            for etiket, df in (("lisanslı", lisansli), ("+fark", farkli), ("+Ember tahmini", sekilli)):
                if etiket == "+fark" and yil < 2021:  # fark 2021 öncesinde güneşi yansıtmıyor
                    continue
                sec = df[(df.index.year == yil) & df.index.month.isin(aylar)]
                print(f"  {ad:4} {etiket:15} {ozet(sec)}")

    print("\nDuyarlılık, 2023, +fark: katsayı ±%20")
    y = farkli.loc["2023"]
    for grup in (("petrol", "diger"), ("dogalgaz",), ("komur",), ("gunes",)):
        for k in (0.8, 1.2):
            faktor = {a: v * (k if a in grup else 1) for a, v in H.FAKTOR.items()}
            print(f"  {'+'.join(grup)} x{k}: {ozet(y, faktor)}")


if __name__ == "__main__":
    main()

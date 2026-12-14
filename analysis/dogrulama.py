"""Veri doğrulaması: "ucuz saat / yeşil saat" çelişkisi lisanssız güneşten mi geliyor?

Kaggle 2018-2023 dosyasında tüketim - toplam üretim farkı 2021'den itibaren gündüz saatlerinde,
lisansı olmayan güneş kadar büyüyor. Bu fark "lisanssız üretim" VARSAYILIP güneşe eklenir
(çıkarımdır, ayrı bir ölçüm sütunu değildir). İkinci kontrol: Ember aylık güneş toplamı ile
eksik kalan güneş, lisanslı güneşin saatlik şekline dağıtılır (tahmin).

Ayrıca data/ham/epias_*.csv varsa (lisanslı + lisanssız), her yıl ve yaz/kış için ayrı ayrı
en düşük CO2 saatlerinin 11-14 arasında kalıp kalmadığını ve en ucuz saati yazar.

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


MEVSIMLER = (("yıl", range(1, 13)), ("yaz", (6, 7, 8)), ("kış", (12, 1, 2)))


def donem_ozeti(df):
    """Her takvim yılı ve o yılın yaz/kış ayları için saatlik ortalama CO2 ile en ucuz saat.
    Kış, aynı takvim yılının Ocak, Şubat ve Aralık aylarıdır."""
    df = H.gostergeler(df)
    sonuc = []
    for yil in sorted(set(df.index.year)):
        for mevsim, aylar in MEVSIMLER:
            sec = df[(df.index.year == yil) & df.index.month.isin(aylar)]
            if sec.empty:
                continue
            s = sec.groupby(sec.index.hour).mean(numeric_only=True)
            yesil = H.yesil_saatler(s["co2"])
            ucuz = int(s["fiyat"].idxmin()) if "fiyat" in s else None
            sonuc.append({"yil": int(yil), "mevsim": mevsim, "gun": sec.index.normalize().nunique(),
                          "en_yesil_saatler": yesil, "en_ucuz_saat": ucuz,
                          "ogle_mi": set(yesil) <= {11, 12, 13, 14}})
    return sonuc


def epias():
    dosyalar = sorted(HAM.glob("epias_*.csv"))
    if not dosyalar:
        print("EPİAŞ ham dosyası yok (data/ham/epias_*.csv): yıl/mevsim ayrımı yapılmadı.")
        return
    with contextlib.redirect_stdout(io.StringIO()):
        df = T.oku(dosyalar[-1])
    print(f"{dosyalar[-1].name}: yıl ve mevsim ayrı ayrı")
    for x in donem_ozeti(df):
        print(f"  {x['yil']} {x['mevsim']:4} ({x['gun']} gün)  yeşil {x['en_yesil_saatler']}  "
              f"ucuz {x['en_ucuz_saat']}  11-14 içinde={x['ogle_mi']}")


def main():
    epias()
    if not (HAM / "kaggle_full_data.csv").exists():
        return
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

    for yil in range(2018, 2024):
        gap = fark[fark.index.year == yil].sum() / 1e6
        eksik = ember[str(yil)].sum() - lisansli.loc[str(yil), "gunes"].sum() / 1e6
        print(f"\n{yil}: tüketim-üretim farkı {gap:.2f} TWh, eksik güneş (Ember - veri) {eksik:.2f} TWh")
        for ad, aylar in MEVSIMLER:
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

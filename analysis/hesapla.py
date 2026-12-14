"""Yeşil Saat hesapları (PROJE.md §4-§5): saatlik yeşillik oranı, CO2 yoğunluğu,
yeşil saatler, yarın tahmini ve geriye dönük doğrulama. Grafikleri ve web/public/data.json'ı üretir.

Çalıştırma:  python analysis/hesapla.py data/ham/<dosya>.csv
"""
import json
import sys
from datetime import datetime
from pathlib import Path

import pandas as pd

from temizle import KAYNAKLAR, oku

KOK = Path(__file__).resolve().parent.parent
CIKTI = KOK / "analysis" / "cikti"
JSON = KOK / "web" / "public" / "data.json"

# Yaşam döngüsü emisyon katsayıları, g CO2-eşd/kWh, IPCC AR5 WG3 Annex III medyanları (PROJE.md §3).
# Kaynak tablodan doğrulanınca docs/veri_kaynaklari.md'ye yazılacak.
FAKTOR = {
    "komur": 820, "dogalgaz": 490, "biyokutle": 230, "gunes": 48, "jeotermal": 38,
    "hidro": 24, "nukleer": 12, "ruzgar": 11,
    # shortcut: AR5'te fuel-oil/nafta ve "diğer" (atık ısı vb.) için medyan yok; doğal gaz katsayısıyla
    # sayılıyor. Payları çok küçük. Kaynaklı bir katsayı bulunursa değiştirilmeli.
    "petrol": 490, "diger": 490,
}
YENILENEBILIR = ["gunes", "ruzgar", "hidro", "jeotermal", "biyokutle"]
YESIL_SAAT_SAYISI = 4
TEST_GUN = 28
# Ember yıllık Türkiye güneş üretimi (TWh), lisanssız/çatı güneşi dahil. Kıyas için; docs/veri_kaynaklari.md.
EMBER_GUNES_TWH = {2018: 7.80, 2019: 9.57, 2020: 11.20, 2021: 13.28, 2022: 15.16, 2023: 18.40}


def gostergeler(df):
    """toplam (MWh), yesil_oran (0-1) ve co2 (g/kWh) sütunlarını ekler."""
    kaynak = [k for k in KAYNAKLAR if k in df]
    df = df.copy()
    df["toplam"] = df[kaynak].sum(axis=1)
    df["yesil_oran"] = df[[k for k in YENILENEBILIR if k in df]].sum(axis=1) / df["toplam"]
    df["co2"] = sum(df[k] * FAKTOR[k] for k in kaynak) / df["toplam"]
    return df


def tahmin_et(co2, gun):
    """Bir gün için 24 saatlik CO2 tahmini: aynı haftanın günü ve saatinin son 4 haftalık ortalaması."""
    gun = pd.Timestamp(gun).normalize()
    gecmis = [co2[gun - pd.Timedelta(weeks=w): gun - pd.Timedelta(weeks=w) + pd.Timedelta(hours=23)] for w in range(1, 5)]
    gecmis = [g.set_axis(g.index.hour) for g in gecmis if len(g)]
    if not gecmis:
        return None
    return pd.concat(gecmis, axis=1).mean(axis=1).reindex(range(24))


def yesil_saatler(seri24, n=YESIL_SAAT_SAYISI):
    return sorted(int(h) for h in seri24.nsmallest(n).index)


def dogrula(co2):
    """Son TEST_GUN gün: tahmin yalnızca önceki veriden yapılır, gerçekle kıyaslanır.
    Kıyas (baseline): dünkü aynı saat."""
    son = co2.index.max().normalize()
    sonuc = {"model": {"mae": [], "isabet": []}, "baseline": {"mae": [], "isabet": []}}
    for i in range(TEST_GUN, 0, -1):
        gun = son - pd.Timedelta(days=i - 1)
        gercek = co2[gun: gun + pd.Timedelta(hours=23)]
        dun = co2[gun - pd.Timedelta(days=1): gun - pd.Timedelta(hours=1)]
        tahmin = tahmin_et(co2[:gun - pd.Timedelta(hours=1)], gun)
        if len(gercek) < 24 or len(dun) < 24 or tahmin is None or tahmin.isna().any():
            continue
        gercek = gercek.set_axis(gercek.index.hour)
        en_yesil = set(yesil_saatler(gercek))
        for ad, t in (("model", tahmin), ("baseline", dun.set_axis(dun.index.hour))):
            sonuc[ad]["mae"].append(float((t - gercek).abs().mean()))
            sonuc[ad]["isabet"].append(len(en_yesil & set(yesil_saatler(t))) / YESIL_SAAT_SAYISI)
    gun_sayisi = len(sonuc["model"]["mae"])
    ozet = {"test_gun_sayisi": gun_sayisi, "yesil_saat_sayisi": YESIL_SAAT_SAYISI}
    for ad in ("model", "baseline"):
        ozet[ad] = {
            "mae_g_kwh": round(sum(sonuc[ad]["mae"]) / gun_sayisi, 1) if gun_sayisi else None,
            "yesil_saat_isabeti": round(sum(sonuc[ad]["isabet"]) / gun_sayisi, 3) if gun_sayisi else None,
        }
    return ozet


def fiyat_ozeti(df):
    """Verideki son yıl için saat bazında ortalama CO2 ve PTF (TL/MWh); en ucuz ve en yeşil saat.
    Tek yıl: enflasyon yüzünden yılların TL fiyatları birlikte ortalanmaz. Fiyat yoksa None."""
    if "fiyat" not in df:
        return None
    yil = int(df.index.max().year)
    y = df[df.index.year == yil]
    s = y.groupby(y.index.hour)[["co2", "fiyat"]].mean()
    ucuz, yesil = int(s["fiyat"].idxmin()), yesil_saatler(s["co2"])
    return {
        "yil": yil,
        "saatlik": [{"saat": int(h), "co2": round(r.co2, 1), "ptf_tl_mwh": round(r.fiyat, 1)} for h, r in s.iterrows()],
        "en_ucuz_saat": ucuz,
        "en_pahali_saat": int(s["fiyat"].idxmax()),
        "en_yesil_saat": int(s["co2"].idxmin()),
        "en_yesil_saatler": yesil,
        "ucuz_saat_yesil_mi": ucuz in yesil,
        "gunes_twh": round(float(y["gunes"].sum()) / 1e6, 2) if "gunes" in y else None,
        "ember_gunes_twh": EMBER_GUNES_TWH.get(yil),
    }


def grafikler(df):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    CIKTI.mkdir(parents=True, exist_ok=True)
    saatlik = df.groupby(df.index.hour).mean(numeric_only=True)
    kaynak = [k for k in KAYNAKLAR if k in df and df[k].sum() > 0]

    fig, ax = plt.subplots(figsize=(10, 5))
    ax.stackplot(saatlik.index, [saatlik[k] for k in kaynak], labels=kaynak)
    ax.set(title="Türkiye: saate göre ortalama elektrik üretimi (kaynak türüne göre)",
           xlabel="Saat", ylabel="Ortalama üretim (MWh)", xticks=range(0, 24, 2))
    ax.legend(loc="upper left", fontsize=8, ncol=2)
    fig.tight_layout()
    fig.savefig(CIKTI / "grafik1_saatlik_kaynak.png", dpi=150)
    plt.close(fig)

    ozet = fiyat_ozeti(df)
    co2 = saatlik["co2"] if ozet is None else pd.Series([x["co2"] for x in ozet["saatlik"]], index=[x["saat"] for x in ozet["saatlik"]])
    yesil = yesil_saatler(co2)
    fig, ax = plt.subplots(figsize=(10, 5))
    ax.bar(co2.index, co2, color=["#2e7d32" if h in yesil else "#9e9e9e" for h in co2.index])
    ax.set(title=f"Saate göre ortalama CO₂ yoğunluğu (yeşil: en düşük {YESIL_SAAT_SAYISI} saat)",
           xlabel="Saat", ylabel="g CO₂/kWh", xticks=range(0, 24, 2))
    if ozet:
        ax.set_title(f"{ozet['yil']}: saate göre CO₂ yoğunluğu (çubuk, yeşil: en düşük {YESIL_SAAT_SAYISI}) ve PTF (çizgi)")
        ax2 = ax.twinx()
        ax2.plot(co2.index, [x["ptf_tl_mwh"] for x in ozet["saatlik"]], color="#e65100", marker="o", linewidth=2)
        ax2.set(ylabel="PTF, toptan fiyat (TL/MWh)", ylim=0)
    fig.tight_layout()
    fig.savefig(CIKTI / "grafik2_saatlik_co2.png", dpi=150)
    plt.close(fig)
    return saatlik


def calistir(yol):
    df = gostergeler(oku(yol))
    saatlik = grafikler(df)
    son_gun = df.index.max().normalize()
    yarin = son_gun + pd.Timedelta(days=1)
    tahmin = tahmin_et(df["co2"], yarin)
    dogrulama = dogrula(df["co2"])

    veri = {
        "kaynak_dosya": Path(yol).name,
        "olusturma": datetime.now().isoformat(timespec="seconds"),
        "veri_araligi": [str(df.index.min()), str(df.index.max())],
        "saat_sayisi": len(df),
        "co2_faktorleri_g_kwh": FAKTOR,
        "ortalama_saatlik": [
            {"saat": int(h), "co2": round(r.co2, 1), "yesil_oran": round(r.yesil_oran, 3),
             **({"fiyat": round(r.fiyat, 2)} if "fiyat" in saatlik else {})}
            for h, r in saatlik.iterrows()
        ],
        "ortalama_yesil_saatler": yesil_saatler(saatlik["co2"]),
        "fiyat_ozeti": fiyat_ozeti(df),
        "son_gun": {
            "tarih": str(son_gun.date()),
            "co2": [round(v, 1) for v in df.loc[str(son_gun.date()), "co2"]],
        },
        "yarin_tahmini": None if tahmin is None else {
            "tarih": str(yarin.date()),
            "co2": [round(v, 1) for v in tahmin],
            "yesil_saatler": yesil_saatler(tahmin),
        },
        "dogrulama": dogrulama,
    }
    JSON.parent.mkdir(parents=True, exist_ok=True)
    JSON.write_text(json.dumps(veri, ensure_ascii=False, indent=1), encoding="utf-8")

    print(f"\nOrtalama en yeşil saatler: {veri['ortalama_yesil_saatler']}")
    print(f"Doğrulama ({dogrulama['test_gun_sayisi']} gün): model {dogrulama['model']}  |  dünkü-saat kıyası {dogrulama['baseline']}")
    print(f"Yazıldı: {CIKTI / 'grafik1_saatlik_kaynak.png'}, {CIKTI / 'grafik2_saatlik_co2.png'}, {JSON}")
    return veri


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Kullanım: python analysis/hesapla.py data/ham/<dosya>.csv")
    calistir(sys.argv[1])

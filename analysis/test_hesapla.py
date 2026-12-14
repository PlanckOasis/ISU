"""Kendi kendini sınayan test. Burada üretilen tablolar SENTETİK test verisidir, ölçüm değildir.
Çalıştırma: python analysis/test_hesapla.py
"""
import tempfile
from pathlib import Path

import pandas as pd

from dogrulama import donem_ozeti, phf_tablosu
from hesapla import FAKTOR, dogrula, gostergeler, tahmin_et, yesil_saatler
from temizle import oku, sutun_esle


def test_sutun_esleme():
    tr = sutun_esle(["Tarih", "Saat", "Doğal Gaz", "Rüzgar", "Güneş", "Linyit", "İthal Kömür", "Barajlı",
                     "Akarsu", "Biyokütle", "Toplam (MWh)", "Uluslararası", "PTF (TL/MWh)", "Tüketim Miktarı"])
    assert tr["Doğal Gaz"] == "dogalgaz" and tr["Rüzgar"] == "ruzgar" and tr["Güneş"] == "gunes"
    assert tr["Linyit"] == tr["İthal Kömür"] == "komur" and tr["Barajlı"] == tr["Akarsu"] == "hidro"
    assert tr["Biyokütle"] == "biyokutle" and tr["PTF (TL/MWh)"] == "fiyat"
    assert "Toplam (MWh)" not in tr and "Uluslararası" not in tr and "Tarih" not in tr and "Saat" not in tr
    iso = "Date_Time,Wind\n2023-01-05 00:00,1\n2023-01-05 01:00,1\n"
    with tempfile.TemporaryDirectory() as d:
        yol = Path(d) / "iso.csv"
        yol.write_text(iso, encoding="utf-8")
        assert oku(yol).index[0] == pd.Timestamp("2023-01-05 00:00"), "ISO tarih gün/ay karıştı"
    en = sutun_esle(["Date_Time", "Natural Gas", "Wind", "Solar", "Lignite", "Biogas", "Dam", "Fuel Oil"])
    assert en["Biogas"] == "biyokutle" and en["Natural Gas"] == "dogalgaz" and en["Fuel Oil"] == "petrol"


def test_mendeley_sutunlari():
    """Piyasa (_market) sütunları üretimin tamamı, YEKDEM (_resm) sütunları bunun alt kümesi:
    güneş dışında _resm eklenirse çift sayılır. İthal kömür "import" diye atlanmamalı."""
    e = sutun_esle(["total", "naturalgas_market", "wind_market", "importedcoal_market", "rsh_market",
                    "ror_market", "total_resm", "wind_resm", "solar_resm", "trashgas_resm",
                    "MCP_TL", "MCP_USD", "MCP_EUR"])
    assert e == {"naturalgas_market": "dogalgaz", "wind_market": "ruzgar", "importedcoal_market": "komur",
                 "rsh_market": "hidro", "ror_market": "hidro", "solar_resm": "gunes", "MCP_TL": "fiyat"}


def test_epias_gercek_zamanli_sutunlari():
    """EPİAŞ realtime-generation alan adları: güneş "sun", ithal kömür "importCoal"."""
    e = sutun_esle(["date", "total", "naturalGas", "dammedHydro", "importCoal", "sun", "importExport"])
    assert e == {"naturalGas": "dogalgaz", "dammedHydro": "hidro", "importCoal": "komur", "sun": "gunes"}


def test_kaggle_bicimi():
    """Kaggle 2018-2023: zaman "gg:aa:yyyy:ss:dd", fiyat "TRY/MWh", "coal_imported" ithalat değil kömür."""
    e = sutun_esle(["time", "consumption_MWh", "total_generation_MWh", "coal_imported", "naphtha",
                    "international", "TRY/MWh", "USD/MWh", "EUR/MWh"])
    assert e == {"consumption_MWh": "tuketim", "coal_imported": "komur", "naphtha": "petrol", "TRY/MWh": "fiyat"}
    metin = "time,wind,TRY/MWh\n13:01:2018:00:00,1,5\n13:01:2018:01:00,1,6\n"
    with tempfile.TemporaryDirectory() as d:
        yol = Path(d) / "k.csv"
        yol.write_text(metin, encoding="utf-8")
        assert oku(yol).index[0] == pd.Timestamp("2018-01-13 00:00")


def test_turkce_csv_okuma():
    metin = "Tarih;Saat;Doğal Gaz;Rüzgar;Toplam\n01.01.2023;00:00;1.000,5;500,5;1.501\n01.01.2023;01:00;800;700;1500\n"
    with tempfile.TemporaryDirectory() as d:
        yol = Path(d) / "ornek.csv"
        yol.write_text(metin, encoding="utf-8")
        df = oku(yol)
    assert list(df.index.hour) == [0, 1]
    assert df.loc["2023-01-01 00:00", "dogalgaz"] == 1000.5 and df.loc["2023-01-01 00:00", "ruzgar"] == 500.5


def test_co2_formulu():
    df = pd.DataFrame({"komur": [50.0], "ruzgar": [50.0]}, index=pd.to_datetime(["2023-01-01 00:00"]))
    g = gostergeler(df)
    assert abs(g["co2"].iloc[0] - (FAKTOR["komur"] + FAKTOR["ruzgar"]) / 2) < 1e-9
    assert g["yesil_oran"].iloc[0] == 0.5


def sentetik_seri(gun=70):
    """Her gün aynı şekil: gece ve öğlen düşük, akşam yüksek CO2. Haftalara göre hafif kayma."""
    idx = pd.date_range("2023-01-01", periods=gun * 24, freq="h")
    profil = [300] * 6 + [400] * 5 + [250, 240, 260] + [400] * 3 + [600] * 5 + [350, 320]
    return pd.Series([profil[t.hour] + (t.day_of_year // 7) for t in idx], index=idx)


def test_tahmin_ve_dogrulama():
    co2 = sentetik_seri()
    t = tahmin_et(co2, "2023-03-01")
    assert len(t) == 24 and yesil_saatler(t) == [0, 11, 12, 13]
    oz = dogrula(co2)
    assert oz["test_gun_sayisi"] == 28
    assert oz["model"]["yesil_saat_isabeti"] == 1.0 and oz["baseline"]["mae_g_kwh"] < 1


def test_donem_ozeti():
    """Yıl ve mevsim ayrı ayrı: öğlen güneşli, gece fiyatı ucuz sentetik iki yıl."""
    idx = pd.date_range("2024-01-01", "2025-12-31 23:00", freq="h")
    gunes = [100.0 if 11 <= t.hour <= 14 else 0.0 for t in idx]
    fiyat = [1.0 if t.hour == 4 else 5.0 for t in idx]
    df = pd.DataFrame({"gunes": gunes, "komur": 100.0, "fiyat": fiyat}, index=idx)
    r = {(x["yil"], x["mevsim"]): x for x in donem_ozeti(df)}
    assert set(r) == {(y, m) for y in (2024, 2025) for m in ("yıl", "yaz", "kış")}
    x = r[(2025, "kış")]
    assert x["en_yesil_saatler"] == [11, 12, 13, 14] and x["en_ucuz_saat"] == 4 and x["ogle_mi"]


def test_phf_tablosu():
    """Tüketim - üretim farkı güneşe eklenir, eksi fark eklenmez; dört kömür türü toplanır."""
    sutun = ["Lignite", "Imported Coal", "Asphaltite Coal", "Bituminous Coal", "Natural Gas",
             "Dam-type (Hydroelectric)", "Run-of-river (Hydroelectric)", "Wind", "Solar", "Fuel Oil",
             "Geothermal", "Biomass", "Waste Heat", "Market Clearing Price (TL/MWh)"]
    ham = pd.DataFrame({k: [1.0, 1.0] for k in sutun})
    ham["Total"] = [10.0, 10.0]
    ham["Electricity Consumption (MWh)"] = [15.0, 8.0]
    d = phf_tablosu(ham)
    assert list(d["gunes"]) == [6.0, 1.0] and list(d["komur"]) == [4.0, 4.0]


def test_kaynak_paylari():
    import pandas as pd
    from hesapla import kaynak_paylari
    s = pd.DataFrame({"gunes": [30.0, 0.0], "komur": [50.0, 60.0], "dogalgaz": [20.0, 40.0]}, index=[12, 20])
    p = kaynak_paylari(s)
    assert abs(p["gunes"][12] - 0.3) < 1e-9 and abs(p["komur"][20] - 0.6) < 1e-9
    assert all(abs(sum(p[g][h] for g in p) - 1) < 1e-9 for h in (12, 20))
    assert p["ruzgar"][12] == 0


if __name__ == "__main__":
    for ad, f in list(globals().items()):
        if ad.startswith("test_"):
            f()
            print("geçti:", ad)


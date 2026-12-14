"""EPİAŞ Şeffaflık Platformu'ndan saatlik üretim + PTF indirir, temizle.py'nin okuyacağı tek CSV yazar.

Üç veri birleştirilir (hepsi MWh, saatlik):
  1. Gerçek zamanlı üretim (lisanslı santraller)   v1/generation/data/realtime-generation
  2. Lisanssız üretim (çatı/arazi GES'lerin çoğu)   v1/renewables/data/unlicensed-generation-amount
  3. Piyasa takas fiyatı (PTF, TL/MWh)              v1/markets/dam/data/mcp
Lisanssız üretim gerçek zamanlı üretimde YOKTUR; eklenmezse güneş payı çok düşük görünür.

Kimlik: EPIAS_KULLANICI ve EPIAS_SIFRE ortam değişkenleri (ya da hazır bilet: EPIAS_TGT).
Parola dosyaya, koda ya da repoya yazılmaz.

Çalıştırma:  python analysis/epias_indir.py 2024-01-01 2026-10-31
Çıktı:       data/ham/epias_<baslangic>_<bitis>.csv
"""
import json
import os
import sys
import urllib.parse
import urllib.request
from datetime import date, timedelta
from pathlib import Path

import pandas as pd

GIRIS = "https://giris.epias.com.tr/cas/v1/tickets"
API = "https://seffaflik.epias.com.tr/electricity-service/"
KOK = Path(__file__).resolve().parent.parent

# EPİAŞ alan adı -> ortak kaynak adı (temizle.py KAYNAKLAR ile aynı)
GERCEK_ZAMANLI = {
    "naturalGas": "dogalgaz", "lng": "dogalgaz",
    "lignite": "komur", "importCoal": "komur", "blackCoal": "komur", "asphaltiteCoal": "komur",
    "dammedHydro": "hidro", "river": "hidro",
    "wind": "ruzgar", "sun": "gunes", "geothermal": "jeotermal", "biomass": "biyokutle",
    "fueloil": "petrol", "naphta": "petrol", "wasteheat": "diger",
}
LISANSSIZ = {
    "gunes": "gunes", "ruzgar": "ruzgar", "kanalTipi": "hidro",
    "biyokutle": "biyokutle", "biyogaz": "biyokutle", "diger": "diger",
}


def bilet():
    if os.environ.get("EPIAS_TGT"):
        return os.environ["EPIAS_TGT"]
    veri = urllib.parse.urlencode({"username": os.environ["EPIAS_KULLANICI"],
                                   "password": os.environ["EPIAS_SIFRE"]}).encode()
    istek = urllib.request.Request(GIRIS, data=veri, headers={"Accept": "text/plain"})
    with urllib.request.urlopen(istek, timeout=30) as yanit:
        return yanit.read().decode().strip()


def cek(tgt, uc, bas, bit):
    govde = json.dumps({"startDate": f"{bas}T00:00:00+03:00", "endDate": f"{bit}T23:00:00+03:00"}).encode()
    istek = urllib.request.Request(API + uc, data=govde, method="POST",
                                   headers={"TGT": tgt, "Content-Type": "application/json", "Accept": "application/json"})
    with urllib.request.urlopen(istek, timeout=120) as yanit:
        return json.load(yanit)["items"]


def aylar(bas, bit):
    gun = bas
    while gun <= bit:
        son = min((gun.replace(day=28) + timedelta(days=4)).replace(day=1) - timedelta(days=1), bit)
        yield gun, son
        gun = son + timedelta(days=1)


def tablo(kayitlar, esleme):
    df = pd.DataFrame(kayitlar)
    if df.empty:  # lisanssız üretim birkaç gün gecikmeli yayınlanır; o aralık boş gelir
        return pd.DataFrame(index=pd.DatetimeIndex([], name="zaman"))
    zaman = pd.to_datetime(df["date"].str[:19])
    out = pd.DataFrame({"zaman": zaman})
    for alan, hedef in esleme.items():
        if alan in df:
            out[hedef] = out.get(hedef, 0) + df[alan].fillna(0).astype(float)
    return out.groupby("zaman").sum()


def indir(bas, bit):
    tgt = bilet()
    parcalar, gunes_gunluk = [], []
    for a, b in aylar(bas, bit):
        gz = tablo(cek(tgt, "v1/generation/data/realtime-generation", a, b), GERCEK_ZAMANLI)
        ls = tablo(cek(tgt, "v1/renewables/data/unlicensed-generation-amount", a, b), LISANSSIZ)
        fiyat = pd.DataFrame(cek(tgt, "v1/markets/dam/data/mcp", a, b))
        fiyat = fiyat.set_index(pd.to_datetime(fiyat["date"].str[:19]))["price"].rename("fiyat")
        ay = gz.add(ls, fill_value=0).join(fiyat)
        print(f"{a} - {b}: {len(ay)} saat (lisanssız güneş eklendi: {ls.get('gunes', pd.Series()).sum():,.0f} MWh)")
        parcalar.append(ay)
        if "gunes" in ls:
            gunes_gunluk.append(ls["gunes"].resample("D").sum())
    df = pd.concat(parcalar).sort_index()
    df.index.name = "zaman"
    # Lisanssız üretim birkaç hafta gecikmeli yayınlanır. Yayınlanmamış günlerde güneş yok gibi görünür,
    # bu yüzden veri, lisanssız güneşin olduğu son günde kesilir.
    gunluk = pd.concat(gunes_gunluk)
    son_gun = gunluk[gunluk > 0].index.max()
    df = df[: son_gun + pd.Timedelta(hours=23)]
    bit = son_gun.date()
    print(f"Lisanssız verinin son günü: {bit}; veri burada kesildi.")
    yol = KOK / "data" / "ham" / f"epias_{bas}_{bit}.csv"
    yol.parent.mkdir(parents=True, exist_ok=True)
    df.round(2).to_csv(yol)
    print(f"Yazıldı: {yol}  ({len(df)} saat)")
    return yol


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("Kullanım: python analysis/epias_indir.py 2024-01-01 2026-10-31")
    indir(date.fromisoformat(sys.argv[1]), date.fromisoformat(sys.argv[2]))

"""Saatlik elektrik üretim CSV'sini okur, kaynakları ortak adlara çevirir, temizler.

EPİAŞ (Türkçe) ve Kaggle (İngilizce) sütun adlarını tanır. Hangi sütunun neye
eşlendiğini ve atılan satır sayısını ekrana yazar: jüriye "veriyi nasıl okudunuz"
sorusunun cevabı budur.
"""
import sys
import unicodedata

import pandas as pd

# Sıra önemli: "biogas" önce biyokütleye, "natural gas" sonra doğal gaza düşmeli.
KURALLAR = [
    ("komur", ["importedcoal", "imported coal", "importcoal", "coal_imported"]),  # "import" (ithalat) kuralından önce
    ("hidro", ["rsh_", "ror_"]),  # Mendeley: barajlı (rsh) ve akarsu (ror)
    # Mendeley (EPİAŞ kaynaklı) veri seti: fiyat TL/USD/EUR üç sütun; yalnızca TL kullanılır.
    ("_atla", ["toplam", "total", "uluslararasi", "international", "ithalat", "ihracat", "import", "export",
               "mcp_usd", "mcp_eur"]),
    ("tuketim", ["tuketim", "consumption", "demand", "talep", "load"]),
    ("fiyat", ["fiyat", "price", "ptf", "mcp", "smf", "try/mwh", "usd/mwh", "eur/mwh"]),
    ("biyokutle", ["biyokutle", "biomass", "biyogaz", "biogas", "trashgas", "cop gazi"]),
    ("dogalgaz", ["dogalgaz", "dogal gaz", "natural gas", "lng", "gas"]),
    ("komur", ["komur", "coal", "linyit", "lignite", "asfaltit", "asphaltite"]),
    ("petrol", ["fuel", "nafta", "naphta", "naphtha", "motorin", "oil"]),
    ("ruzgar", ["ruzgar", "wind"]),
    ("gunes", ["gunes", "solar"]),
    ("jeotermal", ["jeotermal", "geothermal", "geo_"]),
    # rsh: barajlı, ror: akarsu, canal: kanal tipi hidroelektrik (Mendeley veri seti kısaltmaları)
    ("hidro", ["hidro", "hydro", "baraj", "dam", "akarsu", "river", "rsh_", "ror_", "canal_"]),
    ("nukleer", ["nukleer", "nuclear"]),
    ("diger", ["atik", "waste", "diger", "other"]),
]
KAYNAKLAR = ["gunes", "ruzgar", "hidro", "jeotermal", "biyokutle", "dogalgaz", "komur", "petrol", "nukleer", "diger"]


def sade(ad):
    """Küçük harf, Türkçe karakterleri ASCII'ye indir: 'Rüzgâr' -> 'ruzgar'."""
    ad = str(ad).replace("ı", "i").replace("İ", "i").lower()
    return "".join(c for c in unicodedata.normalize("NFKD", ad) if not unicodedata.combining(c)).strip()


def sutun_esle(sutunlar):
    """{orijinal sütun adı: ortak ad}. Zaman sütunları ve tanınmayanlar dışarıda kalır."""
    esleme = {}
    adlar = [sade(s) for s in sutunlar]
    # Mendeley: "_market" sütunları kaynağın toplam üretimi, "_resm" (YEKDEM) bunun alt kümesi.
    # Güneş piyasa sütunlarında yok, yalnız o "_resm"den alınır.
    piyasa_var = any(n.endswith("_market") for n in adlar)
    for s, n in zip(sutunlar, adlar):
        if piyasa_var and n.endswith("_resm") and "solar" not in n:
            continue
        if n == "sun":  # EPİAŞ realtime-generation güneş alanı
            esleme[s] = "gunes"
            continue
        for hedef, anahtarlar in KURALLAR:
            if any(k in n for k in anahtarlar):
                if hedef != "_atla":
                    esleme[s] = hedef
                break
    # Aynı fiyat birkaç para biriminde verilmişse toplanmaz: TL olan (yoksa ilki) kalır.
    fiyatlar = [s for s, h in esleme.items() if h == "fiyat"]
    if len(fiyatlar) > 1:
        kalan = next((s for s in fiyatlar if {"tl", "try"} & set(sade(s).replace("_", " ").replace("/", " ").split())), fiyatlar[0])
        for s in fiyatlar:
            if s != kalan:
                del esleme[s]
    return esleme


def sayiya(seri):
    """'1.234,56' (Türkçe) ve '1234.56' biçimlerini sayıya çevirir."""
    if pd.api.types.is_numeric_dtype(seri):
        return seri.astype(float)
    s = seri.astype(str).str.strip()
    if s.str.contains(",", regex=False).any():
        s = s.str.replace(".", "", regex=False).str.replace(",", ".", regex=False)
    return pd.to_numeric(s, errors="coerce")


def zaman_bul(df):
    """Saatlik zaman damgası serisi. Ayrı 'Tarih' + 'Saat' sütunlarını birleştirir."""
    adlar = {sade(c): c for c in df.columns}
    tarih = next((adlar[a] for a in adlar if a.startswith(("tarih", "date", "datetime", "zaman", "time"))), None)
    saat = next((adlar[a] for a in adlar if a in ("saat", "hour", "hours")), None)
    if tarih is None:
        raise ValueError(f"Zaman sütunu bulunamadı. Sütunlar: {list(df.columns)}")
    metin = df[tarih].astype(str)
    if saat is not None and saat != tarih:
        metin = metin + " " + df[saat].astype(str)
    # "2023-01-05" (ISO, Kaggle) yıl başta; "05.01.2023" (EPİAŞ) gün başta.
    # Kaggle 2018-2023: "gg:aa:yyyy:ss:dd".
    if metin.str.match(r"^\d{2}:\d{2}:\d{4}:\d{2}:\d{2}$").all():
        return pd.to_datetime(metin, format="%d:%m:%Y:%H:%M", errors="coerce")
    gun_basta = not metin.str.match(r"^\s*\d{4}-").all()
    zaman = pd.to_datetime(metin, dayfirst=gun_basta, errors="coerce", format="mixed")
    return zaman.dt.tz_localize(None) if zaman.dt.tz is not None else zaman


def oku(yol):
    """CSV -> saatlik DataFrame (indeks: saat, sütunlar: ortak kaynak adları, MWh)."""
    ham = pd.read_csv(yol, sep=None, engine="python", encoding="utf-8-sig")
    esleme = sutun_esle(ham.columns)
    if not any(h in KAYNAKLAR for h in esleme.values()):
        raise ValueError(f"Kaynak sütunu tanınmadı. Sütunlar: {list(ham.columns)}")

    df = pd.DataFrame({"zaman": zaman_bul(ham)})
    for orj, hedef in esleme.items():
        deger = sayiya(ham[orj])
        df[hedef] = df[hedef] + deger.fillna(0) if hedef in df else deger

    print(f"Okunan satır: {len(ham)}  |  dosya: {yol}")
    for orj, hedef in esleme.items():
        print(f"  {orj!r:32} -> {hedef}")
    tanimsiz = [c for c in ham.columns if c not in esleme]
    print(f"  Kullanılmayan sütunlar: {tanimsiz}")

    kaynak = [k for k in KAYNAKLAR if k in df]
    once = len(df)
    df = df.dropna(subset=["zaman"])
    df = df[df[kaynak].sum(axis=1, min_count=1) > 0]
    # Yaz saati geçişinde aynı saat iki kez gelebilir: ortalaması alınır.
    df = df.groupby(df["zaman"].dt.floor("h")).mean(numeric_only=True).sort_index()
    df[kaynak] = df[kaynak].fillna(0)
    print(f"Temizlik: {once} -> {len(df)} saat (zamanı ya da üretimi olmayan satırlar atıldı, tekrar eden saatler birleştirildi)")
    print(f"Aralık: {df.index.min()} -> {df.index.max()}")
    return df


if __name__ == "__main__":
    oku(sys.argv[1])

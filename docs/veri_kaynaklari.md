# Veri Kaynakları Listesi

| Veri seti | Bağlantı | İndirme tarihi | Lisans | Nerede kullanıldı |
|---|---|---|---|---|
| Turkish electricity data (G. Kurucu, Mendeley Data, v1, DOI 10.17632/7z3fndwnjv.1). Kaynağı EPİAŞ Şeffaflık Platformu. Saatlik, 01.01.2015–31.12.2020: GÖP (gün öncesi piyasa) arzı ve YEKDEM üretimi kaynak türüne göre, tahmini talep, PTF (TL/USD/EUR). 52.604 satır, SHA-256 `6547764b…` | https://data.mendeley.com/datasets/7z3fndwnjv/1 | 14.12.2026 | CC BY 4.0 (değiştirildi: sütunlar ortak kaynak adlarına eşlendi, PTF yalnızca TL) | `analysis/hesapla.py` → grafik 1, grafik 2, `web/public/data.json` |

**Notlar (Mendeley veri seti)**
- İndirme: sayfadaki `data_final.csv` dosyasını `data/ham/mendeley_epias_2015_2020.csv` adıyla kaydedin. Dosya git'e girmez (`data/ham/`).
- Bu veri **gerçek zamanlı üretimin tamamı değildir**: GÖP'te eşleşen arz + YEKDEM üretimidir. İkili anlaşmalar ve lisanssız üretim (2015–2020'de güneşin çoğu) içinde değildir. Bu yüzden güneş payı gerçekte olduğundan çok düşük görünür.
- 2020'den sonra güneş kurulu gücü çok arttı; güncel yeşil saatler için EPİAŞ gerçek zamanlı üretim verisi gerekir (hesap ister).

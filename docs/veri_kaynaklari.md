# Veri Kaynakları Listesi

| Veri seti | Bağlantı | İndirme tarihi | Lisans | Nerede kullanıldı |
|---|---|---|---|---|
| EPİAŞ Şeffaflık Platformu: gerçek zamanlı üretim (`v1/generation/data/realtime-generation`) + lisanssız üretim (`v1/renewables/data/unlicensed-generation-amount`) + PTF (`v1/markets/dam/data/mcp`). Saatlik, 01.01.2024–31.10.2026, 24.840 saat. Takımın EPİAŞ hesabıyla `analysis/epias_indir.py` ile indirildi | https://seffaflik.epias.com.tr | 14.12.2026 | EPİAŞ Şeffaflık Platformu kullanım koşulları (kaynak gösterilerek) | **Ana veri.** `analysis/hesapla.py` → grafik 1, grafik 2, `web/public/data.json` |
| Our World in Data energy-data, Türkiye satırları (yıllık üretim, kaynak payı, elektrik karbon yoğunluğu, 1985-2025) | https://github.com/owid/energy-data | 14.12.2026 | CC BY 4.0 (OWID). Üçüncü taraf bileşenlerinin (Ember, Energy Institute) kendi koşulları var, kullanmadan önce kontrol edilecek | Saatlik hesabın yıllık ortalamayla çapraz kontrolü (planlı, henüz kullanılmadı) |
| Turkish electricity data (Kurucu, G.; EPİAŞ kaynaklı), saatlik üretim, talep, PTF, 2015-2020, 52.604 satır | https://data.mendeley.com/datasets/7z3fndwnjv/1 (DOI 10.17632/7z3fndwnjv.1) | 14.12.2026 | CC BY 4.0 | İlk analiz (yerini 2019-2023 verisi aldı); karşılaştırma için (§ Sınırlar) |
| Turkish electricity data (G. Kurucu, Mendeley Data, v1, DOI 10.17632/7z3fndwnjv.1). Kaynağı EPİAŞ Şeffaflık Platformu. Saatlik, 01.01.2015–31.12.2020: GÖP (gün öncesi piyasa) arzı ve YEKDEM üretimi kaynak türüne göre, tahmini talep, PTF (TL/USD/EUR). 52.604 satır, SHA-256 `6547764b…` | https://data.mendeley.com/datasets/7z3fndwnjv/1 | 14.12.2026 | CC BY 4.0 (değiştirildi: sütunlar ortak kaynak adlarına eşlendi, PTF yalnızca TL) | İlk `data.json` ve grafikler; yerini Kaggle verisi aldı |
| Open-Meteo Historical Weather API: İstanbul, Ankara, İzmir, Antalya, Konya, saatlik güneş ışınımı ve 100 m rüzgâr, 2023, il başına 8.760 saat. Model verisi, ölçüm değil | https://open-meteo.com/en/docs/historical-weather-api | 14.12.2026 | CC BY 4.0 (https://open-meteo.com/en/licence) | İndirildi, henüz kullanılmadı |
| Ember aylık (2018-01 … 2026-10) ve yıllık (1990-2025) elektrik verisi, Türkiye satırları | https://ember-energy.org/data/monthly-electricity-data/ , https://ember-energy.org/data/yearly-electricity-data/ | 14.12.2026 | CC BY 4.0 | Sütun eşlemesinin yıllık toplamlarla elle kontrolü |
| EPİAŞ gerçek zamanlı üretim, kaynağa göre saatlik, 2019-2023, 43.824 satır (derleyen: Poyraz14-new). Ara analiz, yerini Kaggle verisi aldı | https://github.com/Poyraz14-new/Anomaly-Detection-Dataset | 14.12.2026 | Lisans belirtilmemiş, kaynak EPİAŞ; ham CSV repoya girmez | Kaggle verisiyle çapraz kontrol |
| Anatolian Energy Atlas günlük özetleri (EPİAŞ kaynaklı): 2026-01-01 … 2026-12-12, 346 gün + son günün 24 saati | https://github.com/Egeyenice/anatolian-energy-atlas | 14.12.2026 | Saatlik veri "© EPİAŞ", lisans belirtilmemiş | İndirildi, henüz kullanılmadı |
| Arca HES (16,35 MW, Doğu Karadeniz, Solaklı deresi) hidro üretimi: saatlik 61.368 satır (2019-2025), günlük 2.532 satır | https://data.mendeley.com/datasets/44tm676psm/1 | 14.12.2026 | CC BY 4.0 (ERA5-Land sütunları Copernicus lisansına tabi) | İndirildi, kullanılmadı (tek santral) |
| Güneş santrali evirici üretimi, 10 dakikalık, 2021 ve 2022 (09.12.2022'ye kadar); santralin yeri sayfada yazmıyor (kurum: İTÜ) | https://data.mendeley.com/datasets/2tpv28kr83 | 14.12.2026 | CC BY 4.0 | İndirildi, kullanılmadı |
| Türkiye yıllık elektrik verisi 1975-2022, 48 satır | https://github.com/Deniz2030/turkiye-electricity-forecasting | 14.12.2026 | CC BY 4.0 | İndirildi, kullanılmadı |
| **Hourly energy data, Türkiye 2018-2023** (atıf: Ahmet Zamanis, Kaggle; EPİAŞ kaynaklı): saatlik tüketim, kaynağa göre üretim, PTF (TRY, USD, EUR / MWh), 52.584 saat. 2018-2023 kıyası (artık ana veri değil) | https://www.kaggle.com/datasets/ahmetzamanis/energy-consumption-and-pricing-trkiye-2018-2023 | 14.12.2026 | CC BY-SA 4.0 (sayfa bilgisi); türetilen çıktılarda aynı lisans ve atıf gerekir | 2018-2023 analizi (README, PROJE.md §12) |
| IPCC AR5 WG3 Annex III yaşam döngüsü emisyon katsayıları (medyan) | https://www.ipcc.ch/report/ar5/wg3/ | İndirilmedi | Katsayılar tablodan **doğrulanmadı** | `analysis/hesapla.py` CO₂ hesabı |

## Güncel veri (2019-2023) doğrulaması ve sınırı

Yıllık toplamlar (TWh) Ember ile karşılaştırıldı, sol bu veri, sağ Ember: rüzgâr 2023 33,7 / 33,9; hidro 63,7 / 63,7; doğal gaz 66,4 / 66,5; kömür 118,2 / 118,0. **Güneş tutmuyor:** 2019 0,19 / 9,57; 2020 0,42 / 11,20; 2021 1,55 / 13,28; 2022 2,77 / 15,16; 2023 3,86 / 18,40. Veri yalnızca lisanslı santralleri kapsıyor, çatı ve lisanssız güneş yok. Öğlen saatlerinin gerçek yeşilliği bu veride **olduğundan düşük** görünür.

Kaggle 2018-2023 dosyasında da aynı tablo çıktı (2018 güneş 0,06 / 7,80; diğer yıllar aynı). Fiyat toptan PTF'dir, ev faturası değildir: 2023 saatlik ortalaması en düşük 12.00'de 1.731, en yüksek 20.00'de 2.681 TRY/MWh.

**Notlar (Mendeley veri seti)**
- İndirme: sayfadaki `data_final.csv` dosyasını `data/ham/mendeley_epias_2015_2020.csv` adıyla kaydedin. Dosya git'e girmez (`data/ham/`).
- Bu veri **gerçek zamanlı üretimin tamamı değildir**: GÖP'te eşleşen arz + YEKDEM üretimidir. İkili anlaşmalar ve lisanssız üretim (2015–2020'de güneşin çoğu) içinde değildir. Bu yüzden güneş payı gerçekte olduğundan çok düşük görünür.
- 2020'den sonra güneş kurulu gücü çok arttı; güncel yeşil saatler için EPİAŞ gerçek zamanlı üretim verisi gerekir (hesap ister).

**Notlar (EPİAŞ)**
- Kasım 2026 lisanssız üretim henüz yayınlanmadığı (0 geliyor) için veri 31.10.2026'da kesildi.
- Lisanssız üretim gerçek zamanlı üretime eklenir; eklenmezse öğlen güneşi (~12.000 MWh ortalama) görünmez.

**Açık çelişki (takım karar verecek):** yukarıdaki not YEKDEM (`_resm`) üretimini GÖP arzına ek sayar. Aşağıdaki "Sınırlar" notu, yıllık toplamları Ember ile karşılaştırarak `_resm` sütunlarını alt küme sayar; `temizle.py` şu an güneş dışındaki `_resm` sütunlarını eklemiyor. `data.json` artık Mendeley verisinden üretilmiyor.

## Sınırlar (Mendeley verisi)

- Güneş neredeyse yok: veride yalnızca YEKDEM lisanslı güneş var (2020: 0,4 TWh), Ember aynı yıl 11,2 TWh veriyor. "Öğlen güneşle yeşil" iddiası bu veriyle **gösterilemez**.
- Veri 2015-2020. Arayüzdeki "yarın" 01.01.2021'dir, güncel bir tahmin değildir.
- `_market` sütunlarının gerçekleşen üretim mi gün öncesi plan mı olduğu **doğrulanmadı**. Yıllık toplam 2020'de 267 TWh, Ember 302 TWh.
- `_resm` (YEKDEM) sütunları `_market`in alt kümesi sayıldı ve güneş dışında eklenmedi. Bu, yıllık toplamların Ember ile karşılaştırmasına dayanan bir çıkarımdır.

## Denenip alınamayanlar (14.12.2026)

- EPİAŞ Şeffaflık API: PTF, gerçek zamanlı üretim ve tüketim uçları giriş (TGT) istiyor, veri çekilmedi.

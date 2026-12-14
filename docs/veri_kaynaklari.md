# Veri Kaynakları Listesi

| Veri seti | Bağlantı | İndirme tarihi | Lisans | Nerede kullanıldı |
|---|---|---|---|---|
| Our World in Data energy-data, Türkiye satırları (yıllık üretim, kaynak payı, elektrik karbon yoğunluğu, 1985-2025) | https://github.com/owid/energy-data | 14.12.2026 | CC BY 4.0 (OWID). Üçüncü taraf bileşenlerinin (Ember, Energy Institute) kendi koşulları var, kullanmadan önce kontrol edilecek | Saatlik hesabın yıllık ortalamayla çapraz kontrolü (planlı, henüz kullanılmadı) |
| Turkish electricity data (Kurucu, G.; EPİAŞ kaynaklı), saatlik üretim, talep, PTF, 2015-2020, 52.604 satır | https://data.mendeley.com/datasets/7z3fndwnjv/1 (DOI 10.17632/7z3fndwnjv.1) | 14.12.2026 | CC BY 4.0 | `web/public/data.json` ve `analysis/cikti/` grafikleri (§ Sınırlar) |
| Open-Meteo Historical Weather API: İstanbul, Ankara, İzmir, Antalya, Konya, saatlik güneş ışınımı ve 100 m rüzgâr, 2023, il başına 8.760 saat. Model verisi, ölçüm değil | https://open-meteo.com/en/docs/historical-weather-api | 14.12.2026 | CC BY 4.0 (https://open-meteo.com/en/licence) | İndirildi, henüz kullanılmadı |
| Ember aylık (2018-01 … 2026-10) ve yıllık (1990-2025) elektrik verisi, Türkiye satırları | https://ember-energy.org/data/monthly-electricity-data/ , https://ember-energy.org/data/yearly-electricity-data/ | 14.12.2026 | CC BY 4.0 | Sütun eşlemesinin yıllık toplamlarla elle kontrolü |

## Sınırlar (Mendeley verisi)

- Güneş neredeyse yok: veride yalnızca YEKDEM lisanslı güneş var (2020: 0,4 TWh), Ember aynı yıl 11,2 TWh veriyor. "Öğlen güneşle yeşil" iddiası bu veriyle **gösterilemez**.
- Veri 2015-2020. Arayüzdeki "yarın" 01.01.2021'dir, güncel bir tahmin değildir.
- `_market` sütunlarının gerçekleşen üretim mi gün öncesi plan mı olduğu **doğrulanmadı**. Yıllık toplam 2020'de 267 TWh, Ember 302 TWh.
- `_resm` (YEKDEM) sütunları `_market`in alt kümesi sayıldı ve güneş dışında eklenmedi. Bu, yıllık toplamların Ember ile karşılaştırmasına dayanan bir çıkarımdır.

## Denenip alınamayanlar (14.12.2026)

- EPİAŞ Şeffaflık API: PTF, gerçek zamanlı üretim ve tüketim uçları giriş (TGT) istiyor, veri çekilmedi.
- Kaggle "Hourly energy data, Türkiye 2018-2023" (https://www.kaggle.com/datasets/ahmetzamanis/energy-consumption-and-pricing-trkiye-2018-2023): indirme hesap istediği için indirilmedi. Sayfa bilgisi: CC BY-SA 4.0, ~8,5 MB, 2018-2023 saatlik tüketim, kaynak türüne göre üretim ve birkaç para biriminde fiyat. Tam sütun adları **doğrulanmadı**.

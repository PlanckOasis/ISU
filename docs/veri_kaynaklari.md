# Veri Kaynakları Listesi

| Veri seti | Bağlantı | İndirme tarihi | Lisans | Nerede kullanıldı |
|---|---|---|---|---|
| Türkiye mesken tüketimi, ETKB 18.12.2025 açıklaması, yaklaşık 190–200 kWh/ay | https://www.enerji.gov.tr/haber-detay?id=31679 ve [TBMM yazılı cevap, s. 2](https://cdn.tbmm.gov.tr/KKBSPublicFile/D28/Y3/T7/WebOnergeMetni/b30c053d-514b-454e-85eb-19683736c81a.pdf#page=2) | 14.12.2026 erişim | Açık lisans teyit edilmedi, yalnızca sayısal referans | Kasaba simülasyonunda 200 × 12 / 365 kWh/ev/gün. 1.000 ve 10.000 ev, 18–23 arası %30 esnek yük, %60 katılım, 0,45 kW güneş ve 0,20 kW rüzgâr/ev, 06–18 güneş eğrisi, saatlik rüzgâr ve talep ağırlıkları sentetik senaryo girdileri. Tam diziler ve hesap web/src/sebeke.ts içinde. |
| EPİAŞ Şeffaflık Platformu: gerçek zamanlı üretim (`v1/generation/data/realtime-generation`) + lisanssız üretim (`v1/renewables/data/unlicensed-generation-amount`) + PTF (`v1/markets/dam/data/mcp`). Saatlik, 01.01.2024–31.10.2026, 24.840 saat. Takımın EPİAŞ hesabıyla `analysis/epias_indir.py` ile indirildi | https://seffaflik.epias.com.tr | 14.12.2026 | Açık lisans metni bulunamadı (bkz. not). Kaynak gösterilerek kullanılıyor; ham veri yeniden dağıtılmıyor | **Ana veri.** `analysis/hesapla.py` → grafik 1, grafik 2, `web/public/data.json` |
| Our World in Data energy-data, Türkiye satırları (yıllık üretim, kaynak payı, elektrik karbon yoğunluğu, 1985-2025) | https://github.com/owid/energy-data | 14.12.2026 | CC BY 4.0 (OWID). Üçüncü taraf bileşenlerinin (Ember, Energy Institute) kendi koşulları var, kullanmadan önce kontrol edilecek | Saatlik hesabın yıllık ortalamayla çapraz kontrolü (planlı, henüz kullanılmadı) |
| Turkish electricity data (Kurucu, G.; EPİAŞ kaynaklı), saatlik üretim, talep, PTF, 2015-2020, 52.604 satır | https://data.mendeley.com/datasets/7z3fndwnjv/1 (DOI 10.17632/7z3fndwnjv.1) | 14.12.2026 | CC BY 4.0 | İlk analiz (yerini 2019-2023 verisi aldı); karşılaştırma için (§ Sınırlar) |
| Turkish electricity data (G. Kurucu, Mendeley Data, v1, DOI 10.17632/7z3fndwnjv.1). Kaynağı EPİAŞ Şeffaflık Platformu. Saatlik, 01.01.2015–31.12.2020: GÖP (gün öncesi piyasa) arzı ve YEKDEM üretimi kaynak türüne göre, tahmini talep, PTF (TL/USD/EUR). 52.604 satır, SHA-256 `6547764b…` | https://data.mendeley.com/datasets/7z3fndwnjv/1 | 14.12.2026 | CC BY 4.0 (değiştirildi: sütunlar ortak kaynak adlarına eşlendi, PTF yalnızca TL) | İlk deneme ve 2015–2020 kıyası (artık ana veri değil) |
| Open-Meteo Historical Weather API: İstanbul, Ankara, İzmir, Antalya, Konya, saatlik güneş ışınımı ve 100 m rüzgâr, 2023, il başına 8.760 saat. Model verisi, ölçüm değil | https://open-meteo.com/en/docs/historical-weather-api | 14.12.2026 | CC BY 4.0 (https://open-meteo.com/en/licence) | İndirildi, henüz kullanılmadı |
| Ember aylık (2018-01 … 2026-10) ve yıllık (1990-2025) elektrik verisi, Türkiye satırları | https://ember-energy.org/data/monthly-electricity-data/ , https://ember-energy.org/data/yearly-electricity-data/ | 14.12.2026 | CC BY 4.0 | Sütun eşlemesinin yıllık toplamlarla elle kontrolü |
| EPİAŞ gerçek zamanlı üretim, kaynağa göre saatlik, 2019-2023, 43.824 satır (derleyen: Poyraz14-new). Ara analiz, yerini Kaggle verisi aldı | https://github.com/Poyraz14-new/Anomaly-Detection-Dataset | 14.12.2026 | Lisans belirtilmemiş, kaynak EPİAŞ; ham CSV repoya girmez | Kaggle verisiyle çapraz kontrol |
| Anatolian Energy Atlas günlük özetleri (EPİAŞ kaynaklı): 2026-01-01 … 2026-12-12, 346 gün + son günün 24 saati | https://github.com/Egeyenice/anatolian-energy-atlas | 14.12.2026 | Saatlik veri "© EPİAŞ", lisans belirtilmemiş | İndirildi, henüz kullanılmadı |
| Arca HES (16,35 MW, Doğu Karadeniz, Solaklı deresi) hidro üretimi: saatlik 61.368 satır (2019-2025), günlük 2.532 satır | https://data.mendeley.com/datasets/44tm676psm/1 | 14.12.2026 | CC BY 4.0 (ERA5-Land sütunları Copernicus lisansına tabi) | İndirildi, kullanılmadı (tek santral) |
| Güneş santrali evirici üretimi, 10 dakikalık, 2021 ve 2022 (09.12.2022'ye kadar); santralin yeri sayfada yazmıyor (kurum: İTÜ) | https://data.mendeley.com/datasets/2tpv28kr83 | 14.12.2026 | CC BY 4.0 | İndirildi, kullanılmadı |
| Türkiye yıllık elektrik verisi 1975-2022, 48 satır | https://github.com/Deniz2030/turkiye-electricity-forecasting | 14.12.2026 | CC BY 4.0 | İndirildi, kullanılmadı |
| **Hourly energy data, Türkiye 2018-2023** (atıf: Ahmet Zamanis, Kaggle; EPİAŞ kaynaklı): saatlik tüketim, kaynağa göre üretim, PTF (TRY, USD, EUR / MWh), 52.584 saat. 2018-2023 kıyası (artık ana veri değil) | https://www.kaggle.com/datasets/ahmetzamanis/energy-consumption-and-pricing-trkiye-2018-2023 | 14.12.2026 | CC BY-SA 4.0 (sayfa bilgisi); türetilen çıktılarda aynı lisans ve atıf gerekir | 2018-2023 analizi (README, PROJE.md §12) |
| IPCC AR5 WGIII, Ek III, Tablo A.III.2 | https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_annex-iii.pdf#page=7 | 14.12.2026 erişim | Sayısal atıf, tablo yeniden dağıtılmıyor | Yaşam döngüsü medyanları, kapsam aşağıda |

## Güncel veri (2019-2023) doğrulaması ve sınırı

Yıllık toplamlar (TWh) Ember ile karşılaştırıldı, sol bu veri, sağ Ember: rüzgâr 2023 33,7 / 33,9; hidro 63,7 / 63,7; doğal gaz 66,4 / 66,5; kömür 118,2 / 118,0. **Güneş tutmuyor:** 2019 0,19 / 9,57; 2020 0,42 / 11,20; 2021 1,55 / 13,28; 2022 2,77 / 15,16; 2023 3,86 / 18,40. Veri yalnızca lisanslı santralleri kapsıyor, çatı ve lisanssız güneş yok. Öğlen saatlerinin gerçek yeşilliği bu veride **olduğundan düşük** görünür.

Kaggle 2018-2023 dosyasında da aynı tablo çıktı (2018 güneş 0,06 / 7,80; diğer yıllar aynı). Fiyat toptan PTF'dir, ev faturası değildir: 2023 saatlik ortalaması en düşük 12.00'de 1.731, en yüksek 20.00'de 2.681 TRY/MWh.

**Notlar (Mendeley veri seti)**
- İndirme: sayfadaki `data_final.csv` dosyasını `data/ham/mendeley_epias_2015_2020.csv` adıyla kaydedin. Dosya git'e girmez (`data/ham/`).
- Bu veri **gerçek zamanlı üretimin tamamı değildir** (`_resm` için aşağıdaki nota bakın). İkili anlaşmalar ve lisanssız üretim (2015–2020'de güneşin çoğu) içinde değildir. Bu yüzden güneş payı gerçekte olduğundan çok düşük görünür.
- 2020'den sonra güneş kurulu gücü çok arttı; güncel yeşil saatler için EPİAŞ gerçek zamanlı üretim verisi gerekir (hesap ister).

**Notlar (EPİAŞ)**
- Kasım 2026 lisanssız üretim henüz yayınlanmadığı (0 geliyor) için veri 31.10.2026'da kesildi.
- Lisanssız üretim gerçek zamanlı üretime eklenir; eklenmezse öğlen güneşi (kapsam eksikliği) görünmez.

**Mendeley `_resm` notu (14.12 yeniden kontrol, Ember yıllık toplamlarıyla):** 2018-2020'de `_resm` (YEKDEM) sütunları `_market`in alt kümesi gibi davranıyor: yalnız `_market` rüzgârı Ember'e yakın (2020: 24,0 / 24,6 TWh), üstüne eklemek iki katına çıkarıyor (44,7). 2015-2017 **belirsiz**: 2015'te eklemek Ember'e yaklaştırıyor (10,8 / 11,65), 2016-2017'de iki yorum da tutmuyor. `temizle.py` güneş dışındaki `_resm` sütunlarını eklemiyor. `data.json` artık Mendeley verisinden üretilmiyor.

## Sınırlar (Mendeley verisi)

- Güneş neredeyse yok: veride yalnızca YEKDEM lisanslı güneş var (2020: 0,4 TWh), Ember aynı yıl 11,2 TWh veriyor. "Öğlen güneşle yeşil" iddiası bu veriyle **gösterilemez**.
- Veri 2015-2020. Arayüzdeki "yarın" 01.01.2021'dir, güncel bir tahmin değildir.
- `_market` sütunlarının gerçekleşen üretim mi gün öncesi plan mı olduğu **doğrulanmadı**. Yıllık toplam 2020'de 267 TWh, Ember 302 TWh.
- `_resm` (YEKDEM) sütunları için yukarıdaki "Mendeley `_resm` notu"na bakın.

## Doğrulama: çelişen iki sonuç (14.12.2026)

Soru: Kaggle 2018-2023'te en düşük CO₂ saatleri akşam, EPİAŞ 2024-2026'da öğlen. Fark lisanssız güneşten mi? Betik: `python analysis/dogrulama.py`.

Kaggle dosyasında tüketim − toplam üretim farkı, Ember'e göre eksik olan güneşe çok yakın (2021: 12,11 / 11,73; 2022: 12,52 / 12,39; 2023: 14,71 / 14,58 TWh) ve yalnız gündüz büyüyor. **Bu farkın lisanssız üretim olduğu bir çıkarımdır.** Güneşe eklenince:

| Yıl | En düşük 4 CO₂ saati, yalnız lisanslı | Fark eklenince | En ucuz saat | Eklenince örtüşüyor mu |
|---|---|---|---|---|
| 2021 | 17, 18, 19, 20 | 11, 12, 13, 14 | 04 | Hayır |
| 2022 | 18, 19, 20, 21 | 11, 12, 13, 14 | 04 | Hayır |
| 2023 | 18, 19, 20, 22 | 11, 12, 13, 14 | 12 | Evet |

- **Sonuç: hipotez doğrulandı** (aynı yıl, aynı dosya; yalnız güneş değişiyor). 2018-2020'de fark sıfıra yakın olduğu için Ember aylık güneşi saatlere dağıtan tahmin kullanıldı; o da yeşil saatleri öğlene taşıyor (10-14 arası).
- **"Ucuz = yeşil" her yıl geçerli değil:** 2018-2022'de en ucuz saat gecedir (04-06). Örtüşme 2023'te ve EPİAŞ 2024-2026 ortalamasında görüldü. 2023'te yaz (en ucuz 07) ve kış (en ucuz 03) ayrı bakılınca örtüşmüyor.
- 2023, fark eklenmiş: petrol/diğer, doğal gaz, kömür, güneş katsayıları ayrı ayrı ±%20 değiştirilince en yeşil saatler (11-14) ve örtüşme değişmedi. Ember tahminiyle ise doğal gaz ×0,8 ya da kömür ×1,2 en yeşil saatleri 13-16'ya kaydırıyor; o yöntemde örtüşme hassas.

| Kontrol | Sonuç |
|---|---|
| Yıllık TWh, Kaggle 2023 / Ember | güneş 3,84 / 18,40; rüzgâr 33,77 / 33,88; hidro 63,69 / 63,72; gaz 66,58 / 66,48; kömür 118,18 / 118,03; toplam 305,7 / 319,8 |
| Kaggle ile Poyraz14, 2023 saatlik CO₂ | aynı (en büyük fark 0,46 g/kWh) |
| 2026 Ocak-Ekim güneş, Anatolian Atlas (lisanslı) / Ember | 7,47 / 36,66 TWh |
| Eksik / çift saat, boş değer | Kaggle 0 / 0 / 0; Poyraz14 0 / 0 / 0 (hep UTC+3); Mendeley 4 / 0 / 0; EPİAŞ 2024-2026 saat sayısı tam (24.840) |
| Kaggle tüketim − üretim (ithalat/ihracat üretim toplamının içinde) | ortalama +768 MWh; saatlerin %25'inde %1'den büyük (yukarıdaki gündüz farkı) |
| Kaggle PTF (TL/MWh) | negatif yok; sıfır saat: 2018-2023'te toplam 105; en yüksek 2023'te 4.200, 2022'de 4.800. Tavan fiyat mevzuatı **doğrulanmadı** |
| Model, Kaggle son 28 gün (yeniden çalıştırıldı) | eski yöntem: MAE 35,5 / kıyas 32,2; isabet 0,375 / 0,321. Yeni yöntem: MAE 29,9 / 32,2; isabet 0,384 / 0,321 |
| IPCC AR5 katsayıları | İlk PDF isteği başarısız oldu. Son kontrolde A.III.2 tablosundaki sekiz teknoloji doğrulandı. |
| EPİAŞ 2024-2026: yıl/mevsim ayrımı, lisanslı-toplam kıyası, Ember TWh, PTF uçları, boş değer | **yapılmadı**, ham `epias_2024-01-01_2026-10-31.csv` gerekli |

**Yıl ve mevsim ayrımı (14.12, Faz 2b): yapıldı, açık veriyle.** Takımın ham `epias_*.csv` dosyası bu bilgisayarda yok; yerine EPİAŞ'tan türetilmiş iki açık paket kullanıldı. **2023, 2024, 2025 ve 2026'nın yıl, yaz (Haz-Ağu) ve kış (Oca, Şub, Ara) ortalamalarının 12'sinde de en düşük 4 CO₂ saati 11-14.** Yeniden çalıştırma: `python analysis/dogrulama.py`.

| Paket (erişim 14.12.2026, CC BY 4.0) | Kapsam | Nasıl kullanıldı |
|---|---|---|
| https://zenodo.org/records/25017402 (`phf.zip`) | 16.11.2022 – 16.10.2026, saatlik tüketim, kaynak türüne göre üretim, PTF | Güneş sütunu yalnız lisanslı; tüketim - üretim farkı lisanssız üretim **varsayılıp** güneşe eklendi (çıkarım). IPCC katsayıları |
| https://zenodo.org/records/24711496 (`s10.zip`) | 2022 – 2025, saatlik şebeke emisyon yoğunluğu, lisanssız YEKDEM dahil | Bağımsız kıyas; bakanlık katsayıları. 2023-2025 her yıl ve mevsim 11-14; 2022 yaz 11 ve 13-15, 2022 kış 10-13 |

Sağlama: birinci paketten hesaplanan 2024-2026 saatlik CO₂ ortalaması `data.json` ile en çok 0,9 g/kWh, PTF en çok 25 TL/MWh ayrışıyor (bitiş tarihi 16.10 / 31.10).

**En ucuz saat (PTF) her dönemde öğlen değil:** yıllık ortalamada 2023-2026'da 12; yaz 2023'te 07; kış 2023'te 03, kış 2024'te 04, kış 2026'da (yalnız Ocak-Şubat) 03. "Ucuz saat = yeşil saat" yalnız yıllık ortalama ve toptan fiyat için söylenmeli.

## IPCC katsayı kıyası (14.12.2026)

IPCC'nin PDF'i açılamadı (403). Aşağıdaki "kaynak" sütunu, Wikipedia'nın "IPCC 2014" diye atıf yaptığı tablodaki medyanlardır (ikincil kaynak, erişim 14.12.2026).

| Kaynak türü | `hesapla.py` FAKTOR | Kaynak medyanı (g CO₂-eşd/kWh) | Fark |
|---|---|---|---|
| Kömür (PC) | 820 | 820 | 0 |
| Doğal gaz (kombine çevrim) | 490 | 490 | 0 |
| Biyokütle (özel) | 230 | 230 | 0 |
| Güneş PV | 48 | 48 (santral ölçeği; çatı 41) | 0 (çatı için +7) |
| Jeotermal | 38 | 38 | 0 |
| Hidro | 24 | 24 | 0 |
| Nükleer | 12 | 12 | 0 |
| Rüzgâr (kara) | 11 | 11 (deniz 12) | 0 |
| Petrol, diğer | 490 | tabloda yok | **varsayım**: doğal gaz katsayısı |

## Cihaz tüketim değerleri

`web/public/cihazlar.json` (ana site): **tipik değerler, varsayım; kaynağı yok, doğrulanmadı** (dosyanın kendi notu da böyle; PROJE.md A3 açık).

| Cihaz | kW | Varsayılan süre (saat) |
|---|---|---|
| Çamaşır makinesi | 0,9 | 2 |
| Bulaşık makinesi | 1,0 | 2 |
| Ütü | 1,8 | 1 |
| Fırın | 2,0 | 1 |
| Klima | 1,2 | 3 |
| Telefon ve tablet şarjı | 0,02 | 3 |
| Elektrikli araç şarjı | 3,7 | 4 |

`analysis/hesapla.py` etki hesabı (`etki_1_kwh`) ve `web/hasan-iskelet/` kutusundaki 1,0 kWh da örnek varsayımdır.

## Literatür ve bağlam kaynakları (sunum için; veri değil, 14.12.2026)

Aşağıdaki yayınlar yöntem ve karşılaştırma için kullanıldı. Üçüncü tarafların metin ve verileri kendi lisanslarına tabidir.

| Kaynak | Bağlantı | Erişim tarihi | Ne için |
|---|---|---|---|
| Radovanovic ve ark., *Carbon-Aware Computing for Datacenters*, 2021 | https://arxiv.org/abs/2106.11750 | 14.12.2026 | Esnek yükü düşük karbonlu saate kaydırma |
| Radovanovic, Google blog, 22.04.2020 | https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/data-centers-work-harder-sun-shines-wind-blows/ | 14.12.2026 | Aynı sistemin açıklaması |
| WattTime, *Average vs. Marginal Emissions* | https://watttime.org/?p=1737 | 14.12.2026 | Ortalama ve marjinal faktör tartışması (sınır notu) |
| Lavalley, Electricity Maps, 23.12.2024 | https://www.electricitymaps.com/blog/optimizing-electricity-consumption-with-a-marginal-signal-may-not-reduce-its-carbon-footprint | 14.12.2026 | Aynı tartışmanın karşı görüşü |
| Aydem Perakende, *Day and Night Tariff / Peak Times*, 15.06.2026 | https://www.aydemperakende.com.tr/en/blog/day-and-night-tariff-peak-times | 14.12.2026 | Üç zamanlı tarife saatleri. **Sayfada TL fiyatı yok; tarife rakamları doğrulanacak** |
| Karekod, *Elektrik Fiyatları 2026* (ikincil, son güncelleme 25.10.2026) | https://www.karekod.org/blog/elektrik-fiyatlari/ | 14.12.2026 | Üç zamanlı mesken tarifesi rakamları; **EPDK PDF'iyle doğrulanmadı** |
| Çatı GES Atlası, mesken tarifesi (ikincil) | https://gesatlasi.com.tr/veri/elektrik-tarifeleri/mesken | 14.12.2026 | Aktif enerji + dağıtım ayrımı; EPDK Kurul Kararı 14461'e atıf |
| Brandon, List ve ark., PNAS, 2018 | https://pmc.ncbi.nlm.nih.gov/articles/PMC6431171 | 14.12.2026 | Dürtmenin pik tüketime etkisi (ABD) |
| List, Pragidis, Price, NBER WP 32837, 2024 | https://nber.org/system/files/working_papers/w32837/w32837.pdf | 14.12.2026 | Dürtme ve yük kaydırma (İsveç) |
| Çatı GES Atlası & Karekod (EPDK Kurul Kararı 14461, RG 04.04.2026 sayı 33214 atfı) | https://gesatlasi.com.tr/veri/elektrik-tarifeleri/mesken , https://www.karekod.org/blog/elektrik-fiyatlari/ | 14.12.2026 | Çok zamanlı mesken elektrik tarifesi (4 Nisan 2026, KDV hariç: gündüz 4,3755 / puant 6,1725 / gece 2,9386 TL/kWh; EPDK PDF'i erişim engeli nedeniyle üç tutarlı ikincil kaynaktan çapraz doğrulandı) |
| COP31 Antalya Eylem Gündemi (35x35) & 7552 sayılı İklim Kanunu (RG 09.07.2025, 32951) | https://iklim-hack-cop31.masterfabric.co , `docs/sartname/sartname-09112026.pdf` §2.3 | 14.12.2026 | Slayt 1 politika uyumu ve Türkiye 2053 net sıfır bağlamı |

## Denenip alınamayanlar (14.12.2026)

- İlk anonim EPİAŞ isteği kimlik doğrulaması gerektirdi. Ana seriyi ekip daha sonra hesapla indirdi.

**EPİAŞ kullanım şartı (not)**
- EPİAŞ, Şeffaflık Platformu'nu mevzuat gereği genel piyasa verilerini (fiyat, hacim vb.) kamuya açık yayımlamak için işletir ([Şeffaflık Platformu hakkında](https://www.epias.com.tr/about-transparency-platform)). Veriye ücretsiz bir hesapla erişilir.
- **Kullanım şartı (14.12.2026, https://seffaflik.epias.com.tr/home sayfasının alt bilgisi, tarayıcıda okundu):** "Sunulan tüm içerik ve veriler kaynak gösterilmek suretiyle çoğaltılabilir ve kullanılabilir." Aynı bölümde EPİAŞ verilerden doğabilecek zarardan sorumluluk kabul etmiyor. CC BY gibi adlandırılmış bir lisans ve ayrı bir koşullar sayfası **görülmedi**; web servis kılavuzu ve üyelik sözleşmesi okunmadı.
- Bu yüzden: (1) kaynak her yerde "EPİAŞ Şeffaflık Platformu" olarak gösterilir, (2) ham veri repoya konmaz, yalnızca türetilmiş saatlik ortalamalar ve tahminler paylaşılır, (3) ticari kullanım yok (öğrenci projesi). Ember ve İSO raporları da EPİAŞ verisini aynı biçimde kaynak göstererek kullanır.

## Bilimsel dayanak ve hesapların kapsamı

14.12.2026 tarihinde kontrol edilen kaynaklar

- [IEA, Electricity 2026, Flexibility](https://www.iea.org/reports/electricity-2026/flexibility) talep esnekliğini, depolamayı ve üretim kısıntısını ele alır. Talep kaydırma, aynı işi başka bir saatte yapmaktır. Kısıntı, teknik olarak mümkün üretimin bir bölümünden vazgeçilmesidir. Türkiye'deki kısıntı miktarını bu çalışmada ölçmedik.
- [IPCC, AR5 WGIII, Ek III, Tablo A.III.2](https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_annex-iii.pdf#page=7) yaşam döngüsü medyanları (g CO₂e/kWh) kömür (pulverize) 820, doğal gaz (kombine çevrim) 490, özel biyokütle tesisi 230, büyük ölçekli fotovoltaik 48, jeotermal 38, hidroelektrik 24, nükleer 12, kara rüzgârı 11. Çatı güneşi medyanı 41 olsa da birleşik güneş grubuna 48 uygulandı. Petrol ve diğer için 490 doğal gazdan ödünç alınmış varsayımdır. Bu değerler Türkiye santral ölçümleri değildir.
- [Siler-Evans ve ark., 2012](https://pubmed.ncbi.nlm.nih.gov/22486733/) ABD'de ortalama ile marjinal emisyon katsayılarının farklı sonuç verebildiğini gösterir. Bir saat için üretimle ağırlıklı ortalama, talep değiştiğinde hangi santralin tepki vereceğini söylemez.
- [TÜİK, İstatistiklerle Aile 2025](https://veriportali.tuik.gov.tr/Bulten/Index?dil=1&p=Istatistiklerle-Aile-2025-58137) toplam 26.977.795 hane. 40 evlik ayrı örneğin ülke ölçeğine doğrusal genişletilmesinde kullanılır. Haftalık cihaz kullanım sayıları, güçler, %75 sahiplik ve kullanıcı katılımı örnek varsayımlardır.
- Üç zamanlı fiyat örneğinin ikincil kaynakları [Çatı GES Atlası](https://gesatlasi.com.tr/veri/elektrik-tarifeleri/mesken) ve [Karekod](https://www.karekod.org/blog/elektrik-fiyatlari/). web/src/tarife.ts içindeki gündüz 1,9506, puant 3,7476, gece 0,5137 ve dağıtım 2,4249 TL/kWh girdileri resmî tarife üzerinden doğrulanmadı. Vergisiz örnek senaryodur.

### Sunum hesapları

- web/public/data.json içindeki ortalama_saatlik, 01.01.2024–31.10.2026 döneminde 24.840 saatin Türkiye üretim karışımından türetilmiştir. Saat 12, 19 ve 20 yoğunlukları sırasıyla 323,2 / 375,5 / 376,6 g CO₂e/kWh. 20 ve 12 için PTF oranı 3118,45 / 1357,12 ≈ 2,30 ve göreli yoğunluk farkı 376,6 / 323,2 − 1 ≈ %16,5. Saat 12 ve 20 yenilenebilir payları %58,4 ve %47,3.
- Saat 19 yerine 12 için 1 kWh başına fark 375,5 − 323,2 = 52,3 g CO₂e (yaklaşık %14) ve (3086,66 − 1357,12) / 1000 ≈ 1,73 TL toptan fiyat farkı. Her gün aynı fark varsayılırsa 52,3 × 365 / 1000 ≈ 19,1 kg/ev, bin evde 19,1 ton. Bunlar ortalamalara dayalı karşılaştırmalardır. Gerçek emisyon azaltımı, tüketici kazancı veya kamu bütçesi tasarrufu ölçülmedi.
- Tahmin, MAE ve en düşük dört saatin kesişimi için analysis/hesapla.py ile data.json alanları dogrulama ve dogrulama_son_365_gun kullanıldı. Son 28 günlük ve 365 günlük pencereler örtüşür. Ham saatlik seri dağıtılmadığı için hesaplar bu sürümde baştan üretilmedi.
- Üç kaynaklı kasabada varsayılan 1.000 ev için 414,9 kWh, %16,1 ve 6,3 puan web/src/sebeke.ts içindeki hesapla(1000,60,30,0.45,0.2) sonucudur. İki haftalık pilot ve teşvik planı ekip önerisidir. API hız sınırı server/plan.mjs içinde belirlenir.

## Web arayüzünde kullanılan sayılar ve varsayımlar · 14.12.2026

- Saatler, yüzdeler, PTF, CO₂ ve doğrulama sonuçları [data.json](../web/public/data.json) içinden gelir. Analiz [hesapla.py](../analysis/hesapla.py) dosyasındadır. IPCC AR5 Annex III karşılaştırması doğrulanıyor. PTF farkı TL/MWh cinsinden olduğu için kWh başına farkı bulurken 1.000’e bölüyoruz.
- [Cihaz güçleri ve süreleri](../web/public/cihazlar.json) takımın tahmini değerleridir, doğrulanmadı. [Ev profilleri](../web/src/durum.ts) örnek/sentetik alışkanlıklardır. Haftalık ve aylık projeksiyonlar aynı günü 7 ve 30 kez tekrarlar.
- [Tarife](../web/src/tarife.ts) için takımın 4 Nisan 2026 tarihli ikincil kaynakları [Çatı GES Atlası](https://gesatlasi.com.tr/veri/elektrik-tarifeleri/mesken), [Karekod](https://www.karekod.org/blog/elektrik-fiyatlari/) ve Akıllı Tarife. Gündüz, puant, gece aktif enerji bedelleri sırasıyla 1,9506, 3,7476 ve 0,5137 TL/kWh. Dağıtım her dilimde 2,4249 TL/kWh. Vergiler hariç. Rakamlar doğrudan [EPDK PDF’inden](https://www.epdk.gov.tr/Detay/DownloadDocument?id=pI%2BXZjfJIU0%3D) okunmadı, resmî kaynakla doğrulanmadı.
- [Kasaba](../web/src/simulasyon.ts) 40 sentetik evden oluşur. Haftalık çamaşır, bulaşık ve ütü sayıları sırasıyla 4, 6 ve 2 varsayılır. Bulaşık makinesi olasılığı %75, ütü olasılığı %50. Saat dağılımları, en düşük değere %1,5 yakınlık ve başlangıçtaki %10 katılım takım varsayımlarıdır. Yıllık hesap haftalık sıklığı 365/7 ile çarpar. Takımın TÜİK İstatistiklerle Aile 2025’e atfettiği 26.977.795 hane sayısı basın aktarımıdır, doğrulanmadı.
- [Puan](../web/src/hesap.ts) ve [rozetler](../web/src/sayfa3.ts) takımın oyun kurallarıdır. Her 10 g için yaklaşık 1 puan, iş başına en az 1 puan. İlk iş, ardışık 7 gün, 1 kg ve 10 kg eşikleri öz bildirime dayanır.

## Görsel kaynak

[Takver, Panorama: Pencader wind farm, Wales](https://commons.wikimedia.org/wiki/File:Panorama-_Pencader_wind_farm,_Wales.jpg), 1 Ekim 2015. Wikimedia Commons üzerinden 14.12.2026 tarihinde alındı. [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Temsili Galler fotoğrafı, Türkiye verisiyle coğrafi bağı yoktur. Boyutlandırma ve WebP dönüşümü uygulandı. CSS görünür alanı ve tonları ayarlar. Fotoğrafın bu sürümü de CC BY-SA 2.0 lisanslıdır.

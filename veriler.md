# Veriler · GreenHour (Yeşil Saat) için lokasyon bazlı veri araştırması

> Araştırma tarihi: 14.12.2026 (Faz 2a). Konu: TA-1 Temiz Enerji, proje fikri [PROJE.md](PROJE.md). Yarışma veri kuralları: [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md) §3.
> Bu dosya **aday kaynakların listesidir**. Gerçekten kullandığımız veri, indirme tarihi ve lisansıyla [docs/veri_kaynaklari.md](docs/veri_kaynaklari.md)'ye (teslim edilen liste) yazılır.
> **Doğrulama durumu:** `✔` bu oturumda kaynak sayfasında görüldü, `?` görülmedi, kullanmadan önce kontrol et. Uydurma bilgi yok; bilmediğimiz yerde "?" yazdım.

## 0. İndirilen ve kullanılan veriler (güncel durum, 14.12.2026 12.15)

| Veri | Uç / bağlantı | Aralık | Durum |
|---|---|---|---|
| **EPİAŞ gerçek zamanlı üretim** (lisanslı santraller, kaynak türüne göre, saatlik MWh) | `POST v1/generation/data/realtime-generation` | 01.01.2024 – 31.10.2026 (Kasım lisanssız henüz yayınlanmadı) | ✔ İndirildi. Takımın EPİAŞ hesabıyla (TGT bileti) |
| **EPİAŞ lisanssız üretim** (güneş, rüzgâr, kanal hidro, biyokütle, diğer; saatlik MWh) | `POST v1/renewables/data/unlicensed-generation-amount` | aynı | ✔ İndirildi. **Gerçek zamanlı üretimde yok.** Haziran 2026'da öğlen ~15.500 MWh lisanssız güneş, lisanslı güneş ~2.700 MWh. Eklenmezse güneş neredeyse görünmez |
| **EPİAŞ PTF** (gün öncesi piyasa takas fiyatı, TL/MWh) | `POST v1/markets/dam/data/mcp` | aynı | ✔ İndirildi. TL tasarrufu hesabı için |
| EPİAŞ lisanslı YEKDEM gerçek zamanlı üretim | `POST v1/renewables/data/licensed-realtime-generation` | — | ✔ Uç çalışıyor, kullanılmıyor (gerçek zamanlı üretimin alt kümesi) |
| EPİAŞ UEVM (uzlaştırmaya esas veriş) | `POST v1/generation/data/injection-quantity` | — | ✔ Uç çalışıyor, kullanılmıyor (uzlaştırma sonrası, gecikmeli) |
| Mendeley "Turkish electricity data" (EPİAŞ kaynaklı GÖP + YEKDEM, 2015–2020) | https://data.mendeley.com/datasets/7z3fndwnjv/1 | 2015–2020 | ✔ İndirildi, CC BY 4.0. **Eski ve eksik** (lisanssız güneş yok): ilk analizde en yeşil saatler 17–20 çıktı. Yalnızca geçmiş kıyas için |
| Open-Meteo saatlik güneş ışınımı ve 100 m rüzgâr (koordinata göre, anahtarsız) | https://api.open-meteo.com/v1/forecast | tahmin | ✔ Denendi, çalışıyor. Lokasyon katmanı için aday |

- **İndirme betiği:** `analysis/epias_indir.py`. Kimlik ortam değişkeninden okunur (`EPIAS_KULLANICI`, `EPIAS_SIFRE` ya da `EPIAS_TGT`); parola repoya girmez. Çıktı `data/ham/epias_<bas>_<bit>.csv` (git'e girmez).
- **Birleştirme:** her saat için gerçek zamanlı + lisanssız üretim kaynak türüne göre toplanır. İthalat/ihracat (`importExport`) üretim sayılmaz.
- **Mahalle/trafo merkezi:** Hangi mahallenin hangi trafo merkezine bağlı olduğu ve o merkezin beslendiği santraller **açık veri değil** (TEİAŞ/dağıtım şirketleri yayınlamıyor). Türkiye tek şebeke ve tek fiyat bölgesi; bu yüzden saatlik karışım ulusal hesaplanır.
- **OpenStreetMap Overpass** (trafo merkezi/santral konumları): ana sunucu bu makineden erişimi engelledi, denenmedi.

## 1. En önemli bulgu: Türkiye'de lokasyon bazlı saatlik karbon verisi yok

Türkiye tek şebekedir. Saatlik üretim kaynağa göre **ulusal** yayınlanır. İl bazlı saatlik üretim ya da il bazlı saatlik CO₂ yoğunluğu açık veri olarak **bulamadım**. Fiyat (PTF) da tek ulusal fiyattır (?). Bu yüzden "lokasyon" üç yoldan eklenebilir:

| # | Yaklaşım | Ne verir | Dürüst sınır |
|---|---|---|---|
| A | **Ulusal saatlik CO₂ eğrisi** (EPİAŞ) tüm iller için aynı | Yeşil saat önerisi her yerde geçerli, çünkü kullanıcı ulusal şebekeden çeker | "İl bazlı şebeke emisyonu" demeyiz |
| B | **Yerel hava verisi** (Open-Meteo: güneş ışınımı, rüzgâr) il/ilçe koordinatına göre | "Burada çatı GES'in en çok üreteceği saat" ve yerel yeşil saat vurgusu | Üretimi **tahmin** eder, ölçüm değildir; "model verisi" diye etiketlenir |
| C | **İl bazlı aylık tüketim** (EPİAŞ `consumption-quantity`) | İlin tüketim büyüklüğü, okul/mahalle etkisini ölçeklemek | Aylıktır, saatlik değil |

**Öneri (MBÇ için):** A + B. Ulusal saatlik CO₂ ve tasarruf hesabı gerçek veriyle, il seçince Open-Meteo ile yerel güneş/rüzgâr saatleri gösterilir. C varsa süs olarak. Lokasyon kullanıcıdan **il (PROJE.md'deki pilot için ilçe) seçimi** olarak alınır, konum izni/GPS gerekmez (kişisel veri riski sıfır).

## 2. Üretim, tüketim ve fiyat (ana veri)

| Kaynak | Bağlantı | Kapsam | Erişim / lisans | Projeye uyumu |
|---|---|---|---|---|
| **EPİAŞ Şeffaflık Platformu** (REST API v1) | https://seffaflik.epias.com.tr/electricity-service/technical/en/index.html | ✔ Ulusal saatlik gerçek zamanlı üretim (kaynak türüne göre), gerçek zamanlı tüketim (~2 saat gecikmeli), PTF, kurulu güç. ✔ **İl bazlı aylık tüketim** `POST /v1/consumption/data/consumption-quantity`. ✔ Dağıtım bölgeleri `GET /v1/consumption/data/distribution-region`. Santral bazlı üretim (UEVM/`rt-gen`) var, il eşlemesi ? | ✔ Bazı uçlar kimliksiz, çoğu için **hesap gerekir**: `giris.epias.com.tr/cas/v1/tickets` ile kullanıcı adı/parola, 2 saat geçerli TGT başlığı. Hız sınırı sayfada görülmedi. Lisans: kullanım koşulları ? | **Canlıya alma kaynağı.** Hackathonda hesap açmak zaman alırsa Kaggle CSV ile başla. Parola repoya girmez, GitHub Actions secret olur |
| **eptr2** (Python istemcisi) | https://tideseed.github.io/eptr2/user-guide/api-calls | ✔ `rt-generation`, `aic` (kurulu güç), `mcp`/`ptf`, `rt-consumption`, `uecm`, `load-plan`, `rt-gen`, `dpp` çağrıları. Bölge bazlı çağrı yok | Açık kaynak sarmalayıcı, yine EPİAŞ hesabı ister. Lisansı ? | `pip` ile EPİAŞ'ı birkaç satırda çağırmak için; jüriye "açık kütüphane" olarak beyan edilir |
| **Kaggle: Hourly energy data Türkiye 2018-2023** | Kılavuzda adı geçiyor: [docs/KILAVUZ.md](docs/KILAVUZ.md) "Veri setleri" | Kılavuza göre ~8,5 MB tek CSV: ulusal saatlik tüketim, kaynak türüne göre üretim, fiyat | Kaggle hesabı gerekir, organizatör ortak klasörde sunabilir. **Lisans ?**, indirirken sayfadan kopyala | **MBÇ için en hızlı yol.** Ana analiz buradan; sütunlarda PTF var mı ilk iş kontrol et (PROJE.md §9) |
| **Kaggle: Electrical Power Demand in Turkey**, **Hourly Power Consumption of Turkey 2016-2020** | Kılavuz (aynı bölüm) | EPİAŞ kaynaklı saatlik talep/üretim, 2016–2022 | Lisans ? | Yedek ve çapraz kontrol |
| **Mendeley Data: Turkish electricity data** | https://data.mendeley.com/datasets/7z3fndwnjv/1 | Arama sonucunda çıktı, içeriği açılıp **kontrol edilmedi** (?) | Lisans ? | Yedek aday |
| **Mendeley Data: Arca HES saatlik/günlük hidroelektrik üretimi 2019–2025** | https://data.mendeley.com/datasets/44tm676psm/1 | Tek santral (içerik ve il kontrol edilmedi ?) | Lisans ? | Santral/il düzeyinde örnek olabilir |

## 3. Emisyon katsayıları

| Kaynak | Bağlantı | Not |
|---|---|---|
| **IPCC AR5 WG3, Annex III** (yaşam döngüsü, medyan g CO₂-eşd/kWh) | https://www.ipcc.ch/report/ar5/wg3/ | PROJE.md §3'teki değerler (kömür 820, gaz 490 …) buradan. **Ek III tablosunda bu oturumda doğrulanmadı (?)**; kullanmadan tablodan kontrol et ve sayfa numarasını yaz |
| **Ember** Türkiye elektrik verileri ve araçları | https://ember-energy.org/data/turkiye-electricity-data-tools | ✔ Sitenin altbilgisinde içerik **CC-BY-4.0** (anma zorunlu). ✔ "ulusal ve alt-ulusal güç sektörü verisi" için bir araç bağlantısı var. Saatlik olup olmadığı sayfada yok (?). Yıllık/aylık veri ayrı sayfalarda | Sunumda "Türkiye'de güneşin yükselişi" gibi bağlam grafikleri ve çapraz doğrulama için |

## 4. Hazır karbon yoğunluğu API'leri (kıyas ve yedek)

| Kaynak | Bağlantı | Durum |
|---|---|---|
| **Electricity Maps** | https://electricitymaps.com/free-tier | ✔ Ücretsiz katman var: ticari olmayan/geliştirici kullanımı, "200+ bölge". ✔ Ticari kullanım ücretli. **Türkiye (TR) bölgesinin ücretsiz katmanda olup olmadığı, geçmiş veri süresi ve hız sınırı sayfada yok (?)**. Token gerekir (`app.electricitymaps.com/docs`) |
| **ENTSO-E Transparency** | https://transparency.entsoe.eu | ✔ REST API var, aynı IP'den 60 sn'de 60'tan fazla istek geçici engel getirir. **Türkiye'nin kapsamda olup olmadığı SSS'te yok (?)**; Türkiye için birincil kaynak EPİAŞ. Büyük olasılıkla kullanmayacağız |

Bu ikisi **ürünün kendisi değil, kıyas aracıdır**: kendi hesapladığımız CO₂ eğrisini Electricity Maps ile karşılaştırabilirsek jüriye "nasıl doğruladınız?" cevabı olur. Ama TR bölgesi yoksa bu cümleyi kurmayız.

## 5. Lokasyona göre hava, güneş ve rüzgâr

| Kaynak | Bağlantı | Kapsam | Erişim / lisans | Projeye uyumu |
|---|---|---|---|---|
| **Open-Meteo Historical Weather API** | https://open-meteo.com/en/docs/historical-weather-api | ✔ Koordinat bazlı saatlik. Güneş: `shortwave_radiation` (GHI), direkt/dağınık/DNI. Rüzgâr: 10 m ve 100 m hız/yön. ERA5 0,25° (~25 km, 1940–), ERA5-Land 0,1° (~11 km). ECMWF IFS 9 km 2017– | ✔ Ticari olmayan kullanımda **anahtar yok**, kayıt yok. Hız sınırı sayfada görülmedi (?). Lisans metni ayrı sayfada, **okunmadı (?)**. Anma: Zippenfenig (2023) ve "Copernicus Climate Change Service" | **Yaklaşım B'nin kalbi.** 81 il merkezinin koordinatı sabit bir tabloya konur, çatı GES'in saatlik üretim *tahmini* hesaplanır. "Model verisi" diye etiketlenir |
| **Global Solar Atlas** | https://globalsolaratlas.info | Her nokta için yıllık/aylık GHI ve PV üretim potansiyeli (?) | İndirme ve lisans koşulu **kontrol edilmedi (?)**; Dünya Bankası/ESMAP destekli | İl bazlı "yıllık güneş potansiyeli" sunum grafiği için |
| **T.C. Enerji Bakanlığı Güneş Enerjisi Potansiyel Atlası (GEPA)** ve rüzgâr atlası (REPA) | https://enerji.gov.tr/infobank-solar | Arama sonucunda çıktı; il bazlı veri/indirme biçimi **kontrol edilmedi (?)** | Resmî kurum, lisans ? | Türkçe, resmî kaynak olarak sunuma değer katar |
| **MGM** (Meteoroloji) | https://www.mgm.gov.tr/genel/yenilenebilir-enerji.aspx | Yenilenebilir enerji sayfası arama sonucunda çıktı, açılmadı (?) | MGM verisi çoğunlukla talep/üyelik ister (?) | Yedek |

## 6. Bağlam ve etki hesabı için

| Kaynak | Bağlantı | Ne için |
|---|---|---|
| **İSO Enerji Masası aylık enerji verileri (PDF)** | https://www.iso.org.tr/iso-enerji-masasi/ (aylık PDF'ler arama sonucunda çıktı, ör. `docs/enerji-verileri-ocak-2026.pdf`) | Türkiye aylık üretim/tüketim özetleri; sunumda ikinci kaynak olarak. PDF, tablo çıkarmak zaman alır |
| **UNICEF / Giga** | https://data.unicef.org · https://giga.global | **Arama yaptım, GreenHour için kullanılabilir bir UNICEF elektrik/lokasyon veri seti bulamadım.** UNICEF'in Türkiye sayfası SDG göstergeleri veriyor. Giga okul bağlantı haritası okul konumları içerir (?), ama Türkiye ve elektrik alanı doğrulanmadı. Kişisel veri olmadığı doğrulanmadan kullanılmaz |
| **Dünya Bankası: elektriğe erişim** (`EG.ELC.ACCS.ZS`) | https://data.worldbank.org/indicator/EG.ELC.ACCS.ZS | Türkiye'de erişim zaten neredeyse tam (?). Bizim problem "erişim" değil "ne zaman kullanıldığı" olduğu için **kullanmıyoruz** |
| **TÜİK, EPDK, TEİAŞ** | https://www.tuik.gov.tr · https://www.epdk.gov.tr · https://www.teias.gov.tr | Bu turda içlerine bakılmadı (?). İl bazlı kurulu güç ve tüketim tabloları buralarda olabilir; EPİAŞ'taki `consumption-quantity` ile çakışırsa gerek kalmaz |

## 7. Önerilen veri planı (saat 11.30'dan sonra)

1. **Hemen (MBÇ):** Kaggle "Hourly energy data Türkiye 2018-2023" indir, sütunları kontrol et, lisansı sayfadan kopyala. Kaynak türü sütunları + IPCC katsayılarıyla yeşillik ve CO₂ yoğunluğunu hesapla. PTF yoksa TL tasarrufunu EPİAŞ `mcp` ile ya da hiç göstermeden yap.
2. **Lokasyon (Faz 2b):** 81 il merkezi koordinat tablosu + Open-Meteo ile "bugün/yarın en güneşli saat". Etiket: *hava modeli verisi, ölçüm değil*.
3. **Canlıya alma hikâyesi:** EPİAŞ + `eptr2` ile günlük GitHub Actions işi. Hesabı açıp açamayacağımızı takım karar verir. Açılamazsa "Kaggle'daki tarihsel veriyle çalışır, canlıya alma EPİAŞ hesabı ister" diye dürüstçe söyleriz.
4. **Doğrulama:** Electricity Maps TR varsa kıyasla, yoksa Ember/İSO aylık toplamlarıyla kontrol et.

## 8. Takıma açık sorular

- [ ] Kaggle CSV'nin sütunları ve lisansı ne? (indirince doldurulacak)
- [ ] EPİAŞ hesabını kim, hangi kişisel olmayan e-postayla açar? (parola repoya girmez)
- [ ] Lokasyonu "il seçimi" olarak sınırlamak ve ulusal CO₂ eğrisini bunu açıkça belirterek kullanmak takıma uyuyor mu?

## 9. Hesapsız (girişsiz) ek tarama sonuçları (14.12.2026, 2. tur)

Bu tur, "hesap gerektirmeyen, herkese açık" kaynakları aradı. Kimlik doğrulama aşılmadı. `✔` kaynak sayfasında görüldü, indirme/doğrulama durumu için bkz. `docs/veri_kaynaklari.md`.

| Kaynak | Bağlantı | Kapsam | Lisans | Not |
|---|---|---|---|---|
| **Poyraz14-new/Anomaly-Detection-Dataset** (GitHub) | https://github.com/Poyraz14-new/Anomaly-Detection-Dataset | ✔ `generation_realtime_hourly_2019_2023.csv`: 43.824 satır, saatlik, 2019-01-01..2023-12-31, kaynak türüne göre (gaz, linyit, ithal kömür, baraj, akarsu, rüzgâr, **güneş**, jeotermal, biyokütle …), MWh, UTC+3. Kaynak: EPİAŞ Gerçek Zamanlı Üretim | ✔ **Lisans yazmıyor** | Güneşli yıllar burada. Ham dosya repoya girmez, kaynak EPİAŞ + derleyen anılır. Güneş sütunu Ember yıllık değerleriyle çapraz kontrol edilecek |
| **Egeyenice/anatolian-energy-atlas** (GitHub) | https://github.com/Egeyenice/anatolian-energy-atlas | ✔ `public/data/daily/`: 2026-01-01'den dünkü güne EPİAŞ saatlik üretim, günlük güncellenir. `scripts/fetch_epias.py` çekme betiği | ✔ Ember/OWID kısımları CC BY 4.0, saatlik veri "© EPİAŞ", lisans yok | "Yarın" tahmini için en güncel veri. Betiğin EPİAŞ'a girişsiz uç kullanıp kullanmadığı kontrol edilecek |
| **Deniz2030/turkiye-electricity-forecasting** (GitHub) | https://github.com/Deniz2030/turkiye-electricity-forecasting | ✔ Yıllık 1975–2022 (TEİAŞ/TEDAŞ/Dünya Bankası), saatlik değil | ✔ Veri CC BY 4.0, kod MIT | Yalnızca uzun dönem bağlam grafiği |
| **Kaggle: Hourly energy data, Türkiye 2018-2023** | https://www.kaggle.com/datasets/ahmetzamanis/energy-consumption-and-pricing-trkiye-2018-2023 | 2018–2023 saatlik tüketim, üretim, fiyat | Sayfada lisans görünmedi (?) | Giriş ister, kullanıcı kendi hesabıyla indirir (`data/ham/`) |
| **MDPI Energies/…: Türkiye resmî şebeke emisyon faktörü, saatlik** | https://www.mdpi.com/2673-4826/7/4/123 | 2022–2024, 26.304 saat, lisanssız üretim dahil | Makale; veri bağlantısı görülmedi (?) | Yöntem için kaynak: "dinamik emisyon faktörü" kavramı ve resmî sabit faktörle fark. Sunumda atıf için |
| **Mendeley: Solar Energy Production Time series** | https://data.mendeley.com/datasets/2tpv28kr83 | İçerik/yer kontrol edilmedi (?) | ? | Yedek |

Sonuç: girişsiz yolla **2019–2023 saatlik, güneşli** veri (Poyraz14) ve **2026 saatlik güncel** veri (Egeyenice) bulundu. PTF (fiyat) için EPİAŞ ya da Kaggle hesabı gerekiyor.

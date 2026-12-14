# Yeşil Saat · Fikir Değerlendirmesi ve Sunum Stratejisi

> Hazırlayan: Claude (14.12.2026, ~13.10). Sayılar `README.md` ve `PROJE.md`'den alındı; yeniden hesaplanmadı. Literatürde yalnızca açılıp okunan kaynaklar var.

## 1. Güçlü yanlar

1. **Gerçek veri, çalışan prototip.** EPİAŞ 2024–2026 saatlik veri, arayüz `data.json`'ı okuyor. Ö2 + Ö3 (toplam %40) burada.
2. **Dürüst doğrulama.** Test ayrımı, MAE ve "dünkü aynı saat" kıyası var. Modelin son 28 günde kıyastan kötü olduğunu kendiniz söylemeniz jüriye (bilişim/YZ uzmanı) güven verir (Ö2, Ö7).
3. **Kendi hatasını yakalamış bulgu.** Kaggle 2018–2023'te lisanssız güneş eksikti ve en yeşil saat akşam çıkıyordu. Lisanssız güneş eklenince en düşük CO₂ saatleri 11–14'e geçti. Bu, "veriyi sorguladık" hikâyesidir ve çok az takımda olur.
4. **İki ölçüt örtüşüyor.** En ucuz saat (12.00, 1.357 TL/MWh) ile en düşük CO₂ (12.00, ~323 g/kWh) aynı: kullanıcıya "ya para ya iklim" dedirtmiyor. 20.00'de PTF 3.118, CO₂ ~377.
5. **Açıklanabilir, düşük maliyetli.** Basit kural + tahmin; YZ sayı üretmiyor, yalnızca metni tabloya çevirip yorumluyor (Ö7). Maliyet ≈ 0, veri günlük otomatik güncelleniyor (Ö4).
6. **COP31 uyumu net.** Temiz enerji, elektrifikasyon (35x35), talep tarafı esnekliği; Türkiye 2053 net sıfır ve 7552 sayılı İklim Kanunu.
7. **Somut, anlatılabilir örnek.** 19.00 → 12.00, 1 kWh: yaklaşık 50 g CO₂ ve 1,73 TL (toptan fiyatla) daha az. (Saatlik ortalamalardan 376 − 323 = 53 g; README 52 g yazıyor, yuvarlama farkı. Sunumda "yaklaşık 50 g" denir.)

## 2. Zayıf yanlar ve jürinin zor soruları

| # | Zayıf yan | Jüri sorusu | Önerilen cevap |
|---|-----------|-------------|----------------|
| 1 | **PTF toptan fiyat**, evin faturası değil | "Ev gerçekten 1,73 TL kazanır mı?" | "Hayır, tek zamanlı tarifede kazanmaz. TL, toptan piyasadaki maliyet farkını gösterir. Üç zamanlı tarifede ev bunu kısmen görür." (Tarifede 17–22 zaten 'puant' ve en pahalı; bkz. §4 kaynak 5.) |
| 2 | **Ortalama emisyon faktörü**, marjinal değil | "Çamaşırı kaydırınca gerçekten ne kadar CO₂ azalır?" | "Biz ortalama yoğunluk kullandık: şebekenin o saatteki karışımı. Gerçek kaçınılan emisyon marjinal santrale bağlı ve farklı olabilir; bu bilimsel bir tartışma (kaynak 3–4). Sıralama için kullanıyoruz, kesin tasarruf iddiası için değil." |
| 3 | **CO₂ farkı orta büyüklükte** (323 ↔ 377 g/kWh, ~%15) | "Bu fark etki yaratacak kadar büyük mü?" | "Tek ev için küçük, ama yük kaydırma toplamda anlamlı: akşam pikinin düşmesi gaz santralini devreden çıkarır. Yine de tek tek etkiyi şişirmiyoruz." |
| 4 | **IPCC katsayıları doğrulanmadı** | "Katsayılar nereden?" | "IPCC AR5 WG3 Annex III yaşam döngüsü medyanları. Takımca ayrıca doğrulanmadı; liste `docs/veri_kaynaklari.md`'de." (Sunumdan önce Annex III tablosuna bakıp rakamları teyit edin.) |
| 5 | **Tahmin modeli son 28 günde kıyastan kötü** (MAE 30,4 / 26,5) | "Modeliniz basit kıyasa yenildi, neden kullanıyorsunuz?" | "Son 365 günde iyi (23,7 / 24,6), yeşil saat isabeti her iki pencerede iyi (%84 / %73; %68 / %60). Ürün saatleri sıralıyor, mutlak değeri değil; o yüzden isabeti esas aldık. Seçimi doğrulama penceresinde yaptık, teste bakarak değil." |
| 6 | **EPİAŞ verisinin lisansı belirsiz** | "Veriyi yeniden dağıtıyor musunuz?" | "Hayır. Ham veri repoda yok; herkes kendi ücretsiz hesabıyla indiriyor. Repoda yalnızca türetilmiş özet var." |
| 7 | **Kullanım verisi ev ölçümü değil** | "Evin tüketimini nereden biliyorsunuz?" | "Bilmiyoruz; kullanıcının anlattığı alışkanlıktan tahmin ediyoruz ve sitede 'tahmin' yazıyor. Kişisel veri toplamıyoruz (11.3)." |
| 8 | **Davranış değişir mi?** Kanıt yok | "İnsanlar gerçekten kaydırır mı?" | "Alan deneylerinde bilgi mesajları pik tüketimi yüzde birkaç düşürüyor (kaynak 6–7). Biz bunu ölçmedik; pilotta ölçmek bir sonraki adımımız." |
| 9 | **Akşam talebi esnek mi?** | "Klima/ocak kaydırılamaz" | "Kaydırılabilir olanlar: çamaşır, bulaşık, şarj, su ısıtıcı. Uygulamada cihaz 'ertelenebilir' diye işaretleniyor." |
| 10 | **Türkiye geneli veri, ilçe yok** | "Sancaktepe için mi?" | "Veri ulusal. İlçe yalnızca bağlam; ilçe iddiası yapmıyoruz." |
| 11 | **YZ asistanı güvenilirliği** | "YZ yanlış saat önerirse?" | "YZ sayı üretmez; saatleri hesap verir. YZ çalışmazsa tablo elle doldurulur." |
| 12 | **"Fazla enerji boşa gidiyor"** kaynaksız | "Kayıp ne kadar?" | Bu cümleyi kullanmayın. "En çok bu saatlerde üretiliyor" deyin (PROJE.md §12). |

## 3. Sunum stratejisi

Sunum 3 dk + 2 dk soru, ≤5 slayt PDF, salon bilgisayarı. Puan ağırlıkları: Ö2/Ö3/Ö4 = %60. Demo kaydını 60 sn tutun ve slayt 3'e gömmeyin; kayıt dosyası ayrı, slayt dışı hazır dursun (canlı bağlanma süresi 3 dk'ya dahil).

| Slayt | Süre | İçerik | Hangi sayı | Ölçüt |
|---|---|---|---|---|
| 1. Problem | 30 sn | "Aynı 1 kWh aynı değil." Depolama sınırlı, akşam pikini fosil kapatıyor. COP31 35x35 + 2053 hedefi. | 2053, 35x35 | Ö1 |
| 2. Veri ve bulgu | 40 sn | EPİAŞ 2024–2026 saatlik. Grafik: saate göre CO₂ + PTF. "Ucuz ve yeşil saat örtüşüyor." Yan not: Kaggle 2023'te tersiydi, lisanssız güneşi ekleyince düzeldi. | 12.00: ~323 g/kWh, 1.357 TL/MWh; 20.00: ~377, 3.118 | Ö2 |
| 3. Prototip + 60 sn demo | 60 sn | Akış: bulgu cümlesi → grafik → 19.00→12.00 hesabı → sınır notu. | ~50 g CO₂, 1,73 TL (1 kWh) | Ö3, Ö5 |
| 4. Doğrulama ve dürüst sınırlar | 30 sn | Test ayrımı, MAE, kıyas. "Son 28 günde kıyastan kötü, yeşil saati yine daha iyi buluyor." Sınırlar: PTF toptan, ortalama faktör. | MAE 23,7/24,6 (365 gün), 30,4/26,5 (28 gün); isabet %84/%73 | Ö2, Ö7 |
| 5. Etki, uygulanabilirlik, ekip | 20 sn + rol paylaşımı | Okul/mahalle pilotu, günlük otomatik güncelleme, maliyet ≈ 0, KVKK: kişisel veri yok. Sonraki adım: pilotta davranışı ölçmek, marjinal faktör. Roller. | — | Ö4, Ö6, Ö7 |

**İpuçları**
- Slayt 2'ye tek grafik koyun; ikinciyi demoda gösterin. Jüri "≥2 grafik" görsün.
- Ö6 için dört kişi de konuşsun (slayt başına bir kişi: problem, veri, demo, doğrulama/etki).
- Sorulara önce Ö4 (etki/uygulanabilirlik) ve Ö2 (nasıl doğruladınız) hazırlanın; eşitlikte bunlar belirleyici.
- Kendi zayıflığınızı siz söyleyin (slayt 4). Jüri sorarsa savunma, söylerseniz güven olur.
- "TL tasarruf" cümlesini her zaman "toptan fiyatla" ekiyle söyleyin.
- Prompt Book ve YZ beyanı teslimde olsun; slaytta tek satırla anın (Ö7).

## 4. Literatür taraması

Aşağıdakilerin hepsinin sayfası açılıp özeti okundu (14.12.2026). Okunmayanlar sonda ayrı listelendi.

**Karbon-farkında talep kaydırma**
1. Radovanovic ve ark., *Carbon-Aware Computing for Datacenters*, 2021. Google'ın esnek iş yüklerini ertelediği ve gün öncesi tahminle saatlik "sanal kapasite eğrileri" kurduğu sistem. https://arxiv.org/abs/2106.11750
2. Radovanovic, *Our data centers now work harder when the sun shines and wind blows*, Google blog, 22.04.2020. Sistem, Electricity Maps'in karbon yoğunluğu tahmini ile Google'ın kendi güç ihtiyacı tahminini birleştirip esnek işleri rüzgâr/güneşin bol olduğu saatlere kaydırıyor. https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/data-centers-work-harder-sun-shines-wind-blows/

**Marjinal ve ortalama emisyon faktörü**
3. WattTime, *Average vs. Marginal Emissions*. Yük kaydırmanın etkisi yalnızca talebe göre değişen marjinal santralleri etkiler; ortalama oran kaçınılan emisyonu yanlış tahmin edebilir, bu yüzden WattTime yük kaydırma için marjinal oranı önerir. https://watttime.org/?p=1737
4. Lavalley, Electricity Maps, *Optimizing electricity consumption with a marginal signal may not reduce its carbon footprint*, 23.12.2024. Ortalama (akış izlemeli) faktörler raporlama için kabul gören temel; hangi sinyalin optimize edileceği konusunda uzlaşı yok, yazı marjinal sinyalle optimizasyonun ayak izini azaltmayabileceğini savunuyor. https://www.electricitymaps.com/blog/optimizing-electricity-consumption-with-a-marginal-signal-may-not-reduce-its-carbon-footprint

> Yorum: 3 ve 4 birbiriyle çelişen iki görüş. Jüriye "bu tartışmanın farkındayız, ortalama faktör kullandık, sınırı slaytta yazdık" demek en güvenli yol. Biz ortalama kullandığımız için kesin "X g kaçınıldı" yerine "bu saat daha yeşil" diyoruz.

**Türkiye'de çok zamanlı tarife**
5. Aydem Perakende, *Day and Night Tariff / Peak Times*, 15.06.2026. Gündüz 06–17 (ortalama fiyat), puant 17–22 (en yüksek birim fiyat), gece 22–06 (en düşük); tek koşul dijital (akıllı) sayaç. Kış saatinde dilimler kayıyor. Sayfada TL fiyatı yok. https://www.aydemperakende.com.tr/en/blog/day-and-night-tariff-peak-times

> Yorum: Tarifede öğle "ortalama", gece "en ucuz". Bizim bulgumuzda toptan fiyat öğlen en düşük, tarifede ise gece en ucuz. Yani "mevcut tarife öğle güneşini ödüllendirmiyor" çıkarımı **DOĞRULANACAK**: Aydem sayfasında TL fiyatı yok, tarife rakamları kaynaktan teyit edilmeden bu cümle slayta girmez. Bunu "politika önerisi" olarak sunabilirsiniz, ama yalnızca bu bulguya dayanarak değil: tarife rakamlarını doğrulamadan "fark şu kadar" demeyin.

**Davranış değişikliği ve dürtme (nudge)**
6. Brandon, List, Metcalfe, Price, Rundhammer, *Testing for crowd out in social nudges: Evidence from a natural field experiment in the market for electricity*, PNAS, 2018. Güney Kaliforniya'da 42.100 hane: pik enerji raporu pik tüketimi ~%3,8, ev enerji raporu ~%2,1, ikisi birlikte ~%6,8 düşürdü. https://pmc.ncbi.nlm.nih.gov/articles/PMC6431171
7. List, Pragidis, Price, *Toward an Understanding of the Economics of Prosumers: Evidence from a Natural Field Experiment*, NBER WP 32837, 2024. Çatı güneşi olan ~705 İsveç hanesinde raporlar haftalık tüketimi ~%9,8 düşürdü; etki bahar/yazda büyük, kışın küçük; kısmen yük kaydırma. https://nber.org/system/files/working_papers/w32837/w32837.pdf

> Yorum: Etkiler "birkaç yüzde" mertebesinde. Sunumda "devrim" yerine "ucuz ve ölçeklenir bir dürtme" çerçevesi daha inandırıcı. Bu çalışmalar ABD/İsveç; Türkiye için kanıt değil.

### Bulunamayan / doğrulanmayan
- Türkiye'de talep tarafı katılımı ve çok zamanlı tarife kullanım oranına dair akademik çalışma: aramada çıkan EMO/DergiPark PDF'lerinin içeriği açılıp okunmadı, bu yüzden kaynak olarak yazılmadı.
- "Fazla yenilenebilir enerji boşa gidiyor" (Türkiye'de yük atma/kısıntı miktarı): kaynak bulunamadı. Sunuma girmesin.
- IPCC AR5 katsayıları: bu çalışmada açılıp teyit edilmedi.
- Electricity Maps'in Türkiye için sağladığı veriyle karşılaştırma yapılmadı. Yapılırsa "bağımsız doğrulama" olur ama bugün için zaman yok.

### Önemli not (sunum günü)
Kaynak sayısı çok değil, ama jüri için yeterli: sunumda en çok 2 kaynak (Google carbon-aware computing + Brandon ve ark. nudge çalışması) anın. Yarışma kuralı gereği her kaynağı `docs/veri_kaynaklari.md`'ye de ekleyin (link + erişim tarihi).

# Yeşil Saat · Fikir Değerlendirmesi ve Sunum Stratejisi

> Hazırlayan: Claude (14.12.2026, ~13.10). Sayılar `README.md` ve `PROJE.md`'den alındı; yeniden hesaplanmadı. Literatürde yalnızca açılıp okunan kaynaklar var.

## 1. Güçlü yanlar

1. **Gerçek veri, çalışan prototip.** EPİAŞ 2024–2026 saatlik veri, arayüz `data.json`'ı okuyor. Ö2 + Ö3 (toplam %40) burada.
2. **Dürüst doğrulama.** Test ayrımı, MAE ve "dünkü aynı saat" kıyası var. Modelin son 28 günde kıyastan kötü olduğunu kendiniz söylemeniz jüriye (bilişim/YZ uzmanı) güven verir (Ö2, Ö7).
3. **Kendi hatasını yakalamış bulgu.** Kaggle 2018–2023'te lisanssız güneş eksikti ve en yeşil saat akşam çıkıyordu. Lisanssız güneş eklenince en düşük CO₂ saatleri 11–14'e geçti. Bu, "veriyi sorguladık" hikâyesidir ve çok az takımda olur.
4. **İki ölçüt örtüşüyor.** En ucuz saat (12.00, 1.357 TL/MWh) ile en düşük CO₂ (12.00, ~323 g/kWh) aynı: kullanıcıya "ya para ya iklim" dedirtmiyor. 20.00'de PTF 3.118, CO₂ ~377.
5. **Açıklanabilir, düşük maliyetli.** Basit kural + tahmin; YZ sayı üretmiyor, yalnızca metni tabloya çevirip yorumluyor (Ö7). Maliyet ≈ 0, veri günlük otomatik güncelleniyor (Ö4).
6. **COP31 uyumu net.** Temiz enerji, elektrifikasyon (35x35), talep tarafı esnekliği; Türkiye 2053 net sıfır ve 7552 sayılı İklim Kanunu.
7. **Somut, anlatılabilir örnek.** 19.00 → 12.00, 1 kWh: 52 g CO₂ ve 1,73 TL (toptan fiyatla) daha az. Üç zamanlı tarifede de ~1,80 TL fark var (§4, kaynak 6).

## 2. Zayıf yanlar, cevaplar ve 16.00'a kadar kapatma adımları

Roller kesindir: `PROJE.md` §8 (Enes veri setleri ve kaptan, Hasan sunum, Eren web sitesi, Emir uygulama ve fikir). Süreler tahmindir. Teslim hedefi 15.45; **15.00'ten sonra yeni özellik eklemeyin**, yalnızca metin/README/slayt düzeltin.

| # | Zayıf yan | Jüri sorusu | Cevap | Bugün kapat: ne / kim / süre |
|---|---|---|---|---|
| 1 | **PTF toptan fiyat**, evin faturası değil | "Ev gerçekten 1,73 TL kazanır mı?" | "Tek zamanlı tarifede hayır. Üç zamanlı tarifede evet: 17–22 puant 6,1725, 06–17 gündüz 4,3755 TL/kWh (EPDK 4 Nis 2026 tablosu; §4 kaynak 6, PDF'in kendisi doğrulanmadı). 19.00→12.00 kaydırınca 1 kWh için ~1,80 TL fark. Toptan fiyat bunu doğrulayan bağımsız göstergedir." | Arayüze "üç zamanlı tarife" satırı ekle ve rakamı resmî tabloyla (EPDK sitesi / dağıtım şirketi) teyit et / yazılım + veri / 20 + 10 dk |
| 2 | **Ortalama emisyon faktörü**, marjinal değil | "Kaçınılan CO₂ gerçekten bu mu?" | "Ortalama yoğunluk kullandık; marjinal faktör tartışması var (kaynak 3–4). Kesin 'X g kaçınıldı' yerine 'bu saat daha yeşil' diyoruz." | Slayt 4'e ve README sınırlar bölümüne tek cümle / problem sahibi / 5 dk |
| 3 | **CO₂ farkı orta büyüklükte** | "Fark etki için yeterli mi?" | "19.00→12.00: 52 g/kWh, yani ~%14 daha az (376→323). Günde yalnızca 1 kWh kaydıran bir ev yılda ~19 kg CO₂ (0,052 × 365). Tek ev için küçük, ama bedeli sıfır ve ölçeklenir. Çok kişi kaydırırsa fark azalabilir, bu yüzden pilotta izlenmeli." | 19 kg hesabını README'ye yaz, slayt 5'e koy / veri sorumlusu / 5 dk |
| 4 | **IPCC katsayıları doğrulanmadı** | "Katsayılar nereden?" | "IPCC AR5 WG3 Annex III yaşam döngüsü medyanları; takımca teyit edildi." (yalnızca teyit ederseniz söyleyin) | Annex III tablosunu açıp 8 katsayıyı koddakiyle karşılaştır, `veri_kaynaklari.md`'ye link+tarih yaz. Yapamazsan "doğrulanıyor" de / veri sorumlusu / 15 dk |
| 5 | **Model son 28 günde kıyastan kötü** | "Basit kıyasa yenildiniz, neden bu model?" | "Son 365 günde iyi (23,7 / 24,6); yeşil saat isabeti iki pencerede de iyi (%84 / %73 ve %68 / %60). Ürün saatleri sıralıyor. Yöntemi test penceresine bakmadan, doğrulama penceresinde seçtik." | Slayt 4 cümlesini ezberle; arayüzde kıyas MAE'sini göster / yazılım / 10 dk |
| 6 | **EPİAŞ veri lisansı belirsiz** | "Veriyi paylaşabilir misiniz?" | "Ham veri repoda yok; herkes kendi ücretsiz hesabıyla indirir. Repoda yalnızca türetilmiş özet var." | Şeffaflık Platformu kullanım koşullarını oku (bu çalışmada okunmadı), bulduğunu `veri_kaynaklari.md`'ye yaz; bulamazsan "lisans belirtilmemiş, yeniden dağıtılmıyor" yaz / veri sorumlusu / 10 dk |
| 7 | **Veri dönemi kısa** (01.2024–10.2026, ~2,8 yıl; Kasım–Aralık yok) | "Mevsim farkı? Bulgu kırılgan mı?" | "Kaggle'daki ters sonuç lisanssız güneş eksikliğinden çıktı ve bunu biz yakaladık. Yıl ve mevsim bazında ayrı bakılması gerek." | **Yapıldı (14.12):** en temiz saat 2024, 2025, 2026'da 12.00; dört mevsimin hepsinde en yeşil 4 saat 11–14; 1.035 günün %87,5'inde günün en temiz saati 10–15 arası. Slayt 2'ye "her yıl, her mevsim aynı" yazılabilir. |
| 8 | **Tek şebeke, il/ilçe verisi yok** | "Sancaktepe için mi?" | "Veri Türkiye geneli; ilçe yalnızca bağlam, ilçe iddiası yapmıyoruz. Yenilenebilir üretim bölgeye göre çok değişir; ulusal ortalama kullanıcıya ortalama bir kılavuzdur." | Sitedeki ve slayttaki "Sancaktepe/rüzgâr türbini" ifadelerini kontrol et, kaynaksız olanı sil / tasarım / 5 dk |
| 9 | **Hane tüketim verisi yok** | "Evin tüketimini nereden biliyorsunuz?" | "Bilmiyoruz, kullanıcının anlattığı alışkanlıktan tahmin ediyoruz; sitede 'tahmin' yazıyor. Kişisel veri toplamıyoruz." Gelecekte sayaç verisi gerekir; bunun nasıl alınacağı doğrulanmadı. | Demo profilinin "örnek/sentetik veri" etiketi ekranda var mı kontrol et; cihaz kWh değerlerinin kaynağı/varsayımı `veri_kaynaklari.md`'de yazılı mı bak / tasarım + veri / 10 dk |
| 10 | **Davranış değişikliği kanıtı yok** | "İnsanlar gerçekten kaydırır mı?" | "Yabancı alan deneylerinde bilgi raporları pik tüketimi %3,8–6,8, İsveç'te toplamı %9,8 düşürdü (kaynak 7–8). Türkiye'de ölçmedik; pilotun hedefi bu." | README'ye 2 satırlık "pilot ölçüm planı" (örn. 2 hafta, kaydırılan kWh sayacı) / tasarım ve anlatım / 10 dk |
| 11 | **Gerçek kullanıcıya ulaşma planı yok** | "Kim kullanacak, nasıl yayılır?" | "Önce okul: pano + QR kod; sonra veli grupları. Maliyet ≈ 0: statik site + günlük veri güncelleme." | Slayt 5'e 3 maddelik "3 adımlı plan" (okul → mahalle → şehir) ekle / tasarım ve anlatım / 10 dk |
| 12 | **Canlıya alma ve güncelleme** | "Veri nasıl güncellenir, yaşar mı?" | "GitHub Actions her gün 07.00'de EPİAŞ'tan indirip `data.json`'ı yeniler; kimlik GitHub Secrets'ta." | Actions'ta son koşunun yeşil olduğunu kontrol et, değilse düzelt veya "elle güncelleme" de / yazılım / 5 dk |
| 13 | **YZ asistanı hata yapar / anahtar** | "YZ yanlış saat verirse?" | "YZ sayı üretmez, yalnızca metni tabloya çevirir ve hesabı yorumlar; anahtarsız elle doldurma modu var." | Demoyu YZ'siz modda da bir kez çalıştır, kayda al / yazılım / 5 dk |
| 14 | **Akşam talebi ne kadar kaydırılabilir** | "Klima ve ocak kaydırılamaz." | "Yalnız ertelenebilir cihazlar (çamaşır, bulaşık, şarj) kaydırılır; kaydırılabilir pay hanedir değişir ve bizde ölçülmedi." | Slayt/README'de "kaydırılabilir payı ölçmedik" cümlesi / problem sahibi / 3 dk |
| 15 | **Ölçek etkisi** (herkes öğlene kaydırırsa yeni pik) | "Herkes aynı saati seçerse?" | "Evet, büyük ölçekte fark azalır; zaten talep dengelemesi hedefimiz. Bu bir pilot ve izleme konusu; modellemedik." | Cevabı ezberle, belgeye eklemek yeter / hepsi / 0 dk |
| 16 | **TL değerleri enflasyonla eskir** | "TL rakamları güncel mi?" | "PTF 2024–2026 ortalamasıdır; tarife 4 Nisan 2026 tablosudur. Tarih etiketi ekranda." | Her TL rakamının yanına tarih yaz / tasarım / 5 dk |
| 17 | **Sunum ve YZ kuralları** | "YZ çıktısını anlıyor musunuz?" | Herkes en az bir hesabı (CO₂ yoğunluğu formülü) ve doğrulamayı (MAE) açıklayabilmeli. | Her üye 1 dk'lık "kendi bölümüm" provası / hepsi / 15 dk |

**Öncelik (toplam ~1,5 saat, paralel yapılırsa 30–40 dk):** 1, 7, 4, 6, 12, 13. Geri kalanlar metin işi.

## 3. Sunum stratejisi

Sunum 3 dk + 2 dk soru, ≤5 slayt PDF, salon bilgisayarı. Puan ağırlıkları: Ö2/Ö3/Ö4 = %60. Demo kaydını 60 sn tutun ve slayt 3'e gömmeyin; kayıt dosyası ayrı, slayt dışı hazır dursun (canlı bağlanma süresi 3 dk'ya dahil).

| Slayt | Süre | İçerik | Hangi sayı | Ölçüt |
|---|---|---|---|---|
| 1. Problem | 30 sn | "Aynı 1 kWh aynı değil." Depolama sınırlı, akşam pikini fosil kapatıyor. COP31 35x35 + 2053 hedefi. | 2053, 35x35 | Ö1 |
| 2. Veri ve bulgu | 40 sn | EPİAŞ 2024–2026 saatlik. Grafik: saate göre CO₂ + PTF. "Ucuz ve yeşil saat örtüşüyor." Yan not: Kaggle 2023'te tersiydi, lisanssız güneşi ekleyince düzeldi. | 12.00: ~323 g/kWh, 1.357 TL/MWh; 20.00: ~377, 3.118 | Ö2 |
| 3. Prototip + 60 sn demo | 60 sn | Akış: bulgu cümlesi → grafik → 19.00→12.00 hesabı → sınır notu. | 52 g CO₂, 1,73 TL (1 kWh) | Ö3, Ö5 |
| 4. Doğrulama ve dürüst sınırlar | 30 sn | Test ayrımı, MAE, kıyas. "Son 28 günde kıyastan kötü, yeşil saati yine daha iyi buluyor." Sınırlar: PTF toptan, ortalama faktör. | MAE 23,7/24,6 (365 gün), 30,4/26,5 (28 gün); isabet %84/%73 | Ö2, Ö7 |
| 5. Etki, uygulanabilirlik, ekip | 20 sn + rol paylaşımı | Okul/mahalle pilotu, günlük otomatik güncelleme, maliyet ≈ 0, KVKK: kişisel veri yok. Sonraki adım: pilotta davranışı ölçmek, marjinal faktör. Roller. | — | Ö4, Ö6, Ö7 |

### Slayt 5 metni (taslak, ≈20 sn + roller)

**Başlık:** Etki ve plan

- Bir ev günde yalnızca 1 kWh'lik işini (çamaşır, bulaşık, şarj) akşamdan öğleye kaydırırsa: **52 g CO₂ daha az, yılda ~19 kg**. Üç zamanlı tarifedeki ev için **~1,80 TL/kWh, yılda ~656 TL** (4 Nisan 2026 tarifesi).
- 1.000 hane için **senaryo** olarak ~19 ton CO₂/yıl (her hane her gün kaydırırsa; ölçüm değil).
- Kanıt: yabancı alan deneylerinde bilgi raporları pik tüketimi %3,8–6,8 düşürdü (PNAS 2018). Türkiye'de biz pilotla ölçeceğiz.
- Plan: **okul** (pano + QR, 2 hafta pilot) → **mahalle** → **şehir**. Maliyet ≈ 0, veri her gün otomatik güncelleniyor.
- Veri kişisel değil: yalnızca kullanıcının girdiği cihaz ve saat.
- Roller (4 üye, birer cümle).

Her rakamın formülü README'deki "Etki ve uygulanabilirlik" tablosunda. Sunumda "toptan" ve "tarife" farkını karıştırmayın.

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

6. Karekod, *Elektrik Fiyatları 2026* (ikincil kaynak, son güncelleme 25.10.2026): mesken, alçak gerilim, çok zamanlı tarife, vergiler hariç, enerji + dağıtım toplamı, "EPDK tarife tablosu, 4 Nisan 2026" diye anılıyor. Gündüz 06–17: **4,3755**, puant 17–22: **6,1725**, gece 22–06: **2,9386** TL/kWh. https://www.karekod.org/blog/elektrik-fiyatlari/

**"Tarife öğle güneşini ödüllendirmiyor" cümlesinin doğrulanması: kısmen yanlıştı, düzeltildi.**
- Gündüz (06–17) puanttan **%29 ucuz** (4,3755 / 6,1725 = 0,71); 19.00→12.00 kaydırma 1 kWh'de **~1,80 TL** kazandırır (6,1725 − 4,3755). Yani tarife öğleyi puanta göre **ödüllendiriyor**.
- Ama gece (22–06) gündüzden **%33 daha ucuz** (2,9386 / 4,3755 = 0,67). Gündüz dilimi tek bir fiyattır; 06–17 içinde öğle ile sabah arasında fark yok, güneş saatleri ayrı bir fiyat almıyor.
- Doğru cümle: "Tarife akşam pikinden kaçmayı ödüllendiriyor (bizim bulgumuzla aynı yönde), ama öğle güneşini geceden fazla ödüllendirmiyor; en ucuz dilim gece." **Hesaplandı (14.12):** tarife dilimlerine göre ortalama CO₂ gece (22–06) **416**, gündüz (06–17) **354**, puant (17–22) **374** g/kWh; toptan fiyat (PTF) gece 2.351, gündüz 2.006, puant 2.968 TL/MWh. Yani perakende tarife en ucuz dilimi, hem en kirli hem de toptanda gündüzden pahalı olan geceye veriyor. Sınır: ortalama yoğunluk; gece santrallerin çoğu baz yük, gece tüketimi artınca kömürün artıp artmayacağı (marjinal etki) ayrı bir soru. Politika önerisi olarak "güneş saati dilimi" deyin, kesin hüküm vermeyin.
- **Doğrulama düzeyi (güncellendi 14.12, 13.15):** Üç ayrı sayfa aynı rakamları veriyor ve bunlar birbirini tutuyor. Çok Zamanlı Tarife (mesken), 4 Nisan 2026, vergiler hariç: aktif enerji gündüz 1,9506 / puant 3,7476 / gece 0,5137 TL/kWh + dağıtım bedeli 2,4249 TL/kWh (her dilimde aynı) = 4,3755 / 6,1725 / 2,9386. Toplamlar Karekod'daki rakamlarla birebir uyuyor (Akıllı Tarife de 4,38 / 6,17 / 2,94 yazıyor). Kaynak: [Çatı GES Atlası, mesken tarifesi](https://gesatlasi.com.tr/veri/elektrik-tarifeleri/mesken), EPDK Kurul Kararı 14461 (2 Nisan 2026), Resmî Gazete 4 Nisan 2026, sayı 33214 diye atıf yapıyor. **EPDK'nın kendi PDF'sini açamadım** (bu ortamda epdk.gov.tr erişimi engelli), bu yüzden kararın metnini bizzat görmedim. Üç bağımsız site aynı sayıyı veriyor ve toplamlar tutuyor; yine de sunumda "EPDK 4 Nisan 2026 tarife tablosu" derken tabloyu yarışma bilgisayarından bir kez açıp bakın: https://www.epdk.gov.tr/Detay/DownloadDocument?id=pI%2BXZjfJIU0%3D (Çatı GES Atlası'nın verdiği bağlantı). Dağıtım bölgesi ve vergiler (KDV vb.) fatura tutarını değiştirir.
- **Önemli ayrıntı:** dağıtım bedeli dilimden bağımsız olduğu için kaydırmanın kazancı yalnızca aktif enerji farkıdır: puant→gündüz 1,80 TL/kWh (3,7476 − 1,9506), gündüz→gece 1,44 TL/kWh. Enerji bileşeni olarak gece gündüzün yalnızca ~%26'sı (0,5137 / 1,9506); toplam fatura bazında %67.

**Davranış değişikliği ve dürtme (nudge)**
7. Brandon, List, Metcalfe, Price, Rundhammer, *Testing for crowd out in social nudges: Evidence from a natural field experiment in the market for electricity*, PNAS, 2018. Güney Kaliforniya'da 42.100 hane: pik enerji raporu pik tüketimi ~%3,8, ev enerji raporu ~%2,1, ikisi birlikte ~%6,8 düşürdü. https://pmc.ncbi.nlm.nih.gov/articles/PMC6431171
8. List, Pragidis, Price, *Toward an Understanding of the Economics of Prosumers: Evidence from a Natural Field Experiment*, NBER WP 32837, 2024. Çatı güneşi olan ~705 İsveç hanesinde raporlar haftalık tüketimi ~%9,8 düşürdü; etki bahar/yazda büyük, kışın küçük; kısmen yük kaydırma. https://nber.org/system/files/working_papers/w32837/w32837.pdf

> Yorum: Etkiler "birkaç yüzde" mertebesinde. Sunumda "devrim" yerine "ucuz ve ölçeklenir bir dürtme" çerçevesi daha inandırıcı. Bu çalışmalar ABD/İsveç; Türkiye için kanıt değil.

### Bulunamayan / doğrulanmayan
- EPDK'nın kendi tarife PDF'si: bağlantı bulundu ama erişim engelli, içeriği okunamadı; fiyatlar üç ikincil siteden ve birbiriyle tutarlı.
- Türkiye'de talep tarafı katılımı ve çok zamanlı tarife kullanım oranına dair akademik çalışma: aramada çıkan EMO/DergiPark PDF'lerinin içeriği açılıp okunmadı, bu yüzden kaynak olarak yazılmadı.
- "Fazla yenilenebilir enerji boşa gidiyor" (Türkiye'de yük atma/kısıntı miktarı): kaynak bulunamadı. Sunuma girmesin.
- IPCC AR5 katsayıları: bu çalışmada açılıp teyit edilmedi.
- Electricity Maps'in Türkiye için sağladığı veriyle karşılaştırma yapılmadı. Yapılırsa "bağımsız doğrulama" olur ama bugün için zaman yok.

### Önemli not (sunum günü)
Kaynak sayısı çok değil, ama jüri için yeterli: sunumda en çok 2 kaynak (Google carbon-aware computing + Brandon ve ark. nudge çalışması) anın. Yarışma kuralı gereği her kaynağı `docs/veri_kaynaklari.md`'ye de ekleyin (link + erişim tarihi).

## 5. Yapılacaklar listesi (14.12, 13.05'ten itibaren; teslim hedefi 15.45, 15.00'ten sonra yalnız metin)

Süreler tahmindir; roller takımın kararıdır.

**A. Veri ve doğrulama**
- [x] Veriyi 2024, 2025, 2026 ve yaz/kış için ayrı hesapla — 12 dönemin 12'sinde 11–14 (açık Zenodo verisi, `veri_kaynaklari.md`)
- [x] IPCC Annex III katsayılarını koddakilerle karşılaştır — ikincil kaynakla uyuşuyor, birincil PDF "doğrulanıyor"
- [x] EPİAŞ Şeffaflık kullanım koşullarını oku — alt bilgi: kaynak gösterilerek çoğaltılıp kullanılabilir
- [x] Cihaz kWh değerlerinin kaynağını/varsayımını yaz — `cihazlar.json` tipik değerler, kaynaksız (varsayım)
- [x] Bu belgedeki literatür kaynaklarını `veri_kaynaklari.md`'ye ekle: link + erişim tarihi
- [ ] EPDK tarife PDF'ini yarışma bilgisayarında bir kez aç ve §4 kaynak 6'daki rakamlarla karşılaştır (5 dk)

**B. Prototip**
- [ ] Arayüze üç zamanlı tarife satırı ekle (4,3755 / 6,1725 / 2,9386 TL/kWh, "4 Nis 2026, KDV hariç") (20 dk)
- [ ] Arayüzde kıyas MAE'sini göster (10 dk)
- [ ] Her TL rakamının yanına tarih etiketi koy (5 dk)
- [ ] Demo profilinde "örnek/sentetik veri" etiketi ekranda mı? (5 dk)
- [ ] GitHub Actions son koşusu yeşil mi? Değilse düzelt veya "elle güncelleme" de (5 dk)
- [ ] Demoyu YZ'siz modda çalıştır ve 60 sn ekran kaydı al; ayrı dosya olsun (15 dk)

**C. Metin ve slayt**
- [ ] "Sancaktepe / rüzgâr türbini" gibi kaynaksız ifadeleri siteden ve slayttan sil (5 dk)
- [ ] "Fazla enerji boşa gidiyor" cümlesini kullanma; "en çok bu saatlerde üretiliyor" de
- [ ] README: ortalama-vs-marjinal sınırı, "günde 1 kWh kaydırma ≈ yılda 19 kg CO₂", 2 satırlık pilot ölçüm planı, "kaydırılabilir payı ölçmedik" (15 dk)
- [x] Slayt 5'e 3 adımlı plan: okul (pano + QR) → mahalle → şehir (`docs/sunum/Yesil_Saat_Sunum.pdf` Slayt 5)
- [x] 5 slaytı yaz, PDF'e çevir (≤5 slayt): `docs/sunum/Yesil_Saat_Sunum.pdf` (kaynak: `docs/sunum/sunum.html`, 5 sayfa 16:9); salon bilgisayarında açılıp açılmadığı teslimden önce denenecek

**D. Teslim**
- [ ] README'deki `[DOLDURULACAK]` alanlarını doldur (rol tablosu)
- [ ] Prompt Book (≥5 prompt) ve YZ Kullanım Beyanı güncel
- [ ] Kodda anahtar/parola/kişisel veri yok (tara)
- [ ] Repoyu public yap; temiz klonda README komutlarını dene
- [ ] Kaptan 15.45'te teslim klasörüne yükler

**E. Prova (14.30–15.30)**
- [ ] 3 dk'lık sunumu zamanla; herkes kendi bölümünü söylesin (Ö6)
- [ ] Her üye CO₂ formülünü ve MAE'yi açıklayabilsin (Ö7)
- [ ] §2'deki 17 zor soruyu yüksek sesle cevaplayın

**F. Kılavuzun istedikleri (docs/KILAVUZ.md), durum 14.12 13.55**

Faz çıktıları
- [x] Faz 1: problem cümlesi, hedef kullanıcı, ≥3 kullanıcı hikâyesi, veri seti, Prompt Book v1
- [x] Faz 2 (12.30): veri analizi, ≥2 grafik (`analysis/cikti/`), prototip iskeleti, etiket `ara-hedef-1230`
- [x] Faz 2 (15.00): gerçek veriyi okuyan prototip yayında: https://yesilsaat.citadel3d.com (`web/`, `server/plan.mjs`, `deploy/`)
- [x] YZ planlayıcı kodda ve sitede çalışıyor (NIM, düşerse Gemini; şema doğrulama; YZ'siz de çalışır). Canlı sitede denendi.
- [x] Faz 3: en fazla 5 slayt, PDF (`docs/sunum/Yesil_Saat_Sunum.pdf`, kaynak `docs/sunum/sunum.html`; salon bilgisayarında açılıyor mu denenmeli)

Teslim paketi (kaptan yükler)
- [x] Prototip + README (kılavuz başlıkları: Teknolojiler, Örnek çıktı, Gelecek adımlar eklendi)
- [x] 5 slayt PDF (`docs/sunum/Yesil_Saat_Sunum.pdf`)
- [x] Prompt Book ≥5 önemli prompt
- [x] YZ Kullanım Beyanı: Gemini, OpenRouter, Claude Code, Antigravity ve Codex satırları ile 18 yaş üstü araçlar için mentör izni beyanı (`PROMPT_BOOK.md`) eklendi.
- [x] Veri Kaynakları Listesi (`docs/veri_kaynaklari.md`)
- [ ] İsteğe bağlı 60 sn demo kaydı (B6)
- [ ] README'de `[DOLDURULACAK]` yok, kodda anahtar/kişisel veri yok: son tarama teslimden hemen önce
- [ ] Repoyu public yap (kaptan, teslimden önce; D4)

Sunum (Ö6, Ö7)
- [ ] 3 dk sunum, roller paylaşılmış, prova (E bölümü)
- [ ] Her üye CO₂ hesabını, MAE'yi ve "YZ yalnızca metni tabloya çevirir" sınırını anlatabilsin

Kayıt masası (repoda değil, kaptan kontrol eder): müdürlük onaylı başvuru, veli izni, KVKK açık rıza, danışman öğretmen yazısı.

**Öncelik:** A1, A2, A3, B1, B5, B6 (paralel ~40 dk).

## 6. 3 Dakikalık Konuşma Metni (4 Üye Paylaşımlı — Ö6)

> **Dosya:** `docs/sunum/sunum.html` (onaylı etkileşimli HTML sunum) ve `docs/sunum/Yesil_Saat_Sunum.pdf` (5 sayfalık teslim PDF yedeği; 16:9). Toplam konuşma hedefi: **2 dk 55 sn** (3 dakikalık üst sınır için 5 sn güvenlik payı). Kişi dağılımı takım provasında değiştirilebilir; önemli olan **4 üyenin de konuşmasıdır (Ö6)**.

### Slayt 1 · Problem, Depolama Kısıtı ve Önemi (0.00 – 0.35 · 35 sn) — *Konuşmacı 1 (Emir Selahattin · Uygulama ve Fikir)*
> "Merhaba, biz İstanbul Atatürk Fen Lisesi'nden **A-Eye** takımıyız. Projemiz **Yeşil Saat** çoğu kişinin fark etmediği bir fiziksel gerçeğe dayanıyor: **elektrik su gibi depoda bekletilemez; şebekede üretilen her kilovatsaat aynı saniyede tüketilmek zorundadır.** Türkiye'nin saatlik ~40 bin megavatsaatlik yükünü öğleden akşama saklayacak dev bataryalar milyarlarca dolarlık yatırım gerektirir ve mevcut depolama kapasitesi çok sınırlıdır. Bu yüzden öğlen güneş zirvedeyken üretilen temiz elektrik o anda kullanılmazsa akşama aktarılamaz; akşam herkes eve döndüğünde ise güneş sıfırlanır, açığı doğal gaz ve kömür kapatır, toptan fiyat **2,3 katına** fırlar. Tek zamanlı faturada her saat aynı göründüğü için vatandaş bunu fark etmez. Biz **COP31 35x35** ve **2053 net sıfır** hedefleriyle uyumlu en ucuz sanal bataryayı, yani esnek tüketimi doğru saate kaydırmayı sunuyoruz."

### Slayt 2 · Gerçek Veri ve Ana Bulgu (0.35 – 1.15 · 40 sn) — *Konuşmacı 2 (Hasan Emir · Sunum Hazırlığı)*
> "EPİAŞ Şeffaflık Platformu'ndan **2024–2026 dönemine ait 24 bin 840 saatlik** lisanslı ve lisanssız gerçek üretim verisiyle toptan fiyatları analiz ettik ve IPCC yaşam döngüsü katsayılarıyla saatlik karbon yoğunluğunu hesapladık. Ana bulgumuz çok net: **en ucuz saat ile en yeşil saat örtüşüyor.** Saat **12.00** hem **323 gram CO₂/kWh** ile en temiz hem de **1.357 TL/MWh** ile toptanda en ucuz saatken; akşam **20.00**'de karbon yoğunluğu **377 grama**, toptan fiyat ise **3.118 TL'ye (2,3 katına)** çıkıyor. Bu bulgu üç yılın tamamında ve dört mevsimin hepsinde sabit. İlk incelediğimiz Kaggle setinde lisanssız güneş eksik olduğu için akşam yeşil görünüyordu; Ember toplamlarıyla çapraz doğrulayıp bu hatayı yakaladık ve lisanssız güneşi ekleyerek gerçek tabloyu ortaya çıkardık."

### Slayt 3 · Çalışan Prototip ve Sorumlu YZ (1.15 – 2.00 · 45 sn) — *Konuşmacı 3 (Yağız Eren · Web Sitesi)*
> "Canlı yayındaki **yesilsaat.citadel3d.com** sitemiz doğrudan bu `data.json` çıktısını okuyor ve üç sekmeden oluşuyor. **Evim** sekmesinde hiçbir kişisel veri ya da adres toplamadan kullanıcının esnek cihaz profilini çıkarıyoruz. **Yeşil saatler** sekmesinde 24 saatlik CO₂ renk kadranını ve yarının tahminini sunuyoruz. **Planlayıcı** sekmesinde ise 8 basamaklı sorumlu yapay zekâ zincirimiz var: kullanıcı rutinini doğal dille yazıyor; NIM ve Gemini modelleri metni yalnızca şemalı JSON'a çeviriyor. **Hiçbir sayıyı yapay zekâ üretmiyor**; tüm CO₂ ve fiyat hesabını kural tabanlı kodumuz yapıyor ve sistem yapay zekâ kapalıyken de yüzde yüz çalışıyor. Yalnızca **1 kWh'lik** bir işi **19.00'dan 12.00'ye** kaydırmak **52 gram daha düşük karbon yoğunluğu**, toptan piyasada **1,73 TL**, üç zamanlı mesken tarifesinde ise **yaklaşık 1,80 TL** fark sağlıyor."

### Slayt 4 · Doğrulama ve Dürüst Sınırlar (2.00 – 2.28 · 28 sn) — *Konuşmacı 4 (Muhammed Enes · Takım Kaptanı, Veri Setleri)*
> "Tahmin modelimizi 'dünkü aynı saat' kıyasıyla sınadık ve sonucu dürüstçe raporluyoruz: **son 365 günde** modelimiz MAE'de kıyastan iyi (**23,7'ye karşı 24,6**); **son 28 günde** mutlak hatası kıyastan yüksek (**30,4'e karşı 26,5**). Ancak ürünümüzün asıl görevi günün **en yeşil 4 saatini doğru sıralamak** ve modelimiz yeşil saat isabetinde her iki pencerede de üstün (**%84'e karşı %73**). Sınırlarımız da açık: ortalama yoğunluk kullandığımız için kesin 'kaçınılan emisyon' yerine 'daha yeşil saat' diyoruz; ayrıca üç zamanlı tarifede en ucuz dilim olan gecenin **416 gramla** aslında en kirli dilim olduğunu gösteriyoruz."

### Slayt 5 · Etki, Kazan-Kazan Teşvik Önerisi ve Kapanış (2.28 – 2.55 · 27 sn) — *Konuşmacı 4 (Muhammed Enes · Kaptan)*
> "Günde yalnızca 1 kWh kaydıran bir ev yılda **~19 kg CO₂**, üç zamanlı tarifedeyse **~656 TL** avantaj sağlıyor. Tek zamanlı tarifedeki vatandaşları da kapsamak için **kazan-kazan bir politika önerimiz** var: pikten öğleye kayan yük kamuyu pahalı pik santral maliyetinden kurtardığı için, kamu örneğin **5 TL tasarruf** sağladığında bunun **1–2 TL'sini 'Yeşil Teşvik Primi'** olarak uygulamadaki **Yeşil Bakiye** cüzdanına aktarabilir — böylece hem devlet net kârda kalır hem vatandaş kazanır. Sıfır maliyetli otomatik altyapımızla önce **2 haftalık okul QR pilotunu**, ardından **mahalle ve şehir** ölçeğini başlatmaya hazırız. Dinlediğiniz için teşekkür ederiz, sorularınızı bekliyoruz."

### Jüri Soruları İçin Her Üyenin Bilmesi Gereken 3 Kısa Kart (Ö7)
1. **CO₂ Yoğunluğu Formülü:** `Saatlik g CO₂/kWh = Σ(kaynak üretimi MWh × IPCC yaşam döngüsü katsayısı) ÷ toplam üretim MWh`.
2. **MAE ve Yeşil Saat İsabeti:** MAE saatlik tahmin ile gerçekleşen değer arasındaki ortalama mutlak farktır (g/kWh). Yeşil saat isabeti ise modelin önerdiği en temiz 4 saatin gerçekleşen en temiz 4 saatle yüzde kaç örtüştüğüdür (son 28 günde **%83,9**).
3. **Sorumlu YZ Sınırı:** YZ hiçbir aritmetik ya da tahmin yapmaz; yalnızca serbest Türkçe cümleyi doğrulanmış cihaz/saat JSON'ına çevirir ve kodun hesapladığı tabloyu özetler (farklı sayı uyduran model otomatik reddedilir).

# Hackathon Kılavuzu (organizatörün kılavuzu, MCP v1.3.4)

> Kaynak: https://iklim-hack-cop31.masterfabric.co/kilavuz · `tools/iklim-hackathon-mcp.mjs` içinden otomatik çıkarıldı.
> **Şartname ile çelişen yerlerde şartname geçerlidir:** bkz. [YARISMA_REHBERI.md](YARISMA_REHBERI.md) → "Şartname ile kılavuz arasındaki farklar".

---

## İklim Verisinden Akıllı Çözümlere · Öğrenci Hackathonu

İstanbul İl Millî Eğitim Müdürlüğü'nün COP31 Antalya Eylem Gündemi temalı lise öğrenci hackathonu. 14 Aralık 2026, İstinye Üniversitesi Topkapı Yerleşkesi: açık iklim verisi ve yapay zekâ ile 5 saatte prototip.

- **Tarih ve yer:** 14 Aralık 2026, İstinye Üniversitesi (Topkapı Yerleşkesi Öğrenci Kongre Merkezi); program 09.00–17.45.
- **Katılımcılar:** Lise (hazırlık, 9–12. sınıf) öğrencilerinden oluşan takımlar; başvuru kurumsaldır ve okul müdürlüğü onayıyla yapılır.
- **Kontenjan:** 15 takım; okul başına en fazla 2 takım.
- **Konu:** COP31 Eylem Gündeminin 10 resmî temasından seçilen 4+ tematik alan (etkinlik günü ekstra temalar eklenebilir); senaryo ve Görev Kartı etkinlik günü açıklanır.
- **Veri ve araçlar:** Açık veri veya önceden hazırlanmış CSV; yapay zekâ araçları serbest ve teşvik edilir, kullanım beyan edilir. Geliştirmede TypeScript ve Python kullanılır.
- **Teslimat:** Prototip, en fazla 5 slaytlık PDF, Prompt Book ve YZ Kullanım Beyanı, Veri Kaynakları Listesi, kısa README; kesin teslim 16.00.
- **Değerlendirme:** 6 kişilik jüri; 7 ölçüt, 1–5 puan, uç değerler atılarak ortalama.

**Web:** https://iklim-hack-cop31.masterfabric.co

### Önemli tarihler
- **Şartnamenin okullara duyurulması:** 9–15 Kasım 2026
- **Başvuruların açılması:** 12 Kasım 2026
- **Son başvuru:** 4 Aralık 2026
- **Takım üyesi değişikliği için son gün:** 10 Aralık 2026
- **Etkinlik günü ve sonuçların resmî ilanı:** 14 Aralık 2026

### Ödüller
- **Birinci:** Takıma tablet
- **İkinci:** Takıma akıllı saat
- **Üçüncü:** Takıma kulaklık

---

## Gün akışı

- **09.00–09.30** (30 dk) Karşılama ve kayıt: takım kaydı, belge kontrolü, yaka kartı ve masalara yerleşme
- **09.30–10.00** (30 dk) Açılış konuşmaları, yarışma brifingi, Görev Kartları ve veri altyapısı demosu
- **10.00–11.00** (60 dk) Yarışma, Faz 1: tematik alan problemi analizi, iklim veri setlerinin keşfi ve Prompt Book başlangıcı
- **11.00–12.30** (90 dk) Yarışma, Faz 2a: iklim verisinin analizi, grafikler ve prototip iskeleti (≈11.45 mentör ara kontrolü)
- **12.30–13.30** (60 dk) Öğle yemeği (yarışma süresi durur, çalışma alanı kapalı)
- **13.30–15.00** (90 dk) Yarışma, Faz 2b: akıllı çözüm prototipinin geliştirilmesi ve test
- **15.00–16.00** (60 dk) Yarışma, Faz 3: ürünleştirme, Prompt Book'un tamamlanması ve sunum hazırlığı (16.00 kesin teslim)
- **16.00–16.15** (15 dk) Teslim kontrolü ve sunum salonlarına geçiş
- **16.15–17.00** (45 dk) Sunumlar ve jüri değerlendirmesi (2 salon, salon başına 7–8 takım; 3 dk sunum + 2 dk soru-cevap)
- **17.00–17.20** (20 dk) Jüri müzakeresi, proje galerisi ve ikram
- **17.20–17.45** (25 dk) Ödül töreni ve kapanış

Net yarışma süresi 300 dk. Kesin teslim 16.00. Güncel akış: https://iklim-hack-cop31.masterfabric.co/akis

---

## Fazlar

### Faz 1 · 60 dk
**Problem analizi, veri keşfi, Prompt Book**

Çıktı: Problem cümlesi, hedef kullanıcı, en az 3 kullanıcı hikâyesi, seçilen veri seti(leri), Prompt Book v1

### Faz 2 · 180 dk (90 + 90)
**Veri analizi ve prototip geliştirme**

Çıktı: 12.30'da: veri analizi, en az 2 grafik, prototip iskeleti. 15.00'da: gerçek veriyi okuyan, test edilmiş ve Minimum Başarı Çıktısını karşılayan prototip

### Faz 3 · 60 dk
**Ürünleştirme ve sunum hazırlığı**

Çıktı: En fazla 5 slayt (PDF), Prompt Book ve YZ Kullanım Beyanı, Veri Kaynakları Listesi, kısa README; 16.00'da kesin teslim

---

## Tematik alanlar (4+)

- **TA-1** Temiz Enerji Dönüşümü
- **TA-2** Sıfır Atık
- **TA-3** İklime Dirençli Şehirler
- **TA-4** Gıda Güvenliği

Etkinlik günü açılışta ekstra temalar ve Görev Kartları açıklanabilir.

### COP31 bağlamı
- **Elektrifikasyon (35x35):** 2035'e kadar %35 elektrifikasyon hedefi; dünya ekonomisinin yaklaşık yarısını temsil eden ülkeler destekledi. IEA'ya göre küresel oran %23'ten %33'ün üzerine çıkabilir.
- **Adil geçiş:** BAE Adil Geçiş Çalışma Programı üç yıl daha sürecek; adil geçiş mekanizmasının aşamalı işletilmesi için karar COP32'de bekleniyor.
- **Uyum:** 59 Belém Uyum Göstergesi işletmeye alındı; gösterge metodolojisi için görev gücü kuruldu; Bakü Uyum Yol Haritası (2026–2028) pekiştirildi.
- **İklim finansmanı:** İklim Finansmanı Çalışma Programı ilerledi; uyum finansmanı artırılacak, Uyum Fonu yalnızca Paris Anlaşması'na hizmet edecek.
- **Şeffaflık:** Birçok ülke, ikinci İki Yıllık Şeffaflık Raporlarını (BTR) 31 Aralık 2026'ya kadar sunmayı taahhüt etti.
- **Doğa ve ormanlar:** Tropikal Ormanlar Daima Fonu için ilk sponsor taahhütleri 8,3 milyar USD; 2030'a kadar 30 milyon hektar turbalık restorasyonu hedefi.
- **Şehirler ve sağlık:** 69 şehir (yaklaşık 270 milyon kişi) "Yıllık Eylem Teklifi"ne katıldı; 20 iklim ve sağlık programına 225 milyon USD'nin üzerinde kaynak.
- **Tıkanan konular:** Azaltım Çalışma Programı, tepki tedbirleri ve GEF taslakları kabul edilmedi (ENB).

---

## Veri setleri

### TA-1 Temiz Enerji Dönüşümü
- **Hourly energy data, Türkiye 2018-2023** (Kaggle): Türkiye geneli saatlik tüketim, üretim türüne göre üretim ve fiyat; 2018–2023, tek CSV (~8,5 MB)
- **Electrical Power Demand In Turkey** (Kaggle): EPİAŞ kaynaklı saatlik üretim (doğal gaz, jeotermal, güneş vb.) ve talep; 2020–2022
- **Hourly Power Consumption of Turkey (2016-2020)** (Kaggle): Resmî saatlik elektrik tüketimi (MWh)

### TA-2 Sıfır Atık
- **Garbage Classification** (Kaggle): 7 sınıfta 4.133 atık görüntüsü; 5 saatlik süre için küçük ve kullanışlı
- **Garbage Dataset** (Kaggle): 10 sınıfta çöp görüntüleri; geri dönüşüm ve atık ayrıştırma projeleri için
- **Waste Classification Dataset** (Kaggle): 30.000+ görüntü; tehlikeli, geri dönüştürülemez, organik, geri dönüştürülebilir
- **CNN: Waste Classification** (Kaggle): 24.705 görüntü, organik ve geri dönüştürülebilir (~220 MB)

### TA-3 İklime Dirençli Şehirler
- **Marmara Air Quality Data 2024 – Istanbul Kandilli** (Kaggle): Kandilli istasyonundan 2024 yılı PM10, SO2, NO2, NOx, NO ölçümleri
- **Weather in Istanbul** (Kaggle): İstanbul için sıcaklık, hissedilen sıcaklık, nem, yağış vb.
- **Urban Heat Island (UHI) Monitoring Dataset** (Kaggle): Kentsel ısı adası; sıcaklık ve arazi örtüsü. Gerçek mi sentetik mi olduğu doğrulanmalı
- **UrbanAirNet** (Kaggle): İstasyon bazlı saatlik kirletici (PM2.5, PM10, NO2 vb.) ve meteoroloji verisi

### TA-4 Gıda Güvenliği
- **Crop statistics FAO – All countries** (Kaggle): FAOSTAT'tan 173 ürün için ekili alan, üretim ve verim; ülkeye göre süzülebilir
- **Crop Yield Prediction Dataset** (Kaggle): FAO verim ve pestisit, Dünya Bankası yağış ve sıcaklık; Türkiye kapsamı kontrol edilmeli
- **Global Food Security & Nutrition Index 2015–2025** (Kaggle): 105 ülke, 1.155 kayıt; gıda güvenliği, tahıl verimi, su stresi, israf, iklim kırılganlığı; Türkiye dahil

### Hugging Face (metin ve katalog)
- **GovDataHub/climate-energy-open-datasets** (Hugging Face): Devlet açık veri portallarındaki iklim ve enerji veri kümelerinin kataloğu; lisans alanı içerir
- **GIZ/sector_data** (Hugging Face): İklim politika belgelerinden metinler ve sektör etiketleri; sınıflandırma ve özetleme
- **tdiggelm/climate_fever** (Hugging Face): İklim iddiaları ve kanıt cümleleri (destekler/çürütür), İngilizce; bilgi doğrulama aracı

### Veri kuralları
- **Hesap ve indirme:** Kaggle indirmeleri genellikle hesap ister; organizatörler seçilen veri setlerini önceden indirip ortak klasörde sunar.
- **Lisans:** Her veri setinin lisansına bakılır; Veri Kaynakları Listesi'ne bağlantı, indirme tarihi ve lisans yazılır.
- **Sentetik veri:** Yapay zekâ veya simülasyonla üretilmiş veriler “örnek/sentetik veri” diye etiketlenir, gerçek ölçüm gibi sunulmaz.
- **Boyut:** 5 saatlik süre için küçük ve temiz dosyalar seçilir (ör. 7,88 GB'lık veya terabayt ölçekli setler uygun değil).
- **Kapsam:** Atık setleri görüntü içerir ve Türkiye'ye özgü değildir; Türkiye verisi için enerji, hava kalitesi ve FAO tarım verileri daha uygundur.

---

## Yapay zekâ kuralları

- **OpenCode ve açık/ücretsiz modeller:** Şartname araç türünü sınırlamadığı için OpenCode ve açık, ücretsiz dil modelleri kullanılabilir; kurulum ve model erişimi etkinlikten önce denenmelidir.
- **Beyan:** Kullanılan her araç, aşama ve amaç YZ Kullanım Beyanı'nda yazılır; beyan edilmeyen kullanım akademik dürüstlük ihlalidir.
- **Prompt Book:** En az 5 önemli prompt; her kayıtta araç, amaç, prompt metni, çıktı özeti ve çıktının nasıl doğrulandığı ya da neden değiştirildiği bulunur.
- **Önceden hazırlanmış çalışma yasağı:** Açılış oturumundan önce yazılmış kod, tasarım, sunum veya prototip kullanılamaz; Düzenleyen Kurumun şablonları, herkese açık kütüphaneler ve açık veri setleri hariçtir.
- **Kişisel veri yasağı:** Yapay zekâ araçlarına ad-soyad, T.C. kimlik no, telefon, adres, fotoğraf, ses kaydı veya sağlık bilgisi girilmez; gerekirse kurgusal veri kullanılır ve belirtilir.
- **Veri dürüstlüğü:** Yapay zekâ ile üretilmiş sentetik ya da tahmini veri gerçek ölçüm gibi sunulamaz; “örnek/sentetik veri” diye etiketlenir.
- **Görsel üretimi:** Gerçek kişilerin, özellikle 18 yaş altı bireylerin yüz, ses veya benzerliği kullanılamaz; telifli marka ve karakterler taklit edilemez.
- **Araç yaş sınırları:** Aracın yaş sınırını karşılamayan öğrenciler yapay zekâyı yalnızca Düzenleyen Kurumun sağladığı yöntemle ve öğretmen gözetiminde kullanır.
- **Dış yardım yasağı:** Danışman öğretmen, veli ve başka takım üyeleri dahil kimse takım adına kod, tasarım veya sunum üretemez; mentörler yalnızca yöntem ve süreç konusunda rehberlik eder.
- **İhlal:** Yürütme Kurulu uyarı verebilir, ilgili ölçütü 1 puanla değerlendirebilir veya takımı derece/ödül dışında bırakabilir.

### Diller ve araçlar
- **Python:** Veri temizleme, analiz, grafikler, kod defteri · pandas, matplotlib veya plotly, Jupyter; hızlı arayüz için Streamlit veya Gradio
- **TypeScript:** Tek ekranlı web arayüzü, etkileşimli pano · Node.js, Vite, bir grafik kütüphanesi (örn. Chart.js)

### README istemi

```
Bu klasördeki projeyi incele ve kök dizine Türkçe bir README.md taslağı yaz.

Proje bağlamı:
- Etkinlik: "İklim Verisinden Akıllı Çözümlere" Öğrenci Hackathonu, 14 Aralık 2026
- Takım adı: [TAKIM ADI]
- Okul: [OKUL ADI]
- Tematik alan: [TA-1 / TA-2 / TA-3 / TA-4]
- Görev Kartı: [GÖREV KARTI ADI]

README şu başlıkları sırayla içersin:
1. Proje adı ve tek cümlelik özet
2. Problem: hangi iklim sorununu çözüyor, kimin için?
3. Çözüm: ne yapıyor, nasıl çalışıyor? (kısa ve anlaşılır)
4. Kullanılan veri: kaynak adı, bağlantısı, lisansı (Kaggle / Hugging Face / diğer)
5. Teknolojiler: TypeScript ve/veya Python, kullanılan kütüphaneler
6. Kurulum ve çalıştırma: kopyalanıp çalıştırılabilir komutlar
7. Örnek çıktı veya ekran görüntüsü için yer tutucu
8. Yapay zekâ kullanımı: hangi araç ve model, hangi iş için kullanıldı
9. Sınırlılıklar ve gelecek adımlar
10. Takım üyeleri (yalnızca ad ve rol) ve lisans

Kurallar:
- Koda ve dosyalara bakarak yaz; olmayan bir özelliği yazma.
- Bilmediğin veya koddan anlaşılmayan yerleri [DOLDURULACAK] olarak bırak.
- Kişisel veri (telefon, e-posta, adres, TC kimlik no), parola, API anahtarı ve token yazma.
- Öğrenci seviyesinde, sade bir dil kullan; en fazla bir sayfa olsun.
```

---

## Değerlendirme

- **Ö1 Problem ve COP31 uyumu** (%15): Problem cümlesi, hedef kullanıcı ve Eylem Gündemi teması net mi
- **Ö2 Veri kullanımı ve analiz** (%20): Veri doğru okunmuş mu, grafikler ve sonuçlar veriden mi çıkıyor
- **Ö3 Çalışan prototip** (%20): Minimum Başarı Çıktısı karşılanmış mı, gerçek veriyi okuyor mu
- **Ö4 Etki ve uygulanabilirlik** (%20): Okul, mahalle veya şehir ölçeğinde gerçekten kullanılabilir mi
- **Ö5 Yaratıcılık** (%10): Yaklaşım özgün mü
- **Ö6 Sunum ve anlatım** (%10): 3 dakikada net anlatılmış mı, roller paylaşılmış mı, sorulara cevap verilmiş mi
- **Ö7 Sorumlu YZ kullanımı** (%5): Prompt Book ve beyan eksiksiz mi, çıktılar doğrulanmış mı

### Puan ölçeği
- 1: Yok veya kural ihlali
- 2: Zayıf, önemli eksikler var
- 3: Yeterli, beklenen asgari düzey
- 4: İyi, eksikleri küçük
- 5: Çok iyi, örnek gösterilebilir

### Puantaj akışı
- **Kalibrasyon:** Etkinlikten önce jüri kalibrasyon toplantısı; 1–5 ölçeği örnek sunumlarla netleştirilir.
- **Teslim kontrolü (16.00–16.15):** Teslim paketinin tam olduğu kontrol edilir, sunum sırası ilan edilir.
- **Sunum ve puanlama:** Her takım 3 dk sunar, 2 dk soru alır; 6 jüri üyesi birbirini görmeden puanlar.
- **İhlal ve çıkar çatışması:** İhlal kararlı ölçüt tüm jüri için 1 sayılır; çıkar çatışması olan jüri ilgili takımı boş bırakır.
- **Sıralama ve eşitlik:** Takımlar puana göre sıralanır; eşitlikte sırasıyla Ö4, Ö2, Ö3 ortalaması yüksek olan öne geçer.
- **Jüri müzakeresi (17.00–17.20):** Jüri sıralamayı ve tutanağı onaylar.
- **İlan (16.50):** Sonuçlar ödül töreninde ve resmî yazıyla ilan edilir.
- **İtiraz:** İlandan sonra 1 iş günü içinde danışman öğretmen yazılı itiraz edebilir; yalnızca maddi hata, hatalı hesap veya tutanağa yanlış aktarma gerekçesi kabul edilir.

---

## Kontrol listeleri

### Ön kurulum
- [ ] VS Code kurulu ve açılıyor
- [ ] Node.js ve TypeScript kurulu; küçük bir TypeScript dosyası derlenip çalışıyor
- [ ] Python kurulu; küçük bir betik çalışıyor ve pip ile paket kurulabiliyor
- [ ] OpenCode kurulu ve belirlenen ücretsiz modelle yanıt veriyor
- [ ] Diğer izin verilen yapay zekâ araçlarına erişim denendi
- [ ] Önceden hazırlanan örnek veri dosyası (CSV) açılıp okunabiliyor
- [ ] Okul ağındaki kısıtlamalar (paket kurulumu, model erişimi) önceden denendi

### Belgeler (kayıt masası)
- [ ] Okul müdürlüğü onaylı başvuru formu
- [ ] Veli İzin ve Muvafakatnamesi (her öğrenci, ıslak imzalı)
- [ ] KVKK Aydınlatma Metni ve Açık Rıza Beyanı
- [ ] Danışman öğretmen görevlendirme/izin yazısı

### Teslimat (kesin teslim 16.00)
- [ ] Prototip ve kısa README (GitHub'a yüklendi)
- [ ] Sunum: en fazla 5 slayt, PDF
- [ ] Prompt Book: en az 5 önemli prompt
- [ ] YZ Kullanım Beyanı
- [ ] Veri Kaynakları Listesi
- [ ] İsteğe bağlı: en fazla 60 saniyelik demo ekran kaydı
- [ ] README'de [DOLDURULACAK] alanı kalmadı; kodda parola/API anahtarı ve kişisel veri yok

---

## Roller
- **Problem sahibi:** Görev Kartındaki problemi takımın kendi cümlesiyle tanımlar
- **Veri sorumlusu:** Veri paketini inceler, temizler, grafikleştirir
- **Yapay zekâ ve yazılım:** Yapay zekâ araçlarıyla prototipi geliştirir, Prompt Book'u tutar
- **Tasarım ve anlatım:** Arayüzü, sunumu ve README'yi hazırlar

### Davranış kuralları
- **Davranış ve güvenlik:** Zorbalık, ayrımcılık, hakaret ve taciz yasaktır. Başka takımların çalışmasına izinsiz erişmek, kopyalamak veya zarar vermek yasaktır. Etkinlik alanında sponsor reklamı veya ticari tanıtım yapılamaz. Alana yaka kartıyla girilir.
- **Danışman öğretmen:** 09.00–17.45 arasında alanda bulunur; takım adına kod, tasarım veya sunum üretemez, doğrudan teknik müdahalede bulunamaz.
- **Fikrî mülkiyet:** Çalışmaların hakları takım üyelerine aittir. Düzenleyen Kurum çalışmaları ticari amaç gütmeden, takım ve okul adını belirterek eğitim ve tanıtım için kullanabilir.
- **Görüntü ve kişisel veriler:** 18 yaş altı öğrencilerin görüntü ve sesi yalnızca veli açık rızasıyla kullanılır; rıza vermemek katılıma engel değildir. Prototiplerde gerçek kişilere ait veri toplanmaz; T.C. kimlik numarası işlenmez.

### Süreçler
#### Başvuru ve belge akışı
1. Okul müdürlüğü onaylı başvuru formunu gönderir (en geç 4 Aralık 2026)
2. Kabul ilanı yayımlanır
3. Okulda Veli İzin ve Muvafakatnamesi ile KVKK metni imzalatılır
4. Onaylı liste ilanda belirtilen tarihe kadar gönderilir
5. Etkinlik günü kayıt masasında belgeler kontrol edilir

#### Tematik alan atama akışı
1. Takım iki tercih bildirir
2. 1. tercih dolu değilse takım 1. tercihe atanır
3. 1. tercih doluysa 2. tercih kontrol edilir; boşsa oraya atanır
4. İkisi de doluysa Yürütme Kurulu uygun alana atar (talep fazlaysa kura)
5. Görev Kartı 09.30 açılışta verilir

#### Kurum ön kurulum akışı
1. Kurum kaydı ve sorumlu kişi belirlenir
2. VS Code kurulur
3. TypeScript ve Python kurulur
4. OpenCode ve diğer YZ araçları kurulur
5. Kurulum testi yapılır; başarısızsa eksik giderilir ve test tekrarlanır
6. Kurum yarışmaya hazır sayılır

#### Yapay zekâ kullanım akışı
1. Takım YZ aracına istemini yazar
2. İstem ve çıktı Prompt Book'a kaydedilir
3. Çıktı doğrulanır (veri, kaynak, kod çalışıyor mu)
4. Kullanım YZ Kullanım Beyanı'na işlenir
5. Prompt Book ve Beyan teslim paketine eklenir

#### Jüri puantaj akışı
1. Her jüri 7 ölçütü 1–5 arası puanlar
2. Jüri toplamı hesaplanır: Tj = Σ(ağırlık × puan) ÷ 5 (20–100)
3. 6 jüri toplamında en yüksek ve en düşük atılır
4. Kalan 4 toplamın ortalaması takım puanı olur (çıkar çatışması varsa kalan 5 jürinin ortalaması)
5. Eşitlikte Ö4, Ö2, Ö3 sırasıyla bakılır
6. Yürütme Kurulu onaylar, sonuçlar ilan edilir

---

## İletişim

- Kurum: İstanbul İl Millî Eğitim Müdürlüğü
- Telefon: (0212) 384 34 00
- E-posta: gencarge034@gmail.com
- Adres: Binbirdirek M. İmran Öktem C. No:1 Eski Adliye Binası, Sultanahmet/Fatih/İstanbul

# Yeşil Saat · Proje Bağlamı

> Bu dosya projenin **fikri, verisi, mimarisi ve kararları** içindir. Yarışma kuralları ve saatler: [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md). Ajan kuralları: [AGENTS.md](AGENTS.md). `CLAUDE.md` bu dosyayı otomatik içe aktarır; repoyu açan her Claude bunu okur.
>
> Durum: **taslak (Faz 2a, 14.12.2026)**. Takım onayladıkça güncellenir. Çelişki olursa takıma sor, sessizce silme.

## 1. Tema

**TA-1 Temiz Enerji Dönüşümü** · COP31 Eylem Gündemi: Temiz Enerji ve Elektrifikasyon (35x35: 2035'e kadar %35 elektrifikasyon).

## 2. Fikir: "Elektrik para gibi"

Elektriğin hangi kaynaktan geldiği gün içinde saat saat değişir. Güneşli öğlen ya da rüzgârlı gece saatlerinde şebekedeki elektriğin büyük kısmı yenilenebilirdir ("yeşil saat"); akşam pik saatlerinde ise doğal gaz ve kömür payı artar. Para gibi düşün: aynı kWh'yi **doğru saatte** harcarsan hem daha az CO₂ salarsın hem de çoğu zaman daha ucuza gelir.

- **Veri bulgusu (14.12, Kaggle 2023):** en ucuz saat ile en düşük CO₂ saati aynı değil (§12). Ürünün ana mesajı bu çelişki; aşağıdaki "öğlen/rüzgârlı gece yeşil, akşam fosil" varsayımı bu veride doğrulanmadı.
- **Ne yapar:** Türkiye'nin saatlik üretim verisinden her saatin yeşillik oranını ve tahmini CO₂ yoğunluğunu (g CO₂/kWh) hesaplar; yarın için "yeşil saatleri" önerir.
- **Kullanıcıya ne söyler:** "Çamaşır makinesini 19.00 yerine 13.00'te çalıştırırsan ~X g CO₂ ve ~Y TL tasarruf" (X, Y veriden hesaplanır).
- **Davranış değişimi (oyunlaştırma):** yeşil saatte yapılan iş için puan, seri (streak) ve rozet. Okul/sınıf ölçeğinde toplam tasarruf panosu.
- **Ayrıntılar:** Problem ve kullanıcı hikâyeleri §10, alışkanlıkları dinleyen YZ asistanı §11, doğrulanacak iddialar §12.
- **Hedef kullanıcı (öneri):** okul ve ev; ilk kullanıcı lise öğrencisi ve ailesi, ikinci kullanıcı okul yönetimi (laboratuvar, şarj, klima zamanlaması).

## 3. Veri

| Veri | İçerik | Not |
|------|--------|-----|
| Hourly energy data, Türkiye 2018-2023 (Kaggle) | Saatlik tüketim, kaynak türüne göre üretim, fiyat (PTF) | Ana veri. Organizatör ortak klasöründe olabilir |
| EPİAŞ Şeffaflık Platformu | Saatlik gerçek zamanlı üretim, PTF | Canlıya alma için kaynak. Kullanım koşulları kontrol edilecek |
| IPCC AR5 (WG3, Annex III) yaşam döngüsü emisyon katsayıları | g CO₂-eşd/kWh, medyan: kömür 820, doğal gaz 490, biyokütle 230, güneş 41–48, jeotermal 38, hidro 24, nükleer 12, rüzgâr 11–12 | Kaynak tabloda doğrulanıp `docs/veri_kaynaklari.md`'ye yazılacak |

**Kurallar**
- **Hane bazlı tüketim verisi YOK.** Gerçek kişiye ait veri toplanmaz, uydurulmaz.
- Ev tüketimi gerekirse: kullanıcının kendi girdiği cihaz/süre ya da **"örnek/sentetik veri"** etiketli örnek profiller.
- Her sayının kaynağı, linki, indirme tarihi ve lisansı `docs/veri_kaynaklari.md`'de.

## 4. Hesap mantığı (Minimum Başarı Çıktısı'nın "kural/hesap" kısmı)

1. Saat başına yeşillik oranı = (güneş + rüzgâr + hidro + jeotermal + biyokütle) ÷ toplam üretim.
2. Saat başına CO₂ yoğunluğu = Σ(kaynak üretimi × katsayı) ÷ toplam üretim.
3. **Yeşil saat** = günün en düşük CO₂ yoğunluklu N saati (veya eşik altı).
4. Tasarruf = cihaz kWh × (seçilen saat yoğunluğu − önerilen saat yoğunluğu); TL için aynı hesap PTF ile.
5. Yarın tahmini (basit, açıklanabilir): aynı saat + aynı haftanın günü için son 4 haftanın ortalaması.

## 5. Doğrulama (jüri bunu soracak)

- Verinin **son 2–4 haftası test** olarak ayrılır, tahmin yalnızca önceki veriden yapılır.
- Ölçüt: **MAE** (CO₂ yoğunluğu, g/kWh) ve "yeşil saat isabeti" (önerilen saatlerin gerçekten en yeşil saatler arasında olma oranı).
- Basit bir kıyas (baseline): "dünkü aynı saat". Model bundan iyi değilse açıkça söylenir.
- **Sonuç (Kaggle 2018-2023, son 28 gün):** §4.5 tahmini kıyastan **iyi değil** (MAE 35,5 / 32,2 g/kWh; isabet 0,375 / 0,321).
- Sonuç sayıları sunuma ve README'ye girer; uydurulmaz, çalıştırılmadıysa "doğrulanmadı" yazılır.

## 6. Mimari

Genel yapı: [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md) §5. Bu projeye özel hâli:

```
analysis/                 Python (pandas, matplotlib/plotly)
  temizle.py              CSV okur, eksikleri atar, saatlik tabloya çevirir
  hesapla.py              yeşillik, CO2 yoğunluğu, yeşil saatler, test/MAE
  → web/public/data.json  arayüzün okuduğu tek dosya
web/                      TypeScript + Vite + Chart.js
  tek ekran: bugünün saatlik CO2 grafiği, yeşil saat önerisi, cihaz tasarruf hesabı, puan/rozet
```

- Sunucu yok: statik site, **GitHub Pages** veya Netlify ile yayın.
- Canlıya alma hikâyesi: günlük zamanlanmış iş (GitHub Actions cron) EPİAŞ verisini çekip `data.json`'ı yeniler.
- README komutları: `pip install -r requirements.txt` · `python analysis/hesapla.py` · `cd web && npm install && npm run dev`.

## 7. Jüri odağı

Jüri ağırlıklı olarak bilişim/YZ uzmanı. Puanı şunlar getirir:
1. **Veri:** doğru okunmuş, temizlenmiş, ≥2 grafik veriden geliyor.
2. **Doğrulama:** test ayrımı + MAE + baseline kıyası.
3. **Demo:** gerçek veriyi okuyan, çalışan tek ekran.
4. **Güvenlik/KVKK:** kişisel veri yok, anahtar yok, sentetik etiketli.
5. **Etki:** okul/ev ölçeğinde somut CO₂ ve TL tasarrufu, maliyet ≈ 0, ölçeklenir.

## 8. Rol önerisi (ONAYLANMADI, öneri)

| Rol | Öneri |
|-----|-------|
| Problem sahibi | Hasan Emir |
| Veri sorumlusu | Yağız Eren |
| YZ ve yazılım | Enes (repo da onda) |
| Tasarım ve anlatım | Emir |

Kesin eşleşme README "Ekip" tablosuna yazılır.

## 9. Açık sorular

- [ ] Görev Kartı'ndaki hedef kullanıcı ve özel kısıt bu fikre uyuyor mu?
- [x] Fiyat (PTF) sütunu var mı? Kaggle 2018-2023 dosyasında var (TRY, USD, EUR / MWh).
- [ ] Ortak klasördeki veri paketi hangisi?
- [ ] Ürün adı kesin mi: "Yeşil Saat" mi, "GreenHour" mı? (Türkçe arayüz için Yeşil Saat, marka olarak GreenHour düşünülebilir.)
- [ ] YZ asistanı için hangi ücretsiz model ve anahtar? Kullananların yaşı aracın koşullarına uyuyor mu (şartname 8.2f)? (§11)
- [ ] Anahtar tarayıcıda açıkta kalmasın diye hangi yol seçilecek: kullanıcı kendi anahtarını girer mi, küçük bir sunucu mu? (§11)
- [ ] Pilot ilçe Sancaktepe mi? İlçe yalnızca bağlam için mi kullanılacak? (§10, §12)

## 10. Problem ve kullanıcı hikâyeleri (Faz 1 çıktısı, taslak)

**Ana fikir: "Aynı 10 kWh aynı değil."** Bir ilçe (pilot: Sancaktepe) sabah 10 kWh de harcasa, akşam 10 kWh de harcasa faturadaki sayı aynıdır. Ama o elektriğin nereden geldiği aynı değildir.
- Yenilenebilir üretimin yüksek olduğu saatlerde şebekede ihtiyaç fazlası yeşil enerji olabilir. Türkiye'de depolama kapasitesi sınırlı olduğu için bu fazla enerjinin bir kısmı kullanılamadan kaybolabilir.
- Akşam pikinde (klima, çamaşır ve bulaşık makinesi aynı anda çalışınca) talep artar ve açık fosil santrallerle kapatılır.

İki iddia da §12'de veriyle doğrulanacak.

**Problem cümlesi (taslak):** Evler ve okullar, ertelenebilir elektrik işlerini (çamaşır, bulaşık, şarj, klima ön soğutma) şebekenin en fosil yoğun akşam saatlerinde yapıyor. Hangi saatin "yeşil" olduğunu bilmedikleri için yenilenebilir enerjinin bol olduğu saatleri kaçırıyorlar.

**Hedef kullanıcı:** Lise öğrencisi ve ailesi (ev). İkinci kullanıcı okul yönetimi. Görev Kartındaki hedef kullanıcıyla karşılaştırılacak (§9).

**Kullanıcı hikâyeleri:**
1. Bir **öğrenci** olarak günlük elektrik alışkanlıklarımı kendi cümlelerimle yazmak istiyorum, böylece hangi saatlerde ne kadar elektrik kullandığımı bir grafikte görebilirim.
2. Bir **aile** olarak çamaşır ve bulaşık makinesini hangi saate kaydırırsam ne kadar CO₂ ve TL tasarruf edeceğimi görmek istiyorum, böylece akşam pikinden kaçınabilirim.
3. Bir **kullanıcı** olarak yarının yeşil saatlerini önceden görmek istiyorum, böylece ertelenebilir işlerimi planlayabilirim.
4. Bir **okul yöneticisi** olarak laboratuvar, şarj ve klima zamanlamasını yeşil saatlere göre ayarlamak istiyorum, böylece okulun karbon ayak izini düşürüp öğrencilere örnek olabilirim.

## 11. YZ asistanı: alışkanlıkları dinleyen koç (ekip fikri)

**Akış:**
1. Kullanıcı ilçesini **listeden seçer**.
2. Günlük alışkanlıklarını serbest metinle yazar. Örnek: "Akşam 8'de çamaşır makinesi, 9'dan 12'ye klima, gece telefon şarjı."
3. YZ ajanı metni **yapılandırılmış tabloya** çevirir: cihaz, başlangıç saati, süre, ertelenebilir mi.
4. Sayıları **§4'teki hesap** üretir, yani gerçek veriden gelir. Bunlar: kullanıcının saatlik kullanım şeması, bu şemanın CO₂ yoğunluğu, yeşil saatlere kaydırınca elde edilecek tasarruf.
5. Ajan sonucu yorumlar: hangi alışkanlık en çok fosil saate düşüyor, neyi hangi saate kaydırmalı, ne kadar kazanılır.

**Grafik:** Kullanıcının saatlik kullanım şeması ile saatlik CO₂ yoğunluğu üst üste çizilir. Bu, Minimum Başarı Çıktısı'ndaki ikinci grafik olabilir.

**Şartnameye göre zorunlu sınırlar:**
- **Adres alınmaz.** Adres kişisel veridir: YZ'ye girilemez (8.2ç), prototipte toplanamaz (11.3). Yalnızca ilçe seçilir. Metin kutusunun yanına "Ad, adres, telefon yazmayın" uyarısı konur. Demoda **kurgusal** alışkanlık profilleri kullanılır ve "örnek veri" diye etiketlenir.
- **Sayıları YZ uydurmaz.** Ajan yalnızca metni tabloya çevirir ve hesabın sonucunu açıklar. Her sayı veriden ve §4'teki formülden gelir. Jüri "nasıl doğruladınız?" diye sorduğunda cevap budur (8.1, 8.2d).
- **Anahtar repoya girmez.** Ücretsiz API anahtarı `.env` dosyasında durur ve commit edilmez. Statik bir sitede anahtar tarayıcıda açıkta kalır. Bu yüzden iki seçenek var: kullanıcı kendi anahtarını girer ve anahtar yalnızca tarayıcı belleğinde tutulur, ya da küçük bir sunucu fonksiyonu kurulur (§9).
- **Anahtar yoksa ya da YZ çalışmazsa** aynı tablo elle doldurulur (cihaz, saat, süre). Hesap ve grafik YZ'siz de çalışır, demo YZ'ye bağımlı kalmaz.
- **Yaş sınırı:** Aracın kendi kullanım koşullarındaki yaş sınırına uyulur (8.2f). Uymayan üye aracı yalnızca organizatörün yöntemiyle ve öğretmen gözetiminde kullanır.
- Kullanılan model, ajanın sistem promptu ve örnek çıktılar `PROMPT_BOOK.md`'ye yazılır.

## 12. Veriyle doğrulanacak iddialar

Sunumda bu iddialar ancak doğrulanırsa ve kaynağı `docs/veri_kaynaklari.md`'ye yazılırsa kullanılır (8.2d):
- [x] **"Sabah daha yeşil."** **Çürütüldü** (Kaggle 2023): 06-10 arası 455, 11-15 arası 433, 17-21 arası 418 g CO₂/kWh. Sınır: veride çatı güneşi yok.
- [x] **"Akşam pikinde fosil payı artar."** **Çürütüldü** (Kaggle 2023): fosil payı 06-10 %62,1, 11-15 %59,5, 17-21 %58,7. Aynı sınır: çatı güneşi yok.
- [ ] **"Fazla yenilenebilir enerji boşa gidiyor."** Kaynak gerekir. Aday: EPİAŞ'ın yük atma (YAT) talimatları ya da ilgili bir rapor. Bulunamazsa "boşa gidiyor" yerine "en çok bu saatlerde var" denir.
- [ ] **Sancaktepe'deki rüzgâr türbinleri:** Kaynakla doğrulanmadan sunuma girmez. Ayrıca veri **Türkiye geneli**dir; ilçe düzeyinde üretim verisi yoktur. İlçe yalnızca kullanıcı bağlamı ve pilot bölge olarak kullanılır.

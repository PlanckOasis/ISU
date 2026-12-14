# Hackathon Bağlamı · A-Eye Takımı

Bu dosya, takım üyelerinin yapay zekâ asistanlarının (Claude ve diğerleri) ve repoya giren herkesin aynı bağlamla çalışması içindir. Yarışma günü yazılmıştır (14 Aralık 2026, yarışma başladıktan sonra).

> Kaynaklar: İstanbul İl MEM Uygulama Şartnamesi (09.11.2026), resmî site iklim-hack-cop31.masterfabric.co (Kılavuz sürüm 9 Aralık 2026, Gün akışı), organizatörün MCP sunucusu (v1.3.0). **Çelişkide şartname esastır.**

## 1. Etkinlik

- **Ad:** "İklim Verisinden Akıllı Çözümlere" Öğrenci Hackathonu, COP31 Antalya Eylem Gündemi temalı.
- **Düzenleyen:** İstanbul İl Millî Eğitim Müdürlüğü.
- **Yer/tarih:** İstinye Üniversitesi Topkapı Yerleşkesi Öğrenci Kongre Merkezi, 14 Aralık 2026.
- **Görev:** Açık iklim verisi + yapay zekâ ile 5 saatte (net 300 dk) **çalışan bir prototip** ve sunum.
- **Ödüller:** 1. tablet, 2. akıllı saat, 3. kulaklık (takıma).

## 2. Saatler (bugün)

| Saat | Aşama | Zorunlu çıktı |
|------|-------|---------------|
| 10.00–11.00 | Faz 1: problem analizi, veri keşfi | Problem cümlesi, hedef kullanıcı, ≥3 kullanıcı hikâyesi, seçilen veri seti, Prompt Book v1 |
| 11.00–12.30 | Faz 2a: analiz, grafikler, iskelet (≈11.45 mentör kontrolü) | 12.30'da: veri analizi + **≥2 grafik** + prototip iskeleti |
| 12.30–13.30 | Öğle (süre durur, alan kapalı) | — |
| 13.30–15.00 | Faz 2b: prototip + test | **15.00'te Minimum Başarı Çıktısı tamam** |
| 15.00–16.00 | Faz 3: ürünleştirme, sunum | ≤5 slayt PDF, Prompt Book + YZ Beyanı, Veri Kaynakları Listesi, README |
| **16.00** | **Kesin teslim** (takım hedefi: **15.45**) | Kaptan teslim klasörüne yükler, proje GitHub'da |
| 16.15–17.00 | Sunumlar (2 salon) | 3 dk sunum + 2 dk soru, salon bilgisayarından PDF |

Not: Şartnamede eski akışta teslim 15.30 yazıyordu; site ve gün programı 16.00 diyor. Takım 15.45'te hazır olur.

**Minimum Başarı Çıktısı:** temizlenmiş veri analizi, en az 2 grafik, basit kural/hesap mantığı, tek ekranlı prototip, **gerçek veriyi okur**.

## 3. Tematik alanlar ve veri

**Güncelleme (14.12.2026): Görev Kartı İSÜ tarafından iptal edildi.** Aşağıdaki kural bilgi için duruyor. Görev Kartı (hedef kullanıcı, özel kısıt, önerilen veri paketi) açılışta verilir. Önce Görev Kartı'ndaki veri paketiyle çalışılır; dışarıdan açık veri serbesttir.

| Tema | Önerilen veri (Kaggle) |
|------|------------------------|
| TA-1 Temiz Enerji Dönüşümü | Hourly energy data Türkiye 2018-2023 (~8,5 MB), Electrical Power Demand In Turkey (EPİAŞ), Hourly Power Consumption of Turkey 2016-2020 |
| TA-2 Sıfır Atık | Garbage Classification (7 sınıf, 4.133 görüntü), Garbage Dataset, Waste Classification |
| TA-3 İklime Dirençli Şehirler | Marmara Air Quality 2024 – İstanbul Kandilli, Weather in Istanbul, UrbanAirNet, UHI (sentetik olabilir, doğrula) |
| TA-4 Gıda Güvenliği | Crop statistics FAO, Crop Yield Prediction, Global Food Security & Nutrition Index 2015–2025 |

Ek kaynaklar: İBB Açık Veri, EPİAŞ Şeffaflık, FAOSTAT, TÜİK, MGM, Hugging Face (climate_fever, GIZ/sector_data).

**Veri kuralları:** küçük ve temiz dosya seç; her veri için link + indirme tarihi + lisans yaz; YZ ile üretilen veri "örnek/sentetik veri" diye etiketlenir.

## 4. COP31 bağlamı (sunum için, kaynaklı kullan)

- COP31, 9–22 Kasım 2026, Antalya. "Antalya Paktı" kapsam kararı kabul edilmedi; birçok alt başlıkta karar çıktı.
- 35x35 elektrifikasyon (2035'e kadar %35), 59 Belém Uyum Göstergesi, Adil Geçiş Çalışma Programı, 69 şehir Yıllık Eylem Teklifi'ne katıldı.
- Türkiye: 2053 net sıfır hedefi; 7552 sayılı İklim Kanunu (RG 9.7.2025).
- Kaynak: Carbon Brief, ENB (IISD), site kılavuzu bölüm 2.

## 5. Mimari (kılavuzun önerisi)

```
analysis/        Python: pandas, matplotlib/plotly → temizlik, analiz, grafikler
  └─ çıktı → data/output.json (veya .csv)
web/             TypeScript: Vite + Chart.js → JSON'u okuyan tek ekranlı arayüz
```

Alternatif hızlı yol: Streamlit (tek Python dosyası). TypeScript + Python ikisini de kullanmak kılavuzla en uyumlu olanıdır.

**README zorunlu komutlar:**
```
pip install -r requirements.txt
npm install
npm run dev
```

## 6. Puanlama (6 jüri, 1–5 puan, uç değerler atılır)

| Kod | Ölçüt | Ağırlık |
|-----|-------|---------|
| Ö1 | Problem ve COP31 uyumu | 15 |
| Ö2 | Veri kullanımı ve analiz | 20 |
| Ö3 | Çalışan prototip (gerçek veri) | 20 |
| Ö4 | Etki ve uygulanabilirlik (okul/mahalle/şehir) | 20 |
| Ö5 | Yaratıcılık | 10 |
| Ö6 | Sunum (3 dk, roller paylaşılmış mı) | 10 |
| Ö7 | Sorumlu YZ (Prompt Book, beyan, doğrulama) | 5 |

- Tⱼ = Σ(ağırlık × puan ÷ 5). Ö2/Ö3/Ö4'te +1 puan = toplamda +4. **Öncelik: veri, prototip, etki.**
- Eşitlikte Ö4 → Ö2 → Ö3.
- **Jüri ağırlıklı olarak bilişim/YZ uzmanı.** Beklenen sorular: "Nasıl doğruladınız?", "Canlıya nasıl alınır, veri nasıl güncellenir?", "Kişisel veri/güvenlik riski var mı?", "Kim kullanır, maliyeti ne?"

## 7. Yapay zekâ kuralları (ihlal = o ölçüt tüm jüride 1 puan veya diskalifiye)

1. **Beyan zorunlu:** her YZ aracı, hangi aşamada ve hangi amaçla → YZ Kullanım Beyanı.
2. **Prompt Book:** en az 5 önemli prompt; her kayıtta **araç, amaç, prompt metni, çıktı özeti, nasıl doğrulandığı/neden değiştirildiği.**
3. **Önceden hazırlanmış iş yasak:** açılıştan önce yazılmış kod, tasarım, sunum kullanılamaz (dosya tarihleri ve git geçmişi incelenebilir). Açık kütüphaneler ve açık veri serbest.
4. **Kişisel veri yasak:** YZ'ye ad-soyad, T.C. no, telefon, adres, fotoğraf, ses, sağlık bilgisi girilmez. Gerekirse kurgusal veri, etiketli.
5. **Veri dürüstlüğü:** sentetik/tahmini veri gerçek ölçüm gibi sunulmaz.
6. **Görsel:** gerçek kişi (özellikle 18 yaş altı) yüzü/sesi yok; telifli marka/karakter yok.
7. **Dış yardım yasak:** öğretmen, veli, başka takım kod/tasarım/sunum üretemez. Mentör sadece yöntem önerir.
8. Takım her YZ çıktısını **anlamalı ve jüriye açıklayabilmeli.**

## 8. Teslim kontrol listesi

- [ ] Prototip + kısa README GitHub'da (README'de `[DOLDURULACAK]` kalmadı)
- [ ] Sunum ≤5 slayt, PDF
- [ ] Prompt Book (≥5 prompt) + YZ Kullanım Beyanı
- [ ] Veri Kaynakları Listesi (link, indirme tarihi, lisans)
- [ ] İsteğe bağlı ≤60 sn demo ekran kaydı
- [ ] Kodda parola, API anahtarı, kişisel veri yok
- [ ] Kaptan teslim klasörüne yükledi

## 9. Takım ve roller

Takım: **A-Eye**. Önerilen roller (kılavuz):
- **Problem sahibi:** Görev Kartı problemini takımın cümlesiyle tanımlar.
- **Veri sorumlusu:** veriyi inceler, temizler, grafikleştirir.
- **YZ ve yazılım:** prototipi geliştirir, Prompt Book'u tutar.
- **Tasarım ve anlatım:** arayüz, sunum, README.

Üye–rol eşleşmesi: Muhammed Enes Kara (Takım kaptanı, YZ ve yazılım) · Hasan Emir Kul (Veri sorumlusu) · Emir Selahattin Demirci (Tasarım ve anlatım) · Yağız Eren Yitik (Yayın ve altyapı).

## 10. Asistanlar için çalışma kuralları

- Türkçe, kısa ve net yaz; öğrenci seviyesinde açıkla.
- Her önemli promptu `PROMPT_BOOK.md` dosyasına (YZ Beyanı tablosu da orada) ekle (araç, amaç, prompt, çıktı özeti, doğrulama).
- Her sayısal iddianın kaynağını `docs/veri_kaynaklari.md` dosyasına yaz.
- Kod yazınca ne yaptığını 2–3 cümleyle açıkla; takım jüriye anlatabilmeli.
- Sır (API anahtarı, `.env`) ve kişisel veri commit etme.
- Kapsamı küçük tut: önce MBÇ, sonra süsleme. 15.00'ten sonra yeni özellik ekleme.
- Organizatör MCP sunucusu (`tools/iklim-hackathon-mcp.mjs`, `.mcp.json` ile otomatik açılır) kural sorularında kullanılabilir: `ara`, `bolum_oku`, `su_an_ne_var`.

## 11. Şartname ayrıntıları (madde numaralarıyla)

Esas belge: [docs/sartname/sartname-09112026.pdf](docs/sartname/sartname-09112026.pdf). Organizatörün kılavuzunun tam metni: [docs/KILAVUZ.md](docs/KILAVUZ.md).

**Şartname, kılavuz ve gün programı arasındaki farklar.** Kurallarda şartname esastır. Saatleri Yürütme Kurulu değiştirebilir (12).

| Konu | Şartname | Kılavuz / gün programı |
|---|---|---|
| Kesin teslim | 15.30 (6.1) | 16.00 |
| Yarışma başlangıcı | 09.30 | 10.00 |
| Faz 2 bölünmesi | 120 + 60 dk (6.2) | 90 + 90 dk |
| Kontenjan | 12 takım (4.3) | 15 takım |
| Jüri | en az 3: iklim/veri, yazılım, eğitimci (8.4) | 6 |
| Takım | 3–6 öğrenci (4.2); tanımlar bölümünde 2–4 (iç çelişki) | 3–6 |

- **Değerlendirme ölçütleri** şartnamede yok, "yarışma günü bildirilecek" diyor (8.4). §6'daki tablo kılavuzdan alındı.
- **Sunum (6.3):**
  - Salon bilgisayarından, teslim klasöründeki PDF ile yapılır.
  - Kendi bilgisayarınızla canlı demo yaparsanız bağlama süresi 3 dakikaya dahildir. Bu yüzden 60 saniyelik demo kaydı daha güvenli.
- **Görev Kartı (7.1c):** Çözüm Görev Kartındaki **özel kısıta göre** geliştirilir.
- **Diğer kurallar (10.1, 11):**
  - Başka takımların işine erişmek ya da kopyalamak yasak.
  - Prototipte ve testlerde gerçek kişilere ait veri toplanmaz (11.3).
  - Üçüncü kişilere ait yazılım, veri ya da görselin lisansına uyulur ve kaynağı gösterilir (11.1).
  - Hakları takımındır. Düzenleyen kurum işi ticari amaç gütmeden, takım ve okul adını vererek tanıtımda kullanabilir (11.1).
- **MCP:** `su_an_ne_var` aracı kılavuzun saatlerini kullanır.

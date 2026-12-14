# Yarışma Rehberi: geliştirirken bilmemiz gerekenler

Esas belge: [Uygulama Şartnamesi (09.11.2026)](sartname/sartname-09112026.pdf). Parantez içindeki numaralar şartname maddeleridir.
Organizatörün web kılavuzu: [KILAVUZ.md](KILAVUZ.md). Kılavuzun kendisi de "çelişkide şartname esastır" der.

## 1. Etkinlik
- **Ad:** "İklim Verisinden Akıllı Çözümlere" Öğrenci Hackathonu. COP31 Antalya Eylem Gündemi temalı. Düzenleyen: İstanbul İl Millî Eğitim Müdürlüğü (1).
- **Tarih ve yer:** 14 Aralık 2026, İstinye Üniversitesi Topkapı Kampüsü, Kongre Merkezi.
- **Görev:** Açık iklim verisini analiz etmek ve yapay zekâyı sorumlu kullanarak **çalışan bir prototip** yapmak. Net yarışma süresi **300 dk** (1).
- **Tematik alanlar (7.2):** TA-1 Temiz Enerji Dönüşümü · TA-2 Sıfır Atık · TA-3 İklime Dirençli Şehirler · TA-4 Gıda Güvenliği.
- **Görev Kartı (3, 7.1c):** Açılışta verilir. Hedef kullanıcıyı, özel kısıtı ve önerilen veri paketini içerir. **Çözüm Görev Kartındaki kısıta göre** geliştirilir.
- **Takım (4.2):** En az 3, en fazla 6 öğrenci ve 1 danışman öğretmen; hepsi aynı okuldan. Herkes kendi bilgisayarını getirir. Bir öğrenci takım kaptanıdır.

## 2. Gün akışı
> ⚠️ Aşağıdaki saatler **şartnamedeki** (6.1) saatlerdir. Etkinlik günü programı yarışmayı 10.00'da başlatıp teslimi **16.00** yaptı (Yürütme Kurulu programı değiştirebilir, madde 12). Günün saatleri için [HACKATHON_BAGLAM.md](../HACKATHON_BAGLAM.md) §2'ye bakın. **Güvenli hedef: 15.30'da hazır olun.** Bu saat iki belgeye de uyar.

| Saat | Aşama |
|---|---|
| 08.30–09.00 | Kayıt, belge kontrolü |
| 09.00–09.30 | Açılış, brifing, **Görev Kartları** |
| **09.30–10.30** | **Faz 1:** problem analizi, veri keşfi, Prompt Book |
| **10.30–12.30** | **Faz 2a:** veri analizi ve prototip |
| 12.30–13.30 | Öğle arası: süre durur |
| **13.30–14.30** | **Faz 2b:** geliştirme ve test |
| **14.30–15.30** | **Faz 3:** ürünleştirme ve sunum hazırlığı |
| **15.30** | **KESİN TESLİM** |
| 15.30–15.45 | Teslim kontrolü, sunum sırasının ilanı |
| 15.45–16.30 | Sunumlar |
| 16.30–17.15 | Jüri müzakeresi, ödül töreni |

## 3. Zorunlu çıktılar (6.2, 7.3)
- [ ] **Faz 1 (10.30):**
  - Takımın kendi cümlesiyle problem tanımı
  - Hedef kullanıcı
  - **En az 3 kullanıcı hikâyesi**
  - Seçilen veri seti
  - Prompt Book v1
- [ ] **Ara hedef (12.30):** Veri analizi ve **en az 2 grafik** bitmiş, prototip iskeleti hazır.
- [ ] **Faz 2 sonu (14.30), Minimum Başarı Çıktısı:**
  - temizlenmiş veri analizi
  - en az 2 grafik
  - **basit bir kural ya da hesap mantığı**
  - **tek ekranlı prototip**
  - **gerçek veriyi okuyor** ve **test edilmiş**
- [ ] **Teslim paketi (15.30).** Takım kaptanı teslim klasörüne yükler; proje GitHub'da olur.
  - [ ] Prototip ve kısa README
  - [ ] Sunum: **en fazla 5 slayt, PDF**
  - [ ] [PROMPT_BOOK.md](../PROMPT_BOOK.md): **en az 5 önemli prompt** ve YZ Kullanım Beyanı
  - [ ] [veri_kaynaklari.md](veri_kaynaklari.md): bağlantı, indirme tarihi, lisans
  - [ ] İsteğe bağlı: en fazla **60 saniyelik** demo ekran kaydı (6.3)
  - [ ] README'de `[DOLDURULACAK]` kalmadı; kodda parola, API anahtarı ya da kişisel veri yok

## 4. Sunum (6.3)
- 3 dk sunum, 2 dk soru-cevap, 0,5 dk geçiş.
- Sunum **salon bilgisayarından, teslim klasöründeki PDF ile** yapılır.
- Kendi bilgisayarınızla canlı demo yaparsanız bağlama süresi de 3 dakikaya dahildir. Bu yüzden 60 saniyelik demo kaydı daha güvenli.
- Jürinin her sorusuna, YZ'nin ürettiği kısımlar dahil, takım cevap verebilmeli (8.1).

## 5. Yapay zekâ kuralları (8.2): ihlal puan ya da derece kaybettirir (8.3)
| Kural | Ne demek |
|---|---|
| a) Beyan | Her araç hangi aşamada, ne için kullanıldıysa YZ Kullanım Beyanı'na yazılır. Beyan edilmeyen kullanım ihlaldir. |
| b) Prompt Book | En az 5 önemli prompt. Her kayıtta araç, amaç, prompt metni, çıktı özeti ve **nasıl doğrulandığı ya da neden değiştirildiği** bulunur. |
| c) Önceden hazırlanmış iş | Açılıştan **önce** yazılmış kod, tasarım ya da sunum kullanılamaz. Organizatör şablonları, açık kütüphaneler ve açık veri serbesttir. Jüri dosya tarihlerine ve **git geçmişine bakabilir.** |
| ç) Kişisel veri | Ad-soyad, T.C. no, telefon, adres, fotoğraf, ses, sağlık bilgisi YZ'ye girilmez. Gerekirse kurgusal veri kullanılır ve bu belirtilir. |
| d) Veri dürüstlüğü | Sentetik ya da tahmini veri **"örnek/sentetik veri"** diye etiketlenir. Sunumdaki **her sayının kaynağı** Veri Kaynakları Listesi'nde gösterilir. |
| e) Görsel | Gerçek kişi ya da 18 yaş altı birinin yüzü, sesi, benzerliği kullanılmaz; telifli marka ya da karakter taklit edilmez. |
| f) Yaş sınırı | Aracın kendi yaş sınırına uyulur. |
| g) Dış yardım | Öğretmen, veli ya da başka takım kod, tasarım veya sunum üretemez. Mentör yalnızca yöntem önerir. |

**Bizim düzenimiz:**
- Claude Code'daki promptlar [prompt_gunlugu.md](prompt_gunlugu.md)'ye otomatik yazılır. Başka bir araç kullanınca promptu oraya elle ekleyin.
- Önemli olanları PROMPT_BOOK.md'ye seçip doldurun.

## 6. Diğer kurallar (10, 11)
- Başka takımların işine erişmek ya da kopyalamak yasak. Ağ kaynakları amacı dışında kullanılmaz.
- Prototipte ve testlerde **gerçek kişilere ait veri toplanmaz** (11.3).
- Üçüncü kişilere ait yazılım, veri ya da görselin lisansına uyulur ve kaynağı gösterilir (11.1).
- Hakları takımındır. Düzenleyen kurum işi ticari amaç gütmeden, takım ve okul adını vererek tanıtımda kullanabilir (11.1).

## 7. Değerlendirme
Şartname ölçütleri vermiyor, "yarışma günü bildirilecek" diyor (8.4). Kılavuzdaki öneri:

| Ölçüt | Ağırlık | Jüri neye bakar |
|---|---|---|
| Ö1 Problem ve COP31 uyumu | 15 | Problem cümlesi, hedef kullanıcı, tema net mi |
| Ö2 Veri kullanımı ve analiz | 20 | Veri doğru okunmuş mu, grafikler veriden mi çıkıyor |
| Ö3 Çalışan prototip | 20 | Minimum Başarı Çıktısı karşılanmış mı, gerçek veri okunuyor mu |
| Ö4 Etki ve uygulanabilirlik | 20 | Okul, mahalle ya da şehir ölçeğinde kullanılabilir mi |
| Ö5 Yaratıcılık | 10 | Yaklaşım özgün mü |
| Ö6 Sunum | 10 | 3 dakikada net anlatıldı mı, roller paylaşıldı mı |
| Ö7 Sorumlu YZ | 5 | Prompt Book ve beyan tam mı |

Eşitlik olursa sırasıyla Ö4, Ö2, Ö3'e bakılır. Jüri (8.4) en az 3 kişidir: iklim/veri uzmanı, yazılım uzmanı, eğitimci.

## 8. Teknik yol (kılavuz 7)
- **Python:** veri temizleme, analiz, grafik. Araçlar: pandas, matplotlib ya da plotly. Hızlı arayüz için Streamlit ya da Gradio.
- **TypeScript:** tek ekranlı web arayüzü. Araçlar: Node.js, Vite, Chart.js.
- **Önerilen akış:** Python analizi yapar ve sonucu CSV ya da JSON olarak kaydeder; TypeScript arayüzü bu dosyayı okuyup gösterir.
- **README'ye yazılacak komutlar:** `pip install -r requirements.txt`, `npm install`, `npm run dev`.
- **Veri setleri:** Görev Kartındaki paket önceliklidir. Tema başına öneriler [KILAVUZ.md](KILAVUZ.md) → "Veri setleri" bölümünde. Kaggle veri setlerini organizatör ortak klasörde verir. Küçük ve temiz dosyaları seçin.

## 9. Şartname ile kılavuz arasındaki farklar
Kurallarda **şartname** esastır. Saatlerde etkinlik günü programı (10.00 başlangıç, 16.00 teslim) geçerli olabilir, çünkü Yürütme Kurulu programı değiştirebilir (madde 12). Teslim saatini bir mentöre teyit ettirin; teyide kadar 15.30'da hazır olun.

| Konu | Şartname | Kılavuz / MCP |
|---|---|---|
| Kesin teslim | **15.30** | 16.00 |
| Yarışma başlangıcı | 09.30 | 10.00 |
| Faz 2 bölünmesi | 120 + 60 dk | 90 + 90 dk |
| Kontenjan | 12 takım | 15 takım |
| Jüri | en az 3 | 6 |
| Takım büyüklüğü | 3–6 (4.2); tanımlarda 2–4 (iç çelişki) | 3–6 |

MCP'deki `su_an_ne_var` aracı kılavuzun saatlerini kullanır; teslim saati için ona güvenmeyin.

## 10. İletişim
İstanbul İl MEM · (0212) 384 34 00 · gencarge034@gmail.com

# Prompt Book ve YZ Kullanım Beyanı

Şartname 8.2 (a, b): en az **5 önemli prompt**; her kayıtta araç, amaç, prompt metni, çıktı özeti ve çıktının nasıl doğrulandığı / neden değiştirildiği. Beyan edilmeyen YZ kullanımı akademik dürüstlük ihlalidir.
Her kayıt, o işin yapıldığı commit ile eşleşir; jüri git geçmişinden doğrulayabilir.

## İçindekiler: kim, hangi YZ ile ne konuştu

Her takım üyesinin promptları kendi dosyasında, saat sırasıyla ve **birebir** durur. İsme tıklayın.

| Üye | Dosya | Kayıt | ★ Önemli |
|---|---|---|---|
| Emir | [prompt_book/emir.md](prompt_book/emir.md) | 56 | 19 |
| Enes | [prompt_book/enes.md](prompt_book/enes.md) | 3 | 2 |
| Yağız Eren | [prompt_book/eren.md](prompt_book/eren.md) | 23 | 12 |
| Hasan Emir | [prompt_book/hasan.md](prompt_book/hasan.md) | 0 | 0 |

- Emir'in 13 Aralık kayıtları (E01–E09) **açılış öncesi hazırlıktır**: MCP kurulumu, şartname okuma, takım tanıtımı. Kod, tasarım veya sunum üretilmedi.
- Aşağıdaki **Ortak kayıtlar** (P0, P1…) repoya iş üreten önemli promptlardır ve commit kodlarıyla eşleşir. Kişi dosyalarında karşılığı vardır (ör. P0 = Emir E18, P0b = Emir E33).
- Sayılar her güncellemede elle yenilenir.
- **Tam metin:** her kişinin prompt ve YZ cevaplarının **birebir** metni `prompt_book/tam/<isim>.md` dosyasındadır (ör. [Emir](prompt_book/tam/emir.md)). Kayıttaki "Çıktı özeti" yalnız gezinme içindir; tam metin esastır.
- **Numaralar kişi öneklidir ve benzersizdir:** E = Emir, N = Enes, R = Yağız Eren, H = Hasan Emir, P = ortak kayıt. Kurallar: [AGENTS.md](AGENTS.md) "Prompt Book kuralları".

## YZ Kullanım Beyanı

| Araç (model) | Hangi faz | Ne için kullanıldı |
|---|---|---|
| Claude (Claude Code) | Faz 1, Faz 2a | Şartname, kılavuz ve organizatör MCP'sini okuyup takım için bağlam dosyası (`HACKATHON_BAGLAM.md`) ve proje bağlamı (`PROJE.md`) hazırlama |
| Claude Code (Anthropic, Claude Opus 5.5) | Faz 1, Faz 2a | Repo düzeni ve git kuralları, şartname okuma, fikrin belgelenmesi, Python analiz kodu (`analysis/`) ve testlerinin yazılması |
| NVIDIA NIM (build.nvidia.com, ücretsiz katalog modeli) | Faz 2b | YZ planlayıcı: kullanıcının yazdığı günlük rutini cihaz/saat/süre tablosuna çevirir ve hesabın sonucunu yorumlar; sayıları üretmez. **Yaş koşulu:** NVIDIA koşulları reşit olma yaşını istediği için (şartname 8.2f) kullanım, 14.12.2026 öğle arasında mentörler **Yağız Öztürk** ve **Beyazıt Bestami Yüksel**'den alınan izinle, organizatörün belirlediği yöntemle yapıldı. Anahtar yalnızca sunucuda, repoda değil |
| Claude (Anthropic), web araması | Faz 2a | Fikir araştırması (benzer ürünler, tarife, EPİAŞ API, TÜİK) ve yatırımcı anlatımı taslağı: `arastirma_yesil_saat.md`, `yatirimci_anlatimi.md` (proje dosyaları, repoda değil). Doğrulanmayan bilgiler dosyalarda etiketli |
| | | |

## Ortak kayıtlar (repoya iş üreten promptlar)

<!-- Yeni kaydı bu şablonu kopyalayarak en alta ekle. -->

### ŞABLON (kayıt değil) · P?? · [SAAT] · [FAZ]
- **Araç:**
- **Amaç:**
- **Prompt:**
  > 
- **Çıktı özeti:**
- **Tam metin (prompt ve cevap birebir):** [tam/<isim>.md#<no>](tam/<isim>.md#<no>)
- **Doğrulama / değişiklik:** (veriyle nasıl sınandı, kod çalıştı mı, neyi neden değiştirdik)
- **Commit:** (bu işin commit kısa kodu, ör. `a1b2c3d`)

### P0 · 10.55 · Faz 1
- **Araç:** Claude (Claude Code)
- **Amaç:** Hackathon kurallarını, saatleri, puanlamayı ve veri setlerini tek bir bağlam dosyasında toplamak; diğer üyelerin YZ asistanları da aynı bilgiyle çalışsın.
- **Prompt:**
  > Şu ana kadar kılavuzdan, web sitesinden ve şartnameden öğrendiğin, diğer Claude'ların da bilmesi gereken her şeyi, bugünkü görevimizi ve süreleri GitHub'a ekler misin?
- **Çıktı özeti:** `HACKATHON_BAGLAM.md` oluşturuldu; `AGENTS.md` saatleri güncel gün akışına (MBÇ 15.00, teslim 16.00) göre düzeltildi; `CLAUDE.md` bağlam dosyasını içe aktarıyor.
- **Doğrulama / değişiklik:** Saatler sitedeki Gün akışı sayfası ve organizatör MCP'si (`su_an_ne_var`) ile karşılaştırıldı. Şartnamedeki eski 15.30 teslim ile çelişki dosyada not edildi; çelişkide şartname esas olduğu için takım 15.45'i hedefliyor.

### P0b · 11.20 · Faz 2a
- **Araç:** Claude (Claude Code)
- **Amaç:** Takımın konuştuğu Yeşil Saat fikrini (saatlik elektriğin yeşilliği ve fiyatı, "elektrik para gibi", oyunlaştırma) tüm üyelerin YZ asistanlarının otomatik okuyacağı tek dosyaya yazmak.
- **Prompt:**
  > Diğer arkadaşlarımın Claude'larının ve arkadaşlarımın iyi anlaması için bir MD dosyası hazırlar mısın? Repoda en üstte görünsün, Claude'lar eklendiği gibi otomatik okusun.
- **Çıktı özeti:** `PROJE.md` (fikir, veri, hesap mantığı, doğrulama planı, mimari, rol önerisi, açık sorular); `CLAUDE.md` içe aktarır, README başından linkli. Commit `01ebbc6`.
- **Doğrulama / değişiklik:** Hane bazlı veri olmadığı ve kişisel/sahte veri yasak olduğu için ev tüketimi "kullanıcı girdisi veya sentetik etiketli profil" olarak değiştirildi. IPCC emisyon katsayıları henüz kaynak tablodan doğrulanmadı (`docs/veri_kaynaklari.md`'ye yazılınca doğrulanacak). Rol eşleşmesi öneri, takım onaylamadı.

### P1 · 11.30 · Faz 2a
- **Araç:** Claude (Claude Code, Opus 5.5)
- **Amaç:** Ekibin GreenHour fikrini (aynı kWh'nin saatine göre yeşil ya da fosil olması, alışkanlıkları dinleyip daha yeşil saat öneren YZ asistanı) proje belgesine işlemek ve şartnameye uygunluğunu kontrol etmek.
- **Prompt (kısaltılmış):**
  > Görev kartından başlayalım. GreenHour fikrimiz var: sabah kullandığımız 10 kWh ile akşam kullandığımız 10 kWh aynı değil… Kişi adresini ve günlük kullanım alışkanlıklarını bedava API anahtarına bağlı bir YZ ajanına anlatsın, ajan elektrik kullanım şemasını çıkarıp eleştirsin ve daha yeşil saatler önersin. GitHub'da olmayan kısımları amacımıza ekle.
- **Çıktı özeti:** `PROJE.md`'ye §10 (problem cümlesi, 4 kullanıcı hikâyesi), §11 (YZ asistanı akışı ve sınırları), §12 (veriyle doğrulanacak iddialar) eklendi. README'deki tema, problem, kullanıcı ve çözüm alanları dolduruldu.
- **Doğrulama / değişiklik:** Şartnameye göre üç noktada fikir değiştirildi:
  - "Adres" yerine yalnızca **ilçe seçimi** konuldu, çünkü adres kişisel veridir (8.2ç, 11.3).
  - Sayıları YZ'nin değil hesabın üretmesi kararlaştırıldı (8.2d).
  - Anahtarın repoya ve tarayıcıya açık girmemesi ve YZ çalışmazsa elle doldurulan form şartı eklendi.

  "Sabah daha yeşil", "fazla enerji boşa gidiyor" ve "Sancaktepe'de rüzgâr türbini var" iddiaları **doğrulanmadı**; §12'de kaynak ve veri bekliyor.
- **Commit:** `b6447de`

### P2 · 11.45 · Faz 2a
- **Araç:** Claude (Claude Code, Opus 5.5)
- **Amaç:** PROJE.md §4–§5'teki hesap ve doğrulama planını çalışan Python koduna dönüştürmek: veri okuma ve temizleme, CO₂ yoğunluğu, yeşil saatler, yarın tahmini, doğrulama, 2 grafik ve arayüzün okuyacağı data.json.
- **Prompt:**
  > (Önceki adımın devamı; kullanıcı "bana sorma, hep yaz" dedi.) Ajan bir sonraki işi kendi seçti: PROJE.md §4–§6'daki planı `analysis/temizle.py`, `analysis/hesapla.py` ve testlerle uygulamak.
- **Çıktı özeti:**
  - `temizle.py`: EPİAŞ (Türkçe) ve Kaggle (İngilizce) sütunlarını ortak kaynak adlarına eşler.
  - `hesapla.py`: IPCC AR5 katsayılarıyla saatlik g CO₂/kWh hesaplar. Tahmin, son 4 haftanın aynı gün ve saatinin ortalamasıdır. Son 28 günde MAE ve yeşil saat isabetini, "dünkü aynı saat" kıyasıyla birlikte ölçer.
  - `test_hesapla.py`: 4 test.
- **Doğrulama / değişiklik:**
  - Testler ve uçtan uca deneme **sentetik test verisiyle** çalıştırıldı ve geçti. Testler iki gerçek hata yakaladı, ikisi de düzeltildi:
    1. pandas 3'te Türkçe sayı biçimi ("1.000,5") çevrilmiyordu.
    2. ISO tarihler (2023-01-05) gün ile ay karıştırılarak okunuyordu.
  - **Gerçek veriyle henüz çalıştırılmadı.** Ortak klasördeki CSV bekleniyor. IPCC katsayıları kaynak tablodan doğrulanmadı. Fuel-oil ve "diğer" için kaynaklı katsayı bulunamadı, doğal gaz katsayısı kullanıldı (kodda not var).
- **Commit:** `861e22f`, `d00cabe`, `f7920e2`

### P3 · 11.50 · Faz 2a
- **Araç:** Claude (Claude Code, Opus 5.5)
- **Amaç:** Fikri net cümlelerle sabitlemek: hedef kitle, esas sorun, çözüm, ana görevler. Kişi dosyasında karşılığı: Eren R11.
- **Prompt (kısaltılmış, tam metin [eren.md R11](prompt_book/eren.md)):**
  > … hedef kitlemiz vatandaşlar, sorunumuz yenilenebilir enerjinin depolanamaması ve şebeke arz talep dengesinden dolayı tam verim ile yararlanılamaması, biz buna çözüm olarak kişilerin hangi saatlerde enerji kullanımlarını düzenlerlerse yenilenebilir enerji kaynaklarının daha verimli kullanılabileceğini vatandaşlara sunmak.
- **Çıktı özeti:** `PROJE.md` başına "Fikrin net tanımı" eklendi: tek cümle, hedef kitle, esas sorun, çözüm, 4 ana görev, beklenen etki. Problem cümlesi, kullanıcı hikâyeleri ve README buna göre güncellendi.
- **Doğrulama / değişiklik:** "Evin anlık kullanımı" bir sayaç ölçümü olmadığı için "anlatılan alışkanlıklardan çıkarılan saatlik tahmin" olarak yazıldı. "Boşa gidiyor" iddiası kaynak bulunana kadar sunumda kullanılmayacak (PROJE.md §12).
- **Commit:** `38c6bf1`

### P4 · 12.05 · Faz 2a
- **Araç:** Claude (Claude Code, Opus 5.5)
- **Amaç:** Projeyi üç ana başlığa ayırmak ve her başlık için gereken veri ile araştırmayı planlamak. Kişi dosyasında karşılığı: Eren R13.
- **Prompt (kısaltılmış, tam metin [eren.md R13](prompt_book/eren.md)):**
  > … Toplamda 3 ana başlığı var. Bunları bir web sitesi halinde yapacağız. […] bu dediklerimi net şekilde birbirinden ayır ve bir şablon hazırla. neyin altında hangi araştırmaların hangi verilerin gerekeceğinin planlamasını netleştir
- **Çıktı özeti:** `PROJE.md` §13: A kullanım × kaynak, B yeşil saatler, C YZ planlayıcı (NVIDIA NIM), D yayın (Oracle + myRouter). Araştırma maddeleri A1–D5 ve sorumlu tablosu.
- **Doğrulama / değişiklik:** YZ anahtarı yalnızca sunucuda tutulacak şekilde yazıldı; YZ sayı üretmez, B'nin tablosunu kullanır; YZ çalışmazsa kural tabanlı yedek var.
- **Commit:** `4e0233c`

### P5 · 12.15 · Faz 2a
- **Araç:** Claude (Claude Code, Opus 5.5)
- **Amaç:** Etkiyi gösterme yöntemi: kasaba simülasyonu mu, gerçek veri mi. Kişi dosyasında karşılığı: Eren R14.
- **Prompt (kısaltılmış, tam metin [eren.md R14](prompt_book/eren.md)):**
  > … Sen bunu mu önerirsin yoksa gerçek hayat, tamamıyla gerçek hayat verisiyle verileri göstererek işte çıkarım yaptık dememizi mi önerirsin?
- **Çıktı özeti:** `PROJE.md` §14: gerçek veri ana kanıt, simülasyon "örnek/sentetik" etiketli demo; eğriler gerçek veriden, toplam kWh sabit, birden çok gün ve tohum.
- **Doğrulama / değişiklik:** Veri setinin güneş eksikliği nedeniyle güneş eğrisi Open-Meteo'dan alınacak.
- **Commit:** `e501a25`

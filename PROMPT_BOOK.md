# Prompt Book ve YZ Kullanım Beyanı

Şartname 8.2 (a, b): en az **5 önemli prompt**; her kayıtta araç, amaç, prompt metni, çıktı özeti ve çıktının nasıl doğrulandığı / neden değiştirildiği. Beyan edilmeyen YZ kullanımı akademik dürüstlük ihlalidir.
Her kayıt, o işin yapıldığı commit ile eşleşir; jüri git geçmişinden doğrulayabilir.

## İçindekiler: kim, hangi YZ ile ne konuştu

Her takım üyesinin promptları kendi dosyasında, saat sırasıyla ve **birebir** durur. İsme tıklayın.

| Üye | Dosya | Kayıt | ★ Önemli |
|---|---|---|---|
| Emir | [prompt_book/emir.md](prompt_book/emir.md) | 87 | 29 |
| Enes | [prompt_book/enes.md](prompt_book/enes.md) | 35 | 12 |
| Yağız Eren | [prompt_book/eren.md](prompt_book/eren.md) | 55 | 17 |
| Hasan Emir | [prompt_book/hasan.md](prompt_book/hasan.md) | 49 | 14 |

- Emir'in 13 Aralık kayıtları (E01–E09) **açılış öncesi hazırlıktır**: MCP kurulumu, şartname okuma, takım tanıtımı. Kod, tasarım veya sunum üretilmedi.
- Aşağıdaki **Ortak kayıtlar** (P0, P1…) repoya iş üreten önemli promptlardır ve commit kodlarıyla eşleşir. Kişi dosyalarında karşılığı vardır (ör. P0 = Emir E18, P0b = Emir E33).
- Sayılar her güncellemede elle yenilenir.
- **Tam metin:** her kişinin prompt ve YZ cevaplarının **birebir** metni `prompt_book/tam/<isim>.md` dosyasındadır (ör. [Emir](prompt_book/tam/emir.md)). Kayıttaki "Çıktı özeti" yalnız gezinme içindir; tam metin esastır.
- **Numaralar kişi öneklidir ve benzersizdir:** E = Emir, N = Enes, R = Yağız Eren, H = Hasan Emir, P = ortak kayıt. Kurallar: [AGENTS.md](AGENTS.md) "Prompt Book kuralları".

## YZ Kullanım Beyanı

| Araç (model) | Hangi faz | Ne için kullanıldı |
|---|---|---|
| OpenAI Codex (GPT-6) | Faz 2b | Web arayüzü ve tarayıcı testleri, E80. OpenAI ImageGen ile denenen görsel kullanılmadı. |
| Claude (Claude Code) | Faz 1, Faz 2a | Şartname, kılavuz ve organizatör MCP'sini okuyup takım için bağlam dosyası (`HACKATHON_BAGLAM.md`) ve proje bağlamı (`PROJE.md`) hazırlama |
| Claude Code (Anthropic, Claude Opus 5.5) | Faz 1, Faz 2a | Repo düzeni ve git kuralları, şartname okuma, fikrin belgelenmesi, Python analiz kodu (`analysis/`) ve testlerinin yazılması |
| NVIDIA NIM (`nvidia/nemotron-3.5-super-vl-120b-a12b`, `minimaxai/minimax-m3.1-flash`, ücretsiz katalog) | Faz 2b | YZ planlayıcı: kullanıcının yazdığı günlük rutini cihaz/saat/süre tablosuna çevirir (`server/plan.mjs`, `server/yz/yz.mjs`, sitede "YZ ile doldur"); sayıları ve planı üretmez, hesap kural tabanlıdır. **Yaş koşulu:** NVIDIA koşulları reşit olma yaşını istediği için (şartname 8.2f) kullanım, 14.12.2026 öğle arasında mentörler **Yağız Öztürk** ve **Beyazıt Bestami Yüksel**'den alınan izinle, organizatörün belirlediği yöntemle yapıldı. Anahtar yalnızca sunucuda, repoda değil |
| Google Gemini API (`gemini-3.1-flash-lite`, `gemini-3.5-flash-lite`, `gemini-4-hydrogen`, ücretsiz katman) | Faz 2b | YZ planlayıcının yedeği (`server/yz/yz.mjs`): NIM cevap vermezse aynı işi yapar. Ücretsiz katmanda Google veriyi ürün geliştirmek için kullanabilir; bu yüzden metin kutusunda kişisel veri yazılmaması uyarısı var. **Yaş koşulu:** 18 yaş üstü YZ araçları için mentörlerden alınan izin kapsamında (şartname 8.2f) kullanıldı. Anahtar yalnızca sunucuda |
| OpenRouter (`nvidia/nemotron-3.5-lightning:free`, `openrouter/free`, ücretsiz katman) | Faz 2b | Model denemesi (`tools/yz_deneme.py`). `server/yz/yz.mjs` zincirinde yedek basamak olarak var, 14.12 15.30'dan beri yayındaki sunucuda da anahtarı tanımlı; NIM ve Gemini cevap vermezse metni iş listesine çevirir, sayı üretmez |
| Claude Code (Anthropic, Claude Opus 5.5) | Faz 2b | YZ deneme seti ve model sırası, `server/plan.mjs` ve Planlayıcı'daki YZ kutusu, sunucuya kurulum ve alan adı, kılavuz kontrolü. Kayıtlar: `prompt_book/eren.md` R12–R28 |
| Claude (Anthropic), web araması | Faz 2a | Fikir araştırması (benzer ürünler, tarife, EPİAŞ API, TÜİK) ve yatırımcı anlatımı taslağı: `arastirma_yesil_saat.md`, `yatirimci_anlatimi.md` (proje dosyaları, repoda değil). Doğrulanmayan bilgiler dosyalarda etiketli |
| Claude (Anthropic), web sitesi sohbeti (Claude Code, Emir'in bilgisayarı) | Faz 2a, Faz 2b | Web sitesinin (`web/`) içerik ve tasarım kodu, Enes'in verisinin kontrolü, `web/` birleştirmesi |
| Claude (Anthropic), Sonnet 5.5 (Hearth/Claude Code bulut oturumu, Hasan'ın hesabı) | Faz 2b, Faz 3 | Veri doğrulama (Zenodo/EPİAŞ kaynaklı açık veriyle yıl ve mevsim kontrolü, IPCC katsayıları), sunum stratejisi ve literatür, README/PROJE sayı güncellemeleri, Prompt Book ve şartname uygunluk kontrolü. Kayıtlar: `prompt_book/hasan.md` H21–H43 |
| OpenAI Codex (GPT-6) | Faz 2b | Planlayıcı kapalı saat dışlama düzeltmesi, YZ yokken elle çalışma akışı ve arayüz iyileştirmeleri (`b9fb92d`, Prompt Book P17 / E80) |
| Antigravity (Google); modeller: Gemini 4 Neon, Gemini 4 Carbon, Gemini 4 Hydrogen, Gemini 3.8 Flash (Antigravity konuşma kaydına göre) | Faz 3 | 5 slaytlık etkileşimli HTML sunum (`docs/sunum/sunum.html`), 5 sayfalık teslim PDF'i (`docs/sunum/Yesil_Saat_Sunum.pdf`), 3 dakikalık kişi paylaşımlı konuşma metni (`docs/SUNUM_STRATEJISI.md` §6) ve şartname uygunluk belgeleri; tüm sayılar `web/public/data.json` ve `README.md`'den birebir alındı |
| Claude Code (Anthropic, Claude Opus 5.5), Enes'in oturumu | Faz 2a, Faz 2b, Faz 3 | EPİAŞ 2024–2026 indirme betiği ve günlük güncelleme Action'ı, tahmin modeli ve etki hesabı, yıl/mevsim ve tarife dilimi analizi, web anlatı bölümleri ve kasaba simülasyonu, tasarım birleştirmesi, yayın zip'i. Kayıtlar: `prompt_book/enes.md` N01–N35 |
| Antigravity (Google, Gemini), Enes'in oturumu | Faz 3 | Web arayüzünün SF Mono görünümlü yeniden tasarımı ve animasyonları (`c94d7fc`, Prompt Book N27) |
| Claude (Anthropic), proje, web sitesi ve sunum sohbetleri (Claude Code, Emir'in bilgisayarı) | Faz 3 | Teslim denetimi (build, canlı site, sızıntı ve sahte içerik taraması, `5018caf`), sunum PDF'inin repo sayılarıyla kontrolü ve konuşma notları (`docs/sunum/konusma_notlari.md`), Codex için web sitesi promptu. Kayıtlar: `prompt_book/emir.md` E83–E87 |

> **Yaş koşulu beyanı (Şartname 8.2f):** 18 yaş sınırı bulunan tüm YZ araçları ve API servisleri (NVIDIA NIM, Google Gemini API, Antigravity, OpenAI Codex vb.), 14.12.2026 tarihinde etkinlik mentörlerinden alınan izin ve organizatörün belirlediği yöntem çerçevesinde kullanılmıştır.

## En önemli 5 prompt (5N1K)

Ekibin yüzlerce kaydından, ürünün yönünü belirleyen beşi. Ayrıntı ve prompt metni her kişinin dosyasında, kayıt numarasıyla.

| | 1 · Fikri seçtik ([E29](prompt_book/emir.md)) | 2 · Projeyi üç başlığa böldük ([R13](prompt_book/eren.md)) | 3 · Veriyi sorguladık ([H20](prompt_book/hasan.md)) | 4 · YZ'yi sınadık ([R21](prompt_book/eren.md)) | 5 · Arayüzü kurduk ([N27](prompt_book/enes.md)) |
|---|---|---|---|---|---|
| **Kim?** | Emir Selahattin | Yağız Eren | Hasan Emir | Yağız Eren | Muhammed Enes |
| **Ne?** | İki fikri (Yeşil Saat, yemekhane atık kamerası) jüri ölçütlerine göre puanlatmak | Projeyi Evim, Yeşil saatler, YZ planlayıcı ve yayın başlıklarına ayırıp her biri için gereken veri ve araştırmayı planlamak | Kaggle 2018–2023 ile EPİAŞ 2024–2026 sonuçları neden çelişiyor, doğrulamak | Ücretsiz modellerin metni gerçekten iş listesine çevirip çevirmediğini ölçmek | Sitenin görsel dilini ve animasyonlarını kurmak |
| **Ne zaman?** | 14.12 11.07 · Faz 1 | 14.12 12.05 · Faz 2a | 14.12 12.45 · Faz 2a | 14.12 13.10 · Faz 2a | 14.12 14.17 · Faz 3 |
| **Nerede?** | Claude, proje sohbeti | Claude Code, `PROJE.md` §13 | Claude Code, `analysis/dogrulama.py` | Claude Code, `tools/yz_deneme.py` | Antigravity (Gemini), `web/src` |
| **Nasıl?** | Kriter bazlı tahmini puan tablosu (Yeşil Saat ~4,0, yemekhane ~3,4); puanlar YZ tahmini, jüri puanı değil | Her başlığa işaretlenebilir araştırma maddeleri (A1–D5) ve sorumlu tablosu; YZ anahtarı tarayıcıya hiç gitmeyecek şekilde sunucuya bağlandı | Doğrulama betiği çalıştırıldı; fark lisanssız güneşten çıktı, eklenince en yeşil saatler 11–14 oldu | 7 vaka (kişisel veri sızıntısı ve talimat saldırısı dahil) × 6 model; iki model 7/7, zayıflar sıradan çıkarıldı | SF Mono/JetBrains Mono arayüz, açılış perdesi, kinetik animasyon, Metodoloji çekmecesi |
| **Neden?** | Elimizdeki veriyle en çok etki yaratacak fikre karar vermek | Kapsamı dağıtmadan üç ana görevi aynı anda yürütebilmek | "Ucuz saat = yeşil saat" iddiasını sunmadan önce verinin buna gerçekten dayandığından emin olmak | YZ'nin sayı uydurmadığını ve kişisel veri sızdırmadığını kanıtlamak | Vatandaşın veriyi bir bakışta anlaması; jürinin sunum ve tasarım ölçütü |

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

> Numara notu: main ile birleştirmede numaralar çakıştı. Yağız Eren'in P3-P5 kayıtları korundu; bu bilgisayardaki ve buluttaki P3-P12 kayıtları P6-P15 oldu. Eski commit mesajlarındaki "Prompt Book P3-P12" buradaki P6-P15'tir.

### P6 · 11.08 · Faz 2a
- **Araç:** Claude (Claude Code, Opus 5.5)
- **Amaç:** Repoya yazılan proje fikrini bulmak, özetlemek ve hackathon kurallarına göre saat saat çalışma planı çıkarmak.
- **Prompt:**
  > fikir yüklendi
  >
  > readme nin içinde proje fikri var ve varsayılan olarak sonneti kullan zor işler için opusa, kolay işler için haiku ya geç limitimi idareli kullanmalıyım
- **Çıktı özeti:** Repo okundu. İlk bakışta fikir bulunamadı (README alanları boştu), kullanıcı fikrin README'de olduğunu söyleyince `PROJE.md` bulundu. Fikir, tema (TA-1) ve veri özetlendi. Faz 2a, 2b ve 3 için saat saat plan ve 4 açık soru sunuldu (hedef kullanıcı, PTF sütunu, roller, ürün adı). Kod yazılmadı, commit atılmadı.
- **Doğrulama / değişiklik:** Plan `HACKATHON_BAGLAM.md` §2 saatleri ve `PROJE.md` ile karşılaştırıldı. Koşulmuş kod ya da test yok, plan **doğrulanmadı** (uygulanınca sınanacak). İnsan katkısı: fikri ekip üretti, model tercihi (Sonnet varsayılan, zor işte Opus, kolay işte Haiku) kullanıcının kararı.
- **Commit:** yok (sohbet çıktısı; kayıt commit'i bu kayıtla birlikte atıldı)

- **Sonraki istem (11.22):**
  > görev kartı kalktı istediğimiz temadan istediğimiz problemi çözebiliyoruz
- **Karar:** proje TA-1 Temiz Enerji altında GreenHour (Yeşil Saat) olarak kalır. Görev Kartı'nın kalktığı kullanıcının sözüne dayanıyor, şartname 7.1c ile çelişebilir, organizatör duyurusuyla **teyit edilmedi**.

### P7 · 11.24 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5; web araması ve sayfa okuma)
- **Amaç:** GreenHour için lokasyona göre kullanılabilecek açık veri kaynaklarını internetten araştırıp `veriler.md` dosyasına yazmak.
- **Prompt:**
  > şimdi gir fetchel github rposunu şuanda temiz eneri ana alanı altında yazcağız şimdi reen hour projenmizdeki verileri bu claude üzerinden yapılacak ayrıca bir veriler.md dosyası olutur bu veriler dosyasında hackthon bağlamadki ve akıştaki şeylere bakacasksının işmdi bu verileri epiaş flndan unicef den fln vs. internetten deepsearh yapman lazım şimdi bu greenhour kapsamında lokasyona göre alacağımız verileri senin buman lazım kolay gelsin...
- **Çıktı özeti:** `veriler.md` oluşturuldu: EPİAŞ API, eptr2, Kaggle setleri, Ember, Electricity Maps, ENTSO-E, Open-Meteo, GEPA, İSO ve UNICEF için erişim, kapsam ve lisans. Ana bulgu: Türkiye'de il bazlı saatlik üretim ya da CO₂ verisi bulunamadı; öneri ulusal saatlik CO₂ + il seçimiyle yerel hava verisi. `AGENTS.md` tablosuna satır eklendi.
- **Doğrulama / değişiklik:** Yalnızca arama sonuçları ve açılabilen sayfalar okundu. Sayfada görülen bilgiler `✔`, görülmeyenler `?` işaretli (ör. Kaggle lisansları, Electricity Maps'te TR, Open-Meteo lisans metni, IPCC tablosu). UNICEF'ten kullanılabilir veri **bulunamadı**. Hiçbir veri indirilmedi, hiçbir sayı çalıştırılıp sınanmadı. Kullanmadan önce `docs/veri_kaynaklari.md` için tek tek doğrulanacak.
- **Commit:** `69d703c`

### P8 · 11.24 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5)
- **Amaç:** Kullanıcının YZ'ye verdiği istemlerin Prompt Book'a işlenmesi.
- **Prompt:**
  > yaptığım herşeyi prpmpt book a yükle
- **Çıktı özeti:** Hackathon açılışından beri (11.08) proje için verilen istemler P3–P5 olarak eklendi. Sabahki hazırlık kurulumu proje işi olmadığı için eklenmedi. Bundan sonraki istemler de aynı biçimde eklenecek.
- **Doğrulama / değişiklik:** İstem metinleri kullanıcının mesajlarından kelimesi kelimesine alındı (yazım hataları dahil). Saatler UTC+3.
- **Commit:** bu kaydın commit'i (`git log` ile bakın)

### P9 · 11.27 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5)
- **Amaç:** Veri çekmeye ve web sitesine başlamak; elektrik ihtiyacının hangi kaynaktan karşılandığını gösteren saatlik veriyi bulmak.
- **Prompt:**
  > şimdi websitesine ve veriere yavaştan başlamak istiyorum.verileri çekmeye başla ve bu projede bizi öne çıkaracak verileri fln eklememiz lazım epiaştan yada türkiyedeki herhangi bir konmdaki elektrik ihtiyacaının nereden karşılandığının bize verisi lazım,
- **Çıktı özeti:** `web/` iskeleti (Vite, TypeScript, Chart.js): yeşil saat çipleri, saatlik CO₂ grafiği, cihaz tasarruf hesabı, doğrulama kartı; `data.json` yoksa "veri henüz yok" der. Veri **indirilemedi**: bu oturumun ağı EPİAŞ, Kaggle, Open-Meteo ve Ember adreslerine izin vermiyor (HTTP 403).
- **Doğrulama / değişiklik:** `npm run build` geçti. `analysis/hesapla.py` ile geçici **sentetik** bir CSV'den üretilen JSON ile ekran açıldı, tasarruf cümlesi ve grafik hatasız çalıştı (konsolda hata yok). Bu test verisi ve çıktıları silindi, commit edilmedi; gerçek veriyle **henüz denenmedi**. Takımdan biri Kaggle CSV'yi indirince `python analysis/hesapla.py data/ham/<dosya>.csv` ile denenecek.
- **Commit:** `7a5c2e7`

### P10 · 11.36 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5)
- **Amaç:** İnternetten çekilebilen her veriyi indirmek ve rapor vermek.
- **Prompt:**
  > şimdi sen ne kadar veri alabildin? internetten kaynaklarını fetchleybileceğimiz ne kadar verimiz varsa onu  kullanacağız bana rapor ver
- **Çıktı özeti:** 12 adrese erişim denendi. Yalnızca GitHub (raw.githubusercontent.com ve api.github.com) açıktı. OWID energy-data'dan Türkiye'nin 41 yıllık (1985–2025) yıllık verisi indirildi (`data/ham/owid_turkiye_yillik.csv`, git dışı). EPİAŞ, Kaggle, Open-Meteo, Ember, Electricity Maps, ENTSO-E, Mendeley, Dünya Bankası ve Global Solar Atlas ağ politikası yüzünden (HTTP 403) indirilemedi.
- **Doğrulama / değişiklik:** İndirilen dosya pandas ile okundu, 41 satır, 2025 için karbon yoğunluğu 474,7 g/kWh görüldü. Bu veri yıllıktır, saatlik değildir; saatlik analiz için yeterli değil. Lisans README'sinden okundu (CC BY 4.0, üçüncü taraf bileşenleri ayrı).
- **Commit:** `2bf1a29`

### P11 · 11.55 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5; ekip üyesinin bilgisayarında)
- **Amaç:** Saatlik veriyi indirip analizden arayüze kadar gerçek veriyle çalıştırmak.
- **Prompt:**
  > 1.yolu uygula

  > yaptığın commitleri bana da sunabilir misin
- **Çıktı özeti:** Open-Meteo (5 il, 2023), Mendeley (2015-2020) ve Ember (Türkiye) indirildi; EPİAŞ ve Kaggle giriş istediği için alınmadı. `analysis/temizle.py` Mendeley sütunlarını yanlış okuyordu (ithal kömür ve hidro atlanıyor, YEKDEM sütunları ve üç para birimindeki fiyat toplanıyordu); eşleme düzeltildi, test eklendi. `data.json` ve iki grafik gerçek veriden üretildi.
- **Doğrulama / değişiklik:** `python analysis/test_hesapla.py` geçti, `npm run build` geçti, arayüz tarayıcıda hatasız açıldı. Son 28 gün: model MAE 23,0 g/kWh, yeşil saat isabeti 0,911; "dünkü aynı saat" kıyası MAE 21,5, isabet 0,821. Model MAE'de kıyastan **iyi değil**. Veride güneş neredeyse yok (bkz. `docs/veri_kaynaklari.md` § Sınırlar).
- **Commit:** `analiz` ve `veri` commit'leri (`git log` ile bakın)

### P12 · 12.06 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5; web araması ve sayfa okuma)
- **Amaç:** Hesap gerektirmeyen, 2021 sonrası ve güneşli yılları içeren saatlik üretim verisini bulmak.
- **Prompt:**
  > daha fazla veri bulmamız lazım bazı yerlere hesapsız girmeye çalış.Derin araştırma yapmaya devam et,
  >
  > bu kaynak taraması bittiğinde repoya ekle
- **Çıktı özeti:** `veriler.md` §9: GitHub'da herkese açık iki EPİAŞ derlemesi (2019–2023 saatlik, 2026 saatlik), bir yıllık TEİAŞ derlemesi, Kaggle ve MDPI makalesi. Lisansı olmayanlar işaretlendi.
- **Doğrulama / değişiklik:** Yalnızca kaynak sayfaları okundu, dosyalar bu kayıtta **indirilip doğrulanmadı** (bilgisayardaki oturum yapıyor). Kimlik doğrulama aşılmadı. Lisansız verinin ham dosyası repoya konmaz.
- **Commit:** `e43c13b`

### P13 · 12.15 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5; ekip üyesinin bilgisayarında)
- **Amaç:** Hesap istemeyen ek açık veriyi indirmek, güneş sütununu doğrulamak ve analizi güncel veriyle çalıştırmak.
- **Prompt:**
  > bu kaynak taraması bittiğinde repoya ekle
- **Çıktı özeti:** 2019-2023 saatlik EPİAŞ üretimi (43.824 saat), Arca HES, bir güneş santrali seti, 2026 günlük özetleri ve 1975-2022 yıllık veri indirildi. `temizle.py` yeni veride `sun` ve `importCoal` sütunlarını tanımıyordu; düzeltildi, test eklendi. `data.json` ve grafikler 2019-2023 verisinden yeniden üretildi.
- **Doğrulama / değişiklik:** Rüzgâr, hidro, gaz ve kömür yıllık toplamları Ember ile uyuştu; güneş uyuşmadı (2023: 3,86 / 18,40 TWh, yalnızca lisanslı santraller). `python analysis/test_hesapla.py` geçti. Ortalama en yeşil saatler 17-20. Son 28 gün: model MAE 35,4 g/kWh, isabet 0,42; "dünkü aynı saat" MAE 31,4, isabet 0,375. Model MAE'de kıyastan **iyi değil**.
- **Commit:** `analiz` ve `veri` commit'leri (`git log` ile bakın)

### P14 · 12.20 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5; ekip üyesinin bilgisayarında)
- **Amaç:** Kaggle "Hourly energy data, Türkiye 2018-2023" dosyasını okuyup analizi onunla çalıştırmak.
- **Prompt:**
  > kaggledakini indirdim
- **Çıktı özeti:** 52.584 saat, 22 sütun. `temizle.py` bu dosyanın zaman biçimini ("gg:aa:yyyy:ss:dd"), `coal_imported`, `naphtha` ve `TRY/MWh` sütunlarını tanımıyordu; düzeltildi, test eklendi. `data.json` ve grafikler bu veriden üretildi.
- **Doğrulama / değişiklik:** Eksik değer yok; negatif: güneş 13 saat (en az -1,7 MWh), `international` ticaret sütunu (normal). Güneş Ember ile uyuşmuyor (2023: 3,84 / 18,40 TWh), diğer kaynaklar uyuşuyor. Testler geçti. En yeşil saatler 17-20. Son 28 gün: model MAE 35,5 g/kWh, isabet 0,375; "dünkü aynı saat" MAE 32,2, isabet 0,321.
- **Commit:** `analiz` ve `veri` commit'leri (`git log` ile bakın)

### P15 · 12.27 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5; ekip üyesinin bilgisayarında)
- **Amaç:** Fikri "ucuz saat ile yeşil saat aynı değil" bulgusu üzerine kurmak; analiz, arayüz ve belgeleri güncellemek.
- **Prompt:**
  > 1 i yap

  Yönlendirme özeti (proje asistanı): data.json'a saatlik PTF ve en ucuz / en yeşil saat alanları, çift eksenli grafik, arayüzde bulgu cümlesi, CO₂/fiyat seçimi ve dürüstlük notları, README, PROJE.md, veri kaynakları.
- **Çıktı özeti:** `hesapla.py` 2023 özeti ve yeni grafik2; arayüz güncellendi; README, PROJE.md, `docs/veri_kaynaklari.md` dolduruldu.
- **Doğrulama / değişiklik:** Testler ve `npm run build` geçti, ekran tarayıcıda konsol hatasız açıldı, seçim üç örnekle denendi. 2023: en ucuz 12.00, en düşük CO₂ 18-20 ve 22. "Sabah daha yeşil" ve "akşam fosil payı artar" iddiaları bu veride çürütüldü.
- **Commit:** `analiz`, `arayuz` ve `belge` commit'leri (`git log` ile bakın)

### P16 · 12.35 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5; ekip üyesinin bilgisayarında)
- **Amaç:** Ekibin main dalındaki işi bizim dala birleştirip her şeyi GitHub'a göndermek.
- **Prompt:**
  > yaptığımız bütün değişiklikleri githuba eklemeiz gerekiyor bundan sonra yapılacalakları ekle,daha önce yaptıklarımızı ekledik mi diye kontrol et
- **Çıktı özeti:** `origin/main` dala birleştirildi; çakışmalarda iki tarafın içeriği korundu, Prompt Book numaraları P6-P15'e kaydırıldı, `data.json` ve grafikler Kaggle verisinden yeniden üretildi.
- **Doğrulama / değişiklik:** `python analysis/test_hesapla.py` geçti, `npm run build` geçti. Mendeley `_resm` sütunlarının üretime eklenip eklenmeyeceği konusunda iki not çelişiyor; takım kararı bekliyor (`docs/veri_kaynaklari.md`).
- **Commit:** birleştirme commit'i (`git log` ile bakın)

### P17 · 14.26 · Faz 2b

- **Araç:** OpenAI Codex (GPT-6)
- **Amaç:** Yeşil Saat mobil tasarımı ve saat seçimi.
- **Prompt ve yanıt:** [E80](prompt_book/tam/emir.md#e80)
- **Çıktı özeti:** Fotoğraf, cam sekmeler, etkileşimli saat grafiği ve Evim. Planlayıcı arayüzden kaldırıldı.
- **Doğrulama:** TypeScript, Vite ve Chrome ekran testleri geçti. Gerçek telefon titreşimi doğrulanmadı.
- **Commit:** df0ed48, b9fb92d, ef04e5f, c418c29

### P18 · 14.51 · Faz 2b
- **Araç:** OpenAI Codex (GPT-6)
- **Amaç:** Saat seçimi ve kullanım kolaylığı.
- **Prompt ve yanıt:** [E81](prompt_book/tam/emir.md#e81)
- **Çıktı özeti:** Kaydırmalı saat, anlık karşılaştırma, Evim ve geçişler.
- **Doğrulama:** npm run build, Chrome ekran denemeleri. Fiziksel cihaz testi yapılmadı.
- **Commit:** 6057bf7

### P19 · 15.05 · Faz 3
- **Araç:** OpenAI Codex (GPT-6)
- **Amaç:** Evim ve etki hesabı arayüzlerini sadeleştirmek.
- **Prompt ve yanıt:** [E82](prompt_book/tam/emir.md#e82)
- **Çıktı özeti:** Cihaz simgeleri, anlık öneri, açılır teknik ayrıntılar.
- **Doğrulama:** npm run build ve Chrome ekran testleri. Fiziksel telefon testi yapılmadı.
- **Commit:** 6a13a06

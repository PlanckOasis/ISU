# Prompt Book ve YZ Kullanım Beyanı

Şartname 8.2 (a, b): en az **5 önemli prompt**; her kayıtta araç, amaç, prompt metni, çıktı özeti ve çıktının nasıl doğrulandığı / neden değiştirildiği. Beyan edilmeyen YZ kullanımı akademik dürüstlük ihlalidir.
Her kayıt, o işin yapıldığı commit ile eşleşir; jüri git geçmişinden doğrulayabilir.

## YZ Kullanım Beyanı

| Araç (model) | Hangi faz | Ne için kullanıldı |
|---|---|---|
| Claude (Claude Code) | Faz 1, Faz 2a | Şartname, kılavuz ve organizatör MCP'sini okuyup takım için bağlam dosyası (`HACKATHON_BAGLAM.md`) ve proje bağlamı (`PROJE.md`) hazırlama |
| | | |

## Prompt kayıtları

<!-- Yeni kaydı bu şablonu kopyalayarak en alta ekle. -->

### P1 · [SAAT] · [FAZ]
- **Araç:**
- **Amaç:**
- **Prompt:**
  > 
- **Çıktı özeti:**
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

### P2 · 11.08 · Faz 2a
- **Araç:** Claude (Claude Code, Opus 5.5)
- **Amaç:** Repoya yazılan proje fikrini bulmak, özetlemek ve hackathon kurallarına göre saat saat çalışma planı çıkarmak.
- **Prompt:**
  > fikir yüklendi
  >
  > readme nin içinde proje fikri var ve varsayılan olarak sonneti kullan zor işler için opusa, kolay işler için haiku ya geç limitimi idareli kullanmalıyım
- **Çıktı özeti:** Repo okundu. İlk bakışta fikir bulunamadı (README alanları boştu), kullanıcı fikrin README'de olduğunu söyleyince `PROJE.md` bulundu. Fikir, tema (TA-1) ve veri özetlendi. Faz 2a, 2b ve 3 için saat saat plan ve 4 açık soru sunuldu (hedef kullanıcı, PTF sütunu, roller, ürün adı). Kod yazılmadı, commit atılmadı.
- **Doğrulama / değişiklik:** Plan `HACKATHON_BAGLAM.md` §2 saatleri ve `PROJE.md` ile karşılaştırıldı. Koşulmuş kod ya da test yok, plan **doğrulanmadı** (uygulanınca sınanacak). İnsan katkısı: fikri ekip üretti, model tercihi (Sonnet varsayılan, zor işte Opus, kolay işte Haiku) kullanıcının kararı.
- **Commit:** yok (sohbet çıktısı; kayıt commit'i bu kayıtla birlikte atıldı)

### P3 · 11.22 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5)
- **Amaç:** Görev Kartı kalktığı için tema ve problem seçimini güncel kurala bağlamak.
- **Prompt:**
  > görev kartı kalktı istediğimiz temadan istediğimiz problemi çözebiliyoruz
- **Çıktı özeti:** Karar: proje TA-1 Temiz Enerji altında GreenHour (Yeşil Saat) olarak kalır. `PROJE.md` §9'daki "Görev Kartı'na uyuyor mu?" sorusu bu bilgiyle kapanmış sayılır; bunu işleyen düzenleme takımın işi.
- **Doğrulama / değişiklik:** Görev Kartı'nın kalktığı kullanıcının sözüne dayanıyor, şartnamedeki 7.1c ("özel kısıta göre geliştirilir") ile **çelişebilir**; organizatör duyurusuyla teyit edilmedi. Doğrulanmadı.
- **Commit:** yok (karar, kod değişikliği yok)

### P4 · 11.24 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5; web araması ve sayfa okuma)
- **Amaç:** GreenHour için lokasyona göre kullanılabilecek açık veri kaynaklarını internetten araştırıp `veriler.md` dosyasına yazmak.
- **Prompt:**
  > şimdi gir fetchel github rposunu şuanda temiz eneri ana alanı altında yazcağız şimdi reen hour projenmizdeki verileri bu claude üzerinden yapılacak ayrıca bir veriler.md dosyası olutur bu veriler dosyasında hackthon bağlamadki ve akıştaki şeylere bakacasksının işmdi bu verileri epiaş flndan unicef den fln vs. internetten deepsearh yapman lazım şimdi bu greenhour kapsamında lokasyona göre alacağımız verileri senin buman lazım kolay gelsin...
- **Çıktı özeti:** `veriler.md` oluşturuldu: EPİAŞ API, eptr2, Kaggle setleri, Ember, Electricity Maps, ENTSO-E, Open-Meteo, GEPA, İSO ve UNICEF için erişim, kapsam ve lisans. Ana bulgu: Türkiye'de il bazlı saatlik üretim ya da CO₂ verisi bulunamadı; öneri ulusal saatlik CO₂ + il seçimiyle yerel hava verisi. `AGENTS.md` tablosuna satır eklendi.
- **Doğrulama / değişiklik:** Yalnızca arama sonuçları ve açılabilen sayfalar okundu. Sayfada görülen bilgiler `✔`, görülmeyenler `?` işaretli (ör. Kaggle lisansları, Electricity Maps'te TR, Open-Meteo lisans metni, IPCC tablosu). UNICEF'ten kullanılabilir veri **bulunamadı**. Hiçbir veri indirilmedi, hiçbir sayı çalıştırılıp sınanmadı. Kullanmadan önce `docs/veri_kaynaklari.md` için tek tek doğrulanacak.
- **Commit:** `69d703c`

### P5 · 11.24 · Faz 2a
- **Araç:** Claude (Claude Code, Sonnet 5.5)
- **Amaç:** Kullanıcının YZ'ye verdiği istemlerin Prompt Book'a işlenmesi.
- **Prompt:**
  > yaptığım herşeyi prpmpt book a yükle
- **Çıktı özeti:** Hackathon açılışından beri (11.08) proje için verilen istemler P2–P5 olarak eklendi. Sabahki hazırlık kurulumu proje işi olmadığı için eklenmedi. Bundan sonraki istemler de aynı biçimde eklenecek.
- **Doğrulama / değişiklik:** İstem metinleri kullanıcının mesajlarından kelimesi kelimesine alındı (yazım hataları dahil). Saatler UTC+3.
- **Commit:** bu kaydın commit'i (`git log` ile bakın)

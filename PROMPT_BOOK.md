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

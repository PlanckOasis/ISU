# Yapay zekâ ajanları için kurallar (Claude Code, OpenCode, Codex…)

> **Önce oku:** tüm bağlam (saatler, temalar, veri setleri, mimari, puanlama, YZ kuralları) [`HACKATHON_BAGLAM.md`](HACKATHON_BAGLAM.md).

Bu repo "İklim Verisinden Akıllı Çözümlere" hackathonu (14.12.2026) için. Esas belge: `docs/sartname/sartname-09112026.pdf`. Kılavuz/MCP ile çelişirse **şartname geçerlidir**. Şartname maddeleri ve farklar: `HACKATHON_BAGLAM.md` §11.

## Geliştirme kuralları (önce bunlar)

### 1. Her konunun tek bir dosyası var
Yeni bir belge ya da betik açmadan önce aşağıdaki tabloya bak ve repoda ara (`git ls-files`, `grep`). Konunun dosyası varsa **ona ekle**, yenisini açma.

| Konu | Tek dosya |
|---|---|
| Yarışma bağlamı: saatler, kurallar, veri, mimari, puanlama, şartname farkları | `HACKATHON_BAGLAM.md` |
| Proje: amaç, problem, ekip ve roller, kurulum, çalıştırma | `README.md` |
| Proje fikri ve teknik kararlar: veri planı, hesap mantığı, doğrulama, mimari, açık sorular | `PROJE.md` (README'deki kısa alanlar buradan özetlenir) |
| Ajan ve geliştirme kuralları | `AGENTS.md` (tam metin). `CLAUDE.md` bunu içe aktarır ve yalnızca git geçmişi ve Prompt Book kurallarının kısa özetini taşır. |
| Aday veri kaynakları araştırması (lokasyon, EPİAŞ, hava, emisyon; kullanılanlar `docs/veri_kaynaklari.md`'ye geçer) | `veriler.md` |
| Önemli promptlar ve YZ Kullanım Beyanı (teslim edilir) | `PROMPT_BOOK.md` (içindekiler + ortak kayıtlar) |
| Kişi bazlı ham prompt kaydı (her üye kendi dosyasına, birebir) | `prompt_book/<isim>.md` |
| Prompt ve YZ cevabının birebir tam metni (kişi başına) | `prompt_book/tam/<isim>.md` |
| Veri Kaynakları Listesi (teslim edilir) | `docs/veri_kaynaklari.md` |
| Resmî şartname ve organizatör kılavuzu | `docs/sartname/`, `docs/KILAVUZ.md` (**değiştirilmez**, kaynak belge) |
| Sunum stratejisi ve konuşma metni | `docs/SUNUM_STRATEJISI.md` |
| Sunum slaytları (≤5 slayt teslim PDF'i ve HTML kaynağı) | `docs/sunum/Yesil_Saat_Sunum.pdf`, `docs/sunum/sunum.html` |
| Python analizi ve TypeScript arayüzü | `HACKATHON_BAGLAM.md` §5'teki klasör yapısı |
| Araştırma ekranındaki ek okuma dosyaları (yalnız yayımlanabilir içerik) | `docs/arastirma/<konu>.md` |
| Kasaba enerji dengesi testleri | `web/sebeke.test.mjs` |

- Tabloda olmayan yeni bir konu çıkarsa dosyayı aç ve **bu tabloya satır ekle**.
- Aynı bilgiyi iki dosyaya yazma. Gerekirse öbür dosyadan bağlantı ver ("bkz. X §N").
- `_v2`, `_final`, `_yeni`, `kopya` gibi sürüm kopyaları açma; sürüm geçmişi git'tir.

### 2. Var olanı bozmadan geliştir
- Değiştireceğin dosyayı önce **oku**. İşine yarayan bir şey varsa (fonksiyon, bölüm, grafik, veri temizliği) onu kullan ya da genişlet; aynı işi yapan ikinci bir kod yazma.
- Çalışan kodu ya da başkasının yazdığı bölümü silme, baştan yazma. Küçük ve hedefli değişiklik yap. Bir şey gerçekten yanlışsa düzelt ve commit mesajında neden değiştirdiğini yaz.
- Belgelerde var olan başlık düzenini koru. Yeni bilgiyi uygun bölüme ekle, ya da en sona yeni numaralı bir bölüm aç.
- Bir kod değişikliğinden sonra onu **çalıştır** (betik, `npm run dev` ya da test). Önceden çalışan bir şey bozulduysa commit etme.
- Bilgiler çelişirse (örneğin saatler) birini sessizce silme. İkisini de kaynağıyla yaz, takıma sor.

### 3. Git
- İşe başlamadan önce `git pull --rebase` yap. Küçük commit at, hemen push et.
- Çakışma olursa iki tarafı da oku ve birleştir. Başkasının değişikliğini atma.
- İki kişi aynı dosyada aynı anda çalışmasın. Kim neyi yapıyor, takımda söyleyin.

### 4. Geliştirme aşamaları git geçmişinde görünür
Jüri çalışma geçmişine bakabilir (şartname 8.2c). Geçmiş, yarışma süresince kimin neyi hangi fazda yaptığını göstermelidir.

- **Her anlamlı adım ayrı bir commit olsun.** Örnekler: veri okundu, veri temizlendi, grafik 1 eklendi, hesap mantığı yazıldı, arayüz veriyi okuyor. Günün sonunda tek dev bir commit atılmaz. Bitince **hemen push** edilir.
- **Commit mesajı biçimi:** `[Faz X] alan: ne yapıldı`
  - Faz: `Faz 1`, `Faz 2a`, `Faz 2b`, `Faz 3`
  - Alan: `problem`, `veri`, `analiz`, `grafik`, `prototip`, `arayuz`, `test`, `sunum`, `belge`, `duzeltme`
  - Örnek: `[Faz 2a] veri: Kandilli 2024 CSV'si okundu, eksik satırlar atıldı`
  - YZ kullanıldıysa mesajın gövdesine `YZ: <araç> · Prompt Book P<n>` satırını ekle.
- **Faz sonu etiketi:** Her fazın son commit'ine etiket koy ve push et:
  ```
  git tag -a faz-1 -m "Faz 1 bitti: problem, kullanıcı, hikâyeler, veri seçimi"
  git push origin --tags
  ```
  Etiketler: `faz-1`, `ara-hedef-1230`, `mbc` (Minimum Başarı Çıktısı), `teslim`.
- **Geçmiş yeniden yazılmaz:** `git push --force`, push edilmiş commit'te `git commit --amend`, `git rebase -i` ve geçmiş silme yasak. Hata yapıldıysa yeni bir düzeltme commit'iyle düzeltilir; `git revert` serbest.
- **Birleştirme:** Dal kullanılırsa PR **merge commit** ile birleştirilir; squash kapalı ki ara adımlar kaybolmasın. Kendi itilmemiş commit'lerin için `git pull --rebase` serbest.
- **Kimin yaptığı görünsün:** Herkes kendi GitHub hesabıyla commit atar. Başkası adına commit atılmaz.
- **Sır yok:** `.env`, anahtar ya da kişisel veri commit edilmez. Edilirse geçmiş silinmez; hemen takıma ve mentöre söylenir.

## Prompt kaydı (zorunlu)
- Önemli her işten sonra (problem tanımı, veri analizi, kod üretimi, grafik, sunum metni) `PROMPT_BOOK.md`'ye şablona uygun yeni kayıt ekle: araç ve model, amaç, prompt metni, çıktı özeti, doğrulama. Doğrulamayı uydurma: çalıştırdıysan sonucu yaz, çalıştırmadıysan "doğrulanmadı" yaz.
- Kullanılan aracı `PROMPT_BOOK.md` içindeki YZ Kullanım Beyanı tablosuna ekle (yoksa).
- Kayda, o işin commit kısa kodunu yaz (`git log --oneline -1`).

## Prompt Book kuralları (her YZ uyar)
Bu kurallar Prompt Book'a yazan her yapay zekâ ve her üye içindir.
1. **Birebir kayıt.** Prompt ve YZ cevabı kelimesi kelimesine yazılır. Kısaltma, özet, yuvarlama, yazım düzeltmesi ve sonunu değiştirme yok. Cevabın tam metni `prompt_book/tam/<isim>.md` dosyasına, `## <no>` başlığı altına yazılır. Kayıttaki "Çıktı özeti" yalnız gezinme içindir; tam metin esastır.
2. **Kişi önekli, benzersiz numara.** E = Emir, N = Enes, R = Yağız Eren, H = Hasan Emir, P = ortak kayıt. Yeni kayıt, dosyadaki en büyük numaradan bir sonrakini alır. Şablon başlığı numara taşımaz. Yazmadan önce `git pull --rebase` yap.
3. **Eski kayıt değişmez.** Numara, prompt ve cevap metni sonradan değiştirilmez. Hata ya da eksik çıkarsa yeni bir düzeltme kaydı eklenir ve eski kayda bağlantı verilir. Atlanan bir prompt bulunursa sona yeni numarayla eklenir, gerçek saati yazılır.
4. **Başkasının promptu.** Bir üye başkasının promptunu yapıştırırsa kayıtta "ekip arkadaşının promptu, bağlam için yapıştırıldı" diye etiketlenir. Asıl kayıt sahibinin dosyasında durur.
5. **Kişisel veri yok.** Ad-soyad, telefon, adres, e-posta `[ad-soyad gizlendi]` gibi işaretlenir (şartname 8.2ç). Bunun dışında metin değişmez.
6. **Doğrulama gerçek.** Yalnız yapılan kontrol yazılır. Yapılmadıysa "Yok" yazılır.
7. **Araç adı** yazılır (ör. "Claude (Anthropic)"); her yeni araç `PROMPT_BOOK.md` YZ Kullanım Beyanı tablosuna eklenir.

## Hedef, süre ve şartname kuralları
Saatler, Minimum Başarı Çıktısı, teslim listesi ve YZ kuralları `HACKATHON_BAGLAM.md` §2, §7, §8 ve §11'de. Burada tekrar edilmez.
Kısaca: kişisel veri yok · sentetik veri etiketlenir · her sayının kaynağı `docs/veri_kaynaklari.md`'de · parola ya da API anahtarı repoya girmez.

Hackathon bilgisi için `iklim-hackathon` MCP sunucusunu kullan (`tools/iklim-hackathon-mcp.mjs`).

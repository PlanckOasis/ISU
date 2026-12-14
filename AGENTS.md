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
| Ajan ve geliştirme kuralları | `AGENTS.md` (`CLAUDE.md` yalnızca bunu içe aktarır, içine kural yazılmaz) |
| Önemli promptlar ve YZ Kullanım Beyanı (teslim edilir) | `PROMPT_BOOK.md` |
| Ham prompt kaydı | `docs/prompt_gunlugu.md` (yalnızca sonuna eklenir) |
| Veri Kaynakları Listesi (teslim edilir) | `docs/veri_kaynaklari.md` |
| Resmî şartname ve organizatör kılavuzu | `docs/sartname/`, `docs/KILAVUZ.md` (**değiştirilmez**, kaynak belge) |
| Python analizi ve TypeScript arayüzü | `HACKATHON_BAGLAM.md` §5'teki klasör yapısı |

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

## Prompt kaydı (zorunlu)
- Önemli her işten sonra (problem tanımı, veri analizi, kod üretimi, grafik, sunum metni) `PROMPT_BOOK.md`'ye şablona uygun yeni kayıt ekle: araç ve model, amaç, prompt metni, çıktı özeti, doğrulama. Doğrulamayı uydurma: çalıştırdıysan sonucu yaz, çalıştırmadıysan "doğrulanmadı" yaz.
- Kullanılan aracı `PROMPT_BOOK.md` içindeki YZ Kullanım Beyanı tablosuna ekle (yoksa).
- Claude Code'da ham promptlar `docs/prompt_gunlugu.md`'ye otomatik yazılır; başka araçta sen ekle.

## Hedef, süre ve şartname kuralları
Saatler, Minimum Başarı Çıktısı, teslim listesi ve YZ kuralları `HACKATHON_BAGLAM.md` §2, §7, §8 ve §11'de. Burada tekrar edilmez.
Kısaca: kişisel veri yok · sentetik veri etiketlenir · her sayının kaynağı `docs/veri_kaynaklari.md`'de · parola ya da API anahtarı repoya girmez.

Hackathon bilgisi için `iklim-hackathon` MCP sunucusunu kullan (`tools/iklim-hackathon-mcp.mjs`).

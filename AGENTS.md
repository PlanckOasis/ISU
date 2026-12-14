# Yapay zekâ ajanları için kurallar (Claude Code, OpenCode, Codex…)

Bu repo "İklim Verisinden Akıllı Çözümlere" hackathonu (14.12.2026) için. Esas belge: `docs/sartname/sartname-09112026.pdf`. Kılavuz/MCP ile çelişirse **şartname geçerlidir**.

## Prompt kaydı (zorunlu)
- Önemli her işten sonra (problem tanımı, veri analizi, kod üretimi, grafik, sunum metni) `PROMPT_BOOK.md`'ye şablona uygun yeni kayıt ekle: araç ve model, amaç, prompt metni, çıktı özeti, doğrulama. Doğrulamayı uydurma: çalıştırdıysan sonucu yaz, çalıştırmadıysan "doğrulanmadı" yaz.
- Kullanılan aracı `PROMPT_BOOK.md` içindeki YZ Kullanım Beyanı tablosuna ekle (yoksa).
- Claude Code'da ham promptlar `docs/prompt_gunlugu.md`'ye otomatik yazılır; başka araçta sen ekle.

## Şartname kuralları
- Kişisel veri (ad-soyad, T.C. no, telefon, adres, fotoğraf, ses, sağlık) kullanma; gerekirse kurgusal veri kullan ve belirt.
- Üretilen/tahmini veri "örnek/sentetik veri" diye etiketlenir, gerçek ölçüm gibi sunulmaz.
- Sunumdaki her sayının kaynağı `docs/veri_kaynaklari.md`'de olmalı (bağlantı, indirme tarihi, lisans).
- 18 yaş altı kişilerin görüntü/ses/benzerliği ve telifli marka/karakter kullanılmaz.
- Parola, API anahtarı, token repoya girmez.

## Hedef ve süre (şartname 6.1–6.2, 7.3)
- 12.30: veri analizi + en az 2 grafik + prototip iskeleti.
- 14.30: Minimum Başarı Çıktısı = temizlenmiş veri analizi, en az 2 grafik, basit kural/hesap mantığı, tek ekranlı prototip; gerçek veriyi okur, test edilmiş.
- 15.30 kesin teslim: ≤5 slayt PDF, Prompt Book + YZ Beyanı, Veri Kaynakları Listesi, kısa README.
- Diller: Python (analiz) ve TypeScript (arayüz).

Hackathon bilgisi için `iklim-hackathon` MCP sunucusunu kullan (`tools/iklim-hackathon-mcp.mjs`).

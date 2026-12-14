@AGENTS.md
@HACKATHON_BAGLAM.md
@PROJE.md
@veriler.md

## Git geçmişi (kısa özet, tam metin: AGENTS.md §4)
- Her anlamlı adımı ayrı commit'le ve hemen push et. Mesaj biçimi: `[Faz X] alan: ne yapıldı`. YZ kullanıldıysa gövdeye `YZ: <araç> · Prompt Book P<n>` yaz.
- Faz sonunda etiket: `faz-1`, `ara-hedef-1230`, `mbc`, `teslim` (`git push origin --tags`).
- Force push, push edilmiş commit'i amend etme, `rebase -i` yok. Hata düzeltme commit'iyle düzeltilir.
- Önemli YZ işini `PROMPT_BOOK.md`'ye commit koduyla kaydet.

## Prompt Book kuralları (kısa özet, tam metin: AGENTS.md "Prompt Book kuralları")
- Prompt ve YZ cevabı **birebir** yazılır: kısaltma, özet, yuvarlama, sonunu değiştirme yok. Tam metin `prompt_book/tam/<isim>.md`.
- Numara kişi önekli ve benzersiz: E Emir, N Enes, R Yağız Eren, H Hasan Emir, P ortak. Şablon numara taşımaz.
- Eski kayıt değişmez; hata olursa yeni düzeltme kaydı eklenir.
- Kişisel veri yok (`[ad-soyad gizlendi]`). Doğrulama gerçek; yapılmadıysa "Yok".

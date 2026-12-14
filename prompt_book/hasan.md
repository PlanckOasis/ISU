# Prompt Book · Hasan Emir

[← İçindekiler](../PROMPT_BOOK.md)

- **Araç:** Claude (Anthropic), Claude Code proje oturumu. Kayıtlar yarışma açılışından sonraki, bu projeye ait mesajlardır (sabahki hazırlık kurulumu dahil değil). Saatler İstanbul saati.
- Promptları **birebir** kopyala, yazım hatalarını düzeltme. Kişisel veri varsa `[ad-soyad gizlendi]` yaz.
- Doğrulama alanına yalnızca gerçekten yaptığın kontrolü yaz; yapmadıysan "Yok".
- **★** = önemli prompt.

## 14 Aralık 2026 · Yarışma günü

<!-- Yeni kaydı bu şablonla en alta ekle. -->

### ŞABLON (kayıt değil) · H?? · [SAAT] · [FAZ]
- **Amaç:**
- **Prompt:**
  > 
- **Çıktı özeti:**
- **Tam metin (prompt ve cevap birebir):** [tam/<isim>.md#<no>](tam/<isim>.md#<no>)
- **Doğrulama / değişiklik:**
- **Commit:**

### H01 · 14.12 11.08 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Opus 5.5)
- **Amaç:** Repodaki fikri bulmak ve saat saat plan çıkarmak.
- **Prompt:**
> fikir yüklendi
- **Çıktı özeti:** Fikir repoda bulunamadı, saat saat plan ve 4 soru sunuldu. Kod yok.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h01](tam/hasan.md#h01)
- **Doğrulama / değişiklik:** Yok (plan, çalıştırılmadı)
- **Commit:** yok

### H02 · 14.12 11.19 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Opus 5.5)
- **Amaç:** Fikrin README/PROJE.md içinde olduğunu bildirmek, model tercihini söylemek.
- **Prompt:**
> readme nin içinde proje fikri var ve varsayılan olarak sonneti kullan zor işler için opusa ,kolay işler için haiku ya geç limitimi idareli kullanmalıyım
- **Çıktı özeti:** Yeşil Saat (TA-1) bulundu, plan güncellendi, model tercihi (Sonnet varsayılan) not alındı.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h02](tam/hasan.md#h02)
- **Doğrulama / değişiklik:** Yok (plan)
- **Commit:** yok

### H03 · 14.12 11.22 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Görev Kartı kalktı bilgisini vermek.
- **Prompt:**
> 1.görev kartı kalktı istediğimiz temadan istediğimiz problemi çözebiliyoruz,
- **Çıktı özeti:** Karar: proje TA-1 altında GreenHour olarak kalır. Ayrı cevap verilmedi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h03](tam/hasan.md#h03)
- **Doğrulama / değişiklik:** Yok. Şartname 7.1c ile çelişebilir, organizatörden teyit edilmedi.
- **Commit:** yok

### H04 ★ · 14.12 11.24 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Lokasyon bazlı veri kaynaklarını araştırıp veriler.md yazdırmak.
- **Prompt:**
> şimdi gir fetchel github rposunu şuanda temiz eneri ana alanı altında yazcağız şimdi reen hour projenmizdeki verileri bu claude üzerinden yapılacak ayrıca bir veriler.md dosyası olutur bu veriler dosyasında hackthon bağlamadki ve akıştaki şeylere bakacasksının       işmdi bu verileri epiaş flndan unicef den fln vs. internetten deepsearh yapman lazım şimdi bu greenhour kapsamında lokasyona göre alacağımız verileri senin buman lazım kolay gelsin...,
- **Çıktı özeti:** `veriler.md`: EPİAŞ, Kaggle, Open-Meteo, Ember vb. Türkiye'de il bazlı saatlik CO₂ verisi bulunamadı.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h04](tam/hasan.md#h04)
- **Doğrulama / değişiklik:** Kaynak sayfaları okundu; görülenler ✔, görülmeyenler ? işaretli. Hiçbir veri indirilmedi.
- **Commit:** `69d703c`

### H05 · 14.12 11.24 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Yapılan her şeyin Prompt Book'a yazılmasını istemek.
- **Prompt:**
> yaptığım herşeyi prpmpt book a yükle
- **Çıktı özeti:** Ortak kayıtlara P3–P5 eklendi (sonradan P6–P15 oldu). Bu dosya birebir kaydı tamamlar.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h05](tam/hasan.md#h05)
- **Doğrulama / değişiklik:** Metinler kullanıcı mesajlarından birebir alındı.
- **Commit:** `80f1216`

### H06 · 14.12 11.29 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Attığım commit'leri listelemesini istemek.
- **Prompt:**
> yaptığın commitleri bana da sunabilir misin,
- **Çıktı özeti:** Commit listesi H07 cevabında verildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h06](tam/hasan.md#h06)
- **Doğrulama / değişiklik:** Hash'ler `git log` ile alındı.
- **Commit:** yok

### H07 · 14.12 11.27 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Web sitesine ve veriye başlamak.
- **Prompt:**
> şimdi websitesine ve veriere yavaştan başlamak istiyorum.verileri çekmeye başla ve bu projede bizi öne çıkaracak verileri fln eklememiz lazım epiaştan yada türkiyedeki herhangi bir konmdaki elektrik ihtiyacaının nereden karşılandığının bize verisi lazım,
- **Çıktı özeti:** `web/` (Vite, TS, Chart.js) iskeleti. Veri ağ engeli yüzünden indirilemedi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h07](tam/hasan.md#h07)
- **Doğrulama / değişiklik:** `npm run build` geçti; geçici sentetik veriyle ekran denendi, veri silindi. Gerçek veriyle denenmedi.
- **Commit:** `7a5c2e7`

### H08 · 14.12 11.35 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Çekilebilen veri raporu istemek.
- **Prompt:**
> şimdi sen ne kadar veri alabildin? internetten kaynaklarını fetchleybileceğimiz ne kadar verimiz varsa onu  kullanacağız bana rapor ver
- **Çıktı özeti:** 12 adres denendi; yalnızca GitHub açıktı. OWID Türkiye yıllık verisi indirildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h08](tam/hasan.md#h08)
- **Doğrulama / değişiklik:** pandas ile okundu, 41 satır. Saatlik değil.
- **Commit:** `2bf1a29`

### H09 · 14.12 11.39 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Veriyi çekmeye devam etmek (ortam ve bilgisayar yolu).
- **Prompt:**
> 1.yolu uygula
- **Çıktı özeti:** Ağ ortamı oluşturuldu, sonra kullanıcının bilgisayarından indirme başlatıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h09](tam/hasan.md#h09)
- **Doğrulama / değişiklik:** Yok
- **Commit:** yok

### H10 · 14.12 11.47 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Klonlandığını bildirmek.
- **Prompt:**
> yüklenmiş olması lazım
- **Çıktı özeti:** Klon bilgisayarda aranıp devam edildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h10](tam/hasan.md#h10)
- **Doğrulama / değişiklik:** Yok
- **Commit:** yok

### H11 ★ · 14.12 11.57 ve 12.06 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Hesapsız ek veri araştırması.
- **Prompt:**
> daha fazla veri lazım hesapsız bulmaya çalı

> daha fazla veri bulmamız lazım bazı yerlere hesapsız girmeye çalış.Derin araştırma yapmaya devam et,
- **Çıktı özeti:** `veriler.md` §9; 2019–2023 saatlik ve 2026 saatlik açık EPİAŞ derlemeleri bulundu; analiz yeniden çalıştırıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h11](tam/hasan.md#h11)
- **Doğrulama / değişiklik:** Kaynak sayfaları okundu, dosyalar bilgisayarda indirilip güneş Ember ile karşılaştırıldı (tutmadı).
- **Commit:** `e43c13b`, `152cfe3`

### H12 · 14.12 12.07 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Hesapla girilebilecek kaynakları söylemek.
- **Prompt:**
> hesap isteyen ama önemli olan verilere hesapla girşi yapabilirim
- **Çıktı özeti:** Kaggle ve EPİAŞ için adım adım yönerge verildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h12](tam/hasan.md#h12)
- **Doğrulama / değişiklik:** Yok
- **Commit:** yok

### H13 · 14.12 12.08 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Kaynak taraması sonuçlarının repoya eklenmesi.
- **Prompt:**
> bu kaynak taraması bittiğinde repoya ekle
- **Çıktı özeti:** `veriler.md` §9 ve Prompt Book kaydı eklendi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h13](tam/hasan.md#h13)
- **Doğrulama / değişiklik:** Yok
- **Commit:** `e43c13b`

### H14 ★ · 14.12 12.13 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Kaggle dosyasını indirdiğini bildirmek.
- **Prompt:**
> kaggledakini indirdim
- **Çıktı özeti:** Kaggle 2018–2023 ile analiz; üç veri yan yana. CO₂ ve fiyat çelişkisi bulundu.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h14](tam/hasan.md#h14)
- **Doğrulama / değişiklik:** Güneş Ember ile karşılaştırıldı; testler ve hesap çalıştırıldı.
- **Commit:** yok

### H15 ★ · 14.12 12.21 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** "Ucuz saat ile yeşil saat aynı değil" yolunu seçmek.
- **Prompt:**
> 1 i yap

>
> Bitince commit hash'leriyle raporlayacağım. Push gerekirse GitHub Desktop'ta **Push origin** diyeceğim. Önceki 10 commit'i henüz pushlamadıysan onu da yap, böylece takım güncel veriyi görsün.
- **Çıktı özeti:** Ekran, grafik, README, PROJE.md, veri kaynakları ve Prompt Book güncellendi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h15](tam/hasan.md#h15)
- **Doğrulama / değişiklik:** `npm run build` ve ekran çalıştırıldı; sayılar hesaptan alındı.
- **Commit:** `32cf771`, `8ad23d2`, `244e814`, `41e2daf`, `1a3c14e`, `03b9e83`

### H16 · 14.12 12.24 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Tüm değişikliklerin GitHub'a gitmesini sağlamak.
- **Prompt:**
> yaptığımız bütün değişiklikleri githuba eklemeiz gerekiyor bundan sonra yapılacalakları ekle,daha önce yaptıklarımızı ekledik mi diye kontrol et
- **Çıktı özeti:** Dal ile main çakışması bulundu, birleştirme yapıldı, push edildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h16](tam/hasan.md#h16)
- **Doğrulama / değişiklik:** Testler ve build geçti (bilgisayardaki oturum).
- **Commit:** `f732ad1`, `4106b30`

### H17 · 14.12 12.27 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Dalı main'e PR ile almak.
- **Prompt:**
> 1.yap
- **Çıktı özeti:** PR #1 açıldı (merge commit, çakışma yok).
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h17](tam/hasan.md#h17)
- **Doğrulama / değişiklik:** GitHub mergeable: clean.
- **Commit:** PR #1

### H18 · 14.12 12.30 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Ekibin EPİAŞ 2024–2026 verisini analize katmak ve kayıtları birebir yazdırmak.
- **Prompt:**
> 2.eklendi,5.yap(direkt copy paste yap hiçbir şeyi değiştirme)
- **Çıktı özeti:** H01–H17 birebir `tam/hasan.md` içine yazıldı; analiz yeni veriyle çalıştırılmak üzere bilgisayardaki oturuma verildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h18](tam/hasan.md#h18)
- **Doğrulama / değişiklik:** Yok (analiz sonucu bekleniyor).
- **Commit:** `56c21aa`

### H19 ★ · 14.12 12.35 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (bilgisayardaki oturum)
- **Amaç:** H18'in devamı: EPİAŞ 2024–2026 (lisanssız güneş dahil) sonucunu rapor etmek ve ekranı, belgeleri buna uydurmak.
- **Prompt:**
> 2.eklendi,5.yap(direkt copy paste yap hiçbir şeyi değiştirme)
- **Çıktı özeti:** En ucuz saat (12.00) ile en düşük CO₂ saatleri (11.00–14.00) örtüşüyor; önceki "örtüşmüyor" bulgusu tersine döndü. Ekran, README, PROJE.md güncellendi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h19](tam/hasan.md#h19)
- **Doğrulama / değişiklik:** `test_hesapla.py` ve `npm run build` geçti, ekran tarayıcıda kontrol edildi. Ham CSV olmadığı için sayılar ekip arkadaşının `data.json` dosyasından, yeniden hesaplanmadı.
- **Commit:** `f50a1b7`, `7790e89`

### H20 ★ · 14.12 12.45 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (bilgisayardaki oturum)
- **Amaç:** Çelişen iki sonucu (Kaggle 2018-2023 ile EPİAŞ 2024-2026) doğrulamak.
- **Prompt:** (proje asistanının aktardığı biçimiyle)
> doğrulama yapabilir miyiz
>
> bahsettiğimiz çelişen veriler için doğrulama
- **Çıktı özeti:** Fark lisanssız güneşten geliyor; 2021-2023'te güneş eklenince en yeşil saatler 11-14 oluyor. "Ucuz = yeşil" her yıl geçerli değil.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h20](tam/hasan.md#h20)
- **Doğrulama / değişiklik:** `analysis/dogrulama.py` çalıştırıldı, testler geçti. Farkın lisanssız üretim olduğu çıkarımdır. IPCC katsayıları doğrulanamadı; EPİAŞ 2024-2026 ham CSV olmadığı için ayrıştırılamadı.
- **Commit:** `565c738`, `997c04b`

### H21 · 14.12 12.47 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Kullanıcının isteğini yerine getirmek.
- **Prompt:**
> githubda düzenledin mi
- **Çıktı özeti:** GitHub'a yazılanlar ve PR durumu soruldu; PR #1'in çakışmalı olduğu bildirildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h21](tam/hasan.md#h21)
- **Doğrulama / değişiklik:** GitHub API ile dal ve PR durumu okundu (mergeable_state: dirty).
- **Commit:** `faffd49`, `997c04b`, `565c738`

### H22 · 14.12 12.49 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Kullanıcının isteğini yerine getirmek.
- **Prompt:**
> çöz
- **Çıktı özeti:** `main` dala birleştirildi; PROMPT_BOOK.md ve docs/veri_kaynaklari.md çakışmaları iki taraf korunarak çözüldü, PR temiz oldu.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h22](tam/hasan.md#h22)
- **Doğrulama / değişiklik:** GitHub API: mergeable true, mergeable_state clean.
- **Commit:** `9911dac`, `267f294`

### H23 · 14.12 12.51 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Kullanıcının isteğini yerine getirmek.
- **Prompt:**
> başlaman bir sorun yaratmazsa başla
- **Çıktı özeti:** README ve PROJE.md §5 özetindeki model sayıları seçilen yeni yönteme göre güncellendi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h23](tam/hasan.md#h23)
- **Doğrulama / değişiklik:** Sayılar PROJE.md'deki tabloyla karşılaştırıldı; betik yeniden çalıştırılmadı.
- **Commit:** `7777b26`

### H24 · 14.12 13.00 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (bilgisayardaki oturum)
- **Amaç:** `main`'deki yeni işleri dala alıp eskiyen sayıları güncellemek.
- **Prompt:**
> çöz
- **Çıktı özeti:** `main` birleştirildi; model MAE'si 30,4 / 26,5 oldu, bulgu değişmedi. Ekran ve belgeler güncellendi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h24](tam/hasan.md#h24)
- **Doğrulama / değişiklik:** `test_hesapla.py` ve `npm run build` geçti, ekran tarayıcıda kontrol edildi. 2024-2026 sayıları yeniden hesaplanmadı (ham CSV yok).
- **Commit:** `347bfd1`, `186a616`

### H25 · 14.12 13.00 · Faz 2a
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** Sunum belgesini düzeltmek ve literatür kaynaklarını veri kaynakları listesine eklemek (proje asistanı üzerinden gelen istek, kullanıcının "başlaman bir sorun yaratmazsa başla" izniyle sürdürülen iş).
- **Prompt:** Kullanıcının kendi cümlesi yok; istek koordinatör oturumundan geldi: literatür kaynaklarını `docs/veri_kaynaklari.md`'ye ekle, sunumda "yaklaşık 50 g" yaz, tarife çıkarımını "doğrulanacak" diye işaretle.
- **Çıktı özeti:** 7 kaynak eklendi, belge düzeltildi.
- **Tam metin (prompt ve cevap birebir):** Yok (kullanıcı promptu değil).
- **Doğrulama / değişiklik:** Sayılar README ile elle karşılaştırıldı; betik çalıştırılmadı.
- **Commit:** `e148f49`

### H26 · 14.12 13.10 · Faz 2b
- **Araç:** Claude (Anthropic), Claude Code (Sonnet 5.5)
- **Amaç:** SUNUM_STRATEJISI §5 A bölümünü (veri doğrulama, IPCC, EPİAŞ koşulları, cihaz değerleri, literatür) yapmak.
- **Prompt:**
> bunları hallet
- **Çıktı özeti:** Beş adım bilgisayardaki oturumla yapıldı; yıl ve yaz/kış sonucu ham CSV olmadığı için alınamadı, hesap koda eklendi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h26](tam/hasan.md#h26)
- **Doğrulama / değişiklik:** Sentetik testle geçti; gerçek veriyle çalıştırılmadı. IPCC birincil kaynağı doğrulanamadı.
- **Commit:** `1464d31`, `976faad`, `9f866b9`, `704e51b`, `8a496b5`, `6ba2585`, `631fde1`, `74de773`
*(Not: H26 kaydı `claude/veri-dogrulama-a` dalındadır; numara çakışmaması için H27'den devam edildi.)*

### H27 ★ · 14.12 13.38 · Faz 3
- **Araç:** Antigravity (Google)
- **Amaç:** 5 slaytlık Yeşil Saat sunumunu (`docs/sunum/sunum.html` ve teslim PDF'i `docs/sunum/Yesil_Saat_Sunum.pdf`) ve 4 üye paylaşımlı 3 dakikalık konuşma metnini hazırlayıp her adımı GitHub'a yüklemek.
- **Prompt:**
> sunumu hazırlamaya başlayalım,ve yaptığımız en ufak değişiklikliği ISU ya yüklememiz gerekiyor
- **Çıktı özeti:** `web/public/data.json` içindeki gerçek 24 saatlik CO₂, yenilenebilir payı ve PTF verileriyle sitenin koyu gece şebekesi temasına uyumlu 5 slaytlık `docs/sunum/sunum.html` ve `docs/sunum/Yesil_Saat_Sunum.pdf` üretildi; `AGENTS.md` dosya tablosuna işlendi; `docs/SUNUM_STRATEJISI.md` §6'ya 4 kişi paylaşımlı 3 dakikalık konuşma metni eklendi ve her commit ayrı ayrı `main` dalına push edildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h27](tam/hasan.md#h27)
- **Doğrulama / değişiklik:** Chrome Headless ile PDF üretildi; Python ile sayfa sayısının tam 5 olduğu (`VERIFIED_PAGES=5`) doğrulandı ve her 5 sayfanın ekran görüntüsü incelenerek taşma veya karakter hatası olmadığı teyit edildi. Slayt 3 ve 4 başlıklarındaki ters tırnak biçim hatası yakalanıp düzeltildi.
- **Commit:** `918d6dd`, `ea3bf6f`

### H28 ★ · 14.12 13.56 · Faz 3
- **Araç:** Antigravity (Google)
- **Amaç:** Slayt 1'de elektriğin neden depolanamadığını ve problemin maliyet/karbon etkisini daha açık anlatmak; Slayt 5 öneriler kısmına devletin pik saat tasarrufundan kullanıcıya uygulama içi "Yeşil Teşvik Primi / Yeşil Bakiye" verdiği kazan-kazan modelini ekleyip commit ve push etmek.
- **Prompt:**
> insanları problemi anlatırken genelde açıklayacı olmuyor ve problemin etkisi tam olarak anlaşlmıyor,fazla elektiriğin neden depolanamadığını ve problemin önemini açık bir şekilde yaz ve öneriler kısmına devlet mesela 5 tl kar ediyor o belirtilen saatlerde,bizde bunu teşvik etmek için o saatlerde kullanan kullanıcılara teşvik primi(5 tl kar ediyorsa 2, 1 tl teşvik primi mesela uygulamada bir bakiyesi olur kullanıcını9 hem böylelikle devlet kar eder hem de kullanıcı,sunumu bunları ekle
>
> commitle bunları bittikten sonra
- **Çıktı özeti:** Slayt 1'e 50 Hz anlık arz-talep dengesi, ~40.000 MWh şebeke yükünü depolamanın batarya yatırım maliyeti ve akşam pikinde toptan fiyatın 2,3 katına (1.357 → 3.118 TL/MWh) çıkma etkisi eklendi. Slayt 5'e örnek teşvik senaryosu olarak kamu 5 TL tasarruf ettiğinde 1–2 TL'sini kullanıcının uygulamadaki Yeşil Bakiye cüzdanına tanımladığı kazan-kazan "Yeşil Teşvik Primi" önerisi ("örnek teşvik senaryosu, Faz-2 akıllı sayaç entegrasyonuyla" etiketli) eklendi; konuşma metni güncellendi ve GitHub'a push edildi.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h28](tam/hasan.md#h28)
- **Doğrulama / değişiklik:** `Yesil_Saat_Sunum.pdf` yeniden üretildi, Python ile `VERIFIED_PAGES=5` kontrolü yapıldı ve 5 sayfanın tamamı görsel olarak incelenerek metin taşması olmadığı doğrulandı. Şartname veri dürüstlüğü kuralı (8.2d) gereği 5 TL / 1–2 TL rakamları gerçek ölçüm gibi değil, açıkça "örnek teşvik senaryosu" etiketiyle yazıldı.
- **Commit:** `4b2375e`, `86932cb`

### H29 ★ · 14.12 14.05 · Faz 3
- **Araç:** Antigravity (Google)
- **Amaç:** Sunumu aktif ve adaptif animasyonlar içeren, her ekran boyutuna uyum sağlayan etkileşimli bir HTML sunumuna dönüştürmek ve aynı dosyadan 5 sayfalık teslim PDF'inin de eksiksiz üretilmesini sağlamak.
- **Prompt:**
> html olarak hazırlayacağız aktif ve adaptif animasyonlar kullan
- **Çıktı özeti:** `docs/sunum/sunum.html` çift modlu (`@media screen` etkileşimli/animasyonlu sahne + `@media print` 5 sayfalık sabit teslim PDF'i) yapıya geçirildi: pencere/projektör boyutuna göre otomatik ölçeklenen 16:9 sahne ve 960 px altı mobil/bölünmüş ekran uyumu, klavye/dokunmatik geçiş, 3:00 geri sayım sayacı, Koyu Projeksiyon / Bej-Turkuaz Site Teması geçişi, Slayt 1'de 50 Hz canlı öğle-akşam şebeke döngüsü, Slayt 2'de kademeli yükselen CO₂ çubukları + kendi çizilen PTF eğrisi + 24 saatlik fare üstü veri inceleyici, Slayt 3'te akıcı sayaçlı cihaz kaydırma simülatörü (1 / 2,5 / 5 kWh), Slayt 4'te animasyonlu isabet çubukları ve Slayt 5'te canlı Yeşil Bakiye teşvik primi kaydırıcısı eklendi. Ekip arkadaşının `b92875f` ve `c891bde` ile yaptığı Slayt 1 ve Slayt 3 düzeltmeleri korundu.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h29](tam/hasan.md#h29)
- **Doğrulama / değişiklik:** Chrome Headless ile hem `1440x900` tarayıcı ekran görüntüsü hem de 5 sayfalık `Yesil_Saat_Sunum.pdf` (`VERIFIED_PAGES=5`) üretilip görsel olarak kontrol edildi.
- **Commit:** `ce52182`

### H30 ★ · 14.12 14.41 · Faz 3
- **Araç:** Antigravity (Google)
- **Amaç:** Sunumu sadeleştirip okunabilirliğini artırmak ve şartname uygunluk eksiklerini (`docs/veri_kaynaklari.md`, `HACKATHON_BAGLAM.md`, `docs/SUNUM_STRATEJISI.md`, `README.md`, `PROMPT_BOOK.md` 18+ mentör izni ve `OpenAI Codex` satırı, `mbc` etiketi) kapatıp GitHub'a yüklemek.
- **Prompt:**
> Herşey şartnameye uygun mu kontrol et,sunumu htmlden yapmayı kabul ettiler ve sunum dosyasıyla konuşma metnini çalışmaya başlamadan önce şimdi buraya at
>
> 18 yaş üstü uygulamalar için mentörden izin aldık yz beyanında olması lazım
>
> sunum çok karışık olmuş sadeleştir bir yandan da
>
> bunları tamamla (şartname kontrolünde çıkan eksikler)
- **Çıktı özeti:** 5 slaytlık `docs/sunum/sunum.html` ve `Yesil_Saat_Sunum.pdf` kelime yoğunluğu azaltılarak sadeleştirildi (tüm aktif/adaptif animasyonlar, simülatörler ve tema geçişi korunarak). `docs/veri_kaynaklari.md`'ye tarife ve COP31/7552 kaynakları eklendi; `HACKATHON_BAGLAM.md`'deki son `[DOLDURULACAK]` dolduruldu; `docs/SUNUM_STRATEJISI.md` konuşma metni süreleri ve ifadeleri eşitlendi; `README.md` kontrol kutuları işaretlendi; `PROMPT_BOOK.md`'ye `OpenAI Codex` satırı ile 18 yaş üstü YZ uygulamaları için mentör izni beyanı (8.2f) eklendi ve `mbc` etiketi atıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/hasan.md#h30](tam/hasan.md#h30)
- **Doğrulama / değişiklik:** Chrome Headless ile sadeleştirilmiş 5 sayfalık `Yesil_Saat_Sunum.pdf` (`VERIFIED_PAGES=5`) yeniden üretilip görsel olarak incelendi; `git grep` ile kalan `[DOLDURULACAK]` ve gizli anahtar taraması yapıldı.
- **Commit:** `232494c`, `1a6bea5`

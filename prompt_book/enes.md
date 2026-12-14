# Prompt Book · Enes

[← İçindekiler](../PROMPT_BOOK.md)

- **Araç:** Claude Code (Claude Opus 5.5)
- Promptları **birebir** kopyala, yazım hatalarını düzeltme. Kişisel veri varsa `[ad-soyad gizlendi]` yaz.
- Doğrulama alanına yalnızca gerçekten yaptığın kontrolü yaz; yapmadıysan "Yok".
- **★** = önemli prompt.

## 14 Aralık 2026 · Yarışma günü

<!-- Yeni kaydı bu şablonla en alta ekle. -->

### ŞABLON (kayıt değil) · N?? · [SAAT] · [FAZ]
- **Amaç:**
- **Prompt:**
  > 
- **Çıktı özeti:**
- **Tam metin (prompt ve cevap birebir):** [tam/<isim>.md#<no>](tam/<isim>.md#<no>)
- **Doğrulama / değişiklik:**
- **Commit:**

### N01 · 11.35 · Faz 2a
- **Amaç:** Takımın reposunu YZ asistanına okutup içeriğini ve eksiklerini çıkarmak.
- **Prompt:**
  > githubda bir prpojemiz var isu diye oenu bir okuyup memine atar mısın? github dai isu diye bir repo var onu fetchler misiin içinde nde var ne yok bak
- **Çıktı özeti:** Repo yapısı, belgeler, `analysis/` betikleri ve eksikler (web/ yok, veri yok, README boşlukları) listelendi.
- **Doğrulama / değişiklik:** Liste repodaki dosyalarla karşılaştırıldı. Testler o an pandas kurulu olmadığı için çalıştırılamadı.
- **Commit:** Yok (yalnızca okuma)

### N02 · 11.45 · Faz 2a ★
- **Amaç:** README'deki boş alanları doldurmak.
- **Prompt:**
  > takım kaptanı muhammed enes kara tatatürk fen lisesi. kullanılan verileri sen şimdi birazdan çekeceksin. veri dosyaları sende. claude code claude antigravity codex kullanıldı proejmizin ismi yeşil saat green hour değil. 10. soru  için uygun. yz koçu içinde şuan çok birşey demedik sen ne önerirsin
- **Çıktı özeti:** README'ye kaptan, okul, ürün adı (Yeşil Saat), YZ araçları ve MIT lisansı eklendi. YZ koçu için öneri: 18 yaş sınırı ve açık anahtar riski yüzünden bugün kural tabanlı koç, LLM gelecek adım.
- **Doğrulama / değişiklik:** Görev Kartı, roller ve demo akışı bilinmediği için `[DOLDURULACAK]` bırakıldı. YZ koçu önerisi takım kararını bekliyor.
- **Commit:** `13a751c`

### N03 · 11.55 · Faz 2a ★
- **Amaç:** Saatlik üretim verisini bulup indirmek, analizi çalıştırıp 2 grafiği üretmek.
- **Prompt:**
  > bundan sonra bana psuhlamadan yapabilirsin şimdi fikrimizi oradan bir daha oku 3 ana kısmımız var 1.si şukişinin konumuna bağlı olarak hangi saatleri kullanması daha yeşil? bunların veri stelerini fln çekip yapması lazım şuan en önemli kısım bu bunu yapman lazım. epiaştan uniceften bu güvenilir kaynaklardan gereken yerlerden türkiyenin ilçelerinin mahallerilinin elektriği hangi saatlerde nereden karşılanıyor ya da hangi merkeze bağlılar ve bu merkezin elektriği nereden geliyor? [...] hadi başla
- **Çıktı özeti:** EPİAŞ API'si hesap istediği için (401) EPİAŞ kaynaklı Mendeley veri seti (2015–2020, CC BY 4.0) indirildi. `temizle.py` sütun eşlemesi bu veriye göre düzeltildi. Grafik 1 (saate göre kaynak), grafik 2 (saate göre CO₂) ve `data.json` üretildi.
- **Doğrulama / değişiklik:** İndirilen dosyanın SHA-256 özeti Mendeley'deki değerle eşleşti. Testler (`test_hesapla.py`) geçti. Sonuç beklentimizin tersi çıktı: en yeşil saatler 17–20 (barajlı hidro akşam devreye giriyor), güneş bu veride neredeyse yok (lisanssız üretim dahil değil). Bu yüzden güncel EPİAŞ verisi gerekiyor. Mahalle → trafo merkezi verisinin açık olmadığı tespit edildi.
- **Commit:** `e2eabeb`

### N04 · 12.00 · Faz 1
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Faz 1'de kalan işleri görmek.
- **Prompt:**
> faz 1 de neler kaldı bu arada son yarım saat
- **Çıktı özeti:** Faz 1 teslim listesi repo ile karşılaştırıldı; eksikler (Prompt Book sayıları, etiket) sıralandı, Prompt Book N01–N03 yazıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n04](tam/enes.md#n04)
- **Doğrulama / değişiklik:** Liste KILAVUZ.md ile karşılaştırıldı.
- **Commit:** `025af3f`, `779808e`

### N05 · 12.04 · Faz 1
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Görev Kartını anlamak ve Faz 1 git etiketini koymak.
- **Prompt:**
> görev kartını bana detaylı bir şekilde anlat ayrıca git tagını koy
- **Çıktı özeti:** Görev Kartı ayrıntılı anlatıldı, etiket atıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n05](tam/enes.md#n05)
- **Doğrulama / değişiklik:** `git ls-remote --tags` ile etiketin GitHub'da olduğu görüldü.
- **Commit:** Yok (yalnız etiket)

### N06 · 12.06 · Faz 2a
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Görev Kartının iptalini belgelere işlemek, EPİAŞ veri uçlarını veriler.md'ye yazmak, CLAUDE.md'ye @veriler.md eklemek. (Kullanıcı yarıda kesti.)
- **Prompt:**
> görev kartı son gelen bir güncellemeyle iiptal olomuş yanına isü tarafından iptal edildi diye birşey düşebilirsin. ayrıca veri.md ya da verileri kaydettiğin yere epiaş verilrini fln ekle ve claude md ye @ koy ardından epiaş hesabına giriş yaptım oradan alabilirsin
- **Çıktı özeti:** Görev Kartı iptal notu, EPİAŞ uçları ve CLAUDE.md içe aktarma commitlendi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n06](tam/enes.md#n06)
- **Doğrulama / değişiklik:** Yok
- **Commit:** `03f3488`

### N07 · 12.21 · Faz 2a
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** N06'nın aynısı, "hızlı ol ama" ekiyle yeniden gönderildi (yine yarıda kesildi).
- **Prompt:**
> görev kartı son gelen bir güncellemeyle iiptal olomuş yanına isü tarafından iptal edildi diye birşey düşebilirsin. ayrıca veri.md ya da verileri kaydettiğin yere epiaş verilrini fln ekle ve claude md ye @ koy ardından epiaş hesabına giriş yaptım oradan alabilirsin hızlı ol ama
- **Çıktı özeti:** EPİAŞ indirmesi başlatıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n07](tam/enes.md#n07)
- **Doğrulama / değişiklik:** Yok
- **Commit:** Yok

### N08 · 12.24 · Faz 2a
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Görev Kartı iptalinin commitlendiğini teyit etmek ve GitHub'daki durumu öğrenmek.
- **Prompt:**
> görev kartı iptal edildi onu commitlebelirt iptal edildiğini. bir de githubda her kısımda şuan neler var neler yapmışız bunlardan haberdar et
- **Çıktı özeti:** Repo bölüm bölüm özetlendi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n08](tam/enes.md#n08)
- **Doğrulama / değişiklik:** Özet `git log` ile karşılaştırıldı.
- **Commit:** Yok

### N09 · 12.26 · Faz 2a ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** EPİAŞ 2024–2026 indirmesinin durumunu ve NVIDIA API sorununu öğrenmek.
- **Prompt:**
> indirme hala mı devam ediyor ne durumda? nvidia api yı da anlat yani sorun ne
- **Çıktı özeti:** EPİAŞ gerçek zamanlı üretim + lisanssız üretim + PTF 2024-01-01–2026-10-31 indirildi, `epias_indir.py` yazıldı; grafikler ve data.json yenilendi. En yeşil saatler 11–14 çıktı. NVIDIA koşullarındaki yaş sınırı anlatıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n09](tam/enes.md#n09)
- **Doğrulama / değişiklik:** Testler geçti; lisanssız verinin Kasım 2026'da 0 olduğu görülüp veri son güneşli güne kırpıldı.
- **Commit:** `726fc71`

### N10 · 12.30 · Faz 2a
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Yanlışlıkla gönderilen tek harf (yarıda kesildi).
- **Prompt:**
> i
- **Çıktı özeti:** Yok
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n10](tam/enes.md#n10)
- **Doğrulama / değişiklik:** Yok
- **Commit:** Yok

### N11 · 12.31 · Faz 2a
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** NVIDIA yerine OpenRouter kullanılırsa yaş sınırı olup olmadığını öğrenmek.
- **Prompt:**
> şimdi epiaş verilerini attık devam edelim. nminvidia yerine openrouter kullanırsak ne olur_ yaş sınır var mı onda?
- **Çıktı özeti:** OpenRouter koşullarında da 18 yaş sınırı olduğu söylendi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n11](tam/enes.md#n11)
- **Doğrulama / değişiklik:** Koşul metni web aramasıyla okundu.
- **Commit:** Yok

### N12 · 12.35 · Faz 2a ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Mentör iznini YZ Beyanı'na yazmak ve Emir'in YZ'sinin istediği 5 işi (model iyileştirme, etki hesabı, günlük güncelleme Action'ı, yeniden üretilebilirlik, EPİAŞ veri notu) yapmak.
- **Prompt:**
> isü mentörlerinden be takım mentöreümüzden aldığımız izine göre nmi nvidia yı kullanabiliyoruz yaş sınırına takılmadan az önce sorduk bunu bu şekilde yz beyanına ekleyebilirsin. şimdi emirin yzsinin istediği şeylerin ssini atıyorum: [Image: image.png; ref=image_191a6d14-3c32-40bd-82ab-d1bd3dd3b2b6] [Image: image.png; ref=image_661385d3-12d3-4b87-806b-56a75a8afa42]
- **Çıktı özeti:** Tahmin modeli iyileştirildi, 365 günlük doğrulama ve 1 kWh etki hesabı eklendi; günlük veri güncelleme GitHub Action'ı, README kurulumu, EPİAŞ kullanım notu ve mentör izni yazıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n12](tam/enes.md#n12)
- **Doğrulama / değişiklik:** Testler geçti; Action GitHub'da elle çalıştırılıp başarılı bitti.
- **Commit:** `6631fe9`, `878b79e`

### N13 · 12.44 · Faz 2a
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** İzin veren mentörlerin adlarını YZ Beyanı'na eklemek.
- **Prompt:**
> yz beyanında izin veren mentör yağız öztürk, beyazıt bestami yüksel isimleri
- **Çıktı özeti:** Mentör adları YZ Beyanı'na ve Prompt Book'a yazıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n13](tam/enes.md#n13)
- **Doğrulama / değişiklik:** Yok
- **Commit:** `163c69c`

### N14 · 12.45 · Faz 2a ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Hata veren veri güncelleme Action'ını düzeltmek.
- **Prompt:**
> veri guncelle.yml exit code 1 ile döndü bu arada
- **Çıktı özeti:** Hata, aynı anda başka push gelince reddedilmesiydi; push öncesi `git pull --rebase` eklendi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n14](tam/enes.md#n14)
- **Doğrulama / değişiklik:** Action yeniden çalıştırıldı, başarılı bitti.
- **Commit:** `1a78fcf`

### N15 · 12.57 · Faz 2a ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** GitHub'daki çakışmaları çözmek, eksik ve fazlayı bulmak.
- **Prompt:**
> şuanda emir websitesine bakıyorum eren abide api anahtarı sunucu domain işlerini fln hallediyor bizde şuanda genel olarak tüm bu githubdaki conflictleri çözelim şimdi ne eksik ne fazla
- **Çıktı özeti:** Hasan'ın PR #1'i main'e birleştirildi; birleştirme sonrası eskimiş cümleler düzeltildi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n15](tam/enes.md#n15)
- **Doğrulama / değişiklik:** Web arayüzü derlendi, testler geçti.
- **Commit:** `72afda1`, `0dfc97d`

### N16 · 13.04 · Faz 2b
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** README ve PROJE.md'de ekip rollerini kesinleştirmek, etiketleri öğrenmek.
- **Prompt:**
> readme rollerini şöyle yap ben takım kaptanı yazılımcı yz, yağız eren yitik api anahtarı domaine fln baktım emir selahattin demirci tasarımcı hasanemir kul abi de genelolarak çakışmalara ve veri stelerine baktı böyle bir rol dağılımı yapaiblirsin, web sitesinin üç sayfası ve yz planlayıcı sunucusu gelecek. isteğe bağlı 60 saniyeden az demo videosu ve pdf i yapacağız, repoyu public de en son yaparız zaten. ancak mbc ettiketi ve teslim etiketi o ne
- **Çıktı özeti:** Roller yazıldı; mbc ve teslim etiketleri açıklandı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n16](tam/enes.md#n16)
- **Doğrulama / değişiklik:** Yok
- **Commit:** `c29eba0`, `6e1d81f`

### N17 · 13.11 · Faz 3
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Soruyla başlayan açılış slaydı taslağı.
- **Prompt:**
> şimdi o zaman bizde yavaştan 5 sayfalık sunum dosyasına geçelim ve önce açılış slaydına bakalım. biz atatürk fen lisesiyiz projenin adı Yeşil Saat ve çarpıcı olması için bir soru ile başlamamız gerekiyor. bir ilk sunum slaydının taslağını oluştur bence, bir de tasarım olarak ai slop görüntüsünden ırak aesthetic impeccable bir görüntü oluşmalı. bir taslak yap sonra üstüne geliştirelim
- **Çıktı özeti:** Üç farklı açılış slaydı önizlemesi üretildi (repoda değil).
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n17](tam/enes.md#n17)
- **Doğrulama / değişiklik:** Tarayıcıda ekran görüntüsü alındı.
- **Commit:** Yok

### N18 · 13.14 · Faz 3
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Açılış slaydında font, saat çizimi ve başlık düzeltmesi.
- **Prompt:**
> bak öncelikle fontlardan başlayalım ben senden aynı apple ya da samsung gibi sf mono ya da aesthetic tasarım olarak öyle şeyler istiyorum. alttaki çizgi üstteki bozuk fontlama fln çok acemi. ayrıca vermeye çalıştığı mesaj güzel olsada saatin yamukluğu göze çarpıyor. ve ilk cümle yeterince çarpıcı değil ve arkası çok boş
- **Çıktı özeti:** SF tarzı font, simetrik 24 dilimli saat, yeni başlık.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n18](tam/enes.md#n18)
- **Doğrulama / değişiklik:** Ekran görüntüsüyle bakıldı.
- **Commit:** Yok

### N19 · 13.19 · Faz 3
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Daha esprili bir açılış cümlesi.
- **Prompt:**
> sloganı yine beğenmedim çamaşırı saat kaçta yıkıyorsun yerine biraz daha hani espritüel virtüöz birşey olabilir yani
- **Çıktı özeti:** "Her kilovatsaatin bir saati var" önerildi; alt cümle veriyle kontrol edilip düzeltildi (öğlen güneş payı %21, kömür %31).
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n19](tam/enes.md#n19)
- **Doğrulama / değişiklik:** EPİAŞ verisinden saat bazında kaynak payı hesaplandı.
- **Commit:** Yok

### N20 · 13.22 · Faz 3
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Kötü bulunan cümle ve tasarımın yerine yeni yönler.
- **Prompt:**
> bence hala ana cümle kötü mesela çok kötü bir espri yapıyor yani çok kötü, ayrıca tasarım kötü
- **Çıktı özeti:** Üç ayrı tasarım yönü (açık, veri grafiği, güneş yolu) üretildi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n20](tam/enes.md#n20)
- **Doğrulama / değişiklik:** Ekran görüntüleriyle bakıldı.
- **Commit:** Yok

### N21 · 13.29 · Faz 3 ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Jürinin sorabileceği soruları, uygulanabilirlik ve özgünlüğü değerlendirmek.
- **Prompt:**
> daha iyi birşey yapabilirsin daha dolu dolu ama sunum kenarda dursun şimdi juri bu projede bize ne soraiblir? uygulanabilirlik özgünlük konusunda nasılız bu yönlere bak
- **Çıktı özeti:** Bulgunun her yıl ve her mevsim aynı çıktığı (en temiz saat 12.00) ve tarifede en ucuz gece diliminin en kirli dilim olduğu (416 g/kWh) bulundu; SUNUM_STRATEJISI'ne yazıldı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n21](tam/enes.md#n21)
- **Doğrulama / değişiklik:** EPİAŞ verisi yıl/mevsim ve tarife dilimine göre ayrı hesaplandı.
- **Commit:** `5ad6ca6`

### N22 · 13.36 · Faz 2b ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Wasteye ve Anticore sitelerinin tasarımından esinlenip ISU sitesini zenginleştirmek.
- **Prompt:**
> şimdi sende benim wasteye ve anticore projelerimde bağlı ve bu projelerin websitelerinin tasarımı muazzam bir fetchle incele, ancak bu emirin en son bizim bu isu projesinin içindeki tasarımada böyle şeyler eklememiz lazım. lütfen bu tasarım skillerini de önüne alarak bu webistesini güncelle
- **Çıktı özeti:** Kayan bant, kelime kelime yanan metin, tarife-karbon bölümü ve 24 saatlik kaydırma şeridi eklendi; rakamlar data.json'dan hesaplanıyor.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n22](tam/enes.md#n22)
- **Doğrulama / değişiklik:** Site derlendi; 1440 ve 390 piksel genişlikte ekran görüntüsü alındı; tasarım denetimi sorun bulmadı.
- **Commit:** `f0b75da`

### N23 · 13.51 · Faz 2b
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Önerilen işi yapmak ve siteyi localhost'ta açmak.
- **Prompt:**
> e tamam da yap önerileni ve ben bu websitesinmi nereden görüntüleyeceğim local host at
- **Çıktı özeti:** Geliştirme sunucusu açıldı (http://127.0.0.1:5173/), tasarım skill'i güncellendi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n23](tam/enes.md#n23)
- **Doğrulama / değişiklik:** Sayfa 200 döndü.
- **Commit:** Yok

### N24 · 14.00 · Faz 2b ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Yeşil Saat var/yok kasaba simülasyonu, yıllık ve Türkiye geneli kazanç; sitenin YZ ile gerçekten çalışması.
- **Prompt:**
> web sitesine bir simülasyon eklememiz lazım bir kasaba olsun bu kasaba da işte kişinin elektrik ihtiyaçları fln olsun ve bir yeşil saat varken bir de yeşil saat yokken diye birşey olacak, aradaki fark ev kazancın hepsini yıla vurarak hesaplayacağız tl sini fln filan tüm türkiyede vs. ardından da bu web sitesi cidden çalışabilsin yani api anahtarını fln içine ekleyelim ayrıca commitle
- **Çıktı özeti:** 40 evlik kasaba simülasyonu eklendi: ev başına yıllık ~43 kg CO₂ ve ~555 TL (üç zamanlı tarife), Türkiye için hane oranı kaydırıcısı (TÜİK 2025: 26.977.795 hane). Geliştirmede /api yerel YZ sunucusuna yönlendirildi. Anahtarın ön yüze konmayacağı açıklandı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n24](tam/enes.md#n24)
- **Doğrulama / değişiklik:** Site derlendi; simülasyon masaüstü ve telefonda ekran görüntüsüyle kontrol edildi; tarayıcı hatası yok.
- **Commit:** `d625317`

### N25 · 14.05 · Faz 2b
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** NVIDIA anahtarının GitHub'da olup olmadığını öğrenmek.
- **Prompt:**
> githubda varmıl nvapi
- **Çıktı özeti:** GitHub Secrets'ta yalnız EPİAŞ bilgileri var; repo geçmişinde anahtar yalnız kısaltılmış (`nvapi-…(gizlendi)`) geçiyor. (Cevap N29'un turunda verildi.)
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n25](tam/enes.md#n25)
- **Doğrulama / değişiklik:** `gh secret list` ve git geçmişinde arama.
- **Commit:** Yok

### N26 · 14.13 · Faz 2b
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Siteyi profesyonel ve animasyonlu yapmak (yarıda kesildi, N27'de yeniden gönderildi).
- **Prompt:**
> bak şuanda site dev server olarak çalışıyor ancak şunu söyleyeceğim hala yeterince profesyonel ve sf mono gibi oalrak durnmuyor altta bilgiler veirliyor fln profesyonel bir web sitesi değil yani her zaman altta reklamlar gib tyazılar fln yazılıuyor ayrıca web sitesini şimdi hızlıca yapman lazım harika animasyonları olmalı teamaeye.netlify.app e bak anticore.netlify.app e bak animasyonlar havada uçuşmalı muazzam olmalı hadi kolay gelsin
- **Çıktı özeti:** Yok
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n26](tam/enes.md#n26)
- **Doğrulama / değişiklik:** Yok
- **Commit:** Yok

### N27 · 14.17 · Faz 3 ★
- **Araç:** Antigravity (Google, Gemini)
- **Amaç:** Siteyi SF Mono görünümlü, alt bilgi kalabalığı olmadan, Wasteye ve Anticore gibi güçlü animasyonlu yapmak.
- **Prompt:**
> bak şuanda site dev server olarak çalışıyor ancak şunu söyleyeceğim hala yeterince profesyonel ve sf mono gibi oalrak durnmuyor altta bilgiler veirliyor fln profesyonel bir web sitesi değil yani her zaman altta reklamlar gib tyazılar fln yazılıuyor ayrıca web sitesini şimdi hızlıca yapman lazım harika animasyonları olmalı teamaeye.netlify.app e bak anticore.netlify.app e bak animasyonlar havada uçuşmalı muazzam olmalı hadi kolay gelsin
- **Çıktı özeti:** SF Mono/JetBrains Mono arayüz, açılış perdesi, kinetik animasyonlar, Türkiye haritası ve Metodoloji çekmecesi. Bu iş Antigravity oturumunda yapıldı; Antigravity'nin cevap metni bu kayda alınamadı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n27](tam/enes.md#n27)
- **Doğrulama / değişiklik:** Antigravity derlemeyi çalıştırdı (build başarılı).
- **Commit:** `c94d7fc`

### N28 · 15.02 · Faz 3
- **Araç:** Antigravity (Google, Gemini)
- **Amaç:** Hız istemek (Antigravity oturumu, yarıda kesildi).
- **Prompt:**
> hızlanabilir misin
- **Çıktı özeti:** Yok
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n28](tam/enes.md#n28)
- **Doğrulama / değişiklik:** Yok
- **Commit:** Yok

### N29 · 15.04 · Faz 3 ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Sağlayıcı değişiminde T3 Code'un gönderdiği devam mesajı: yarım kalan tasarım işini bitirmek.
- **Prompt:**
> Continue where you left off.
- **Çıktı özeti:** Yeni tasarım `tasarim-v2` dalına alındı; Türkiye haritası "temsili görsel" diye etiketlendi (il verisi yok); Enes'in kararıyla çakışan 7 dosyada yeni tasarım esas alınarak main'e birleştirildi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n29](tam/enes.md#n29)
- **Doğrulama / değişiklik:** Üç sayfa tarayıcıda açıldı, JS hatası yok; derleme başarılı.
- **Commit:** `37581a3`, `893e198`

### N30 · 15.13 · Faz 3
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Yerel YZ sunucusu için API anahtarlarını vermek (anahtarlar bu kayıtta gizlendi).
- **Prompt:**
> tüm api anahtarları : 
> NVIDIA_API_KEY=[anahtar gizlendi]
> GEMINI_API_KEY=[anahtar gizlendi]
> OPENROUTER_API_KEY=[anahtar gizlendi]
- **Çıktı özeti:** Anahtarlar dosyaya yazılmadan yalnız yerel sunucu sürecine ortam değişkeni olarak verildi; NVIDIA modeli planlayıcıda çalıştı.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n30](tam/enes.md#n30)
- **Doğrulama / değişiklik:** Siteden gönderilen örnek metin NVIDIA modeliyle doğru ayrıştırıldı.
- **Commit:** Yok

### N31 · 15.21 · Faz 3 ★
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** "alerenabi" adlı commit ve Eren'in yayına koyacağı zip.
- **Prompt:**
> commitle ismi tam olarak alerenabi olsun sonra bu zip dosyasını eren abi web sitesine koyacak
- **Çıktı özeti:** `deploy/alerenabi.zip`: derlenmiş site, YZ sunucusu ve Caddy/Container dosyaları.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n31](tam/enes.md#n31)
- **Doğrulama / değişiklik:** Zip'te API anahtarı olmadığı tarandı; içerik listesi Containerfile ile karşılaştırıldı.
- **Commit:** `cffc178`

### N32 · 15.28 · Faz 3
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Bugünkü tüm promptları ve commit'leri Prompt Book'a işlemek.
- **Prompt:**
> şimdi benim bu tüm commitlerimi prompt bookda yenilemen lazım hem bu sohbette hem bugün içerisinde commtilediğimz herşeyi promptbooka yaz
- **Çıktı özeti:** Bu dosya (N04–N35) ve `tam/enes.md` yazıldı; içindekiler ve YZ Beyanı güncellendi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n32](tam/enes.md#n32)
- **Doğrulama / değişiklik:** Commit listesi `git log --author` ile karşılaştırıldı.
- **Commit:** Bu kaydın commit'i

### N33 · 11.41 · Faz 1
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** (Atlanan prompt, gerçek saatiyle eklendi.) README'deki boş alanları ve kılavuzdaki faz isteklerini öğrenmek.
- **Prompt:**
> tamamdır şimdi web arayüzünü emirselahattin kullancısı halledecek. readmedeki doldurlacak alanlar neler kılavuzda faz 1 faz 2 faz 3 te bizden neler isteniyor?
- **Çıktı özeti:** README boşlukları ve Faz 1–3 çıktıları listelendi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n33](tam/enes.md#n33)
- **Doğrulama / değişiklik:** KILAVUZ.md ile karşılaştırıldı.
- **Commit:** Yok

### N34 · 11.43 · Faz 1
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** (Atlanan prompt, gerçek saatiyle eklendi.) Boşlukları doldurmak için gereken bilgileri sormak.
- **Prompt:**
> bu boşlukları doldurabilmin için sana hangi bilgiler gerekli
- **Çıktı özeti:** Gereken bilgiler listelendi.
- **Tam metin (prompt ve cevap birebir):** [tam/enes.md#n34](tam/enes.md#n34)
- **Doğrulama / değişiklik:** Yok
- **Commit:** Yok

### N35 · 15.16–15.19 · Faz 3
- **Araç:** Claude Code (Claude Opus 5.5)
- **Amaç:** Animasyonlu HTML sunum (v1 16 slayt, v2 9 slayt) ve v2'nin ilk 4 slaytının sadeleştirilmesi.
- **Prompt:** Bu üç commit Enes'in başka bir Claude Code oturumunda yapıldı. O oturumun prompt metni bu kaydı yazan oturumda yok; Enes o oturumdan birebir ekleyecek. Uydurma metin yazılmadı.
- **Çıktı özeti:** `docs/sunum/animasyonlu/v1`, `v2`; v2'de tekrar eden 7 slayt çıkarıldı, güçlü yönler "Farkımız 01–04" olarak öne alındı.
- **Doğrulama / değişiklik:** Commit mesajına göre tarayıcıda 9 slayt kontrol edildi, JS hatası yok (bu oturumda yeniden kontrol edilmedi).
- **Commit:** `b8b3fea`, `2dfe545`, `1545145`

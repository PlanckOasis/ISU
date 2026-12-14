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

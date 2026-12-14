# ISU

> 📌 **Hackathon bağlamı → [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md)**  
> Saatler, teslim, temalar, veri setleri, mimari, puanlama ve YZ kuralları tek dosyada. İşe başlamadan önce okuyun.
>
> 💡 **Proje: Yeşil Saat → [PROJE.md](PROJE.md)**  
> Fikir ("elektrik para gibi"), veri, hesap mantığı, doğrulama, mimari ve açık sorular.

**A-Eye** takımının **"İklim Verisinden Akıllı Çözümlere" Öğrenci Hackathonu** reposu (COP31 Antalya Eylem Gündemi temalı, İstanbul İl MEM, 14 Aralık 2026). Okul: **İstanbul Atatürk Fen Lisesi**.

## Amaç
Açık iklim verisini analiz edip yapay zekâyı sorumlu kullanarak, Görev Kartındaki probleme okul, mahalle ya da şehir ölçeğinde **çalışan, tek ekranlı bir prototip** geliştirmek. Net süre 300 dakika. Kesin teslim günün programında **16.00**, şartnamede **15.30**; **15.30'da hazır olun** (bkz. [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md) §11).

- Ürün: **Yeşil Saat**. Ayrıntılar [PROJE.md](PROJE.md)'de.
- Tematik alan: TA-1 Temiz Enerji Dönüşümü
- Görev Kartı: **İSÜ tarafından iptal edildi** (yarışma günü son güncelleme). Problem, TA-1 kapsamında takımın kendi tanımıdır ([PROJE.md](PROJE.md)).
- Problem cümlesi: Elektriğin en ucuz saati ile en az CO₂ salan saati aynı değil: veriye göre 2023'te en ucuz saat öğlen (12.00), en düşük CO₂ saatleri akşam. Evler ve okullar hangisini seçtiğini bilmiyor.
- Esas sorun: Yenilenebilir enerji depolanamıyor ve şebekede arz-talep dengesi her an sağlanmak zorunda. Bu yüzden yenilenebilir enerjiden tam verimle yararlanılamıyor ([PROJE.md](PROJE.md), "Fikrin net tanımı").
- Hedef kitle: vatandaşlar. İlk örnek kullanıcı: lise öğrencisi ve ailesi; ikinci kullanıcı okul yönetimi.
- Çözüm (takım tanımı): Vatandaşlara, enerji kullanımlarını hangi saatlerde düzenlerlerse yenilenebilir enerjinin daha verimli kullanılacağını gösteren site. Site üç şey gösterir: evin saatlik kullanımı (anlatılan alışkanlıklardan çıkarılır), her saatte elektriğin yenilenebilir ve fosil payı (gerçek veriden), yenilenebilir üretimin en yüksek olduğu saatler. Bir YZ asistanı alışkanlıkları eleştirip daha yeşil saatler önerir.
- Prototipte şu an çalışan: saat bazında CO₂ yoğunluğunu ve toptan elektrik fiyatını (PTF) yan yana gösteren, kullanıcıya işini hangi ölçüte göre (CO₂ / fiyat) kaydıracağını seçtiren tek ekran.
- Demoda gösterilecek akış: (1) üstteki bulgu cümlesi, (2) 2023 CO₂ + PTF grafiği, (3) cihaz hesabında 19.00 için "Fiyat" seçilir: 1 kWh'yi 12.00'ye almak toptan fiyatla 0,95 TL ucuz ama 21 g CO₂ fazla, (4) sınır notları ve doğrulama kartı.

## Sonuçlar ve sınırlar
Veri: Kaggle "Hourly energy data, Türkiye 2018-2023" (CC BY-SA 4.0, Ahmet Zamanis).
- 2023 saatlik ortalama: en ucuz saat 12.00 (1.731 TL/MWh), en pahalı 20.00 (2.681 TL/MWh); en düşük CO₂ saatleri 18, 19, 20, 22. CO₂ farkı küçük (417-477 g/kWh).
- Son 28 gün tahmini: model MAE 35,5 g/kWh, "dünkü aynı saat" kıyası 32,2. **Model kıyastan iyi değil.** Yeşil saat isabeti 0,375 / 0,321.
- Veride çatı/lisanssız güneş yok (2023: 3,8 TWh; Ember 18,4 TWh).
- PTF toptan fiyattır; tek zamanlı tarifedeki ev bu farkı kazanmaz.

> Repo şimdilik gizli; teslimden önce public yapılacak.

## Ekip
| GitHub | Rol (şartname/kılavuz iş bölümü) |
|---|---|
| [@PlanckOasis](https://github.com/PlanckOasis) | _[DOLDURULACAK]_ |
| [@mhdkr2012-ai](https://github.com/mhdkr2012-ai) | **Takım kaptanı** (teslimi yapar) · _[DOLDURULACAK]_ |
| [@hasanemirkul9-coder](https://github.com/hasanemirkul9-coder) | _[DOLDURULACAK]_ |
| [@emirselahattindemirci78-max](https://github.com/emirselahattindemirci78-max) | _[DOLDURULACAK]_ |

Roller: **Problem sahibi** (problemi tanımlar) · **Veri sorumlusu** (veriyi temizler, grafikler) · **Yapay zekâ ve yazılım** (prototip, Prompt Book) · **Tasarım ve anlatım** (arayüz, sunum, README). Bir kişi takım kaptanı olur ve teslimi yapar.

## Önce bunları oku
1. **[HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md):** günün saatleri, veri, mimari, takım kararları.
2. [docs/sartname/sartname-09112026.pdf](docs/sartname/sartname-09112026.pdf): resmî şartname. Esas belge budur.
3. [docs/KILAVUZ.md](docs/KILAVUZ.md): organizatörün web kılavuzu (veri setleri, README istemi).

## Teslim edilecekler (15.30)
- [ ] Prototip ve bu README
- [ ] En fazla 5 slayt, PDF
- [ ] [PROMPT_BOOK.md](PROMPT_BOOK.md): en az 5 prompt ve YZ Kullanım Beyanı
- [ ] [docs/veri_kaynaklari.md](docs/veri_kaynaklari.md)
- [ ] İsteğe bağlı: en fazla 60 saniyelik demo kaydı

## Kurulum ve çalıştırma
**Analiz (Python 3.11+):**
```
python -m venv .venv
.venv\Scripts\activate          # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python analysis/test_hesapla.py   # testler, sentetik test verisiyle
python analysis/hesapla.py data/ham/<dosya>.csv
```
- Saatlik üretim CSV'sini `data/ham/` klasörüne koyun. Bu klasör git'e girmez, çünkü verinin lisansı henüz kontrol edilmedi. Hangi veri olduğu [veriler.md](veriler.md)'de, kullanılan veri [docs/veri_kaynaklari.md](docs/veri_kaynaklari.md)'de.
- Okuyucu EPİAŞ'ın Türkçe sütunlarını ve Kaggle'ın İngilizce sütunlarını tanır. Hangi sütunu neye eşlediğini ekrana yazar.
- Çıktılar:
  - `analysis/cikti/grafik1_saatlik_kaynak.png` (saate göre kaynak dağılımı)
  - `analysis/cikti/grafik2_saatlik_co2.png` (son yıl: saate göre CO₂ yoğunluğu ve toptan fiyat)
  - `web/public/data.json` (arayüzün okuduğu dosya: ortalama saatlik CO₂, yarın tahmini, doğrulama sonuçları)

**Arayüz:** `web/public/data.json` dosyasını okuyan tek ekran (`cd web && npm install && npm run dev`)

## Çalışma düzeni
- Commit'leri küçük tut, push etmeden önce `git pull`. `main` her zaman çalışır durumda kalsın; demo buradan yapılır.
- Herkes kendi işini ayrı dosyada yapsın; aynı dosyayı iki kişi aynı anda düzenlemesin.
- YZ ile önemli bir iş yaptığında [PROMPT_BOOK.md](PROMPT_BOOK.md)'ye kayıt aç ve commit kodunu yaz.
- Commit mesajı ve faz etiketleri: [AGENTS.md](AGENTS.md) §4. Geçmiş silinmez, yeniden yazılmaz.
- YZ'ye kişisel veri girme. Sentetik veriyi etiketle. Her sayının kaynağını veri_kaynaklari.md'ye yaz.

## Klasörler
| Yol | İçerik |
|---|---|
| `HACKATHON_BAGLAM.md` | Takımın ortak bağlam dosyası (YZ asistanları da okur) |
| `docs/sartname/` | Uygulama Şartnamesi (09.11.2026) |
| `docs/KILAVUZ.md` | Organizatörün kılavuzu (MCP'den çıkarıldı) |
| `docs/veri_kaynaklari.md` | Veri Kaynakları Listesi (teslim edilir) |
| `PROMPT_BOOK.md` | Prompt Book ve YZ Kullanım Beyanı (teslim edilir) |
| `AGENTS.md`, `CLAUDE.md` | YZ ajanlarına kurallar |
| `tools/iklim-hackathon-mcp.mjs` | Hackathon bilgi MCP'si; `.mcp.json` ile Claude Code'da kendiliğinden açılır |

## Yapay zekâ kullanımı
Kullanılan araçlar: **Claude Code, Claude, Antigravity, Codex**. Hangi aracın hangi fazda ne için kullanıldığı [PROMPT_BOOK.md](PROMPT_BOOK.md) içindeki YZ Kullanım Beyanı'nda.

## Lisans
[MIT](LICENSE) © 2026 A-Eye takımı, İstanbul Atatürk Fen Lisesi.

## Public yapmadan önce
- [ ] Kodda ve git geçmişinde gizli anahtar ya da `.env` yok
- [ ] `[DOLDURULACAK]` alanı kalmadı
- [x] LICENSE eklendi
- [ ] Demo videosu ya da ekran görüntüsü bağlantısı eklendi

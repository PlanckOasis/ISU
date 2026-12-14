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
- Canlı prototip: **https://yesilsaat.citadel3d.com** (okul ağı açamazsa yedek adres takım sohbetinde).
- Tematik alan: TA-1 Temiz Enerji Dönüşümü
- Görev Kartı: **İSÜ tarafından iptal edildi** (yarışma günü son güncelleme). Problem, TA-1 kapsamında takımın kendi tanımıdır ([PROJE.md](PROJE.md)).
- Problem cümlesi: Elektriğin hem en az CO₂ salan hem de toptan fiyatı en ucuz saatleri öğlen (2024–2026 verisi), ama çamaşır, bulaşık, şarj gibi işler çoğu zaman pahalı ve daha kirli akşam saatlerine kalıyor. Evler ve okullar bunu görmüyor.
- Esas sorun: Yenilenebilir enerji depolanamıyor ve şebekede arz-talep dengesi her an sağlanmak zorunda. Bu yüzden yenilenebilir enerjiden tam verimle yararlanılamıyor ([PROJE.md](PROJE.md), "Fikrin net tanımı").
- Hedef kitle: vatandaşlar, yani evinde elektrik kullanan herkes (takım kararı; okul yönetimi hedef kitleden çıkarıldı).
- Çözüm (takım tanımı): Vatandaşlara, enerji kullanımlarını hangi saatlerde düzenlerlerse yenilenebilir enerjinin daha verimli kullanılacağını gösteren site. Site üç şey gösterir: evin saatlik kullanımı (anlatılan alışkanlıklardan çıkarılır), her saatte elektriğin yenilenebilir ve fosil payı (gerçek veriden), yenilenebilir üretimin en yüksek olduğu saatler. Bir YZ asistanı alışkanlıkları eleştirip daha yeşil saatler önerir.
- Yerel sürümde **Ana sayfa** projenin amacını anlatır. **Araştırma** bölümünde yöntem, testler ve kaynaklar okunabilir. **Simülasyon** bölümünde 1.000 veya 10.000 evin aynı gün içinde güneş, rüzgâr ve termik üretimle nasıl beslendiği iki planla karşılaştırılır. Varsayımlar [veri kaynaklarında](docs/veri_kaynaklari.md).
- **Yeşil saatler:** 24 saatlik CO₂ kadranı, veri döneminin ertesi gününe ait tahmin, CO₂ ve toptan fiyat grafiği, doğrulama kartı, 40 evlik kasaba simülasyonu (sentetik). **Evim:** alışkanlıktan saatlik tüketim ve üç zamanlı tarife. **Planlayıcı:** iş listesi, müsait olunmayan saatler, YZ ile doldurma kutusu, anlık plan, puan ve rozetler.
- Demoda gösterilecek akış: (1) kadranda yarının yeşil saatleri, (2) 19.00 yerine 12.00: 1 kWh başına 52 g CO₂ ve toptan fiyatla 1,73 TL daha az, (3) Planlayıcı'da günü bir cümleyle yazıp planı görmek, (4) doğrulama kartı ve sınır notları.

## Sonuçlar ve sınırlar
Veri: EPİAŞ Şeffaflık Platformu, 01.01.2024 – 31.10.2026 saatlik lisanslı + lisanssız üretim ve PTF (ekip arkadaşı indirdi, `analysis/epias_indir.py`; bkz. [docs/veri_kaynaklari.md](docs/veri_kaynaklari.md)).
- Saatlik ortalama: en ucuz saat 12.00 (1.357 TL/MWh), en pahalı 20.00 (3.118 TL/MWh); en düşük CO₂ saatleri 11.00–14.00 (12.00: 323 g/kWh, 19.00: 376 g/kWh). **Ucuz saat ile yeşil saat örtüşüyor.**
- Son 28 gün tahmini: seçilen model MAE 30,4 g/kWh, "dünkü aynı saat" kıyası 26,5. **Son 28 günde model MAE'de kıyastan iyi değil**; son 365 günde iyi (23,7 / 24,6). Yeşil saat isabeti son 28 günde %84 / %73, son 365 günde %68 / %60 (model daha iyi). Ayrıntı: PROJE.md §5.
- Önceki sonuç (Kaggle 2023, yalnız lisanslı santraller): en ucuz saat 12.00, en düşük CO₂ saatleri akşamdı. Lisanssız güneş eklenince bu bulgu tersine döndü.
- PTF toptan fiyattır; tek zamanlı tarifedeki ev bu farkı kazanmaz. TL değerleri birkaç yılın ortalamasıdır, enflasyondan etkilenir.
- Ortalama emisyon kullandık, marjinal değil. Yük kaydırmada marjinal emisyon daha doğru olabilir; bu yüzden "X g kaçınıldı" yerine "bu saat daha düşük karbon yoğunluklu" diyoruz.
- Günde 1 kWh'yi 19.00'dan 12.00'ye kaydıran bir ev yılda yaklaşık 19 kg CO₂ daha az salar (52,3 g × 365). Bu bir hesap, ölçüm değil.
- Evlerin ne kadar tüketimi kaydırabildiğini ölçmedik. Pilot plan: okulda 2 hafta, gönüllü ailelerin "kaydırdım" işaretlerini anonim sayaçla toplamak ve önceki 2 haftayla karşılaştırmak.

> Repo şimdilik gizli; teslimden önce public yapılacak.

## Ekip
| GitHub | Rol (şartname/kılavuz iş bölümü) |
|---|---|
| [@PlanckOasis](https://github.com/PlanckOasis) | **Yağız Eren Yitik** · Yayın ve altyapı: YZ API anahtarları, sunucu, alan adı |
| [@mhdkr2012-ai](https://github.com/mhdkr2012-ai) | **Muhammed Enes Kara** · **Takım kaptanı** (teslimi yapar) · Yapay zekâ ve yazılım: EPİAŞ verisi, analiz, tahmin modeli, otomatik güncelleme |
| [@hasanemirkul9-coder](https://github.com/hasanemirkul9-coder) | **Hasan Emir Kul** · Veri sorumlusu: veri setlerinin karşılaştırılması ve doğrulanması, kod birleştirme ve çakışmalar |
| [@emirselahattindemirci78-max](https://github.com/emirselahattindemirci78-max) | **Emir Selahattin Demirci** · Tasarım ve anlatım: web sitesi arayüzü, sunum |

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
export EPIAS_KULLANICI=... EPIAS_SIFRE=...   # kendi EPİAŞ Şeffaflık hesabınız; repoya yazmayın
python analysis/epias_indir.py 2024-01-01 2026-12-13   # → data/ham/epias_<bas>_<bit>.csv
python analysis/hesapla.py data/ham/epias_2024-01-01_2026-10-31.csv
```
- **Ham veri repoda yok:** `data/ham/` git'e girmez. EPİAŞ verisi yeniden dağıtılmaz; herkes kendi ücretsiz EPİAŞ hesabıyla `epias_indir.py` ile aynı veriyi indirir. Repoda yalnızca türetilmiş özet (`web/public/data.json`) ve grafikler var.
- Lisanssız üretim birkaç hafta gecikmeli yayınlanır; betik veriyi lisanssız güneşin olduğu son günde keser.
- **Otomatik güncelleme:** `.github/workflows/veri-guncelle.yml` her gün 07.00'de veriyi indirir, testleri ve analizi çalıştırır, değişen `data.json`'ı commit eder. EPİAŞ kimliği GitHub Secrets'ta (`EPIAS_KULLANICI`, `EPIAS_SIFRE`). Hangi veri olduğu [veriler.md](veriler.md)'de, kullanılan veri [docs/veri_kaynaklari.md](docs/veri_kaynaklari.md)'de.
- Okuyucu EPİAŞ'ın Türkçe sütunlarını ve Kaggle'ın İngilizce sütunlarını tanır. Hangi sütunu neye eşlediğini ekrana yazar.
- Çıktılar:
  - `analysis/cikti/grafik1_saatlik_kaynak.png` (saate göre kaynak dağılımı)
  - `analysis/cikti/grafik2_saatlik_co2.png` (son yıl: saate göre CO₂ yoğunluğu ve toptan fiyat)
  - `web/public/data.json` (arayüzün okuduğu dosya: ortalama saatlik CO₂, yarın tahmini, doğrulama sonuçları)

**Arayüz:** `web/public/data.json` dosyasını okuyan tek ekran (`cd web && npm install && npm run dev`)

**YZ planlayıcı (isteğe bağlı):** `server/plan.mjs`, bağımlılık yok, Node 22. Anahtarlar yalnız ortam değişkeninde (`.env.example`), repoya girmez. YZ yalnızca kullanıcının metnini cihaz/saat tablosuna çevirir; CO₂ ve plan hesabını tarayıcıdaki kural tabanlı kod yapar. YZ cevap vermezse site YZ'siz çalışır.
```
CIHAZ_DOSYA=web/public/cihazlar.json NVIDIA_API_KEY=... GEMINI_API_KEY=... node server/plan.mjs   # 127.0.0.1:3000, POST /api/plan
```
Yayın: `deploy/Containerfile` + `deploy/Caddyfile` (tek konteyner, Oracle ARM sunucu, myRouter; ayrıntı PROJE.md §17).

## Teknolojiler
- **Python:** pandas, matplotlib (veri temizleme, analiz, tahmin, grafikler), `analysis/test_hesapla.py` testleri
- **TypeScript:** Vite, Chart.js, GSAP (3 sekmeli tek sayfa)
- **Sunucu:** Node.js 22 (`server/plan.mjs`), Caddy (HTTPS, Let's Encrypt), Podman
- **YZ:** NVIDIA NIM (nemotron-3.5-super), yedek Google Gemini (3.1 / 3.5 flash-lite); sıra ve deneme sonucu `tools/yz_deneme.py`, PROJE.md §16

## Örnek çıktı
- Saate göre kaynak dağılımı: [analysis/cikti/grafik1_saatlik_kaynak.png](analysis/cikti/grafik1_saatlik_kaynak.png)
- Saate göre CO₂ yoğunluğu ve toptan fiyat: [analysis/cikti/grafik2_saatlik_co2.png](analysis/cikti/grafik2_saatlik_co2.png)
- Canlı site: https://yesilsaat.citadel3d.com

## Gelecek adımlar
- Akıllı sayaç verisiyle evin gerçek saatlik tüketimi (prototipte yok, kullanıcı alışkanlığını kendisi girer).
- İl ve bölge düzeyinde üretim verisi (şu an veri Türkiye geneli).
- Cihaz güçleri ve tarifelerin kaynakla doğrulanması (sitede "doğrulanmadı" etiketli).
- Kaydırılabilir tüketim payının ölçülmesi (ölçmedik; etki hesapları "kaydırılırsa" diye verilir).

## Çalışma düzeni
- Commit'leri küçük tut, push etmeden önce `git pull`. `main` her zaman çalışır durumda kalsın; demo buradan yapılır.
- Herkes kendi işini ayrı dosyada yapsın; aynı dosyayı iki kişi aynı anda düzenlemesin.
- YZ ile önemli bir iş yaptığında [PROMPT_BOOK.md](PROMPT_BOOK.md)'ye kayıt aç ve commit kodunu yaz.
- Commit mesajı ve faz etiketleri: [AGENTS.md](AGENTS.md) §4. Geçmiş silinmez, yeniden yazılmaz.
- YZ'ye kişisel veri girme. Sentetik veriyi etiketle. Her sayının kaynağını veri_kaynaklari.md'ye yaz.

## Klasörler
Araştırma listesine ek metin koymak için `docs/arastirma/` altında konu başına bir `.md` dosyası oluşturun. Dosya adı soldaki etikettir. Başlık için `# `, ara başlık için `## ` kullanın ve paragraflar arasında boş satır bırakın. Yalnız bu biçimler desteklenir. Derleme sırasında bu dizindeki tüm Markdown metinleri siteye dahil edilir. Kasaba testleri için kök dizinde Node 22.18+ ile `node --test web/sebeke.test.mjs` çalıştırın.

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

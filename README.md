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
- Problem cümlesi: Elektriğin hem en az CO₂ salan hem de toptan fiyatı en ucuz saatleri öğlen (2024–2026 verisi), ama çamaşır, bulaşık, şarj gibi işler çoğu zaman pahalı ve daha kirli akşam saatlerine kalıyor. Evler ve okullar bunu görmüyor.
- Esas sorun: Yenilenebilir enerji depolanamıyor ve şebekede arz-talep dengesi her an sağlanmak zorunda. Bu yüzden yenilenebilir enerjiden tam verimle yararlanılamıyor ([PROJE.md](PROJE.md), "Fikrin net tanımı").
- Hedef kitle: vatandaşlar, yani evinde elektrik kullanan herkes (takım kararı; okul yönetimi hedef kitleden çıkarıldı).
- Çözüm (takım tanımı): Vatandaşlara, enerji kullanımlarını hangi saatlerde düzenlerlerse yenilenebilir enerjinin daha verimli kullanılacağını gösteren site. Site üç şey gösterir: evin saatlik kullanımı (anlatılan alışkanlıklardan çıkarılır), her saatte elektriğin yenilenebilir ve fosil payı (gerçek veriden), yenilenebilir üretimin en yüksek olduğu saatler. Bir YZ asistanı alışkanlıkları eleştirip daha yeşil saatler önerir.
- Prototipte şu an çalışan: saat bazında CO₂ yoğunluğunu ve toptan elektrik fiyatını (PTF) yan yana gösteren, kullanıcıya işini hangi ölçüte göre (CO₂ / fiyat) kaydıracağını seçtiren tek ekran.
- Demoda gösterilecek akış: (1) üstteki bulgu cümlesi, (2) 2024–2026 CO₂ + PTF grafiği, (3) cihaz hesabında 19.00 için 1 kWh'yi 12.00'ye almak: 52 g CO₂ daha az ve toptan fiyatla 1,73 TL daha ucuz, (4) sınır notları ve doğrulama kartı.

## Sonuçlar ve sınırlar
Veri: EPİAŞ Şeffaflık Platformu, 01.01.2024 – 31.10.2026 saatlik lisanslı + lisanssız üretim ve PTF (ekip arkadaşı indirdi, `analysis/epias_indir.py`; bkz. [docs/veri_kaynaklari.md](docs/veri_kaynaklari.md)).
- Saatlik ortalama: en ucuz saat 12.00 (1.357 TL/MWh), en pahalı 20.00 (3.118 TL/MWh); en düşük CO₂ saatleri 11.00–14.00 (12.00: 323 g/kWh, 19.00: 376 g/kWh). **Ucuz saat ile yeşil saat örtüşüyor.**
- Son 28 gün tahmini: seçilen model MAE 30,4 g/kWh, "dünkü aynı saat" kıyası 26,5. **Son 28 günde model MAE'de kıyastan iyi değil**; son 365 günde iyi (23,7 / 24,6). Yeşil saat isabeti son 28 günde %84 / %73, son 365 günde %68 / %60 (model daha iyi). Ayrıntı: PROJE.md §5.
- Önceki sonuç (Kaggle 2023, yalnız lisanslı santraller): en ucuz saat 12.00, en düşük CO₂ saatleri akşamdı. Lisanssız güneş eklenince bu bulgu tersine döndü.
- PTF toptan fiyattır; tek zamanlı tarifedeki ev bu farkı kazanmaz. TL değerleri birkaç yılın ortalamasıdır, enflasyondan etkilenir.

> Repo şimdilik gizli; teslimden önce public yapılacak.

## Etki ve uygulanabilirlik
Her rakamın formülü ve kaynağı yanında. Hepsi **ortalama emisyon faktörüyle** ve ulusal veriyle hesaplandı; kesin "kaçınılan emisyon" değil, sıralama ve büyüklük göstergesidir.

| Etki | Sayı | Formül ve kaynak |
|---|---|---|
| 1 kWh'yi 19.00'dan 12.00'ye kaydırmak, CO₂ | **52 g** (~%14) | `web/public/data.json` `etki_1_kwh`: EPİAŞ 2024–10.2026 saatlik ortalaması, 19.00 ≈ 376, 12.00 ≈ 323 g/kWh (yuvarlama farkı). IPCC katsayıları henüz tablodan doğrulanmadı |
| Aynı kaydırma günde 1 kWh, bir yıl | **~19 kg CO₂ / ev** | 0,0523 kg × 365 = 19,1 kg (0,052 × 365 = 18,98). Varsayım: ev her gün 1 kWh'lik işini (çamaşır/bulaşık/şarj) kaydırıyor |
| Toptan fiyat farkı, 1 kWh | **1,73 TL** | `etki_1_kwh.ptf_tl`: PTF farkı (TL/MWh ÷ 1000). **Evin faturası değil**, toptan piyasa maliyeti |
| Üç zamanlı tarifede ev faturası, 1 kWh | **~1,80 TL** | Mesken çok zamanlı tarife, 4 Nisan 2026, vergiler hariç: puant 17–22 aktif enerji 3,7476, gündüz 06–17 1,9506 TL/kWh; fark 1,7970. Dağıtım bedeli (2,4249) dilimden bağımsız olduğu için fark yalnızca enerji kısmı. Kaynak: [Çatı GES Atlası](https://gesatlasi.com.tr/veri/elektrik-tarifeleri/mesken) (EPDK Kurul Kararı 14461, RG 33214 diye atıf yapıyor; EPDK'nın PDF'ine ulaşamadık). Toplam birim fiyatlar 6,1725 ve 4,3755 ile [Karekod](https://www.karekod.org/blog/elektrik-fiyatlari/) ve Akıllı Tarife'de de aynı |
| Yıllık tarife kazancı, günde 1 kWh | **~656 TL / ev** | 1,797 × 365. Yalnızca **üç zamanlı tarifedeki, akıllı sayaçlı** abone için (tek zamanlı tarifede 0). Tarife Nisan 2026'dır, değişebilir |
| Ölçek örneği: 1.000 hane | **~19 ton CO₂ / yıl** | 1.000 × 19 kg. **Senaryodur, ölçüm değil**: her hanenin her gün 1 kWh kaydırdığı varsayılır, gerçekte payı daha düşük olur |

**Davranış değişikliği kanıtı (tek cümle):** ABD'de 42.100 haneyle yapılan alan deneyinde pik saat bilgi raporu pik tüketimi yaklaşık %3,8, ev enerji raporu %2,1, ikisi birlikte %6,8 düşürdü (Brandon ve ark., PNAS 2018, [bağlantı](https://pmc.ncbi.nlm.nih.gov/articles/PMC6431171)). Türkiye'de ölçmedik; pilotun amacı bunu ölçmek.

**Üç adımlı plan** (maliyet ≈ 0: statik site + günlük otomatik veri güncelleme):
1. **Okul (bu dönem):** okul panosuna ve sınıf gruplarına QR kod; öğrenci ve ailesi cihaz saatini siteden seçer. Başarı ölçütü: 2 haftada kaç kWh "yeşil saate kaydırıldı" (kullanıcının girdiği, kişisel veri yok).
2. **Mahalle:** muhtarlık, kütüphane ve okul-aile birlikleri üzerinden; aynı site, ilçe bağlamı yalnızca seçim listesinde.
3. **Şehir:** belediye/dağıtım şirketi duyuruları ve çok zamanlı tarife bilgilendirmesi; sayaç verisi entegrasyonu ancak kullanıcı izniyle ve ayrı bir çalışmayla (şu an yok).

**Sınırlar:** tarife ve PTF farkı aynı şey değildir; CO₂ farkı orta büyüklüktedir; kaydırılabilir yük payı ölçülmedi; çok kişi aynı saate kaydırırsa fark azalır.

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

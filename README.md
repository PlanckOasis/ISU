# ISU

> 📌 **Hackathon bağlamı → [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md)**  
> Saatler, teslim, temalar, veri setleri, mimari, puanlama ve YZ kuralları tek dosyada. İşe başlamadan önce okuyun.

**A-Eye** takımının **"İklim Verisinden Akıllı Çözümlere" Öğrenci Hackathonu** reposu (COP31 Antalya Eylem Gündemi temalı, İstanbul İl MEM, 14 Aralık 2026).

## Amaç
Açık iklim verisini analiz edip yapay zekâyı sorumlu kullanarak, Görev Kartındaki probleme okul, mahalle ya da şehir ölçeğinde **çalışan, tek ekranlı bir prototip** geliştirmek. Net süre 300 dakika. Kesin teslim günün programında **16.00**, şartnamede **15.30**; **15.30'da hazır olun** (bkz. [rehber §9](docs/YARISMA_REHBERI.md)).

- Tematik alan: _[DOLDURULACAK: TA-1 / TA-2 / TA-3 / TA-4]_
- Görev Kartı: _[DOLDURULACAK]_
- Problem cümlesi: _[DOLDURULACAK]_
- Hedef kullanıcı: _[DOLDURULACAK]_

> Repo şimdilik gizli; teslimden önce public yapılacak.

## Ekip
| GitHub | Rol (şartname/kılavuz iş bölümü) |
|---|---|
| [@PlanckOasis](https://github.com/PlanckOasis) | _[DOLDURULACAK]_ |
| [@mhdkr2012-ai](https://github.com/mhdkr2012-ai) | _[DOLDURULACAK]_ |
| [@hasanemirkul9-coder](https://github.com/hasanemirkul9-coder) | _[DOLDURULACAK]_ |
| [@emirselahattindemirci78-max](https://github.com/emirselahattindemirci78-max) | _[DOLDURULACAK]_ |

Roller: **Problem sahibi** (problemi tanımlar) · **Veri sorumlusu** (veriyi temizler, grafikler) · **Yapay zekâ ve yazılım** (prototip, Prompt Book) · **Tasarım ve anlatım** (arayüz, sunum, README). Bir kişi takım kaptanı olur ve teslimi yapar.

## Önce bunları oku
1. **[HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md):** günün saatleri, veri, mimari, takım kararları.
2. [docs/YARISMA_REHBERI.md](docs/YARISMA_REHBERI.md): şartname maddeleriyle kurallar, teslim listesi, şartname–kılavuz farkları.
3. [docs/sartname/sartname-09112026.pdf](docs/sartname/sartname-09112026.pdf): resmî şartname. Esas belge budur.
4. [docs/KILAVUZ.md](docs/KILAVUZ.md): organizatörün web kılavuzu (veri setleri, README istemi).

## Teslim edilecekler (15.30)
- [ ] Prototip ve bu README
- [ ] En fazla 5 slayt, PDF
- [ ] [PROMPT_BOOK.md](PROMPT_BOOK.md): en az 5 prompt ve YZ Kullanım Beyanı
- [ ] [docs/veri_kaynaklari.md](docs/veri_kaynaklari.md)
- [ ] İsteğe bağlı: en fazla 60 saniyelik demo kaydı

## Kurulum ve çalıştırma
_[DOLDURULACAK]_ (örnek: `pip install -r requirements.txt`, `npm install`, `npm run dev`)

## Çalışma düzeni
- Commit'leri küçük tut, push etmeden önce `git pull`. `main` her zaman çalışır durumda kalsın; demo buradan yapılır.
- Herkes kendi işini ayrı dosyada yapsın; aynı dosyayı iki kişi aynı anda düzenlemesin.
- YZ kullandığında: promptu [docs/prompt_gunlugu.md](docs/prompt_gunlugu.md)'ye yaz (Claude Code'da otomatik), önemliyse PROMPT_BOOK.md'ye kayıt aç.
- YZ'ye kişisel veri girme. Sentetik veriyi etiketle. Her sayının kaynağını veri_kaynaklari.md'ye yaz.

## Klasörler
| Yol | İçerik |
|---|---|
| `HACKATHON_BAGLAM.md` | Takımın ortak bağlam dosyası (YZ asistanları da okur) |
| `docs/YARISMA_REHBERI.md` | Şartnameye göre bilmemiz gereken her şey |
| `docs/sartname/` | Uygulama Şartnamesi (09.11.2026) |
| `docs/KILAVUZ.md` | Organizatörün kılavuzu (MCP'den çıkarıldı) |
| `docs/prompt_gunlugu.md` | Tüm promptların ham kaydı |
| `docs/veri_kaynaklari.md` | Veri Kaynakları Listesi (teslim edilir) |
| `PROMPT_BOOK.md` | Prompt Book ve YZ Kullanım Beyanı (teslim edilir) |
| `AGENTS.md`, `CLAUDE.md` | YZ ajanlarına kurallar |
| `tools/iklim-hackathon-mcp.mjs` | Hackathon bilgi MCP'si; `.mcp.json` ile Claude Code'da kendiliğinden açılır |

## Yapay zekâ kullanımı
[PROMPT_BOOK.md](PROMPT_BOOK.md) içindeki YZ Kullanım Beyanı'na bakın.

## Public yapmadan önce
- [ ] Kodda ve git geçmişinde gizli anahtar ya da `.env` yok
- [ ] `[DOLDURULACAK]` alanı kalmadı
- [ ] LICENSE eklendi
- [ ] Demo videosu ya da ekran görüntüsü bağlantısı eklendi

# Veri Kaynakları Listesi

| Veri seti | Bağlantı | İndirme tarihi | Lisans | Nerede kullanıldı |
|---|---|---|---|---|
| EPİAŞ Şeffaflık Platformu: gerçek zamanlı üretim (`v1/generation/data/realtime-generation`) + lisanssız üretim (`v1/renewables/data/unlicensed-generation-amount`) + PTF (`v1/markets/dam/data/mcp`). Saatlik, 01.01.2024–31.10.2026, 24.840 saat. Takımın EPİAŞ hesabıyla `analysis/epias_indir.py` ile indirildi | https://seffaflik.epias.com.tr | 14.12.2026 | Açık lisans metni bulunamadı (bkz. not). Kaynak gösterilerek kullanılıyor; ham veri yeniden dağıtılmıyor | **Ana veri.** `analysis/hesapla.py` → grafik 1, grafik 2, `web/public/data.json` |
| Turkish electricity data (G. Kurucu, Mendeley Data, v1, DOI 10.17632/7z3fndwnjv.1). Kaynağı EPİAŞ Şeffaflık Platformu. Saatlik, 01.01.2015–31.12.2020: GÖP (gün öncesi piyasa) arzı ve YEKDEM üretimi kaynak türüne göre, tahmini talep, PTF (TL/USD/EUR). 52.604 satır, SHA-256 `6547764b…` | https://data.mendeley.com/datasets/7z3fndwnjv/1 | 14.12.2026 | CC BY 4.0 (değiştirildi: sütunlar ortak kaynak adlarına eşlendi, PTF yalnızca TL) | İlk deneme ve 2015–2020 kıyası (artık ana veri değil) |

**Notlar (Mendeley veri seti)**
- İndirme: sayfadaki `data_final.csv` dosyasını `data/ham/mendeley_epias_2015_2020.csv` adıyla kaydedin. Dosya git'e girmez (`data/ham/`).
- Bu veri **gerçek zamanlı üretimin tamamı değildir**: GÖP'te eşleşen arz + YEKDEM üretimidir. İkili anlaşmalar ve lisanssız üretim (2015–2020'de güneşin çoğu) içinde değildir. Bu yüzden güneş payı gerçekte olduğundan çok düşük görünür.
- 2020'den sonra güneş kurulu gücü çok arttı; güncel yeşil saatler için EPİAŞ gerçek zamanlı üretim verisi gerekir (hesap ister).

**Notlar (EPİAŞ)**
- Kasım 2026 lisanssız üretim henüz yayınlanmadığı (0 geliyor) için veri 31.10.2026'da kesildi.
- Lisanssız üretim gerçek zamanlı üretime eklenir; eklenmezse öğlen güneşi (~12.000 MWh ortalama) görünmez.

**EPİAŞ kullanım şartı (not)**
- EPİAŞ, Şeffaflık Platformu'nu mevzuat gereği genel piyasa verilerini (fiyat, hacim vb.) kamuya açık yayımlamak için işletir ([Şeffaflık Platformu hakkında](https://www.epias.com.tr/about-transparency-platform)). Veriye ücretsiz bir hesapla erişilir.
- Platformda CC BY gibi açık bir veri lisansı metni **bulamadık**. EPİAŞ, veri paylaşan kurumlardan gelen verinin doğruluğundan sorumlu olmadığını belirtir.
- Bu yüzden: (1) kaynak her yerde "EPİAŞ Şeffaflık Platformu" olarak gösterilir, (2) ham veri repoya konmaz, yalnızca türetilmiş saatlik ortalamalar ve tahminler paylaşılır, (3) ticari kullanım yok (öğrenci projesi). Ember ve İSO raporları da EPİAŞ verisini aynı biçimde kaynak göstererek kullanır.

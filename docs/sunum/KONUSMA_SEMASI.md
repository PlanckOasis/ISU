# Yeşil Saat · Konuşma Şeması (~5 dk)

Kaynak: 5 slaytlık eski `sunum.html` (repodan çıkarıldı; sunumda artık 16 slaytlık `animasyonlu/v1` kullanılıyor) ve `docs/SUNUM_STRATEJISI.md`.

| # | Slayt | Konuşmacı | Süre |
|---|---|---|---|
| 1 | Problem | ___ | 0:30 |
| 2 | Veri ve bulgu | ___ | 0:40 |
| 3 | Prototip | ___ | 0:20 |
| D | Canlı demo | ___ | 1:30 |
| 4 | Doğrulama ve sınırlar | ___ | 0:35 |
| 5 | Etki ve plan | ___ | 0:35 |
| 6 | QR ve kapanış | ___ | 0:20 |
| | **Toplam** | | **4:50** |

## 1. Problem (0:30)
Konuşmacı: ___
- Biz İstanbul Atatürk Fen Lisesi'nden A-Eye takımıyız. Elektrik depolanamıyor; akşam talep artınca gaz ve kömür devreye giriyor.
- Aynı 1 kWh öğle 12.00'de 323 g CO₂ ve 1.357 TL/MWh, akşam 20.00'de 377 g CO₂ ve 3.118 TL/MWh. Vatandaş bunu görmüyor.
- COP31 hedeflerine uyumlu: 35x35 elektrifikasyon, Türkiye 2053 net sıfır.

Geçiş: "Bunu gerçek veriyle ölçtük."

## 2. Veri ve bulgu (0:40)
Konuşmacı: ___
- EPİAŞ 2024 – Ekim 2026, 24.840 saatlik gerçek veri. CO₂ yoğunluğunu IPCC AR5 katsayılarıyla hesapladık (lisanssız güneş dahil).
- Bulgu: en ucuz toptan saat ile en yeşil saat örtüşüyor, 12.00. Kullanıcı "ya para ya iklim" demek zorunda değil.
- Kaggle verisinde lisanssız güneş eksikti, akşam yeşil görünüyordu. Biz yakaladık ve düzelttik.

Geçiş: "Bu veriyi okuyan bir site yaptık."

## 3. Prototip (0:20)
Konuşmacı: ___
- Üç sekme: Evim, Yeşil saatler, Planlayıcı. Ad ve adres sorulmaz.
- 1 kWh'lik işi 19.00 yerine 12.00'de yapmak yaklaşık 50 g CO₂ daha az.

Geçiş: "Şimdi canlı gösterelim."

## Canlı demo (1:30)
Konuşmacı: ___ · Adres: yesilsaat.citadel3d.com

1. **Siteyi aç.** (5 sn)
2. **Yeşil saatler.** Saat saat elektriğin nereden geldiği grafiğini göster. "12.00 civarı güneş payı yüksek, akşam gaz ve kömür artıyor." 24 saatlik kadran ve yarının tahmini. (25 sn)
3. **Evim.** (35 sn)
   - Cihaz ekle (örn. çamaşır makinesi).
   - "Elektriğin nereden geldi" kaynak payını göster; günlük / haftalık / aylık arasında geç.
   - BETA: evin konumunu gir, yapay sayaç verisiyle profil dolar.
   - **Mutlaka söyle:** "Bu veri YAPAY. Gerçekte dağıtım şirketinin akıllı sayaç verisi gerekir; biz bunu henüz almıyoruz."
4. **Planlayıcı.** (25 sn) YZ'ye günü yaz (örn. "akşam çamaşır ve bulaşık makinesi çalıştıracağım, telefonu gece şarj ederim"). Plan çıkar. "YZ yalnızca metni iş listesine çevirir; sayıyı kod hesaplar."
5. **Yedek:** site açılmazsa 60 sn ekran kaydı (ayrı dosya) veya PDF slayt 3.

Geçiş: "Peki modeli ne kadar güvenilir? Zayıf yanımızı da söyleyelim."

## 4. Doğrulama ve dürüst sınırlar (0:35)
Konuşmacı: ___
- Modeli "dünkü aynı saat" kıyasıyla sınadık. Son 365 günde hata 23,7 (kıyas 24,6). Son 28 günde 30,4 (kıyas 26,5): orada kazanmıyoruz.
- Ürün saatleri sıraladığı için yeşil saat isabeti daha önemli: %68 / %60 (365 gün), %84 / %73 (28 gün).
- Sınırlar: fiyat toptan PTF (ev faturası değil), ortalama emisyon faktörü (marjinal değil), tek ulusal şebeke, ev tüketimi tahmin.

Geçiş: "Peki bunun etkisi ne?"

## 5. Etki ve plan (0:35)
Konuşmacı: ___
- Bir ev günde 1 kWh kaydırırsa yılda 19 kg CO₂ (0,052 × 365).
- Üç zamanlı tarifede kWh başına 1,80 TL (puant → gündüz, Nis 2026, KDV hariç).
- ABD'de 42.100 hanelik deneyde bilgi raporları pik tüketimi %2–7 düşürdü (PNAS 2018). Türkiye'de pilotla ölçeceğiz.
- Plan: okul (pano + QR, 2 hafta pilot) → mahalle → şehir (belediye, dağıtım şirketi). Maliyet ≈ 0.

Geçiş: "Denemek için QR kodu okutun."

## 6. QR ve kapanış (0:20)
Konuşmacı: ___
- Ekranda `qr_site.png` ve adres: **https://yesilsaat.citadel3d.com**
- "Dinlediğiniz için teşekkürler, sorularınızı bekliyoruz."

---

# Jüri soruları için kısa cevaplar

**Veri nereden?** EPİAŞ Şeffaflık Platformu, ulusal saatlik üretim ve toptan fiyat (2024 – Ekim 2026). Ham veri repoda yok; türetilmiş özet var. Kaynaklar `docs/veri_kaynaklari.md`'de.

**Neden il/ilçe verisi yok?** Şeffaflık Platformu şebeke verisini Türkiye geneli veriyor. Tek ulusal şebeke var, ilçe iddiası yapmıyoruz. Ulusal ortalama kullanıcıya ortalama bir kılavuzdur.

**YZ ne yapıyor?** Kullanıcının yazdığı günü iş listesine (şemalı tablo) çevirir. Sayıyı, CO₂'yi ve fiyatı YZ üretmez; uygulamadaki kural tabanlı kod hesaplar. Kişisel veri YZ'ye gönderilmez. YZ yoksa elle doldurma modu çalışır.

**Evim'deki veri gerçek mi?** Hayır, BETA ve yapay sayaç verisi. Gerçek kullanım için dağıtım şirketi akıllı sayaç verisi gerekir; bunun nasıl alınacağını henüz doğrulamadık.

**Model kıyasa yenildi, neden bu model?** Son 28 günde hata kıyastan yüksek (30,4 / 26,5). Ama ürün saatleri sıralıyor ve yeşil saat isabeti iki pencerede de daha iyi (%84 / %73 ve %68 / %60). Yöntemi test penceresine bakmadan seçtik.

**Fiyat ev faturası mı?** Hayır, toptan PTF. Üç zamanlı tarifede puant → gündüz kaydırma kWh başına 1,80 TL (Nis 2026, KDV hariç). Tek zamanlı tarifede bu kazanç yok.

**Ortalama mı marjinal mi?** Ortalama emisyon faktörü kullandık. Bu yüzden "X g kaçınıldı" değil, "bu saat daha yeşil" diyoruz.

**Herkes öğlene kaydırırsa?** Büyük ölçekte fark azalır; bu talep dengelemesi hedefimiz. Modellemedik, pilotta izlenecek.

**İnsanlar gerçekten kaydırır mı?** Yabancı deneylerde bilgi raporları pik tüketimi düşürdü (PNAS 2018). Türkiye'de ölçmedik; pilotun hedefi bu.

**Kişisel veri?** Kullanıcıdan ad ve adres istenmez. Yalnızca cihaz ve saat bilgisi girilir.

**Sınırlar (tek cümle):** fiyat toptan, emisyon ortalama, tek ulusal şebeke, ev tüketimi tahmin/yapay, kaydırılabilir payı ve davranış değişimini Türkiye'de ölçmedik.

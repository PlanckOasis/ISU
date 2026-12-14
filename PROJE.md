# Yeşil Saat · Proje Bağlamı

> Bu dosya projenin **fikri, verisi, mimarisi ve kararları** içindir. Yarışma kuralları ve saatler: [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md). Ajan kuralları: [AGENTS.md](AGENTS.md). `CLAUDE.md` bu dosyayı otomatik içe aktarır; repoyu açan her Claude bunu okur.
>
> Durum: **taslak (Faz 2a, 14.12.2026)**. Takım onayladıkça güncellenir. Çelişki olursa takıma sor, sessizce silme.

## 1. Tema

**TA-1 Temiz Enerji Dönüşümü** · COP31 Eylem Gündemi: Temiz Enerji ve Elektrifikasyon (35x35: 2035'e kadar %35 elektrifikasyon).

## 2. Fikir: "Elektrik para gibi"

Elektriğin hangi kaynaktan geldiği gün içinde saat saat değişir. Güneşli öğlen ya da rüzgârlı gece saatlerinde şebekedeki elektriğin büyük kısmı yenilenebilirdir ("yeşil saat"); akşam pik saatlerinde ise doğal gaz ve kömür payı artar. Para gibi düşün: aynı kWh'yi **doğru saatte** harcarsan hem daha az CO₂ salarsın hem de çoğu zaman daha ucuza gelir.

- **Ne yapar:** Türkiye'nin saatlik üretim verisinden her saatin yeşillik oranını ve tahmini CO₂ yoğunluğunu (g CO₂/kWh) hesaplar; yarın için "yeşil saatleri" önerir.
- **Kullanıcıya ne söyler:** "Çamaşır makinesini 19.00 yerine 13.00'te çalıştırırsan ~X g CO₂ ve ~Y TL tasarruf" (X, Y veriden hesaplanır).
- **Davranış değişimi (oyunlaştırma):** yeşil saatte yapılan iş için puan, seri (streak) ve rozet. Okul/sınıf ölçeğinde toplam tasarruf panosu.
- **Hedef kullanıcı (öneri):** okul ve ev; ilk kullanıcı lise öğrencisi ve ailesi, ikinci kullanıcı okul yönetimi (laboratuvar, şarj, klima zamanlaması).

## 3. Veri

| Veri | İçerik | Not |
|------|--------|-----|
| Hourly energy data, Türkiye 2018-2023 (Kaggle) | Saatlik tüketim, kaynak türüne göre üretim, fiyat (PTF) | Ana veri. Organizatör ortak klasöründe olabilir |
| EPİAŞ Şeffaflık Platformu | Saatlik gerçek zamanlı üretim, PTF | Canlıya alma için kaynak. Kullanım koşulları kontrol edilecek |
| IPCC AR5 (WG3, Annex III) yaşam döngüsü emisyon katsayıları | g CO₂-eşd/kWh, medyan: kömür 820, doğal gaz 490, biyokütle 230, güneş 41–48, jeotermal 38, hidro 24, nükleer 12, rüzgâr 11–12 | Kaynak tabloda doğrulanıp `docs/veri_kaynaklari.md`'ye yazılacak |

**Kurallar**
- **Hane bazlı tüketim verisi YOK.** Gerçek kişiye ait veri toplanmaz, uydurulmaz.
- Ev tüketimi gerekirse: kullanıcının kendi girdiği cihaz/süre ya da **"örnek/sentetik veri"** etiketli örnek profiller.
- Her sayının kaynağı, linki, indirme tarihi ve lisansı `docs/veri_kaynaklari.md`'de.

## 4. Hesap mantığı (Minimum Başarı Çıktısı'nın "kural/hesap" kısmı)

1. Saat başına yeşillik oranı = (güneş + rüzgâr + hidro + jeotermal + biyokütle) ÷ toplam üretim.
2. Saat başına CO₂ yoğunluğu = Σ(kaynak üretimi × katsayı) ÷ toplam üretim.
3. **Yeşil saat** = günün en düşük CO₂ yoğunluklu N saati (veya eşik altı).
4. Tasarruf = cihaz kWh × (seçilen saat yoğunluğu − önerilen saat yoğunluğu); TL için aynı hesap PTF ile.
5. Yarın tahmini (basit, açıklanabilir): aynı saat + aynı haftanın günü için son 4 haftanın ortalaması.

## 5. Doğrulama (jüri bunu soracak)

- Verinin **son 2–4 haftası test** olarak ayrılır, tahmin yalnızca önceki veriden yapılır.
- Ölçüt: **MAE** (CO₂ yoğunluğu, g/kWh) ve "yeşil saat isabeti" (önerilen saatlerin gerçekten en yeşil saatler arasında olma oranı).
- Basit bir kıyas (baseline): "dünkü aynı saat". Model bundan iyi değilse açıkça söylenir.
- Sonuç sayıları sunuma ve README'ye girer; uydurulmaz, çalıştırılmadıysa "doğrulanmadı" yazılır.

## 6. Mimari

Genel yapı: [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md) §5. Bu projeye özel hâli:

```
analysis/                 Python (pandas, matplotlib/plotly)
  temizle.py              CSV okur, eksikleri atar, saatlik tabloya çevirir
  hesapla.py              yeşillik, CO2 yoğunluğu, yeşil saatler, test/MAE
  → web/public/data.json  arayüzün okuduğu tek dosya
web/                      TypeScript + Vite + Chart.js
  tek ekran: bugünün saatlik CO2 grafiği, yeşil saat önerisi, cihaz tasarruf hesabı, puan/rozet
```

- Sunucu yok: statik site, **GitHub Pages** veya Netlify ile yayın.
- Canlıya alma hikâyesi: günlük zamanlanmış iş (GitHub Actions cron) EPİAŞ verisini çekip `data.json`'ı yeniler.
- README komutları: `pip install -r requirements.txt` · `python analysis/hesapla.py` · `cd web && npm install && npm run dev`.

## 7. Jüri odağı

Jüri ağırlıklı olarak bilişim/YZ uzmanı. Puanı şunlar getirir:
1. **Veri:** doğru okunmuş, temizlenmiş, ≥2 grafik veriden geliyor.
2. **Doğrulama:** test ayrımı + MAE + baseline kıyası.
3. **Demo:** gerçek veriyi okuyan, çalışan tek ekran.
4. **Güvenlik/KVKK:** kişisel veri yok, anahtar yok, sentetik etiketli.
5. **Etki:** okul/ev ölçeğinde somut CO₂ ve TL tasarrufu, maliyet ≈ 0, ölçeklenir.

## 8. Rol önerisi (ONAYLANMADI, öneri)

| Rol | Öneri |
|-----|-------|
| Problem sahibi | Hasan Emir |
| Veri sorumlusu | Yağız Eren |
| YZ ve yazılım | Enes (repo da onda) |
| Tasarım ve anlatım | Emir |

Kesin eşleşme README "Ekip" tablosuna yazılır.

## 9. Açık sorular

- [ ] Görev Kartı'ndaki hedef kullanıcı ve özel kısıt bu fikre uyuyor mu?
- [ ] Ortak klasördeki veri paketi hangisi? Fiyat (PTF) sütunu var mı?
- [ ] Ürün adı kesin mi ("Yeşil Saat")?

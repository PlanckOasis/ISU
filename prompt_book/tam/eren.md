## R32

### Prompt

Şimdi web sitesine üç şey eklenecek. Bunlardan biri şu: bir tane ana sayfa eklenecek. Ana sayfada bizim ne yaptığımızı, sorunu ve işte benzer şeyleri aynı sorundan nasıl çözdüğü anlatacak. Sonrasında bir tane dosya ya da işte research kısmı olacak. Research kısmında kullandığımız kaynaklar, problemimizi neye dayandırdığımız, her şey uzun uzaya diye böyle açıklamalarla birlikte olacak. Orada işte sorunumuz neydi, bunlar ne yaptı. Böyle yan tarafta solda dosyalar dosya eklenince sağda açılabilen bir dosya kısmı olacak. İşte bunları eklemek istiyorum. Bunun sonra başka ne eklenecek bir bakmam lazım bir saniye. Simülasyon yapılacak. Simülasyonda şu olacak: bir tane kasaba ya da işte ilçe ya da il, her neyse, bu ili besleyen üç tane enerji kaynağı olacak; termik santral, güneş paneli, rüzgar türbünü. İşte normalde Türkiye'deki ortalama istatistiklere göre işte bin üzerinden ya da on bin ev üzerinden bu simülasyonu çalıştıracağız. İşte normalde bir evin ne kadar elektrik tükettiğini, internetten bilgisi ve iyi çek ve kendi klasörünü yükle. Şu var: şu an kitabı sana bağlayamıyorum. Şu an o klasörü. Ben kitabı aktaracağım. Kitabı geliştirmelerini sana aktaracağım. Arada bazı gruplar olacak. Sen sadece bu klasör üzerinden çalışacaksın. Bu simülasyonda bin ya da on bin ev olacak dediğim gibi. Önce bizim sistemimiz olmadan simülasyonu. Sistemimiz işte yenilenebilir enerji kaynaklarının verimliliğinin arttırıldığı bir şekilde çalışırsa enerjinin bizde kaçınılır, enerjinin kaçınılır yenilenebilir enerji kaynağı. Bunun ne kadar katkı sağladığına bak. Şimdi bunları yapacağız sırasıyla. Önce WebGIS hallet, sonra simülasyonları hallet. sonrasında ona göre güncellemeye devam edeceğiz.

### Cevap

[Ana sayfa](http://127.0.0.1:5187/), [Araştırma](http://127.0.0.1:5187/#arastirma) ve [Kasaba simülasyonu](http://127.0.0.1:5187/#simulasyon) yerel önizlemede hazır. Değişiklikleri yalnızca bu klasöre kaydettim. Canlı siteye veya GitHub’a göndermedim.

**1.000 evlik örnek günde** toplam tüketim 6.575 kWh’te kaldı. Yeşil Saat ile güneş ve rüzgârdan 414,9 kWh daha fazla elektrik kullanıldı. Yenilenebilir payı %60,7’den %67,0’ye çıktı, termik üretim %16,1 azaldı.

Bunlar **sentetik senaryo sonuçları**. Ev başına aylık 200 kWh için [Enerji Bakanlığının açıkladığı aralığın](https://www.enerji.gov.tr/haber-detay?id=31679) üst sınırını kullandım. Katılımı %60, esnek akşam tüketimini %30 varsaydım. Bu oranları, santral kapasitelerini ve ev sayısını değiştirebilirsin.

Araştırma bölümünde altı dosya var. Yeni metinleri `docs/arastirma/` klasörüne Markdown olarak eklediğinde sonraki derlemede listeye girer.

Üretim derlemesi ve 288 enerji dengesi senaryosu geçti. Chrome’da beş ekran genişliğini, 1.000 ve 10.000 ev seçeneklerini kontrol ettim.

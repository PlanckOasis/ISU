/// <reference types="vite/client" />
import { fmt, co2Renk } from "./ortak";
import { mesken } from "./sebeke";
import type { Veri } from "./veri";
import kaynaklar from "../../docs/veri_kaynaklari.md?raw";

export function ana(el: HTMLElement, v: Veri) {
  const a = v.ortalama_saatlik, mn = Math.min(...a.map(x=>x.co2)), mx = Math.max(...a.map(x=>x.co2));
  el.innerHTML = `<section class="ys-wrap ys-giris">
    <div><small class="ys-etiket">YEŞİL SAAT / TÜRKİYE</small>
    <h1>Çamaşırı hangi saatte yıkasam?</h1>
    <p>Güneş öğlen yükseliyor, evde işler akşama kalıyor. Yeşil Saat, günlük işlerin için hem sana uyan hem de elektriğin karbon yoğunluğunun düşük olduğu saatleri bulur.</p>
    <div class="ys-link"><a href="#plan">Günümü planla →</a><a href="#arastirma">Araştırmayı oku</a></div></div>
    <a class="ana-saat" href="#yesil" aria-label="Yeşil saatleri aç">
      <span class="ys-etiket">En temiz aralık</span>
      <b class="mono">${String(Math.min(...v.ortalama_yesil_saatler)).padStart(2,"0")}.00–${String(Math.max(...v.ortalama_yesil_saatler)+1).padStart(2,"0")}.00</b>
      <span class="ana-serit" aria-hidden="true">${a.map(x=>`<i style="background:${co2Renk(x.co2,mn,mx)}"></i>`).join("")}</span>
      <span class="ys-etiket">EPİAŞ · ${fmt(v.saat_sayisi)} saatin ortalaması · 00–23</span></a>
  </section>
  <section class="ys-bant"><div class="ys-wrap ys-cift">
    <div><small class="ys-etiket">AYNI MAKİNE, AYNI PROGRAM</small><h2>Bir saat seçimi neyi değiştirir?</h2>
    <p>Elektriği depolamak mümkün, ancak kapasite sınırlı. Güneş azaldığında talebi karşılamak için fosil yakıtlı santrallere ihtiyaç duyulabilir. Zamanlayıcılı bir makineyi öğlene almak, tüketimi güneş üretimine yaklaştırır.</p></div>
    <div>${[19,12].map(h=>`<div class="ys-olcu">${h}.00 <b>${fmt(a[h].co2,1)} g CO₂e/kWh</b></div><div style="height:12px;background:${h===19?"var(--kizil)":"var(--yesil)"};width:${100*a[h].co2/Math.max(...a.map(x=>x.co2))}%"></div>`).join("")}
    <p>Aradaki ${fmt(a[19].co2-a[12].co2,1)} gramlık fark, geçmiş şebeke ortalamalarına dayanıyor. Tek bir evin gerçek emisyon değişimini ölçmek için daha fazla veri gerekiyor.</p>
  <a href="#yesil">24 saati karşılaştır →</a></div>
  </div></section>
  <section class="ys-wrap ys-cift"><h2>Evdeki rutininle başla.</h2><div>
  <p><a href="#simulasyon">Kasaba simülasyonunda</a> aynı seçimi binlerce ev yaparsa termik santralin üretiminin nasıl değiştiğini gör.</p>
  <p><a href="#evim">Evim</a> bölümünde cihazlarını ve çalışma sürelerini seç. Hangi saatte ne kadar elektrik kullandığını tahmin et.</p>
  <p><a href="#plan">Planlayıcıya</a> müsait olmadığın saatleri yaz. Örneğin “9’dan 17’ye kadar yokum, iki saat çamaşır yıkayacağım.” Yapay zekâ cümleni iş listesine çevirir. Uygulama uygun saatleri karşılaştırır. Listeyi elle de girebilirsin.</p>
  </div></section>`;
}

export function arastirma(el: HTMLElement, v: Veri) {
  const d = v.dogrulama;
  const dosyalar = [
    ["sorun","Üretim ve talep","Güneş batınca evde ne oluyor?",`
    <p>Çamaşır makinesinin bir programda çektiği enerji aynı kalsa da elektriği üreten santraller saatten saate değişir. Gündüz güneş üretimi artarken evde yemek, temizlik ve şarj işleri akşam birikebilir. Depolama, bölgeler arası iletim ve esnek tüketim bu zaman farkını yönetmenin farklı yollarıdır.</p>
    <p><a href="https://www.iea.org/reports/electricity-2026/flexibility">Uluslararası Enerji Ajansı (IEA)</a> talep esnekliğini şebeke koşullarına göre tüketimi ayarlama imkânı olarak ele alıyor. Üretimin bir bölümü talep, iletim veya depolama sınırları nedeniyle kullanılamazsa üretim kısılabilir. Kasaba modelinde bu olasılığı inceliyoruz. Türkiye genelinde ne kadar üretimin kısıldığını ölçmedik.</p><h3>Hangi işleri kaydırabiliriz?</h3><p>Buzdolabının gün boyunca çalışması gerekir. Bulaşık makinesinin bitiş saati ise çoğu evde esneyebilir. Bu yüzden önce hangi işin ertelenebileceğini ve kullanıcının hangi saatlerde müsait olduğunu soruyoruz. Amacımız evin günlük ihtiyacını koruyarak tüketimin saatini değiştirmek.</p>
    <h3>Bir öneri davranışı değiştirir mi?</h3><p><a href="https://doi.org/10.1073/pnas.1802874115">Brandon ve çalışma arkadaşları</a> ABD’de yoğun saatlere ilişkin bilgilendirmenin elektrik talebine etkisini inceledi. Türkiye’de aynı etkiyi varsayamayız. Gönüllü ailelerle iki hafta olağan rutini, iki hafta önerilerin uygulandığı günleri karşılaştırmayı planlıyoruz. Kullanıcı beyanı davranışı gösterir. Gerçek enerji farkını ölçmek için saatlik sayaç verisi gerekir.</p>`],
    ["veri","EPİAŞ verileri","Bir saatin elektriği nereden geliyor?",`
    <p><a href="https://seffaflik.epias.com.tr/">EPİAŞ Şeffaflık Platformu</a> üzerinden lisanslı üretimi, lisanssız üretimi ve piyasa takas fiyatını aldık. Kullanılan dönem ${v.veri_araligi[0].slice(0,10)} ile ${v.veri_araligi[1].slice(0,10)} arasındaki ${fmt(v.saat_sayisi)} saati kapsıyor.</p>
    <h3>İlk sonuç neden değişti?</h3><p>İlk denemede eski bir veri setinde akşam saatleri öne çıktı. Çatı güneşini de kapsayan lisanssız üretim eksikse öğlenin katkısı düşük görünür. Daha yeni, iki üretim grubunu da içeren veride öğle saatleri öne çıkıyor. Dönem de değiştiğinden farkın tamamını tek nedene bağlayamıyoruz.</p>
    <h3>Veriyi nasıl işliyoruz?</h3><p>Python ile saatleri ve kaynak adlarını eşleştirip üretimleri kaynak türüne göre topluyoruz. Lisanssız güneş verisi gecikebildiğinden seriyi son kullanılabilir tarihte kesiyoruz. Aynı saatin farklı günlerdeki sonuçlarını ortalayarak 24 saatlik profili çıkarıyoruz. Türkiye ortalaması tek bir mahallenin üretim karışımını göstermez.</p>
    <a href="./data.json" download>İşlenmiş veriyi indir (JSON)</a>`],
    ["karbon","Karbon ve fiyat","Bir kilovatsaat için hesabımız",`
    <p>Her kaynağın o saatteki üretimini yaşam döngüsü emisyon katsayısıyla çarpıyoruz. Toplamı o saatin toplam üretimine bölüyoruz. Böylece daha çok elektrik veren kaynak, o saatin ortalamasını daha fazla etkiliyor.</p>
    <h3>Ortalama ile gerçek etki arasındaki fark</h3><p>Üretimin yarısı 100, yarısı 500 g CO₂e/kWh yoğunlukta olsaydı ortalama 300 olurdu. Bu bir hesap örneği. Ek bir makine açıldığında üretimini değiştiren santral bunlardan yalnızca biri olabilir. Bu yüzden iki saat arasındaki ortalama farkı kesin emisyon tasarrufu olarak yorumlamıyoruz.</p>
    <p><a href="https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_annex-iii.pdf#page=7">IPCC AR5, Tablo A.III.2</a> yaşam döngüsü boyunca salınan sera gazlarını CO₂ eşdeğerine (CO₂e) çevirir. Örneğin kara rüzgârı için medyan 11, büyük ölçekli güneş için 48, kombine çevrim doğal gaz için 490 g CO₂e/kWh. Türkiye’de her tesisi bu değerlerle temsil etmek bir yaklaşımdır. Çatı güneşi de 48 ile hesaplandı. Petrol ve “diğer” için doğal gaz değeri kullanıldı.</p>
    <p><a href="https://pubmed.ncbi.nlm.nih.gov/22486733/">Siler-Evans ve arkadaşları (2012)</a> ABD’de saatlik üretim ve emisyonları inceleyerek ortalama katsayıların bir müdahalenin etkisini hatalı tahmin edebildiğini gösterdi. Burada marjinal emisyon, bir birim ek talebin neden olduğu emisyon değişimidir. Türkiye için bu değişimi hesaplamadık.</p>
    <h3>Bir yıllık farkı nasıl yorumluyoruz?</h3><p>Her gün 1 kWh tüketimi saat 19’dan 12’ye taşırsan, dönem ortalamaları arasındaki ${fmt(v.ortalama_saatlik[19].co2-v.ortalama_saatlik[12].co2,1)} g CO₂e/kWh fark yılda ${fmt((v.ortalama_saatlik[19].co2-v.ortalama_saatlik[12].co2)*365/1000,1)} kg CO₂e karşılığına gelir. Bu hesap her gün aynı işi yapabildiğini varsayar. Gerçek etkiyi ölçmek için tüketim değişimini ve şebekenin tepkisini birlikte izlemek gerekir.</p>
    <h3>Peki ya fatura?</h3><p>Piyasa takas fiyatı toptan piyasaya aittir. Tek zamanlı tarifede aynı miktarı başka saatte kullanmak faturayı değiştirmez. Çok zamanlı tarifede ise gündüz, puant ve gece birim fiyatları ayrı hesaplanır. Bu yüzden en düşük karbonlu saat her ev için en ucuz saat olmayabilir.</p>`],
    ["tahmin","Tahmin ve testler","Önerileri nasıl sınadık?",`
    <p>Her saatin son yedi günlük ortalamasını buluyoruz. Bu 24 değerin ortalamasını çıkarıp son günün ortalamasını ekliyoruz. Böylece gün içindeki iniş çıkışları korurken genel seviyeyi son güne yaklaştırıyoruz.</p>
    <h3>Bir gün ileriye bakmak</h3><p>Dosyadaki son gün ${v.son_gun.tarih}. Bir sonraki gün tahmini ${v.yarin_tahmini.tarih} için geçerli. Veri geciktiğinde bu tarih takvimdeki yarından farklı olabilir. Hava tahmini veya anlık şebeke bilgisi kullanmıyoruz.</p>
    <h3>İki farklı başarı ölçüsü</h3><p>Geçmişin ${d.test_gun_sayisi} gününde her seferinde yalnız önceki günlere bakarak tahmin yaptık. Saatlik mutlak hatanın ortalaması modelde ${fmt(d.model.mae_g_kwh,1)}, dünün aynı saatini kullanan yöntemde ${fmt(d.baseline.mae_g_kwh,1)} g/kWh. Küçük hata daha iyi.</p>
    <p>En temiz dört saatin kaçını bulduğumuzu ayrıca ölçtük. Modelin isabeti %${fmt(100*d.model.yesil_saat_isabeti,1)}, basit yöntemin %${fmt(100*d.baseline.yesil_saat_isabeti,1)}. Bir model yoğunluğu yanlış tahmin etse bile saatleri doğru sıralayabilir.</p>`],
    ["kasaba","Kasaba modeli","Üç kaynak bir kasabayı nasıl besler?",`
    <p><a href="${mesken.kaynak}">Enerji ve Tabii Kaynaklar Bakanlığının ${mesken.tarih} tarihli açıklaması</a> Türkiye’de aylık mesken tüketimini yaklaşık 190–200 kWh olarak veriyor. Üst sınırı alıp ${mesken.aylik} × 12 / 365 ile ev başına günde ${fmt(mesken.aylik*12/365,2)} kWh hesapladık. Gerçek bir ilçeye ait sayaç kayıtları kullanmadık.</p>
    <h3>Önce olağan düzen</h3><p>Ev sayısıyla günlük tüketimi çarpıp akşam yoğunlaşan örnek bir eğriye dağıtıyoruz. Ev başına 0,45 kW panel ve 0,20 kW türbin kapasitesiyle başlıyoruz. Güneş üretimi 06.00–18.00 arasında bir yay çiziyor. Rüzgâr saat başına değişen örnek bir kapasite oranıyla çalışıyor. Kapasiteler ev sayısıyla birlikte büyüyor.</p>
    <p>Her saatte önce güneş ve rüzgârı kullanıyoruz. Toplamları ihtiyacı aşıyorsa ikisini üretimdeki payları oranında kısıyoruz. Açığı esnek ve yeterli kapasitesi olduğu varsayılan termik santral kapatıyor. Depolama, şebeke kayıpları ve komşu bölgelere aktarım modelin dışında.</p>
    <h3>Sonra Yeşil Saat</h3><p>Başlangıçta evlerin %60’ı katılıyor ve katılanların 18.00–23.00 arasındaki yükünün %30’u esnek. Her saat taşınabilecek miktarı termik üretimle sınırlıyoruz. Diğer saatlerde kullanılmayan güneş ve rüzgârı topluyoruz. Bu iki miktarın küçüğünü, çıkışta esnek yüke ve varışta boş üretime orantılı dağıtıyoruz.</p>
    <p>Bu hesap, işleri bölünebilir kabul eden ideal bir toplu plan. Tek tek cihazların çalışma süreleri ve hanelerin müsaitliği gerçek sonucu sınırlayabilir. Panellerin fiziksel verimi değişmez. Ölçtüğümüz fark, üretilmesi mümkün olan enerjinin ne kadarının tüketilebildiğidir. Katılımı sıfırlayıp iki planın eşitlendiğini deneyebilirsin.</p>
    <a href="#simulasyon">Kasabayı çalıştır →</a>`],
    ["kaynaklar","Kaynak dizini","Veri ve literatür kayıtları",`<p>Projenin kaynak defteri, denenen ve elenen veri setlerini de içeriyor. Bir kaynağın hangi hesapta kullanıldığını, erişim koşullarını ve tamamlanmamış kontrolleri aşağıdan inceleyebilirsin.</p><div id="defter"></div>`]
  ];
  const ekler = import.meta.glob<string>("../../docs/arastirma/*.md", {query:"?raw",import:"default",eager:true});
  const guvenli = (s:string) => {const e=document.createElement("span");e.textContent=s;return e.innerHTML};
  for (const [yol,icerik] of Object.entries(ekler)) {
    const ad = yol.split("/").pop()!.slice(0,-3);
    const parcalar = icerik.trim().split(/\r?\n\s*\r?\n/);
    const baslik = parcalar[0].startsWith("# ") ? parcalar.shift()!.slice(2) : ad;
    const govde = parcalar.map(x=>x.startsWith("## ")?`<h3>${guvenli(x.slice(3))}</h3>`:`<p>${guvenli(x)}</p>`).join("");
    dosyalar.push(["ek-"+encodeURIComponent(ad),guvenli(ad),guvenli(baslik),govde]);
  }
  const i = Math.max(0,dosyalar.findIndex(f=>f[0]===location.hash.split("/")[1]));
  const [, , baslik, metin] = dosyalar[i];
  el.innerHTML = `<div class="ys-wrap ys-arsiv"><aside><h2>Araştırma</h2>${dosyalar.map(([id,ad],j)=>`<a href="#arastirma/${id}" ${i===j?'aria-current="page"':""}><span class="mono">0${j+1}</span> ${ad}</a>`).join("")}</aside>
  <article><small class="ys-etiket">DOSYA 0${i+1} / 0${dosyalar.length}</small><h1>${baslik}</h1>${metin}
  ${i+1<dosyalar.length?`<a class="ys-devam" href="#arastirma/${dosyalar[i+1][0]}">Sırada · ${dosyalar[i+1][1]} →</a>`:""}</article></div>`;
  const liste = el.querySelector("#defter");
  if (liste) for (const line of kaynaklar.split("\n")) {
    if (!line.trim() || line.startsWith("|---")) continue;
    const p = document.createElement(line.startsWith("#")?"h3":"p");
    for (const part of line.replace(/^#+ /,"").replace(/[*`]/g,"").split(/(https?:\/\/[^\s)]+)/g)) {
      if (!part.startsWith("https://")) p.append(part.replaceAll("|"," "));
      else { const link=document.createElement("a"); link.href=part; link.textContent=new URL(part).hostname; p.append(link); }
    }
    liste.append(p);
  }
}

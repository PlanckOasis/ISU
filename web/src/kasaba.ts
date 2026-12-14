import { hesapla, mesken } from "./sebeke";
import { fmt, sa } from "./ortak";

function manzara() {
  const evler = Array.from({length:17},(_,i)=>`<use href="#ev" x="${i*63-16}" y="${148+i%3*6}"/>`).join("");
  return `<svg viewBox="0 0 1040 218" aria-hidden="true">
    <defs>
      <g id="ev"><path fill="#fff4db" d="M0 18H49V55H0Z"/><path fill="#954f42" d="M-5 19L24 0L54 19Z"/>
      <path fill="#254c4a" d="M9 32h11v23H9Z"/><path class="pencereler" d="M29 30h12v12H29Z"/></g>
      <g id="yel"><path d="M-4 0H4L6 98H-6Z" fill="#fdfaf0"/>
      <g fill="#fcf8ee">${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M0 2L-5 -16L0 -56L3 -14Z"/>`).join("")}</g>
      <circle r="5" fill="#164941"/></g>
      <g id="panelCizim"><path fill="#1e4849" d="M10 0h60L60 29H0Z"/><path stroke="#a3d5ce" d="M25 0L15 29M40 0L30 29M55 0L45 29M5 15H65"/></g>
    </defs>
    <rect width="1040" height="218" id="gok"/>
    <circle id="gunes" r="29" fill="#ffdf91"/>
    <path fill="#80afa1" d="M0 121Q160 31 345 111T706 95T1040 84V218H0Z"/>
    <path fill="#448873" d="M0 149Q135 90 340 140T699 130T1040 110V218H0Z"/>
    <use href="#yel" x="146" y="62"/><use href="#yel" transform="translate(239 89) scale(.68)"/>
    ${[0,1,2,3].map(x=>`<use href="#panelCizim" x="${368+x*78}" y="119"/>`).join("")}
    <path fill="#455957" d="M789 150V98L817 112V98L847 112V98L880 114V150ZM887 150L892 53H906L912 150ZM921 150L925 77H939L944 150Z"/>
    <path stroke="#eee1c6" stroke-width="9" d="M892 66H907M925 90H940"/>
    <path fill="#225447" d="M0 132Q390 183 660 145T1040 152V220H0Z"/>${evler}
    <rect y="207" width="1040" height="12" fill="#153d35"/></svg>`;
}

export function kasaba(el:HTMLElement) {
  const slider = (id:string,ad:string,max:number,value:number,step:number)=>`<label>${ad} <output id="${id}Deger"></output>
    <input id="${id}" type="range" min="0" max="${max}" step="${step}" value="${value}"></label>`;
  el.innerHTML = `<section class="ys-wrap ys-lab">
    <small class="ys-etiket">KASABA SİMÜLASYONU / SENTETİK GÜN</small>
    <h1>Aynı kasaba, iki tüketim planı</h1>
    <p>Güneş ve rüzgârın üretimi talebi aştığında, akşamın esnek işlerini bu saatlere taşı. Her iki planda da evler aynı miktarda elektrik kullanıyor.</p>
    <div class="ys-kontrol"><label>Kasaba büyüklüğü<select id="evSayisi"><option value="1000">1.000 ev</option><option value="10000">10.000 ev</option></select></label>
    ${slider("katilim","Katılan evler",100,60,5)}${slider("esnek","Esnek akşam yükü",100,30,5)}</div>
    <div class="ys-manzara">${manzara()}</div>
    <div class="ys-zaman"><button class="ys-btn" id="oynat">Günü oynat</button><input aria-label="Günün saati" id="zaman" type="range" min="0" max="23" value="12"><output class="mono" id="saat"></output></div>
    <div class="ys-anlik" id="anlik"></div>
    <h2>Günün bilançosu</h2><div aria-live="polite" id="ozet"></div>
    <div id="bilanco"></div>
    <details><summary>Santral kapasitelerini değiştir</summary><div class="ys-kontrol">${slider("panel","Güneş · kW/ev",1,.45,.05)}${slider("turbin","Rüzgâr · kW/ev",1,.2,.05)}
    <button class="ys-btn" id="sifirla">Başlangıç ayarları</button></div></details>
    <p>Ev başına aylık <a href="${mesken.kaynak}">${mesken.aylik} kWh</a> kabul ettik. Saatlik eğriler ve katılım örnek değerler. Termik santral kalan ihtiyacı karşılıyor. Depolama ve dışarıya satış yok.</p>
    <a href="#arastirma/kasaba">Simülasyonun hesabını incele →</a></section>`;
  const al = (id:string)=>el.querySelector<HTMLElement>("#"+id)!;
  const deger = (id:string)=>+(al(id) as HTMLInputElement).value;
  let sonuc: ReturnType<typeof hesapla>;
  const saat = al("zaman") as HTMLInputElement;
  function goster() {
    const h = +saat.value;
    al("saat").textContent=sa(h);
    const a = sonuc.once.saatler[h], b = sonuc.sonra.saatler[h];
    const isik = Math.max(0,Math.sin(Math.PI*(h+.5-6)/12));
    al("gok").style.fill = `color-mix(in srgb,#c3e7e0 ${isik*100}%,#264350)`;
    al("gunes").setAttribute("cx",String(100+70*(h-6)));
    al("gunes").setAttribute("cy",String(210-isik*164));
    al("gunes").style.opacity = String(Math.min(1,isik*5));
    el.querySelector<SVGElement>(".pencereler")!.style.fill=isik>.35?"#568c87":"#ffce69";
    al("anlik").innerHTML = [a,b].map((x,i)=>`<div><b>${i?"Yeşil Saat ile":"Olağan düzen"} · ${fmt(x.ihtiyac,1)} kWh</b>
      <div class="ys-pay">${[x.gunes,x.ruzgar,x.termik].map(y=>`<i style="width:${100*y/Math.max(a.ihtiyac,b.ihtiyac)}%"></i>`).join("")}</div>
      <span>Güneş ${fmt(x.gunes,1)}</span> <span>Rüzgâr ${fmt(x.ruzgar,1)}</span> <span>Termik ${fmt(x.termik,1)}</span></div>`).join("");
  }
  function yenile() {
    for (const k of ["katilim","esnek","panel","turbin"]) al(k+"Deger").textContent = ["panel","turbin"].includes(k)?fmt(deger(k),2):"%"+fmt(deger(k));
    sonuc=hesapla(deger("evSayisi"),deger("katilim"),deger("esnek"),deger("panel"),deger("turbin"));
    const {gun,once,sonra,kayan}=sonuc;
    al("ozet").innerHTML = kayan>0?`<strong>${fmt(kayan,1)} kWh</strong> daha fazla yenilenebilir elektrik kullanıldı. Termik üretim %${fmt(100*kayan/once.termik,1)} azaldı. Yenilenebilir payı ${fmt(sonra.pay-once.pay,1)} puan arttı.`:
      "Bu ayarlarda değişim yok. Kaydırma için hem akşam termikle karşılanan esnek yük hem de başka saatte kullanılabilir yenilenebilir üretim gerekiyor.";
    const satir = (ad:string,a:number,b:number,birim="")=>`<tr><th scope="row">${ad}</th><td>${birim}${fmt(a,1)}</td><td>${birim}${fmt(b,1)}</td></tr>`;
    al("bilanco").innerHTML = `<table><thead><tr><th>Günlük kWh</th><th>Olağan düzen</th><th>Yeşil Saat ile</th></tr></thead><tbody>
    ${satir("Toplam tüketim",gun,gun)}${satir("Güneş",once.gunes,sonra.gunes)}${satir("Rüzgâr",once.ruzgar,sonra.ruzgar)}${satir("Termik",once.termik,sonra.termik)}${satir("Kullanılamayan yeşil enerji",once.kalan,sonra.kalan)}${satir("Yenilenebilir payı",once.pay,sonra.pay,"%")}</tbody></table>`;
    goster();
  }
  const buton=al("oynat");
  let timer=0;
  function dur() {clearInterval(timer);timer=0;buton.textContent="Günü oynat";}
  buton.onclick=()=>{
    if(timer) return dur();
    saat.value="0";goster();buton.textContent="Durdur";
    timer=window.setInterval(()=>{
      if(!el.contains(saat)) return dur();
      saat.stepUp();goster();if(+saat.value===23)dur();
    },700);
  };
  saat.oninput=()=>{dur();goster()};
  el.querySelectorAll<HTMLElement>(".ys-kontrol input,select").forEach(x=>x.oninput=yenile);
  al("sifirla").onclick=()=>{
    dur();el.querySelectorAll("input").forEach(x=>x.value=x.defaultValue);
    (al("evSayisi") as HTMLSelectElement).selectedIndex=0;yenile();
  };
  yenile();
}

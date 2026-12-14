// Türkiye mesken referansı ve sentetik günün varsayımları: docs/veri_kaynaklari.md
export const mesken = {
  aylik: 200,
  kaynak: "https://www.enerji.gov.tr/haber-detay?id=31679",
  tarih: "18.12.2025"
};
const agirlik = [19,16,14,13,13,14,19,28,32,29,26,24,25,24,23,23,26,34,44,51,52,48,36,26];
const toplam = (a:number[]) => a.reduce((x,y)=>x+y,0);
const ruzgarProfil = [.55,.58,.62,.56,.51,.48,.43,.39,.33,.3,.29,.32,.36,.38,.37,.42,.46,.49,.43,.35,.31,.34,.4,.49];

export function hesapla(ev:number, katilim:number, esnek:number, panel:number, turbin:number) {
  // Her hane bir kez ağırlıklandırılır. Üretim ve yük bir saatlik kWh cinsinden.
  const gun = ev * mesken.aylik * 12 / 365;
  const yuk = agirlik.map(x=>gun*x/toplam(agirlik));
  const gunes = yuk.map((_,h)=>ev*panel*Math.max(0,Math.sin(Math.PI*(h+0.5-6)/12)));
  const ruzgar = ruzgarProfil.map(x=>ev*turbin*x);
  const fazla = yuk.map((x,h)=>gunes[h]+ruzgar[h]-x);
  // Akşam termikle karşılanan esnek yükten, yalnızca boş yenilenebilir kapasiteye taşı.
  const kaynak = fazla.map((x,h)=>h>=18 && h<=22 ? Math.min(yuk[h]*katilim*esnek/10000,Math.max(0,-x)) : 0);
  const hedef = fazla.map(x=>Math.max(0,x));
  const alinabilir = toplam(kaynak), bos = toplam(hedef);
  const kayan = Math.min(alinabilir,bos);
  const yeni = yuk.map((x,h)=>x+kayan*((bos?hedef[h]/bos:0)-(alinabilir?kaynak[h]/alinabilir:0)));
  function dagit(talep:number[]) {
    const saatler = talep.map((ihtiyac,h)=>{
      const potansiyel = gunes[h]+ruzgar[h];
      const kullanilan = Math.min(ihtiyac,potansiyel);
      const pay = potansiyel ? kullanilan/potansiyel : 0;
      return {ihtiyac, gunes:gunes[h]*pay, ruzgar:ruzgar[h]*pay, termik:ihtiyac-kullanilan, kalan:potansiyel-kullanilan};
    });
    const topla = (k:keyof typeof saatler[number])=>toplam(saatler.map(s=>s[k]));
    const g = topla("gunes"), r = topla("ruzgar");
    return {saatler,gunes:g,ruzgar:r,termik:topla("termik"),kalan:topla("kalan"),pay:100*(g+r)/gun};
  }
  return {gun,kayan,once:dagit(yuk),sonra:dagit(yeni)};
}

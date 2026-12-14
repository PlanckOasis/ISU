import { fmt, sa, co2Renk } from "./ortak";

export interface KadranDurum { co2: number[]; yesil: number[]; yesilSaatler: number[] }
export function kadranCiz(el: HTMLElement, d: KadranDurum, secildi: (h:number)=>void) {
  const mn = Math.min(...d.co2), mx = Math.max(...d.co2);
  const ys = new Set(d.yesilSaatler);
  el.innerHTML = `<div class="gok"><div class="orta">
    <div class="saat-tur"></div>
    <div class="cevir">
      <button class="adim" data-adim="-1" aria-label="Önceki saat">−</button>
      <b id="okunan-saat" aria-live="polite"></b>
      <button class="adim" data-adim="1" aria-label="Sonraki saat">+</button>
    </div>
    <div class="okuma"><span><strong id="yogunluk"></strong> g CO₂e/kWh</span>
    ${d.yesil.length ? '<span class="pay"><strong id="pay"></strong> yenilenebilir</span>' : ""}</div>
    </div></div>`;
  const yer = el.parentElement!.querySelector<HTMLElement>("#serit-yeri")!;
  yer.innerHTML = `<div class="egri" role="group" aria-label="Saatlik karbon yoğunluğu. Saat seçmek için kaydır.">
    ${d.co2.map((c,h) => `<button class="dilim" data-h="${h}" style="--renk:${co2Renk(c,mn,mx)};--guce:${(c-mn)/(mx-mn||1)}"
      aria-label="${sa(h)}, ${fmt(c,1)} g CO₂e/kWh${ys.has(h) ? ", yeşil saat" : ""}${d.yesil.length ? ", yüzde "+fmt(d.yesil[h]*100,1)+" yenilenebilir" : ""}">
      <i></i><span>${sa(h).slice(0,2)}</span></button>`).join("")}
    </div>`;
  const orta = el.querySelector<HTMLElement>(".orta")!;
  const paths = Array.from(yer.querySelectorAll<HTMLButtonElement>(".dilim"));
  let secim = d.co2.indexOf(mn);
  const saat = orta.querySelector<HTMLElement>("#okunan-saat")!;
  const hareket = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let son = -1;
  const goster = (h: number) => {
    if (h === son) return;
    paths.forEach((p,i)=>p.classList.toggle("secili",i===h));
    orta.querySelector(".saat-tur")!.textContent = d.co2[h]===mn ? "En temiz saat" : ys.has(h) ? "Yeşil saat" : "Seçilen saat";
    saat.textContent = sa(h);
    const fark = d.co2[h]-mn;
    const en = sa(d.co2.indexOf(mn));
    el.parentElement!.querySelector("#aciklama")!.textContent = fark>0
      ? `1 kWh için ${sa(h)} yerine ${en} seçersen ${fmt(fark,1)} g daha az CO₂e.`
      : "Elektrik en temiz bu saatte. Karşılaştırmak için şeritte gezin.";
    const gok=el.querySelector<HTMLElement>(".gok")!;
    gok.dataset.isik=h<6||h>=20?"gece":h<9||h>=17?"aksam":"gunduz";
    orta.querySelector("#yogunluk")!.textContent = fmt(d.co2[h],1);
    if (d.yesil.length) orta.querySelector("#pay")!.textContent = "%"+fmt(d.yesil[h]*100,1);
    if (son >= 0 && hareket()) {
      const yon = (24+h-son)%24 <= 12 ? 1 : -1;
      saat.getAnimations().forEach(a => a.cancel());
      saat.animate([{transform:`translateY(${yon*6}px) scale(.96)`},{transform:"translateY(0) scale(1)"}],
        {duration:145,easing:"cubic-bezier(.2,.8,.3,1.35)"});
    }
    son = h;
  };
  const sec = (h:number, dokunma=false) => {
    if (dokunma && secim!==h && hareket()) navigator.vibrate?.(8);
    if(son!==-1) secildi(h);
    secim = h;
    paths.forEach((p,i) => {
      p.setAttribute("aria-pressed", String(i===h));
      p.tabIndex = i===h ? 0 : -1;
    });
    goster(h);
  };
  const ilerle = (yon:number, dokunma=false) => sec((secim+yon+24)%24,dokunma);
  const egri = yer.querySelector<HTMLElement>(".egri")!;
  const saatBul = (x:number) => {
    const r = egri.getBoundingClientRect();
    return Math.min(23,Math.max(0,Math.floor((x-r.left)*24/r.width)));
  };
  let surukle: number | null = null;
  egri.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    surukle = e.pointerId;
    egri.setPointerCapture(e.pointerId);
    sec(saatBul(e.clientX),e.pointerType === "touch");
  };
  egri.onpointermove = e => {
    if (surukle===e.pointerId) sec(saatBul(e.clientX),e.pointerType === "touch");
    else if(e.pointerType==="mouse") goster(saatBul(e.clientX));
  };
  egri.onlostpointercapture = () => {surukle=null;goster(secim)};
  egri.onpointerleave = () => { if(surukle===null) goster(secim); };
  paths.forEach((p,h) => {
    p.onfocus = () => goster(h);
    p.onblur = () => goster(secim);
    p.onclick = e => { if(e.detail===0) sec(h); };
    p.onkeydown = e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        sec((h+(e.key==="ArrowLeft" ? 23 : 1))%24);
        paths[secim].focus({preventScroll:true});
      }
    };
  });
  el.querySelectorAll<HTMLButtonElement>("[data-adim]").forEach(b => {
    const yon = Number(b.dataset.adim);
    let tekrar = 0;
    const dur = () => {clearTimeout(tekrar);b.removeAttribute("data-basili");};
    b.onpointerdown = e => {
      if(!e.isPrimary || e.button!==0) return;
      dur();
      b.setPointerCapture(e.pointerId);
      b.dataset.basili = "";
      const tik = () => {
        if(!b.isConnected || !b.hasPointerCapture(e.pointerId)) return dur();
        ilerle(yon,e.pointerType==="touch");
        tekrar=window.setTimeout(tik,160);
      };
      ilerle(yon,e.pointerType==="touch");
      tekrar=window.setTimeout(tik,420);
    };
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=b.onblur=dur;
    b.onclick = e => {if(e.detail===0) ilerle(yon);};
  });
  sec(secim);
}

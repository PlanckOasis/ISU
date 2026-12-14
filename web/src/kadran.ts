import { fmt, sa, co2Renk } from "./ortak";

export interface KadranDurum { co2: number[]; yesil: number[]; yesilSaatler: number[] }
export function kadranCiz(el: HTMLElement, d: KadranDurum) {
  const mn = Math.min(...d.co2), mx = Math.max(...d.co2);
  const ys = new Set(d.yesilSaatler);
  // Ölçeği günün değerlerine uydur. Eğri, her saat noktasından geçer.
  const adim = Math.max(1, Math.ceil((mx - mn) / 4 / 10) * 10);
  const taban = Math.floor(mn / adim) * adim;
  const tavan = Math.ceil(mx / adim) * adim || adim;
  const satir = Math.max(1, Math.round((tavan - taban) / adim));
  const x = (h:number) => (h + .5) * 100 / d.co2.length;
  const y = (c:number) => 100 - (c - taban) / (satir * adim) * 100;
  const egim = (h:number) => {
    const once = y(d.co2[h]) - y(d.co2[Math.max(0,h-1)]);
    const sonra = y(d.co2[Math.min(h+1,d.co2.length-1)]) - y(d.co2[h]);
    return once * sonra > 0 ? 2 * once * sonra / (once + sonra) : 0;
  };
  const yol = d.co2.map((c,h) => {
    if (!h) return `M${x(0)} ${y(c)}`;
    const ara = (x(h)-x(h-1))/3;
    return `C${x(h-1)+ara} ${y(d.co2[h-1])+egim(h-1)/3} ${x(h)-ara} ${y(c)-egim(h)/3} ${x(h)} ${y(c)}`;
  }).join(" ");
  const renkler = d.co2.map((c,h) => `<stop offset="${x(h)}%" stop-color="${co2Renk(c,mn,mx)}"/>`).join("");
  const cizgiler = Array.from({length:satir+1},(_,i) =>
    `<span class="olcek" style="bottom:${i*100/satir}%"><span>${fmt(taban+i*adim)}</span></span>`).join("");
  el.innerHTML = `<div class="orta">
      <div><span class="saat-tur"></span>
        <div class="cevir">
          <button class="adim" data-adim="-1" aria-label="Önceki saat">−</button>
          <b id="okunan-saat" aria-live="polite"></b>
          <button class="adim" data-adim="1" aria-label="Sonraki saat">+</button>
        </div>
      </div>
      <div><span>g CO₂/kWh</span><b id="yogunluk"></b></div>
      ${d.yesil.length ? '<div class="pay"><span>Yenilenebilir</span><b id="pay"></b></div>' : ""}
    </div>
    <div class="egri" role="group" aria-label="Saatlik karbon yoğunluğu, g CO₂/kWh">
      ${cizgiler}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="saat-renk" gradientUnits="userSpaceOnUse" x2="100">${renkler}</linearGradient>
          <linearGradient id="saydam" x2="0" y2="1"><stop stop-color="white" stop-opacity=".57"/><stop offset="1" stop-color="white" stop-opacity=".06"/></linearGradient>
          <mask id="hafif"><rect width="100" height="100" fill="url(#saydam)"/></mask>
        </defs>
        <path d="${yol}V100H${x(0)}Z" fill="url(#saat-renk)" mask="url(#hafif)"/>
        <path d="${yol}" stroke="url(#saat-renk)" stroke-width="4" vector-effect="non-scaling-stroke" fill="none"/>
      </svg>
      ${d.co2.map((c,h) => `<button class="dilim" data-h="${h}" style="--y:${y(c)}%;--renk:${co2Renk(c,mn,mx)}"
        aria-label="${sa(h)}, ${fmt(c,1)} g CO₂/kWh${ys.has(h) ? ", yeşil saat" : ""}${d.yesil.length ? ", yüzde "+fmt(d.yesil[h]*100,1)+" yenilenebilir" : ""}">
        <i></i><span>${h%3 === 0 || h === 23 ? sa(h).slice(0,2) : ""}</span></button>`).join("")}
    </div>`;
  const orta = el.querySelector<HTMLElement>(".orta")!;
  const paths = Array.from(el.querySelectorAll<HTMLButtonElement>(".dilim"));
  let secim = d.co2.indexOf(mn);
  const saat = orta.querySelector<HTMLElement>("#okunan-saat")!;
  const hareket = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let son = -1;
  const goster = (h: number) => {
    if (h === son) return;
    paths.forEach((p,i)=>p.classList.toggle("secili",i===h));
    orta.querySelector(".saat-tur")!.textContent = d.co2[h]===mn ? "En temiz saat" : ys.has(h) ? "Yeşil saat" : "Seçilen saat";
    saat.textContent = sa(h);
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
    secim = h;
    paths.forEach((p,i) => {
      p.setAttribute("aria-pressed", String(i===h));
      p.tabIndex = i===h ? 0 : -1;
    });
    goster(h);
  };
  const ilerle = (yon:number, dokunma=false) => sec((secim+yon+24)%24,dokunma);
  const egri = el.querySelector<HTMLElement>(".egri")!;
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

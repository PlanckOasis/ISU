import "@fontsource/archivo-black/index.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/fraunces/standard-italic.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import { yukle } from "./veri";
import { durum } from "./durum";
import { temizleGrafikler } from "./ortak";
import { sayfaEvim } from "./sayfa1";
import { sayfaYesil } from "./sayfa2";
import { sayfaPlan } from "./sayfa3";
import { reduce } from "./ortak";
import { kaydirmaKur, dugmeleriSarmala } from "./kaydirma";
import { seritKur } from "./hikaye";
import "./hikaye.css";
import { ana, arastirma } from "./tanitim";
import "./tanitim.css";
import { kasaba } from "./kasaba";

kaydirmaKur();
new MutationObserver(() => dugmeleriSarmala(document)).observe(document.getElementById("icerik")!, { childList: true, subtree: true });

const icerik = document.getElementById("icerik")!;
const sayfalar: Record<string, (el: HTMLElement, v: any) => void> = { ana, arastirma, simulasyon: kasaba, evim: sayfaEvim, yesil: sayfaYesil, plan: sayfaPlan };

async function basla() {
  let veri;
  try {
    const r = await yukle(); veri = r.veri; durum.cihazlar = r.cihazlar;
  } catch (e) {
    icerik.innerHTML = `<div class="hata"><strong>Veri yok.</strong> Verileri yükleyemedik. Lütfen daha sonra tekrar dene.</div>`; return;
  }
  seritKur(veri);
  const bilgi = document.querySelector("dialog")!;
  document.getElementById("bilgi")!.onclick = () => bilgi.showModal();
  document.getElementById("kaynak-notu")!.textContent =
    `Veri: EPİAŞ Şeffaflık Platformu, ${veri.veri_araligi[0].slice(0, 10)} – ${veri.veri_araligi[1].slice(0, 10)}, ${veri.saat_sayisi.toLocaleString("tr-TR")} saat. CO₂e hesabı IPCC AR5 yaşam döngüsü medyanlarına dayanır. Petrol ve diğer için doğal gaz değeri varsayıldı.`;
  document.getElementById("veri-notu")!.textContent = document.getElementById("kaynak-notu")!.textContent;
  const ciz = (s: string) => {
    temizleGrafikler();
    document.querySelectorAll<HTMLButtonElement>("#sekmeler button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.s === s)));
    sayfalar[s](icerik, veri); scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    document.querySelector<HTMLButtonElement>('#sekmeler [aria-selected=true]')?.scrollIntoView({block:"nearest", inline:"nearest"});
  };
  const SIRA = Object.keys(sayfalar);
  let etkin = "";
  let gecis: Animation | undefined;
  const git = (s:string) => {
    const onceki = etkin;
    if (onceki===s) { scrollTo({ top:0, behavior:reduce()?"instant":"smooth" }); return; }
    etkin=s;
    document.documentElement.dataset.sekme=s;
    const yon=SIRA.indexOf(s) >= SIRA.indexOf(onceki) ? 1 : -1;
    gecis?.cancel();
    const ac = () => {
      ciz(s);
      if (!onceki || reduce()) return;
      const ilk = icerik.querySelector<HTMLElement>(".ekran") ?? icerik.firstElementChild as HTMLElement | null;
      if (!ilk) return;
      gecis = ilk.animate([
        {transform:`translateX(${yon*32}vw)`,opacity:.25},
        {transform:"translateX(0)",opacity:1}
      ], {duration:520,easing:"cubic-bezier(.16,.84,.25,1)"});
    };
    if(!onceki || reduce()) {ac();return;}
    gecis=icerik.animate([{transform:"none",opacity:1},
      {transform:`translateX(${-yon*12}vw)`,opacity:0}],{duration:165,easing:"ease-in"});
    gecis.onfinish=ac;
  };
  // Yatay hareket sekmeyi değiştirir. Grafiğe ve form alanlarına dokunma.
  let bas: Touch | undefined;
  document.addEventListener("touchstart", e => {
    bas = e.touches.length===1 && !(e.target as Element).closest(".egri,input,button,dialog,select,.cihaz-sec,summary")
      ? e.touches[0] : undefined;
  },{passive:true});
  document.addEventListener("touchend",e=>{
    if(!bas || e.touches.length) return;
    const dx=e.changedTouches[0].clientX-bas.clientX, dy=e.changedTouches[0].clientY-bas.clientY;
    bas=undefined;
    if(Math.abs(dx)>Math.max(66,Math.abs(dy)*2)){
      const hedef=SIRA[SIRA.indexOf(etkin)+(dx<0?1:-1)];
      if(hedef) location.hash=hedef;
    }
  },{passive:true});
  document.querySelectorAll<HTMLButtonElement>("#sekmeler button").forEach(b => b.onclick = () => {
    if (location.hash === "#" + b.dataset.s) yonlendir();
    else location.hash = b.dataset.s!;
  });
  // "#arastirma/kaynaklar" gibi alt adresler sekmenin kendisine gider.
  const yonlendir = () => { const s = location.hash.slice(1).split("/")[0]; git(Object.hasOwn(sayfalar, s) ? s : "ana"); };
  addEventListener("hashchange", yonlendir);
  document.querySelector<HTMLAnchorElement>(".marka")!.onclick = e => { e.preventDefault(); location.hash = "ana"; };
  document.querySelector("nav")!.onkeydown = e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[role=tab]"));
    const hedef = tabs[(tabs.indexOf(e.target as HTMLButtonElement) + (e.key === "ArrowLeft" ? -1 : 1) + tabs.length) % tabs.length];
    hedef.click(); hedef.focus();
  };
  yonlendir();
}
basla();

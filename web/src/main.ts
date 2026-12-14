import "@fontsource-variable/schibsted-grotesk/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import { yukle } from "./veri";
import { durum } from "./durum";
import { temizleGrafikler } from "./ortak";
import { sayfaEvim } from "./sayfa1";
import { sayfaYesil } from "./sayfa2";
import { reduce } from "./ortak";
import { kaydirmaKur, dugmeleriSarmala } from "./kaydirma";
import { seritKur } from "./hikaye";
import "./hikaye.css";

kaydirmaKur();
new MutationObserver(() => dugmeleriSarmala(document)).observe(document.getElementById("icerik")!, { childList: true, subtree: true });

const icerik = document.getElementById("icerik")!;
const sayfalar: Record<string, (el: HTMLElement, v: any) => void> = { evim: sayfaEvim, yesil: sayfaYesil };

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
    `Veri: EPİAŞ Şeffaflık Platformu (lisans belirtilmemiş), ${veri.veri_araligi[0].slice(0, 10)} – ${veri.veri_araligi[1].slice(0, 10)}, ${veri.saat_sayisi.toLocaleString("tr-TR")} saat. CO₂ katsayıları IPCC AR5 yaşam döngüsü medyanları, doğrulanıyor.`;
  document.getElementById("veri-notu")!.textContent = document.getElementById("kaynak-notu")!.textContent;
  const ciz = (s: string) => {
    temizleGrafikler();
    document.querySelectorAll<HTMLButtonElement>("#sekmeler button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.s === s)));
    sayfalar[s](icerik, veri); scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); history.replaceState(null, "", "#" + s);
  };
  let etkin = "";
  let gecis: {skipTransition:()=>void} | undefined;
  const git = (s:string) => {
    const onceki = etkin;
    etkin = s;
    const kok = document.documentElement;
    kok.dataset.sekme = s;
    const yon = s === "evim" ? 1 : -1;
    kok.style.setProperty("--yon",String(yon));
    if (onceki === s) { scrollTo({top:0,behavior:reduce()?"instant":"smooth"}); return; }
    gecis?.skipTransition();
    if (!onceki || reduce() || !document.startViewTransition) {
      ciz(s);
      return;
    }
    gecis = document.startViewTransition(() => { if(etkin === s) ciz(s); });
  };
  document.querySelectorAll<HTMLButtonElement>("#sekmeler button").forEach((b) => (b.onclick = () => git(b.dataset.s!)));
  const yonlendir = () => git(Object.prototype.hasOwnProperty.call(sayfalar, location.hash.slice(1)) ? location.hash.slice(1) : "yesil");
  addEventListener("hashchange", yonlendir);
  document.querySelector<HTMLAnchorElement>(".marka")!.onclick = e => { e.preventDefault(); git("yesil"); };
  document.querySelector("nav")!.onkeydown = e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[role=tab]"));
    const hedef = tabs[(tabs.indexOf(e.target as HTMLButtonElement) + (e.key === "ArrowLeft" ? -1 : 1) + tabs.length) % tabs.length];
    hedef.click(); hedef.focus();
  };
  yonlendir();
}
basla();

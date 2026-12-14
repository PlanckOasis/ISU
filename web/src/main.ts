import "@fontsource-variable/jetbrains-mono/index.css";
import { yukle } from "./veri";
import { durum } from "./durum";
import { temizleGrafikler } from "./ortak";
import { sayfaEvim } from "./sayfa1";
import { sayfaYesil } from "./sayfa2";
import { sayfaPlan } from "./sayfa3";
import { kaydirmaKur, dugmeleriSarmala } from "./kaydirma";
import { seritKur } from "./hikaye";
import "./hikaye.css";

kaydirmaKur();
new MutationObserver(() => dugmeleriSarmala(document)).observe(document.getElementById("icerik")!, { childList: true, subtree: true });

const icerik = document.getElementById("icerik")!;
const sayfalar: Record<string, (el: HTMLElement, v: any) => void> = { evim: sayfaEvim, yesil: sayfaYesil, plan: sayfaPlan };

async function basla() {
  let veri;
  try {
    const r = await yukle(); veri = r.veri; durum.cihazlar = r.cihazlar;
  } catch (e) {
    icerik.innerHTML = `<div class="hata"><strong>Veri yüklenemedi.</strong><br>${(e as Error).message}</div>`; return;
  }
  seritKur(veri);
  document.getElementById("kaynak-notu")!.textContent =
    `Veri: EPİAŞ Şeffaflık Platformu, ${veri.veri_araligi[0].slice(0, 10)} – ${veri.veri_araligi[1].slice(0, 10)}, ${veri.saat_sayisi.toLocaleString("tr-TR")} saat. CO₂ katsayıları IPCC AR5 yaşam döngüsü medyanları.`;
  const git = (s: string) => {
    temizleGrafikler();
    document.querySelectorAll<HTMLButtonElement>("#sekmeler button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.s === s)));
    sayfalar[s](icerik, veri); scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); history.replaceState(null, "", "#" + s);
  };
  document.querySelectorAll<HTMLButtonElement>("#sekmeler button").forEach((b) => (b.onclick = () => git(b.dataset.s!)));
  git(sayfalar[location.hash.slice(1)] ? location.hash.slice(1) : "yesil");
}
basla();

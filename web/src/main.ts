import "@fontsource-variable/jetbrains-mono/index.css";
import "@fontsource-variable/schibsted-grotesk/index.css";
import "./style.css";
import "./hikaye.css";

import { yukle, type Veri } from "./veri";
import { durum } from "./durum";
import { temizleGrafikler } from "./ortak";
import { sayfaEvim } from "./sayfa1";
import { sayfaYesil } from "./sayfa2";
import { sayfaPlan } from "./sayfa3";
import { kaydirmaKur, dugmeleriSarmala } from "./kaydirma";
import { seritKur } from "./hikaye";
import { girisPerdesiKur, imlecKur, sayfaEfektleriKur, temizleEfektler } from "./efekt";
import { metodolojiKur } from "./metodoloji";

girisPerdesiKur();
imlecKur();
kaydirmaKur();

const icerik = document.getElementById("icerik")!;
new MutationObserver(() => dugmeleriSarmala(icerik)).observe(icerik, { childList: true, subtree: true });

const sayfalar: Record<string, (el: HTMLElement, v: Veri, git?: (s: string) => void) => void> = {
  evim: sayfaEvim,
  yesil: sayfaYesil,
  plan: sayfaPlan,
};

async function basla() {
  let veri: Veri;
  try {
    const r = await yukle();
    veri = r.veri;
    durum.cihazlar = r.cihazlar;
  } catch (e) {
    icerik.innerHTML = `<div class="hata"><strong>Veri yüklenemedi.</strong><br>${(e as Error).message}</div>`;
    return;
  }

  seritKur(veri);
  metodolojiKur(veri);

  const kaynakNotu = document.getElementById("kaynak-notu");
  if (kaynakNotu) {
    kaynakNotu.textContent = `EPİAŞ ${veri.veri_araligi[0].slice(0, 4)}–${veri.veri_araligi[1].slice(0, 4)} · ${veri.saat_sayisi.toLocaleString("tr-TR")} SAAT · IPCC AR5`;
  }

  const git = (s: string) => {
    temizleGrafikler();
    temizleEfektler();
    document.querySelectorAll<HTMLButtonElement>("#sekmeler button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.s === s)));
    sayfalar[s](icerik, veri, git);
    dugmeleriSarmala(icerik);
    scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    history.replaceState(null, "", "#" + s);
    sayfaEfektleriKur(icerik);
  };

  document.querySelectorAll<HTMLButtonElement>("#sekmeler button").forEach((b) => (b.onclick = () => git(b.dataset.s!)));
  const yonlendir = () => git(Object.prototype.hasOwnProperty.call(sayfalar, location.hash.slice(1)) ? location.hash.slice(1) : "yesil");
  addEventListener("hashchange", yonlendir);
  document.getElementById("marka-link")?.addEventListener("click", (e) => {
    e.preventDefault();
    git("yesil");
  });
  document.querySelector("#sekmeler")?.addEventListener("keydown", (e) => {
    const ke = e as KeyboardEvent;
    if (!["ArrowLeft", "ArrowRight"].includes(ke.key)) return;
    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[role=tab]"));
    const hedef = tabs[(tabs.indexOf(ke.target as HTMLButtonElement) + (ke.key === "ArrowLeft" ? -1 : 1) + tabs.length) % tabs.length];
    hedef?.click();
    hedef?.focus();
  });

  yonlendir();
}

basla();

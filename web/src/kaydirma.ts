/** Kaydırma modeli (tasarım rehberi §5):
 *  - Bir tekerlek hareketi en fazla bir sonraki ekrana götürür.
 *  - Ekrana gelince ~0,8 sn bekler; bu sırada gelen momentum yutulur. Kalıcı kilit yok.
 *  - Ekran pencereden uzunsa içinde serbest kaydırılır, kenara gelince sonrakine geçer.
 *  - Telefonda ve dokunmatik ekranda kapalı. Hareket azaltma açıksa anında atlar. */
const BEKLE = 800, GECIS = 650;
let kilit = 0;

const ustBosluk = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ust")) || 64;
const kapali = () => matchMedia("(max-width: 820px), (pointer: coarse)").matches;

function ekranlar() {
  return Array.from(document.querySelectorAll<HTMLElement>("#icerik > .ekran")).map((el) => {
    const r = el.getBoundingClientRect();
    return { ust: r.top + scrollY - ustBosluk(), alt: r.bottom + scrollY };
  });
}

function tekerlek(e: WheelEvent) {
  if (kapali() || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
  const hedefEl = e.target as HTMLElement;
  if (hedefEl.closest("textarea,dialog,select") || document.querySelector("dialog[open]")) return;
  const simdi = performance.now();
  if (simdi < kilit) { e.preventDefault(); return; }
  const liste = ekranlar(), y = scrollY, vh = innerHeight, yon = Math.sign(e.deltaY);
  if (!liste.length || !yon) return;
  let i = liste.findIndex((s) => y < s.alt - ustBosluk() - 2);
  if (i < 0) i = liste.length - 1;
  const su = liste[i];
  // Uzun ekranın içindeyse doğal kaydırma.
  if (yon > 0 && y + vh < su.alt - 4) return;
  if (yon < 0 && y > su.ust + 4) return;
  const sonraki = liste[i + yon];
  if (!sonraki) return; // ilk/son ekran: alt bilgiye doğal kaydırma
  e.preventDefault();
  const yukseklik = sonraki.alt - sonraki.ust, ekranBoyu = vh - ustBosluk();
  const hedef = yon > 0 || yukseklik <= ekranBoyu + 4 ? sonraki.ust : sonraki.alt - vh;
  const azalt = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollTo({ top: Math.max(0, hedef), behavior: azalt ? "instant" as ScrollBehavior : "smooth" });
  kilit = simdi + (azalt ? 0 : GECIS) + BEKLE;
}

export function kaydirmaKur() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const basaDon = () => scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  addEventListener("load", basaDon);
  addEventListener("pageshow", basaDon);
  addEventListener("wheel", tekerlek, { passive: false });
}

/** Eylem düğmelerine ok ekler (her yeniden çizimde). */
export function dugmeleriSarmala(kok: ParentNode) {
  kok.querySelectorAll<HTMLButtonElement>("button.eylem:not([data-ok])").forEach((b) => {
    b.dataset.ok = "1";
    const yazi = b.innerHTML;
    b.innerHTML = `<span class="ok ok-sol" aria-hidden="true">→</span><span class="yazi">${yazi}</span><span class="ok ok-sag" aria-hidden="true">→</span>`;
  });
}

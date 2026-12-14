/** Yumuşak kaydırma ve eylem düğmelerine ok sarmalama */
export function kaydirmaKur() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const basaDon = () => scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  addEventListener("load", basaDon);
  addEventListener("pageshow", (e) => {
    if (e.persisted) basaDon();
  });
}

/** Eylem düğmelerine çift kayan ok ekler (her yeniden çizimde). */
export function dugmeleriSarmala(kok: ParentNode) {
  kok.querySelectorAll<HTMLButtonElement>("button.eylem:not([data-ok])").forEach((b) => {
    b.dataset.ok = "1";
    const yazi = b.innerHTML;
    b.innerHTML = `<span class="ok ok-sol" aria-hidden="true">→</span><span class="yazi">${yazi}</span><span class="ok ok-sag" aria-hidden="true">→</span>`;
  });
}

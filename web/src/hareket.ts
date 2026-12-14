import gsap from "gsap";
import { reduce } from "./ortak";

/** İlk açılışta grafiği soldan sağa göster. */
export function animasyon(el: HTMLElement) {
  if (reduce()) return;
  const egri = el.querySelector(".egri");
  if (!egri) return;
  gsap.fromTo(egri, {clipPath:"inset(-20% 100% -30% -20%)"}, {
    clipPath:"inset(-20% -10% -30% -20%)", duration:.85, ease:"power2.out", clearProps:"clipPath"
  });
}

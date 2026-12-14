import gsap from "gsap";
import { reduce } from "./ortak";

/** Tek yazarlı an: kadran saat yönünde açılır, başlık ardından gelir. Başka giriş animasyonu yok. */
export function animasyon(el: HTMLElement) {
  if (reduce()) return;
  const dilimler = el.querySelectorAll(".dilim");
  if (!dilimler.length) return;
  gsap.from(dilimler, { opacity: 0, scale: 0.7, svgOrigin: "270 270", duration: 0.55, ease: "expo.out", stagger: 0.021 });
  gsap.from(".kadran .orta > *", { opacity: 0, y: 8, duration: 0.8, delay: 0.15, ease: "expo.out", stagger: 0.08 });
  gsap.from(".hero h1, .hero .buyuk, .hero .mod, .hero .eylemler", { opacity: 0, y: 20, duration: .65, ease: "expo.out", stagger: 0.1 });
}

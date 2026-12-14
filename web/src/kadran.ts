import { fmt, sa, co2Renk } from "./ortak";

const M = 270, R1 = 217, R0 = 157, GAP = 1.35;
const pt = (r: number, a: number) => [M + r * Math.cos(a), M + r * Math.sin(a)];
const rad = (d: number) => (d * Math.PI) / 180;

function dilimYolu(h: number) {
  const a0 = rad(h * 15 - 97.5 + GAP / 2), a1 = rad((h + 1) * 15 - 97.5 - GAP / 2);
  const [x0, y0] = pt(R1, a0), [x1, y1] = pt(R1, a1), [x2, y2] = pt(R0, a1), [x3, y3] = pt(R0, a0);
  return `M${x0},${y0} A${R1},${R1} 0 0 1 ${x1},${y1} L${x2},${y2} A${R0},${R0} 0 0 0 ${x3},${y3}Z`;
}

export interface KadranDurum { co2: number[]; yesil: number[]; yesilSaatler: number[] }
export function kadranCiz(el: HTMLElement, d: KadranDurum) {
  const mn = Math.min(...d.co2), mx = Math.max(...d.co2);
  const ys = new Set(d.yesilSaatler);
  const etiket = d.co2.map((_, h) => {
    const [x, y] = pt(250, rad(h * 15 - 90));
    return `<text class="rakam-h" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${String(h).padStart(2,"0")}</text>`;
  }).join("");
  const cetvel = Array.from({length:120}, (_,i) =>
    `<path d="M270 47v-${i%5 ? 4 : 10}" stroke="currentColor" opacity="${i%5 ? .3 : .75}" transform="rotate(${i*3} 270 270)"/>`).join("");
  const gunes = `<circle r="12"/>` + Array.from({length:12},(_,i) => `<path d="M0 -18v-6" transform="rotate(${i*30})"/>`).join("");
  el.innerHTML = `<svg viewBox="0 0 540 540" role="group" aria-label="24 saatlik CO₂ kadranı">
    <circle cx="270" cy="270" r="147" fill="var(--panel)" stroke="var(--cizgi)"/>
    ${cetvel}${etiket}
    ${d.co2.map((c,h) => `<path class="dilim" d="${dilimYolu(h)}" fill="${co2Renk(c,mn,mx)}"
      tabindex="0" data-h="${h}" role="button" aria-label="${sa(h)}, ${fmt(c,1)} g CO₂/kWh${ys.has(h) ? ", yeşil saat" : ""}${d.yesil.length ? ", yüzde "+fmt(d.yesil[h]*100,1)+" yenilenebilir" : ""}"/>`).join("")}
    <g class="ibre" pointer-events="none"><path d="M270 105l-9 18h18Z" fill="var(--yazi)"/></g>
    <g class="orta" text-anchor="middle" pointer-events="none"></g></svg>`;
  const orta = el.querySelector<SVGGElement>(".orta")!;
  const paths = Array.from(el.querySelectorAll<SVGPathElement>(".dilim"));
  let secim = d.co2.indexOf(mn);
  const goster = (h: number) => {
    el.querySelector(".ibre")!.setAttribute("transform", `rotate(${15*h} 270 270)`);
    const gece = h < 6 || h >= 19;
    orta.innerHTML = `
      <g transform="translate(270 192)" stroke="var(--yazi)" stroke-width="2.8" stroke-linecap="round" fill="none">
        ${gece ? '<path d="M-7 -19A20 20 0 1 0 19 7A19 19 0 0 1 -7 -19Z"/>' : gunes}
      </g>
      <text x="270" y="247" class="orta-alt">${d.co2[h] === mn ? "En temiz saat" : ys.has(h) ? "Yeşil saat" : "Seçilen saat"}</text>
      <text x="270" y="309" class="orta-saat">${sa(h)}</text>
      <text x="270" y="347" class="orta-alt2">${fmt(d.co2[h],1)} g CO₂/kWh</text>
      ${d.yesil.length ? `<text x="270" y="375" class="pay">%${fmt(d.yesil[h]*100,1)} yenilenebilir</text>` : ""}`;
  };
  const sec = (h:number) => {
    secim = h;
    paths.forEach((p,i) => p.setAttribute("aria-pressed", String(i===h)));
    goster(h);
  };
  paths.forEach((p,h) => {
    p.onmouseenter = p.onfocus = () => goster(h);
    p.onmouseleave = p.onblur = () => goster(secim);
    p.onclick = () => sec(h);
    p.onkeydown = e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sec(h); }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault(); paths[(h + (e.key === "ArrowLeft" ? 23 : 1)) % 24].focus();
      }
    };
  });
  sec(secim);
}

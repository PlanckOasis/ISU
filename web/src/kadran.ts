import type { Veri } from "./veri";
import { fmt, sa } from "./ortak";

const M = 270, R1 = 226, R0 = 146, GAP = 1.6;
const pt = (r: number, a: number) => [M + r * Math.cos(a), M + r * Math.sin(a)];
const rad = (d: number) => (d * Math.PI) / 180;

function dilimYolu(h: number) {
  const a0 = rad(h * 15 - 90 + GAP / 2), a1 = rad((h + 1) * 15 - 90 - GAP / 2);
  const [x0, y0] = pt(R1, a0), [x1, y1] = pt(R1, a1), [x2, y2] = pt(R0, a1), [x3, y3] = pt(R0, a0);
  return `M${x0},${y0} A${R1},${R1} 0 0 1 ${x1},${y1} L${x2},${y2} A${R0},${R0} 0 0 0 ${x3},${y3}Z`;
}

export interface KadranDurum { co2: number[]; yesil: number[]; yesilSaatler: number[] }
export function kadranCiz(el: HTMLElement, d: KadranDurum) {
  const mn = Math.min(...d.co2), mx = Math.max(...d.co2), simdi = new Date().getHours();
  const renk = (c: number) => {
    const t = (c - mn) / (mx - mn || 1); // 0 = en temiz, 1 = en kirli
    return t < 0.5
      ? `color-mix(in oklch, var(--kehribar) ${Math.round(t * 200)}%, var(--yesil))`
      : `color-mix(in oklch, var(--kizil) ${Math.round((t - 0.5) * 200)}%, var(--kehribar))`;
  };
  const ys = new Set(d.yesilSaatler);
  const aralik = `${sa(Math.min(...d.yesilSaatler))}–${sa(Math.max(...d.yesilSaatler) + 1)}`;
  const etiket = [0, 3, 6, 9, 12, 15, 18, 21].map((h) => { const [x, y] = pt(R1 + 20, rad(h * 15 - 90 + 7.5)); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${String(h).padStart(2, "0")}</text>`; }).join("");
  const [sx, sy] = pt(R0 - 14, rad(simdi * 15 - 90 + 7.5));
  el.innerHTML = `<svg viewBox="0 0 540 540" role="group" aria-label="24 saatlik CO₂e kadranı">
    ${d.co2.map((c, h) => `<path class="dilim ${ys.has(h) ? "yesil-saat" : ""}" d="${dilimYolu(h)}" fill="${renk(c)}" tabindex="0" data-h="${h}" role="img" aria-label="${sa(h)}: ${fmt(c)} gram CO₂e kWh başına, yüzde ${fmt(d.yesil[h] * 100)} yenilenebilir"/>`).join("")}
    ${etiket}
    <circle cx="${sx}" cy="${sy}" r="4" fill="var(--yazi)"/>
    <text x="${sx}" y="${sy + 18}" text-anchor="middle" class="simdi" style="font-size:11px">şimdi</text>
    <g class="orta" text-anchor="middle">
      <text class="orta-alt2" x="${M}" y="${M - 42}">en yeşil saatler</text>
      <text class="orta-saat" x="${M}" y="${M + 6}">${aralik}</text>
      <text class="orta-alt" x="${M}" y="${M + 34}">${fmt(Math.min(...d.co2))} g CO₂e/kWh en düşük</text>
      <text class="orta-alt2" x="${M}" y="${M + 56}">bir saate dokun</text>
    </g></svg>`;
  const orta = el.querySelector<SVGGElement>(".orta")!;
  const metin = orta.innerHTML;
  const goster = (h: number) => {
    orta.innerHTML = `<text class="orta-alt2" x="${M}" y="${M - 42}">${ys.has(h) ? "yeşil saat" : "saat"}</text>
      <text class="orta-saat" x="${M}" y="${M + 6}">${sa(h)}</text>
      <text class="orta-alt" x="${M}" y="${M + 34}">${fmt(d.co2[h])} g CO₂e/kWh</text>
      <text class="orta-alt2" x="${M}" y="${M + 56}">%${fmt(d.yesil[h] * 100)} yenilenebilir</text>`;
  };
  el.querySelectorAll<SVGPathElement>(".dilim").forEach((p) => {
    const h = +p.dataset.h!;
    p.addEventListener("mouseenter", () => goster(h));
    p.addEventListener("focus", () => goster(h));
    p.addEventListener("click", () => goster(h));
    p.addEventListener("mouseleave", () => (orta.innerHTML = metin));
    p.addEventListener("blur", () => (orta.innerHTML = metin));
  });
}

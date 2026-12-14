import { Chart, registerables } from "chart.js";
Chart.register(...registerables);
Chart.defaults.font.family = '"Manrope Variable", system-ui, sans-serif';
const css = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
Chart.defaults.color = css("--soluk");
Chart.defaults.borderColor = css("--cizgi");

export const SAATLER = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, "0") + ":00");
export const sa = (h: number) => String(h % 24).padStart(2, "0") + ":00";
export const fmt = (n: number, d = 0) => n.toLocaleString("tr-TR", { maximumFractionDigits: d, minimumFractionDigits: d });
export const YESIL = css("--yesil"), SICAK = css("--kehribar"), GRI = css("--fosil"), MENEKSE = css("--menekse"), YESIL_KOYU = css("--yesil-koyu");
export const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const acik: Chart[] = [];
export function temizleGrafikler() { while (acik.length) acik.pop()!.destroy(); }
export function grafik(canvas: HTMLCanvasElement, cfg: any) {
  const c = new Chart(canvas, { ...cfg, options: { ...(reduce() ? {animation:false} : {}), responsive: true, maintainAspectRatio: false, ...cfg.options } });
  acik.push(c); return c;
}

/** CO₂ değerini yeşil → kehribar → kızıl renge çevirir (0 = en temiz). Kadranla aynı ölçek. */
const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function co2Renk(c: number, mn: number, mx: number) {
  const t = Math.min(1, Math.max(0, (c - mn) / (mx - mn || 1)));
  const [a, b, u] = t < 0.5 ? [css("--yesil"), css("--kehribar"), t * 2] : [css("--kehribar"), css("--kizil"), (t - 0.5) * 2];
  const A = hexRgb(a), B = hexRgb(b);
  return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * u)).join(",")})`;
}

// İki hesaplayıcıda da aynı saat ve fark düzeni.
export function saatOnerisi(baslik:string, saat:number, fark:string) {
  return `<div class="afis-saat">
    <span>${baslik}</span>
    <b>${sa(saat)}
      <svg aria-hidden="true" viewBox="0 0 300 48" preserveAspectRatio="none">
        <path d="M7 32 Q114 3 290 20 Q194 14 55 39"/>
      </svg>
    </b>
    <strong>${fark}</strong>
  </div>`;
}
export function kaydirici(input:HTMLInputElement, deger:string) {
  input.setAttribute("aria-valuetext",deger);
  const oran=(+input.value-Number(input.min))/(Number(input.max)-Number(input.min));
  input.style.setProperty("--dolu", (oran*100)+"%");
}

import { Chart, registerables } from "chart.js";
Chart.register(...registerables);
Chart.defaults.font.family = '"Schibsted Grotesk Variable", system-ui, sans-serif';
const css = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
Chart.defaults.color = css("--soluk");
Chart.defaults.borderColor = css("--cizgi");

export const SAATLER = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, "0") + ":00");
export const sa = (h: number) => String(h % 24).padStart(2, "0") + ":00";
export const fmt = (n: number, d = 0) => n.toLocaleString("tr-TR", { maximumFractionDigits: d, minimumFractionDigits: d });
export const YESIL = css("--yesil"), SICAK = css("--kehribar"), GRI = css("--cizgi"), MENEKSE = css("--menekse"), YESIL_KOYU = css("--yesil-koyu");
export const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const acik: Chart[] = [];
export function temizleGrafikler() { while (acik.length) acik.pop()!.destroy(); }
export function grafik(canvas: HTMLCanvasElement, cfg: any) {
  const c = new Chart(canvas, { ...cfg, options: { responsive: true, maintainAspectRatio: false, ...cfg.options } });
  acik.push(c); return c;
}
